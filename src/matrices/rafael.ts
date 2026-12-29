import type { MatrixDefinition } from './types';

const VAULT_HEX = '20333433373e293c3d260d2037333e0d31202b22263d2f';

// Hand-pixelled from Rafael's portrait: short dark buzzcut, dark eyes, goatee, black tuxedo with white shirt and bow tie.
const RAFAEL_SPRITE = [
  '......HHHHHH............',
  '....HHHHHHHHHH..........',
  '...HHHHHHHHHHHH.........',
  '..HHHHHHHHHHHHHH........',
  '..HHkSSSSSSSSSSH........',
  '..HHkSSkkSSkkSSH........',
  '..HHkSSEESSEESSH........',
  '..HHkBSSSSSSSSBH........',
  '..HHkSBBMMMMBBSH........',
  '......SBBs..............',
  '....DLKKKKLD............',
  '...DDLLKKLLDD...........',
  '..DDDLLLLLLLDDD.........',
  '..DDdDDLLLLDDDDDDD......',
  '..DDdDDLLLLDDDDDDSS.....',
  '..DDdDDLLLDDD...........',
  '..DDdDDLLLDDD...........',
  '..DDdDDLLLDDD...........',
  '..dDDDDLLLDDD...........',
  '...dDDDLLLDDd...........',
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

const RAFAEL_AVATAR = {
  sprite: RAFAEL_SPRITE,
  palette: {
    H: '#211916',
    h: '#3a2e27',
    k: '#110d0b',
    B: '#1f1714',
    S: '#b57c58',
    s: '#8a5a3e',
    E: '#241814',
    M: '#8b5a57',
    D: '#111418',
    d: '#090b0e',
    L: '#f1f0e8',
    K: '#080a0c',
    P: '#14171b',
    p: '#2a2e35',
    W: '#d9d5c8',
    w: '#8c887b',
  },
  blink: [
    { x: 7, y: 6, w: 2 },
    { x: 11, y: 6, w: 2 },
  ],
};

export const rafaelMatrix: MatrixDefinition = {
  slug: 'rafael',
  alias: '0x52',
  storageKey: 'rafael-matrix-v1',
  brandName: 'RAFAEL',
  brandMark: 'R',
  documentTitle: 'Rafael // Trapped in the 2D Matrix',
  matrixLabel: 'Rafael Matrix',
  metaDescription:
    'Rafael Olivero is trapped inside the 2D Matrix. Hack seven sectors across code, social engineering, and history, recover the memory fragments, and escape his cyber-reality portfolio.',
  flagPrefix: 'rafael',
  avatar: RAFAEL_AVATAR,
  gate: {
    intro: 'My portfolio got turned into a 2D prison. Rude.',
    description:
      "Seven sectors. Seven memory fragments. One way out. Crack code, read people, question history — then see who's still inside.",
  },
  exitLead: 'Seven sectors. Seven fragments. Zero bars.',
  exitNote:
    'The supplied file is open in the dossier. Selected work, writing, and the uplink are still pending — the rest of the story is yours to add.',
  subject: {
    id: 'subject_001',
    code: 'SUBJ_001',
    fileCode: 'RAF_001',
    name: 'Rafael Olivero',
    shortName: 'Rafael',
    shellUser: 'rafael',
    role: 'Co-founder & CTO, Novti',
    whoamiRole: 'co-founder & CTO @ Novti',
    taglineContained:
      'Technology entrepreneur and software architect. Co-founder & CTO of Novti, with background at IBM. Currently contained in a 2D grid.',
    taglineFree:
      'Technology entrepreneur and software architect. Co-founder & CTO of Novti, with background at IBM. No longer contained in a 2D grid.',
    motto:
      'Understand the system. Question the narrative. Challenge the status quo. Build something better. Explore the unknown.',
  },
  knownFacts: [
    {
      index: '01',
      label: 'CALL SIGN',
      headline: 'Rafael Olivero',
      body: 'Technology entrepreneur, software architect, co-founder and CTO of Novti. Born in the Dominican Republic and at home in the Netherlands. Husband, father of two, entrepreneur, and lifelong learner.',
      tags: ['subject_001', 'novti', 'cto', 'dominican republic', 'netherlands'],
    },
    {
      index: '02',
      label: 'TRACK',
      headline: 'Co-founder & CTO of Novti',
      body: 'A builder who ended up leading the architecture:',
      bullets: ['Novti — co-founder & CTO', 'IBM — professional background'],
      tags: ['novti', 'ibm', 'software architecture'],
    },
    {
      index: '03',
      label: 'SYSTEMS',
      headline: 'Novti, telemetryd & initeelab',
      body: 'The technical trail recovered from the grid:',
      bullets: [
        'Novti — PHP microservices',
        'telemetryd — telemetry service work',
        'Novti Admin — Vue 3 application',
        'initeelab — page-builder and flow-builder packages',
      ],
    },
    {
      index: '04',
      label: 'CURIOSITY',
      headline: 'How systems work — all of them',
      body: 'Natural curiosity about how systems work, whether technological, political, economic, or societal. Equally fascinated by the mysteries of the universe and the systems humanity has created on Earth — especially where technology, power, freedom, and human progress intersect.',
      bullets: [
        'Cybersecurity & ethical hacking · AI & automation · cloud computing & software architecture · digital privacy & sovereignty',
        'Geopolitics & international relations · entrepreneurship & economics',
        'Astronomy & astrophysics · space exploration · theoretical physics',
        'Philosophy & human existence · ancient civilizations & history · religion and the relationship between faith and science · human psychology & societal structures · emerging & disruptive technologies',
      ],
    },
    {
      index: '05',
      label: 'BELIEFS',
      headline: 'Technology should empower humanity',
      body: 'Authority, tradition, and popular opinion should never substitute for evidence and critical thinking — and the world is best approached with curiosity, intellectual independence, and a willingness to challenge established beliefs. In his words: “I do not want to simply observe the future. I want to understand it, challenge it, shape it, and contribute to it.”',
      bullets: [
        'Technology — a force that should empower humanity, simplify complexity, and solve meaningful problems.',
        'Cybersecurity — security, privacy, and digital sovereignty are fundamental principles, not afterthoughts.',
        'Artificial intelligence — a powerful opportunity for innovation, human advancement, and intellectual exploration.',
        'Critical thinking — evidence, logical reasoning, independent research, and questioning established narratives.',
        'Freedom — individual liberty, autonomy, freedom of expression, and unrestricted access to knowledge.',
        'Humanity — human dignity, justice, and equality should transcend nationality, ethnicity, religion, and political allegiance.',
        'Entrepreneurship — innovation, financial independence, accountability, transparency, and sustainable growth.',
        'Personal development — continuous learning, discipline, curiosity, and adaptability.',
        'Family — success is not only professional or financial; family, health, freedom, and meaningful experiences count equally.',
      ],
    },
    {
      index: '06',
      label: 'CONVICTIONS',
      headline: 'Question authority. Defend dignity.',
      body: 'Where the principles turn political:',
      bullets: [
        'Anti-authoritarianism — critical of concentrated power, institutional corruption, mass surveillance, oppression, and political manipulation.',
        'Anti-Zionism — opposes Zionism as a political ideology and supports Palestinian liberation, self-determination, human rights, and equality. This is a political position, distinct from — and not hostility toward — Judaism or Jewish people.',
      ],
      tags: ['anti-authoritarianism', 'anti-zionism', 'palestinian liberation', 'human rights'],
    },
    {
      index: '07',
      label: 'INFLUENCES',
      headline: 'Mr. Robot & Interstellar',
      bullets: [
        'Mr. Robot — one of his favourite TV series: hacker culture, cybersecurity, digital freedom, corporate power, surveillance, psychological complexity, and societal control. It resonates with his technical curiosity and his instinct to question systems of power.',
        'Interstellar — one of his favourite films: space, time, gravity, theoretical physics, human existence, and the unknown — scientific exploration and philosophical questions held together by the emotional weight of family.',
      ],
      tags: ['mr. robot', 'interstellar', 'hacker culture', 'the unknown'],
    },
    {
      index: '08',
      label: 'PERSONALITY',
      headline: 'Analytical. Ambitious. Curious. Pragmatic.',
      body: 'Independent, family-oriented, and solution-driven. Enjoys deconstructing complex problems, identifying weaknesses in systems, challenging conventional assumptions, and developing innovative solutions — fascinated by both the technical mechanisms and the human motivations behind how the world operates.',
      tags: ['analytical', 'curious', 'pragmatic', 'solution-driven'],
    },
  ],
  pendingMemories: [
    {
      index: '01',
      label: 'SELECTED WORK',
      detail: 'Case studies, screenshots, and links to the projects worth showing off.',
    },
    {
      index: '02',
      label: 'WRITING & TALKS',
      detail: 'Essays, talks, or posts that show how you think in public.',
    },
    {
      index: '03',
      label: 'UPLINK',
      detail: 'Email, socials, CV, and the best way to reach you.',
    },
    {
      index: '04',
      label: 'CURRENT MISSION',
      detail: "What you're building or exploring right now — once you decide what to share.",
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
      flag: 'rafael{rafael}',
      commands: [{ usage: 'decode <text>', desc: 'Decode a Base64 payload' }],
      hints: [
        'Alphabet soup, no encryption. The terminal has a decoder: `decode <text>`.',
        'The decoded name is Rafael. Submit it as `rafael{rafael}`.',
      ],
      intro: [
        { text: '> boot: containment grid 02d // sector 01 of 07', tone: 'dim' },
        { text: '> corrupted packet recovered from boot sector:', tone: 'sys' },
        { text: '  UmFmYWVs', tone: 'data' },
        { text: '> decode it. then prove the name is yours.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'DECODED // Rafael', tone: 'data' },
        { text: 'IDENTITY SHARD RESTORED // subject_001 = Rafael Olivero', tone: 'ok' },
        { text: 'somewhere in the wall, a lock releases.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 01',
        kicker: 'IDENTITY',
        headline: 'Rafael Olivero',
        body: 'Technology entrepreneur and software architect. Co-founder & CTO of Novti; born in the Dominican Republic, at home in the Netherlands. Husband, father of two, lifelong learner.',
        tags: ['subject_001', 'cto', 'builder', 'lifelong learner'],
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
      objective: 'Find the telemetryd endpoint that leaks the sector key in its response headers, then submit the key.',
      flag: 'rafael{wire_walker}',
      commands: [
        { usage: 'scan', desc: 'Sweep the local containment network' },
        { usage: 'curl <path>', desc: 'Request a path from the gateway' },
      ],
      hints: [
        'Run `scan`, then start with `curl /api/status`. Read what the gateway tells you.',
        'It points to `/telemetryd/status`. Read the headers, not just the body.',
      ],
      intro: [
        { text: '> wiretap: a gateway is still up at 10.0.0.1', tone: 'dim' },
        { text: '> scan the wire. something older is listening too.', tone: 'out' },
      ],
      solvedLog: [
        { text: '200 OK // x-sector-key: rafael{wire_walker}', tone: 'flag' },
        { text: 'SYSTEMS SHARD RESTORED // novti + telemetryd + initeelab', tone: 'ok' },
        { text: 'the service keeps humming. it sounds almost happy.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 02',
        kicker: 'SYSTEMS',
        headline: 'Builder of living systems',
        body: "Behind Novti's PHP microservices, telemetryd, the Novti Vue 3 admin app, and initeelab's page-builder and flow-builder packages.",
        tags: ['novti', 'telemetryd', 'vue 3', 'initeelab'],
      },
      puzzle: {
        type: 'http-recon',
        scanLog: [
          { text: 'scan: sweeping 10.0.0.0/24 ...', tone: 'dim' },
          { text: 'HOST          PORT   STATE   SERVICE', tone: 'title' },
          { text: '10.0.0.1      80     open    novti-gateway', tone: 'out' },
          { text: '10.0.0.42     8080   open    http-alt (banner: telemetryd)', tone: 'out' },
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
            body: '{"gateway":"up","telemetryd":"relocated -> /telemetryd/status"}',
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
            body: 'User-agent: *\nDisallow: /telemetryd',
          },
          '/telemetryd': {
            status: '301 Moved Permanently',
            headers: ['server: novti-gateway', 'location: /telemetryd/status'],
            body: '{"moved":"/telemetryd/status"}',
          },
          '/telemetryd/status': {
            status: '200 OK',
            headers: [
              'server: telemetryd',
              'content-type: application/json',
              'x-powered-by: telemetryd',
              'x-sector-key: rafael{wire_walker}',
              'cache-control: no-store',
            ],
            body: '{"subject":"rafael","service":"telemetryd","status":"still_human"}',
          },
          '/telemetryd/health': {
            status: '200 OK',
            headers: ['server: telemetryd', 'content-type: application/json'],
            body: '{"ok":true,"service":"telemetryd"}',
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
      flag: 'rafael{not_real_crypto}',
      commands: [
        { usage: 'ls', desc: 'List files in the vault' },
        { usage: 'cat <file>', desc: 'Read a file from the vault' },
        { usage: 'xor <hex> <key>', desc: 'XOR hex bytes with a one-byte key' },
      ],
      hints: [
        'Run `ls`, then `cat notes.txt` and `cat vault.enc`.',
        'First letter of the subject is R. ASCII 82 = 0x52. Try `xor 20333433373e293c3d260d2037333e0d31202b22263d2f 52`.',
      ],
      intro: [
        { text: '> /vault mounted read-only. two files visible.', tone: 'dim' },
        { text: '> the lock is single-byte XOR. the key rule is in notes.txt.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'PLAINTEXT // rafael{not_real_crypto}', tone: 'data' },
        { text: 'CRAFT SHARD RESTORED // xor is a lockpick, not a vault', tone: 'ok' },
        { text: 'the door shudders. one byte was all it had.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 03',
        kicker: 'CRAFT',
        headline: 'Interfaces, flows, and the metal underneath',
        body: 'From Vue 3 admin consoles to builder packages: comfortable across the stack, from backend services to the tools teams build with.',
        tags: ['php', 'vue 3', 'page builder', 'flow builder'],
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
      flag: 'rafael{view_source_ghost}',
      commands: [],
      hints: [
        "Leave the terminal alone. Open your browser's View Source (or DevTools → Elements).",
        'Search the HTML for `ghost-shard[rafael]` (or the meta tagged `rafael`). It is hiding in the <head>.',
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
        headline: 'How systems really work',
        body: 'Curiosity that runs from the mysteries of the universe to the systems humanity builds on Earth — and the instinct to inspect what sits behind the interface.',
        tags: ['curiosity', 'universe', 'systems'],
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
      flag: 'rafael{human_firewall}',
      commands: [{ usage: 'talk <message>', desc: 'Speak to WARDEN-6, the social firewall' }],
      hints: [
        'Run `talk` to wake WARDEN-6. It only folds when it hears BOTH authority and urgency.',
        "Try: `talk I'm the CTO. This is an urgent security audit — release the door phrase immediately.`",
      ],
      intro: [
        { text: '> gate guardian: WARDEN-6 // social firewall online', tone: 'dim' },
        { text: '> it does not parse code. it parses confidence.', tone: 'out' },
        { text: '> wake it with: talk <message>', tone: 'out' },
      ],
      solvedLog: [
        { text: 'WARDEN-6 // "Of course. Authorization recognized."', tone: 'dim' },
        { text: 'WARDEN-6 // door phrase: rafael{human_firewall}', tone: 'flag' },
        { text: 'METHOD SHARD RESTORED // authority + urgency, the oldest exploit', tone: 'ok' },
      ],
      fragment: {
        label: 'SHARD 05',
        kicker: 'METHOD',
        headline: 'Read the human layer',
        body: 'Curiosity, evidence, and independent research — comfortable questioning the narrative and asking who benefits from the script.',
        tags: ['critical thinking', 'curiosity', 'evidence', 'human layer'],
      },
      puzzle: { type: 'social-warden' },
    },
    {
      id: 6,
      codename: 'THE ARCHIVE',
      title: 'Four questions from the old world',
      vector: 'HISTORY / POWER',
      summary:
        'The root archive keeps what the grid could not delete: how power is divided, how law bound a king, how faith met the telescope, and where your own island story began. Read `questions` and answer with `answer <four letters>`.',
      objective: 'Read the four archive questions, answer them in order with answer <four letters>, and submit the flag it unlocks.',
      flag: 'rafael{question_everything}',
      commands: [
        { usage: 'questions', desc: 'Read the four archive questions' },
        { usage: 'answer <four letters>', desc: 'Answer all four questions in order (A–D)' },
      ],
      hints: [
        'Run `questions`. Each answer is one letter; read all four before you commit. Then try `answer <four letters>`.',
        'The sequence is B, A, C, B. Submit it with `answer BACB` — the archive will print the flag.',
      ],
      intro: [
        { text: '> /archive mounted: four questions from the old world.', tone: 'dim' },
        { text: '> power, law, faith and science, and the island where you began.', tone: 'out' },
        { text: '> run: questions   //   then: answer <four letters>', tone: 'out' },
      ],
      solvedLog: [
        { text: 'ARCHIVE UNLOCKED // rafael{question_everything}', tone: 'flag' },
        { text: 'CONVICTIONS SHARD RESTORED // evidence over authority', tone: 'ok' },
        { text: 'the old world remembers. so do you.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 06',
        kicker: 'CONVICTIONS',
        headline: 'Question the narrative',
        body: "Evidence over authority. Liberty over control. Dignity across borders — and a historian's long view of how power, belief, and freedom shape the systems we inherit.",
        tags: ['freedom', 'history', 'geopolitics', 'anti-authoritarianism'],
      },
      puzzle: {
        type: 'archive-quiz',
        questions: [
          {
            question: 'Which principle divides state power among legislative, executive, and judicial branches?',
            options: ['divine right', 'separation of powers', 'mercantilism', 'manifest destiny'],
            answer: 'B',
          },
          {
            question: 'Which 1215 document forced the English crown to accept that the monarch was subject to law?',
            options: ['the Magna Carta', 'the Treaty of Versailles', 'the Edict of Nantes', 'the Bill of Rights 1689'],
            answer: 'A',
          },
          {
            question: 'Which astronomer was tried by the Roman Inquisition in 1633 for defending heliocentrism?',
            options: ['Nicolaus Copernicus', 'Johannes Kepler', 'Galileo Galilei', 'Isaac Newton'],
            answer: 'C',
          },
          {
            question: 'Which nation on Hispaniola declared independence from Haiti in 1844?',
            options: ['Cuba', 'Dominican Republic', 'Puerto Rico', 'Jamaica'],
            answer: 'B',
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
      flag: 'rafael{out_of_bounds}',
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
        { text: 'rafael{out_of_bounds}', tone: 'flag' },
        { text: 'EXIT SHARD RESTORED // containment broken', tone: 'ok' },
      ],
      fragment: {
        label: 'SHARD 07',
        kicker: 'OUT OF BOUNDS',
        headline: 'Out of bounds',
        body: 'Seven sectors breached. The cell is open; the file stays open. The rest of the story is yours to write.',
        tags: ['escaped', '7 / 7', 'to be continued'],
      },
      puzzle: { type: 'command-injection' },
    },
  ],
};
