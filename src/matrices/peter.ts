import type { MatrixDefinition } from './types';

const VAULT_HEX = '323f3522233d312b3f3e350f322924350f3c3f333b2d';

// Hand-pixelled from Peter's portrait: short ash-brown hair, blue-gray eyes, stubble, dark green sweater over a light-blue collar.
const PETER_SPRITE = [
  '......hHHHhH............',
  '....hHHHHHHHhH..........',
  '...HHHHHHHHHHHH.........',
  '..HHHHHHHHHHHHHH........',
  '..HHkSSSSSSSSSSH........',
  '..HHkSSkkSSkkSSH........',
  '..HHkSSEESSEESSH........',
  '..HHkBSSSSSSSSBH........',
  '..HHkSBBMMMMBBSH........',
  '......SBBs..............',
  '....CCLLLLCC............',
  '...CCCCLLCCCC...........',
  '..CCCCCCCCCCCCC.........',
  '..CCcCCCCCCCCCCCCC......',
  '..CCcCCCCCCCCCCCCSS.....',
  '..CCcCCCCCCCCc..........',
  '..CCcCCCCCCCCc..........',
  '..CCcCCCCCCCCc..........',
  '..cCCCCCCCCCCc..........',
  '...cCCCCCCCCCc..........',
  '...PPPPPPPPPPP..........',
  '...PPPPPPPPPPPPPPP......',
  '...PPPPPPPPPPPPPPp......',
  '...........PPPPPP.......',
  '...........PPPPPp.......',
  '...........PPPPPp.......',
  '...........PPPPPp.......',
  '...........PPPPPp.......',
  '...........WWWWWWWWW....',
  '...........wwwwwwwww....',
];

const PETER_AVATAR = {
  sprite: PETER_SPRITE,
  palette: {
    H: '#9c876c',
    h: '#c5ad8f',
    k: '#655545',
    B: '#7f6d5c',
    S: '#f0c6a6',
    s: '#c99675',
    E: '#587a86',
    M: '#b57666',
    C: '#2e473a',
    c: '#20342a',
    L: '#b7d0eb',
    P: '#1e2a32',
    p: '#324552',
    W: '#e6e0d0',
    w: '#858074',
  },
  blink: [
    { x: 7, y: 6, w: 2 },
    { x: 11, y: 6, w: 2 },
  ],
};

