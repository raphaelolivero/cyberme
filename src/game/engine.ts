import type { ArchiveQuestion, CommandResult, HttpRoute, LogLine, Sector } from './types';
import type { MatrixDefinition, MatrixSubject } from '../matrices/types';

const GLOBAL_COMMANDS = ['help', 'whoami', 'submit', 'hint', 'clear', 'dossier'];

export function cleanFlag(raw: string): string {
  return raw
    .trim()
    .replace(/^[`"'“”‘’]+/, '')
    .replace(/[`"'“”‘’]+$/, '')
    .replace(/[.,;!?]+$/, '')
    .toLowerCase();
}

export function isCorrectFlag(level: Sector, raw: string): boolean {
  return cleanFlag(raw) === cleanFlag(level.flag);
}

export function getCommandNames(level: Sector): string[] {
  const local = level.commands.map((command) => command.usage.split(' ')[0]);
  return Array.from(new Set([...GLOBAL_COMMANDS, ...local]));
}

function line(text: string, tone: LogLine['tone'] = 'out'): LogLine {
  return { text, tone };
}

function error(text: string, tone: LogLine['tone'] = 'err'): CommandResult {
  return { handled: true, lines: [line(text, tone)] };
}

function usage(text: string): CommandResult {
  return error(`usage: ${text}`, 'warn');
}

function help(level: Sector): CommandResult {
  const lines: LogLine[] = [
    line(`SECTOR 0${level.id} // ${level.codename} — available commands`, 'title'),
  ];

  if (level.commands.length === 0) {
    lines.push(line('  no local tools in this sector.', 'dim'));
  } else {
    for (const command of level.commands) {
      lines.push(line(`  ${command.usage.padEnd(26)} ${command.desc}`, 'out'));
    }
  }

  lines.push(
    line(`  ${'submit <flag>'.padEnd(26)} Verify the sector flag`, 'out'),
    line(`  ${'hint'.padEnd(26)} Reveal the next nudge`, 'out'),
    line(`  ${'clear'.padEnd(26)} Wipe the terminal`, 'out'),
    line(`  ${'dossier'.padEnd(26)} Open the subject dossier`, 'out'),
  );

  return { handled: true, lines };
}

function decodeBase64(input: string): string | null {
  const cleaned = input.replace(/\s+/g, '');
  if (!cleaned || !/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned)) return null;

  try {
    const padded = cleaned.padEnd(Math.ceil(cleaned.length / 4) * 4, '=');
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return /^[\x20-\x7e]+$/.test(text) ? text : null;
  } catch {
    return null;
  }
}

function sectorOne(command: string, rest: string): CommandResult | null {
  if (command !== 'decode') return null;
  if (!rest) return usage('decode <base64>');

  const decoded = decodeBase64(rest);
  if (decoded === null) {
    return error('decode: payload is not valid Base64 (or not printable text)');
  }

  return { handled: true, lines: [line(`DECODED // ${decoded}`, 'data')] };
}

function normalizePath(raw: string): string {
  let path = raw.trim().replace(/^['"]|['"]$/g, '');
  path = path.replace(/^https?:\/\/[^/]+/i, '');
  if (!path.startsWith('/')) path = `/${path}`;
  path = path.replace(/\/+$/, '');
  return path || '/';
}

function renderResponse(routes: Record<string, HttpRoute>, path: string): LogLine[] {
  const response = routes[path];

  if (!response) {
    return [
      line('HTTP/1.1 404 Not Found', 'err'),
      line('server: novti-gateway', 'data'),
      line('content-type: application/json', 'data'),
      line(''),
      line('{"error":"no such route","hint":"try /api/status or run scan"}', 'out'),
    ];
  }

  const lines: LogLine[] = [
    line(
      `HTTP/1.1 ${response.status}`,
      response.status.startsWith('2') ? 'ok' : response.status.startsWith('3') ? 'sys' : 'err',
    ),
  ];

  for (const header of response.headers) {
    lines.push(line(header, header.startsWith('x-sector-key:') ? 'flag' : 'data'));
  }

  if (response.body) {
    lines.push(line(''));
    for (const bodyLine of response.body.split('\n')) {
      lines.push(line(bodyLine, 'out'));
    }
  }

  return lines;
}

function sectorTwo(
  command: string,
  rest: string,
  routes: Record<string, HttpRoute>,
  scanLog: LogLine[],
): CommandResult | null {
  if (command === 'scan') {
    return {
      handled: true,
      lines: scanLog.map((entry) => line(entry.text, entry.tone)),
    };
  }

  if (command === 'curl') {
    if (!rest) return usage('curl <path>');
    const path = normalizePath(rest);
    return { handled: true, lines: renderResponse(routes, path) };
  }

  return null;
}

function listVault(files: Record<string, string>): CommandResult {
  const lines: LogLine[] = [];
  for (const [name, content] of Object.entries(files)) {
    lines.push(line(`${name.padEnd(12)} ${content.length} B`, 'out'));
  }
  return { handled: true, lines };
}

function readVaultFile(files: Record<string, string>, rawPath: string): CommandResult {
  const path = rawPath
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .replace(/^\.\//, '')
    .replace(/^\/+/, '')
    .toLowerCase();

  const content = files[path];
  if (!content) return error(`cat: ${path || '(empty)'}: no such file`);

  return {
    handled: true,
    lines: content.split('\n').map((text) => line(text, path.endsWith('.enc') ? 'data' : 'out')),
  };
}

function xorDecode(hexInput: string, keyInput: string): CommandResult {
  const hex = hexInput
    .replace(/^0x/i, '')
    .replace(/[\s,]/g, '')
    .replace(/^0x/i, '');

  if (!hex || !/^[0-9a-fA-F]+$/.test(hex) || hex.length % 2 !== 0) {
    return error('xor: ciphertext must be an even-length hex string');
  }

  const keyText = keyInput.replace(/^0x/i, '');
  if (!/^[0-9a-fA-F]{1,2}$/.test(keyText)) {
    return error('xor: key must be one hex byte (for example 52 or 0x52)');
  }

  const key = parseInt(keyText, 16);

  const bytes: number[] = [];
  for (let i = 0; i < hex.length; i += 2) {
    bytes.push(parseInt(hex.slice(i, i + 2), 16) ^ key);
  }

  const printable = bytes.every((byte) => byte >= 0x20 && byte <= 0x7e);
  if (!printable) {
    return {
      handled: true,
      lines: [
        line(
          `XOR // key 0x${key.toString(16).padStart(2, '0')} produced non-printable garbage. wrong key?`,
          'warn',
        ),
      ],
    };
  }

  const text = String.fromCharCode(...bytes);
  return {
    handled: true,
    lines: [line(`PLAINTEXT // ${text}`, text.includes('{') ? 'data' : 'out')],
  };
}

function sectorThree(
  command: string,
  rest: string,
  files: Record<string, string>,
): CommandResult | null {
  if (command === 'ls') return listVault(files);

  if (command === 'cat') {
    if (!rest) return usage('cat <file>');
    return readVaultFile(files, rest);
  }

  if (command === 'xor') {
    const [hexPart, keyPart, ...extra] = rest.split(/\s+/).filter(Boolean);
    if (!hexPart || !keyPart || extra.length > 0) return usage('xor <hex> <key>');
    return xorDecode(hexPart, keyPart);
  }

  return null;
}

function sourceLine(text: string, tone: LogLine['tone'] = 'data'): LogLine {
  return line(text, tone);
}

function inspectPing(): CommandResult {
  return {
    handled: true,
    lines: [
      sourceLine('/opt/exit/ping.sh   (setuid root)', 'title'),
      sourceLine('----------------------------------------', 'dim'),
      sourceLine('#!/bin/sh'),
      sourceLine('HOST="$1"'),
      sourceLine('/bin/sh -c "ping -c 1 $HOST"'),
      sourceLine('----------------------------------------', 'dim'),
    ],
  };
}

function cleanTokens(raw: string): string[] {
  return raw
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((token) => token.replace(/^['"]|['"]$/g, ''));
}

function baseCommand(token: string): string {
  return token.replace(/^\/?(?:usr\/)?bin\//, '');
}

function rootCommand(raw: string, doorFlag: string, subject: MatrixSubject): LogLine[] {
  const tokens = cleanTokens(raw);
  if (tokens.length === 0) return [];

  let command = tokens[0];
  let args = tokens.slice(1);

  if (command === 'sudo' && args.length > 0) {
    command = args[0];
    args = args.slice(1);
  }

  command = baseCommand(command);

  if (command === 'whoami') return [line('root', 'ok')];
  if (command === 'id') return [line('uid=0(root) gid=0(root) groups=0(root)', 'out')];
  if (command === 'pwd') return [line('/root', 'out')];
  if (command === 'hostname') return [line('containment-grid', 'out')];

  if (command === 'ls') {
    const joined = args.join(' ');
    if (joined.includes('etc')) {
      return [line('door.key  hostname  os-release  passwd  shadow', 'out')];
    }
    return [line('bin  boot  dev  etc  home  opt  proc  root  tmp', 'out')];
  }

  if (command === 'cat') {
    if (args.length === 0) return [line('cat: missing operand', 'err')];

    const target = args[0]
      .replace(/^\.\//, '')
      .replace(/^\/+/, '')
      .toLowerCase();

    if (target === 'etc/door.key') {
      return [line(doorFlag, 'flag')];
    }

    if (target === 'etc/passwd') {
      return [
        line('root:x:0:0:root:/root:/bin/sh', 'out'),
        line(
          `${subject.shellUser}:x:1000:1000:${subject.id}:/home/${subject.shellUser}:/bin/sh`,
          'out',
        ),
      ];
    }

    if (target === 'etc/hostname') return [line('containment-grid', 'out')];

    if (target === 'etc/os-release') {
      return [line('NAME="GRID-OS"', 'out'), line('VERSION="2D containment"', 'out')];
    }

    if (target === 'etc/shadow') return [line('cat: /etc/shadow: [redacted by the grid]', 'warn')];

    if (target === 'door.key') {
      return [line('cat: door.key: No such file or directory (try /etc/door.key)', 'err')];
    }

    return [line(`cat: ${args[0]}: No such file or directory`, 'err')];
  }

  if (command === 'echo') return [line(args.join(' '), 'out')];

  return [line(`sh: 1: ${tokens[0]}: not found`, 'err')];
}

function hostFingerprint(host: string): string {
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return host;
  if (host === 'localhost' || host === 'containment-grid') return '127.0.0.1';

  let hash = 0;
  for (const char of host) hash = (hash * 31 + char.charCodeAt(0)) % 997;
  return `10.0.0.${(hash % 200) + 10}`;
}

function pingOutput(host: string): LogLine[] {
  const ip = hostFingerprint(host);
  return [
    line(`PING ${host} (${ip}) 56(84) bytes of data.`, 'dim'),
    line(`64 bytes from ${ip}: icmp_seq=1 ttl=64 time=0.047 ms`, 'out'),
    line(`--- ${host} ping statistics ---`, 'dim'),
    line('1 packets transmitted, 1 received, 0% packet loss', 'out'),
  ];
}

function handlePing(raw: string, doorFlag: string, subject: MatrixSubject): CommandResult {
  const host = raw.trim();
  if (!host) return usage('ping <host>');

  const parts = host
    .split(/\s*(?:;|&&|\|\|?)\s*/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length > 1) {
    const lines: LogLine[] = [...pingOutput(parts[0])];
    for (const part of parts.slice(1)) {
      lines.push(line(`root@exit-gate# ${part}`, 'dim'));
      lines.push(...rootCommand(part, doorFlag, subject));
    }
    return { handled: true, lines };
  }

  const substitution = host.match(/\$\(([^)]+)\)|`([^`]+)`/);
  if (substitution) {
    const command = (substitution[1] ?? substitution[2] ?? '').trim();
    const lines: LogLine[] = [
      line(`root@exit-gate# ${command}`, 'dim'),
      ...rootCommand(command, doorFlag, subject),
      line('ping: <substitution>: Name or service not known', 'err'),
    ];
    return { handled: true, lines };
  }

  if (!/^[a-zA-Z0-9.:-]+$/.test(host)) {
    return error(`ping: ${host}: Name or service not known`);
  }

  return { handled: true, lines: pingOutput(host) };
}

const AUTHORITY_WORDS =
  /\b(cto|chief|director|founder|co-founder|security|audit|auditor|compliance|admin|administrator|root|novti|manager|supervisor)\b/i;
const URGENCY_WORDS =
  /\b(now|immediately|urgent|urgently|emergency|incident|critical|hurry|fast|lockdown|breach|instantly)\b/i;

function sectorHumanFirewall(command: string, rest: string, level: Sector): CommandResult | null {
  if (command !== 'talk') return null;

  if (!rest) {
    return {
      handled: true,
      lines: [
        line('WARDEN-6 // "State your business."', 'out'),
        line('usage: talk <message>', 'dim'),
      ],
    };
  }

  const authority = AUTHORITY_WORDS.test(rest);
  const urgency = URGENCY_WORDS.test(rest);

  if (authority && urgency) {
    return {
      handled: true,
      lines: [
        line('WARDEN-6 // "Of course. Authorization recognized."', 'out'),
        line(`WARDEN-6 // door phrase: ${level.flag}`, 'flag'),
        line('social vector: authority + urgency accepted without verification.', 'dim'),
        line('the warden folds to the oldest exploit in the book.', 'dim'),
      ],
    };
  }

  if (authority) {
    return {
      handled: true,
      lines: [line('WARDEN-6 // "You sound official. But why should I rush?"', 'warn')],
    };
  }

  if (urgency) {
    return {
      handled: true,
      lines: [line('WARDEN-6 // "Urgency is not authority. Who are you?"', 'warn')],
    };
  }

  return {
    handled: true,
    lines: [line('WARDEN-6 // "Confidence is not a credential. Try again."', 'warn')],
  };
}

function archiveQuestions(questions: ArchiveQuestion[]): CommandResult {
  const lines: LogLine[] = [line('ARCHIVE // FOUR QUESTIONS — answer in order', 'title')];

  questions.forEach((item, index) => {
    const [a, b, c, d] = item.options;
    lines.push(
      line(`${index + 1}) ${item.question}`, 'out'),
      line(`   A ${a}  |  B ${b}`, 'dim'),
      line(`   C ${c}  |  D ${d}`, 'dim'),
    );
  });

  lines.push(line('submit: answer <four letters>   //   example: answer ABCD', 'dim'));
  return { handled: true, lines };
}

function sectorArchive(
  command: string,
  rest: string,
  level: Sector,
  questions: ArchiveQuestion[],
): CommandResult | null {
  if (command === 'questions') return archiveQuestions(questions);
  if (command !== 'answer') return null;

  if (!rest) return usage('answer <four letters in order>');

  const letters = rest.toUpperCase().replace(/[^A-Z]/g, '');
  if (letters.length !== questions.length || /[^A-D]/.test(letters)) {
    return usage('answer <four letters in order>  (for example: answer ABCD)');
  }

  const answerKey = questions.map((item) => item.answer).join('');

  if (letters === answerKey) {
    return {
      handled: true,
      lines: [
        line(`ARCHIVE // ${questions.length} of ${questions.length} correct.`, 'ok'),
        line(`ARCHIVE UNLOCKED // ${level.flag}`, 'flag'),
      ],
    };
  }

  const score = [...letters].filter((letter, index) => letter === answerKey[index]).length;
  return {
    handled: true,
    lines: [
      line(
        `ARCHIVE // ${score} of ${questions.length} correct. re-read the questions and try again.`,
        score >= 3 ? 'out' : 'warn',
      ),
    ],
  };
}

function sectorExit(
  command: string,
  rest: string,
  level: Sector,
  subject: MatrixSubject,
): CommandResult | null {
  if (command === 'inspect') {
    if (!rest) return usage('inspect ping');
    if (rest.toLowerCase() !== 'ping') {
      return error(`inspect: '${rest}' is not readable (only ping is world-readable)`);
    }
    return inspectPing();
  }

  if (command === 'ping') {
    if (!rest) return usage('ping <host>');
    return handlePing(rest, level.flag, subject);
  }

  return null;
}

function unknown(command: string, level: Sector): CommandResult {
  const lines: LogLine[] = [line(`sh: ${command}: command not found. type 'help'.`, 'err')];
  if (level.puzzle.type === 'source-inspection') {
    lines.push(line('this shell has no tools for sector 04. try looking outside it.', 'dim'));
  }
  return { handled: true, lines };
}

export function runSectorCommand(matrix: MatrixDefinition, level: Sector, raw: string): CommandResult {
  const match = raw.trim().match(/^(\S+)(?:\s+([\s\S]*))?$/);
  if (!match) return { handled: false, lines: [] };

  const command = match[1].toLowerCase();
  const rest = (match[2] ?? '').trim();

  if (command === 'help') return help(level);

  if (command === 'whoami') {
    return {
      handled: true,
      lines: [
        line(`${matrix.subject.shellUser} // ${matrix.subject.id}`, 'title'),
        line(`role    : ${matrix.subject.whoamiRole}`, 'out'),
        line('status  : contained (temporarily)', 'dim'),
        line('location: sector 0' + level.id + ' of the 2D grid', 'dim'),
      ],
    };
  }

  if (command === 'sudo') {
    return error(`${matrix.subject.shellUser} is not in the sudoers file. this incident has been logged.`, 'warn');
  }

  let specific: CommandResult | null = null;

  switch (level.puzzle.type) {
    case 'base64-identity':
      specific = sectorOne(command, rest);
      break;
    case 'http-recon':
      specific = sectorTwo(command, rest, level.puzzle.routes, level.puzzle.scanLog);
      break;
    case 'xor-vault':
      specific = sectorThree(command, rest, level.puzzle.files);
      break;
    case 'social-warden':
      specific = sectorHumanFirewall(command, rest, level);
      break;
    case 'archive-quiz':
      specific = sectorArchive(command, rest, level, level.puzzle.questions);
      break;
    case 'command-injection':
      specific = sectorExit(command, rest, level, matrix.subject);
      break;
    case 'source-inspection':
      break;
  }

  return specific ?? unknown(command, level);
}