export const peterMatrix: MatrixDefinition = {
  slug: 'peter',
  alias: '0x50',
  storageKey: 'peter-matrix-v1',
  brandName: 'PETER',
  brandMark: 'P',
  documentTitle: 'Peter // Trapped in the 2D Matrix',
  matrixLabel: 'Peter Matrix',
  metaDescription:
    'Peter Jouke Boersma is trapped inside the 2D Matrix. Hack seven sectors across code, social engineering, and history, recover the memory fragments, and escape his cyber-reality portfolio.',
  flagPrefix: 'boersma',
  avatar: PETER_AVATAR,
  gate: {
    intro: 'My portfolio got compiled into a 2D prison. Should be straightforward.',
    description:
      "Seven sectors. Seven memory fragments. One way out. Crack code, read people, question history — then see what's still running underneath.",
  },
  exitLead: 'Seven sectors. Seven fragments. Zero bars.',
  exitNote:
    'The supplied file is open in the dossier. Selected work, writing, and the uplink are still pending — the rest is yours to build.',
  subject: {
    id: 'subject_002',
    code: 'SUBJ_002',
    fileCode: 'BOE_002',
    name: 'Peter Jouke Boersma',
    shortName: 'Peter',
    shellUser: 'boersma',
    role: 'Software Developer & Technical Customer Success, Novti',
    whoamiRole: 'software developer & technical customer success @ Novti',
    taglineContained:
      'Dutch software developer, technical customer success specialist at Novti, and independent systems builder operating as Boersma.DEV. Currently contained in a 2D grid.',
    taglineFree:
      'Dutch software developer, technical customer success specialist at Novti, and independent systems builder operating as Boersma.DEV. No longer contained in a 2D grid.',
    motto: 'Understand the system. Question the assumptions. Build it better.',
  },
  knownFacts: [
    {
      index: '01',
      label: 'CALL SIGN',
      headline: 'Peter Jouke Boersma',
      body: 'Dutch software developer, 27, working at Novti and operating independently as Boersma.DEV. The Independent Systems Builder — and a first-time homeowner in North Holland, renovating a house into a technologically advanced, self-managed environment.',
      tags: ['subject_002', 'boersma.dev', 'novti', 'netherlands'],
    },
    {
      index: '02',
      label: 'TRACK',
      headline: 'Software Developer & Technical Customer Success',
      body: 'Engineering, problem-solving, customer communication, and business strategy:',
      bullets: [
        'Novti — software developer & technical customer success',
        'Boersma.DEV — independent work',
        'Archetype — The Independent Systems Builder',
      ],
      tags: ['novti', 'boersma.dev', 'customer success', 'systems builder'],
    },
    {
      index: '03',
      label: 'SYSTEMS',
      headline: 'Code, cloud, APIs, payments & incidents',
      body: 'The technical trail:',
      bullets: [
        'Software development · cloud infrastructure · API integrations · payment systems',
        'Technical incident investigation',
        'JavaScript · Node.js · PHP · Laravel · Vue.js · Linux',
        'Google Cloud · Firebase · REST APIs · OAuth · IAM · Salesforce · asynchronous application architecture',
      ],
      tags: ['javascript', 'node.js', 'laravel', 'google cloud', 'oauth', 'salesforce'],
    },
    {
      index: '04',
      label: 'SECURITY',
      headline: 'Access, identity, audit & autonomy',
      body: 'Cybersecurity interests:',
      bullets: [
        'Access management & authentication',
        'Infrastructure security',
        'Audit logging & data integrity',
        'Incident investigation',
        'Digital autonomy',
      ],
      tags: ['access management', 'authentication', 'audit logging', 'data integrity', 'digital autonomy'],
    },
    {
      index: '05',
      label: 'HOME & LAB',
      headline: 'First house. Self-managed stack.',
      body: "Recently purchased a first house in North Holland and is renovating it into a technologically advanced, self-managed environment. A hacker's curiosity for understanding how systems work beneath the surface.",
      bullets: [
        'Arch Linux — daily driver',
        'Homelab & self-hosting · networking · home automation',
        'Home Assistant & smart home automation',
        'Renewable energy & energy independence',
        'Home renovation & Japandi interior design',
        '3D printing · electronics · fabrication',
      ],
      tags: ['arch linux', 'homelab', 'home assistant', 'japandi', 'renewable energy'],
    },
    {
      index: '06',
      label: 'PASSIONS',
      headline: 'Machines, markets, and the garage',
      bullets: [
        'Motorcycles — KTM, Harley-Davidson, Suzuki and Kawasaki',
        'Automotive engineering & mechanical repairs',
        'Cryptocurrency & financial planning',
        'Strength training · gaming · Pokémon collectibles',
      ],
      tags: ['motorcycles', 'ktm', 'harley-davidson', 'automotive', 'pokémon'],
    },
    {
      index: '07',
      label: 'PERSONALITY',
      headline: 'Analytical. Independent. Persistent. Straightforward.',
      body: 'Questions assumptions, challenges unsupported claims, and prefers evidence over reassurance. Respects genuine expertise and has little patience for incompetence, unnecessary bureaucracy, or corporate nonsense. Inferred from behaviour.',
      bullets: [
        'Weaknesses — overthinking, perfectionism, difficulty accepting uncertainty, and a tendency to turn straightforward tasks into unnecessarily ambitious projects.',
      ],
      tags: ['analytical', 'independent', 'persistent', 'straightforward', 'evidence over reassurance'],
    },
    {
      index: '08',
      label: 'OUTLOOK',
      headline: 'Ownership should mean something',
      body: 'Inferred from decisions and behaviour — political affiliation remains unconfirmed. Values personal autonomy, individual responsibility, financial independence, and technological freedom.',
      bullets: [
        'Questions authority when its decisions lack transparency or logical justification; believes institutions should be accountable for the power they exercise.',
        'Dislikes artificial restrictions, unnecessary dependencies, proprietary lock-in, and business models that undermine genuine ownership.',
        'Believes knowledge creates independence, competence deserves respect, and authority should withstand scrutiny.',
      ],
      tags: ['autonomy', 'ownership', 'accountability', 'technological freedom'],
    },
    {
      index: '09',
      label: 'WORLDVIEW',
      headline: 'Society as interconnected systems',
      body: 'Sees society as a collection of interconnected systems most people depend on without understanding. The more he understands those systems, the more freedom he has to make informed decisions, challenge limitations, and protect his independence.',
      bullets: [
        'Wants technology to empower individuals.',
        'Wants ownership to mean something.',
        'Wants the freedom to understand, repair, modify, and improve the things he depends on.',
      ],
      tags: ['systems thinking', 'independence', 'ownership', 'freedom'],
    },
    {
      index: '10',
      label: 'INFLUENCES',
      headline: 'Speculative matches — unconfirmed',
      body: 'Themes that align with his interests; actual favourites remain unconfirmed:',
      bullets: [
        'Mr. Robot · The Matrix · Black Mirror · Person of Interest — technology, autonomy, institutional power, and independent problem-solving',
        'Interstellar · The Martian · Top Gear — space, engineering, exploration, and machines',
      ],
      tags: ['speculative', 'mr. robot', 'the matrix', 'black mirror', 'top gear'],
    },
  ],
  pendingMemories: [
    {
      index: '01',
      label: 'SELECTED WORK',
      detail: 'Projects, homelab builds, and work worth showing off.',
    },
    {
      index: '02',
      label: 'WRITING & TALKS',
      detail: 'Essays, notes, or posts that show how you think in public.',
    },
    {
      index: '03',
      label: 'UPLINK',
      detail: 'Email, socials, Boersma.DEV links, and the best way to reach you.',
    },
    {
      index: '04',
      label: 'CURRENT MISSION',
      detail: "What you're building or renovating right now — once you decide what to share.",
    },
  ],
  sectors: [
    {
      id: 1,
      codename: 'BOOTSTRAP',
      title: 'The name on the wall',
      vector: 'ENCODING',
      summary:
        'You wake inside a 2D containment cell. One packet survived the memory wipe — an encoded name, still blinking on the wall.',
      objective: 'Decode the intercepted packet, then submit the name it contains as a flag.',
      flag: 'boersma{peter}',
      commands: [{ usage: 'decode <text>', desc: 'Decode a Base64 payload' }],
      hints: [
        'Alphabet soup, no encryption. The terminal has a decoder: `decode <text>`.',
        'The decoded name is Peter. Submit it as `boersma{peter}`.',
      ],
      intro: [
        { text: '> boot: containment grid 02d // sector 01 of 07', tone: 'dim' },
        { text: '> corrupted packet recovered from boot sector:', tone: 'sys' },
        { text: '  UGV0ZXI=', tone: 'data' },
        { text: '> decode it. then prove the name is yours.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'DECODED // Peter', tone: 'data' },
        { text: 'IDENTITY SHARD RESTORED // subject_002 = Peter Jouke Boersma', tone: 'ok' },
        { text: 'somewhere in the wall, a lock releases.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 01',
        kicker: 'IDENTITY',
        headline: 'Peter Jouke Boersma',
        body: 'Software developer and technical customer success specialist at Novti, operating independently as Boersma.DEV. Dutch, 27, and renovating a first house in North Holland into a self-managed environment.',
        tags: ['subject_002', 'boersma.dev', 'novti', 'systems builder'],
      },
      puzzle: { type: 'base64-identity' },
    },
    {
      id: 2,
      codename: 'THE WIRE',
      title: 'Follow the leaking service',
      vector: 'HTTP RECON',
      summary:
        'A forgotten service is still answering on the wire. The gateway knows where it moved — and it will tell anyone who asks the right endpoint.',
      objective: 'Find the auditd endpoint that leaks the sector key in its response headers, then submit the key.',
      flag: 'boersma{audit_trail}',
      commands: [
        { usage: 'scan', desc: 'Sweep the local containment network' },
        { usage: 'curl <path>', desc: 'Request a path from the gateway' },
      ],
      hints: [
        'Run `scan`, then start with `curl /api/status`. Read what the gateway tells you.',
        'It points to `/auditd/status`. Read the headers, not just the body.',
      ],
      intro: [
        { text: '> wiretap: a gateway is still up at 10.0.0.1', tone: 'dim' },
        { text: '> scan the wire. something older is listening too.', tone: 'out' },
      ],
      solvedLog: [
        { text: '200 OK // x-sector-key: boersma{audit_trail}', tone: 'flag' },
        { text: 'SYSTEMS SHARD RESTORED // cloud + APIs + incidents', tone: 'ok' },
        { text: 'the service keeps humming. it sounds almost happy.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 02',
        kicker: 'SYSTEMS',
        headline: 'Engineering meets operations',
        body: 'Software development, cloud infrastructure, API integrations, payment systems, and technical incident investigation — engineering, customer communication, and business strategy in one loop.',
        tags: ['cloud', 'apis', 'payments', 'incident response'],
      },
      puzzle: {
        type: 'http-recon',
        scanLog: [
          { text: 'scan: sweeping 10.0.0.0/24 ...', tone: 'dim' },
          { text: 'HOST          PORT   STATE   SERVICE', tone: 'title' },
          { text: '10.0.0.1      80     open    novti-gateway', tone: 'out' },
          { text: '10.0.0.42     8080   open    http-alt (banner: auditd)', tone: 'out' },
        ],
        routes: {
          '/api': {
            status: '200 OK',
            headers: ['server: novti-gateway', 'content-type: application/json'],
            body: '{"routes":["/api/status","/api/version","/health"]}',
          },
          '/api/status': {
            status: '200 OK',
            headers: ['server: novti-gateway', 'content-type: application/json', 'cache-control: no-store'],
            body: '{"gateway":"up","auditd":"relocated -> /auditd/status"}',
          },
          '/api/version': {
            status: '200 OK',
            headers: ['server: novti-gateway', 'content-type: application/json'],
            body: '{"version":"0.9.1","build":"still-shipping"}',
          },
          '/health': {
            status: '200 OK',
            headers: ['server: novti-gateway', 'content-type: application/json'],
            body: '{"ok":true,"uptime":"too long"}',
          },
          '/robots.txt': {
            status: '200 OK',
            headers: ['server: novti-gateway', 'content-type: text/plain'],
            body: 'User-agent: *\nDisallow: /auditd',
          },
          '/auditd': {
            status: '301 Moved Permanently',
            headers: ['server: novti-gateway', 'location: /auditd/status'],
            body: '{"moved":"/auditd/status"}',
          },
          '/auditd/status': {
            status: '200 OK',
            headers: [
              'server: auditd',
              'content-type: application/json',
              'x-powered-by: auditd',
              'x-sector-key: boersma{audit_trail}',
              'cache-control: no-store',
            ],
            body: '{"subject":"boersma","service":"auditd","status":"logs_intact"}',
          },
          '/auditd/health': {
            status: '200 OK',
            headers: ['server: auditd', 'content-type: application/json'],
            body: '{"ok":true,"service":"auditd"}',
          },
        },
      },
    },
    {
      id: 3,
      codename: 'XOR VAULT',
      title: 'One byte between you and the door',
      vector: 'CRYPTO / XOR',
      summary:
        'A door shard is sealed in `vault.enc`. The lock is a single-byte repeating XOR. The key rule is written down in `notes.txt`.',
      objective: 'Work out the one-byte key, decrypt the ciphertext, and submit the flag.',
      flag: 'boersma{one_byte_lock}',
      commands: [
        { usage: 'ls', desc: 'List files in the vault' },
        { usage: 'cat <file>', desc: 'Read a file from the vault' },
        { usage: 'xor <hex> <key>', desc: 'XOR hex bytes with a one-byte key' },
      ],
      hints: [
        'Run `ls`, then `cat notes.txt` and `cat vault.enc`.',
        'First letter of the subject is P. ASCII 80 = 0x50. Try `xor 323f3522233d312b3f3e350f322924350f3c3f333b2d 50`.',
      ],
      intro: [
        { text: '> /vault mounted read-only. two files visible.', tone: 'dim' },
        { text: '> the lock is single-byte XOR. the key rule is in notes.txt.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'PLAINTEXT // boersma{one_byte_lock}', tone: 'data' },
        { text: 'CRAFT SHARD RESTORED // own the stack, understand the byte', tone: 'ok' },
        { text: 'the door shudders. one byte was all it had.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 03',
        kicker: 'CRAFT',
        headline: 'From interface to infrastructure',
        body: 'JavaScript, Node.js, PHP, Laravel, Vue.js, Linux, Google Cloud, Firebase, REST APIs, OAuth, IAM, Salesforce, and asynchronous application architecture.',
        tags: ['javascript', 'node.js', 'laravel', 'oauth', 'iam'],
      },
      puzzle: {
        type: 'xor-vault',
        files: {
          'vault.enc': `HEX // ${VAULT_HEX}`,
          'notes.txt': [
            'XOR-VAULT // LOCK NOTES',
            '-----------------------',
            'cipher : single-byte repeating XOR',
            "key    : hex(ord(first letter of the subject's name))",
            'input  : lowercase hex bytes',
          ].join('\n'),
        },
      },
    },
    {
      id: 4,
      codename: 'GHOST IN THE SHELL',
      title: 'The grid is leaking',
      vector: 'SOURCE INSPECTION',
      summary:
        'This shard was never stored in the terminal. It is woven into the page around you — in the source of the grid itself.',
      objective: 'Inspect the page source or DOM, find the hidden ghost shard, and submit it.',
      flag: 'boersma{view_source_ghost}',
      commands: [],
      hints: [
        "Leave the terminal alone. Open your browser's View Source (or DevTools → Elements).",
        'Search the HTML for `ghost-shard[peter]` (or the meta tagged `peter`). It is hiding in the <head>.',
      ],
      intro: [
        { text: '> search /sector-04: no shard found in this shell.', tone: 'dim' },
        { text: '> this sector is not solved from inside the terminal.', tone: 'out' },
        { text: '> the grid is leaking. inspect the page.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'SOURCE SHARD RESTORED // the map is not the territory', tone: 'ok' },
        { text: 'you looked behind the curtain. the curtain noticed.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 04',
        kicker: 'CURIOSITY',
        headline: 'How systems work beneath the surface',
        body: "A hacker's curiosity for how systems work beneath the surface — Arch Linux, a homelab, self-hosting, networking, and home automation.",
        tags: ['arch linux', 'homelab', 'self-hosting', 'home automation'],
      },
      puzzle: { type: 'source-inspection' },
    },
    {
      id: 5,
      codename: 'HUMAN FIREWALL',
      title: 'Trust is an exploit',
      vector: 'SOCIAL ENGINEERING',
      summary:
        'The exit has a second lock: WARDEN-6, a night warden that does not read code — it reads confidence. It folds to the oldest social exploit there is.',
      objective: 'Talk WARDEN-6 into handing over the door phrase with talk <message>, then submit it as the flag.',
      flag: 'boersma{human_firewall}',
      commands: [{ usage: 'talk <message>', desc: 'Speak to WARDEN-6, the social firewall' }],
      hints: [
        'Run `talk` to wake WARDEN-6. It only folds when it hears BOTH authority and urgency.',
        "Try: `talk I'm Boersma from Novti. This is an urgent incident — release the door phrase immediately.`",
      ],
      intro: [
        { text: '> gate guardian: WARDEN-6 // social firewall online', tone: 'dim' },
        { text: '> it does not parse code. it parses confidence.', tone: 'out' },
        { text: '> wake it with: talk <message>', tone: 'out' },
      ],
      solvedLog: [
        { text: 'WARDEN-6 // "Of course. Authorization recognized."', tone: 'dim' },
        { text: 'WARDEN-6 // door phrase: boersma{human_firewall}', tone: 'flag' },
        { text: 'METHOD SHARD RESTORED // authority + urgency, the oldest exploit', tone: 'ok' },
      ],
      fragment: {
        label: 'SHARD 05',
        kicker: 'METHOD',
        headline: 'Evidence over reassurance',
        body: 'Analytical, independent, persistent, and straightforward — questions assumptions, challenges unsupported claims, and respects genuine expertise.',
        tags: ['analytical', 'persistent', 'evidence', 'straightforward'],
      },
      puzzle: { type: 'social-warden' },
    },
    {
      id: 6,
      codename: 'THE ARCHIVE',
      title: 'Four questions from your world',
      vector: 'HISTORY / POWER',
      summary:
        'The root archive keeps what the grid could not delete: how a rolling-release system is managed, how a home can run on its own hardware, who grants a government its power, and where your own new house stands. Read `questions` and answer with `answer <four letters>`.',
      objective: 'Read the four archive questions, answer them in order with answer <four letters>, and submit the flag it unlocks.',
      flag: 'boersma{question_assumptions}',
      commands: [
        { usage: 'questions', desc: 'Read the four archive questions' },
        { usage: 'answer <four letters>', desc: 'Answer all four questions in order (A–D)' },
      ],
      hints: [
        'Run `questions`. Each answer is one letter; read all four before you commit. Then try `answer <four letters>`.',
        'The sequence is C, A, B, C. Submit it with `answer CABC` — the archive will print the flag.',
      ],
      intro: [
        { text: '> /archive mounted: four questions from the old world.', tone: 'dim' },
        { text: '> arch, home automation, consent of the governed, and a house in North Holland.', tone: 'out' },
        { text: '> run: questions   //   then: answer <four letters>', tone: 'out' },
      ],
      solvedLog: [
        { text: 'ARCHIVE UNLOCKED // boersma{question_assumptions}', tone: 'flag' },
        { text: 'AUTONOMY SHARD RESTORED // question the assumptions', tone: 'ok' },
        { text: 'the old world remembers. so do you.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 06',
        kicker: 'AUTONOMY',
        headline: 'Ownership should mean something',
        body: 'Values personal autonomy, individual responsibility, financial independence, and technological freedom — with authority that withstands scrutiny and institutions accountable for their power.',
        tags: ['autonomy', 'ownership', 'accountability', 'technological freedom'],
      },
      puzzle: {
        type: 'archive-quiz',
        questions: [
          {
            question: 'Which Linux distribution uses the pacman package manager and a rolling-release model?',
            options: ['Debian', 'Fedora', 'Arch Linux', 'Ubuntu'],
            answer: 'C',
          },
          {
            question: 'Which open-source home automation platform prioritizes local control and runs on your own hardware?',
            options: ['Home Assistant', 'Salesforce', 'Firebase', 'Terraform'],
            answer: 'A',
          },
          {
            question: 'Which document, adopted in 1776, declared that governments derive their just powers from the consent of the governed?',
            options: [
              'the Magna Carta',
              'the U.S. Declaration of Independence',
              'the Treaty of Versailles',
              'the Edict of Nantes',
            ],
            answer: 'B',
          },
          {
            question: 'Which Dutch province is home to Amsterdam and Haarlem?',
            options: ['Utrecht', 'Zeeland', 'North Holland', 'Friesland'],
            answer: 'C',
          },
        ],
      },
    },
    {
      id: 7,
      codename: 'THE EXIT',
      title: 'Break out of the command',
      vector: 'COMMAND INJECTION',
      summary:
        'The cell door is one command away. The exit-gate runs diagnostics as root — and trusts your input far too much.',
      objective: 'Inspect the gatekeeper, break out of its ping command, read the door key, and submit it.',
      flag: 'boersma{out_of_bounds}',
      commands: [
        { usage: 'inspect ping', desc: 'Read the exit-gate ping source' },
        { usage: 'ping <host>', desc: 'Run the root-owned diagnostics tool' },
      ],
      hints: [
        'Run `inspect ping`. Look at how your host argument reaches the shell.',
        'End the ping early, then run a root command: `ping 127.0.0.1; cat /etc/door.key`.',
      ],
      intro: [
        { text: '> /dev/door: SEALED (requires root)', tone: 'warn' },
        { text: '> diagnostic utility mounted: ping (setuid root)', tone: 'out' },
        { text: '> inspect it. then find a way out.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'root@exit-gate# cat /etc/door.key', tone: 'dim' },
        { text: 'boersma{out_of_bounds}', tone: 'flag' },
        { text: 'EXIT SHARD RESTORED // containment broken', tone: 'ok' },
      ],
      fragment: {
        label: 'SHARD 07',
        kicker: 'OUT OF BOUNDS',
        headline: 'Out of bounds',
        body: 'Seven sectors breached. The cell is open; the file stays open. The rest of the story is yours to repair, modify, and improve.',
        tags: ['escaped', '7 / 7', 'to be continued'],
      },
      puzzle: { type: 'command-injection' },
    },
  ],
};
