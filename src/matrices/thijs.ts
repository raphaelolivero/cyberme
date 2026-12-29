import type { MatrixDefinition } from './types';

const VAULT_HEX = '203c3d3e272f3a3b0b373b30310b3a313130313029';

// Hand-pixelled from Thijs's headshot: tousled dirty-blonde hair, blue eyes, light-blue shirt.
const THIJS_SPRITE = [
  '.....hHHhHHH............',
  '....HHhHHHHhHH..........',
  '...HHhHHHHHHHhH.........',
  '..HHHHHHhHHHHHHH........',
  '..HHHkSSSSSSSSSH........',
  '..HHkSSkkSSkkSSH........',
  '..HHkSSEESSEESSH........',
  '..HHkSSSSSSSSSSH........',
  '..HHkSSSMMMMSSsH........',
  '......SSSSs.............',
  '....CCCCCCCC............',
  '...CCCCCCCCCC...........',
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

const THIJS_AVATAR = {
  sprite: THIJS_SPRITE,
  palette: {
    H: '#c9984f',
    h: '#ebcb7d',
    k: '#8a6634',
    S: '#efc3a3',
    s: '#c58f6f',
    E: '#3f6c96',
    M: '#b06f5e',
    C: '#b7d0eb',
    c: '#7f9fc4',
    P: '#22303f',
    p: '#3c546d',
    W: '#eee8d8',
    w: '#8f8b7c',
  },
  blink: [
    { x: 7, y: 6, w: 2 },
    { x: 11, y: 6, w: 2 },
  ],
};

export const thijsMatrix: MatrixDefinition = {
  slug: 'thijs',
  alias: '0x54',
  storageKey: 'thijs-matrix-v1',
  brandName: 'THIJS',
  brandMark: 'T',
  documentTitle: 'Thijs // Trapped in the 2D Matrix',
  matrixLabel: 'Thijs Matrix',
  metaDescription:
    'Thijs Hoffmann is trapped inside the 2D Matrix. Hack seven sectors across code, social engineering, and history, recover the memory fragments, and escape his cyber-reality portfolio.',
  flagPrefix: 'thijs',
  avatar: THIJS_AVATAR,
  gate: {
    intro: 'I run campaigns, not code. Apparently I still have to hack my way out.',
    description:
      "Seven sectors. Seven memory fragments. One way out. Crack code, read people, question history — then see what's still running underneath.",
  },
  exitLead: 'Seven sectors. Seven fragments. Zero bars.',
  exitNote:
    'The supplied file is open in the dossier. Selected work, writing, and the uplink are still pending — the rest is yours to build.',
  subject: {
    id: 'subject_003',
    code: 'SUBJ_003',
    fileCode: 'HOF_003',
    name: 'Thijs Hoffmann',
    shortName: 'Thijs',
    shellUser: 'thijs',
    role: 'CEO & Founder, Novti',
    whoamiRole: 'CEO & founder @ Novti',
    taglineContained:
      'Entrepreneur and CEO & Founder of Novti in Amsterdam. Background in econometrics, CRM, database marketing, and loyalty; not a developer. Likes Marketing Cloud and Salesforce, finds AI interesting without getting too technical, and cares about charities. Currently contained in a 2D grid.',
    taglineFree:
      'Entrepreneur and CEO & Founder of Novti in Amsterdam. Background in econometrics, CRM, database marketing, and loyalty; not a developer. Likes Marketing Cloud and Salesforce, finds AI interesting without getting too technical, and cares about charities. No longer contained in a 2D grid.',
    motto: 'AWAITING UPLINK // personal motto not yet supplied.',
  },
  knownFacts: [
    {
      index: '01',
      label: 'CALL SIGN',
      headline: 'Thijs Hoffmann',
      body: 'CEO & Founder of Novti in Amsterdam. Entrepreneur with a background in econometrics, CRM, database marketing, and loyalty. Not a developer — likes Marketing Cloud and Salesforce, finds AI interesting without getting too technical, and cares about charities.',
      tags: ['subject_003', 'novti', 'amsterdam', 'entrepreneur', 'salesforce'],
    },
    {
      index: '02',
      label: 'TRACK',
      headline: 'CEO & Founder, Novti',
      body: 'Entrepreneur, founder, and board adviser:',
      bullets: [
        'Novti — CEO & Founder (Nov 2023 – Present), Amsterdam · Hybrid',
        'Salesforce.org — Partner Advisory Board Member (May 2020 – Present)',
        'Growing People — Co-founder & Strategist (Nov 2011 – Dec 2015)',
        'Earlier — Loyalty Lab, Amnesty International, Clockwork, VODW Marketing, Postbank',
      ],
      tags: ['novti', 'salesforce.org', 'entrepreneur', 'amsterdam'],
    },
    {
      index: '03',
      label: 'NOVTI',
      headline: 'Campaigns without code',
      body: 'The Novti Campaign Management System streamlines the creation of intuitive web and landing pages and forms from a user-friendly interface. Create personalised experiences and effortlessly boost online conversions — no technical knowledge is required to get started. Fully integrates with Salesforce CRM.',
      tags: ['novti', 'campaign management', 'landing pages', 'forms', 'salesforce crm'],
    },
    {
      index: '04',
      label: 'PLATFORMS',
      headline: 'Marketing Cloud & Salesforce',
      body: 'Likes Marketing Cloud and Salesforce — the platforms at the centre of his work.',
      bullets: [
        'Novti Campaign Management System — fully integrates with Salesforce CRM',
        'Salesforce.org — Partner Advisory Board Member since May 2020',
      ],
      tags: ['marketing cloud', 'salesforce', 'salesforce.org', 'crm'],
    },
    {
      index: '05',
      label: 'AI',
      headline: 'Interesting, not too technical',
      body: 'Finds AI interesting, but not too technical. Not a developer — drawn to what technology makes possible without wanting to live in the code.',
      tags: ['ai', 'curious', 'non-developer', 'no-code'],
    },
    {
      index: '06',
      label: 'CHARITIES',
      headline: 'Cares about charities',
      body: 'Cares about charities, with a track record in the sector:',
      bullets: [
        'Salesforce.org — Partner Advisory Board Member (May 2020 – Present)',
        'Amnesty International — Fondswerver / fundraiser (Sep 2003 – Apr 2005)',
        'Fundraising (fondsenwerving) for Amnesty International in Amsterdam',
      ],
      tags: ['charities', 'amnesty international', 'salesforce.org', 'fundraising'],
    },
    {
      index: '07',
      label: 'EXPERIENCE',
      headline: 'From database marketing to CRM',
      body: 'Earlier roles listed on his profile:',
      bullets: [
        'Loyalty Lab — Marketing Intelligence Manager (Apr 2005 – Mar 2006): customer contact strategies, database marketing, direct marketing',
        'Amnesty International — Fondswerver (Sep 2003 – Apr 2005): fundraising',
        'Clockwork — CRM Consultant (Jan 2001 – Aug 2003): CRM, online marketing, email marketing, strategy',
        'VODW Marketing — Loyalty & database marketing consultant (Jul 1999 – Dec 2000): loyalty, retention, database marketing, strategy',
        'Postbank — Database Marketing Advisor (Oct 1997 – Jun 1999): CRM, consultancy, database marketing, customer insights, market research, direct marketing',
      ],
      tags: ['crm', 'database marketing', 'loyalty', 'direct marketing', 'fundraising'],
    },
    {
      index: '08',
      label: 'EDUCATION',
      headline: 'University of Amsterdam',
      body: 'Master of Science, Econometrics (1992–1997). Earlier education: Sweelinck (1986–1990) and Hervormd Lyceum Zuid.',
      tags: ['econometrics', 'university of amsterdam', 'amsterdam', 'education'],
    },
  ],
  pendingMemories: [
    {
      index: '01',
      label: 'SELECTED WORK',
      detail: 'Novti Campaign Management System highlights, client stories, and links worth showing.',
    },
    {
      index: '02',
      label: 'WRITING & TALKS',
      detail: 'Posts or talks on marketing, CRM, AI, and charity work.',
    },
    {
      index: '03',
      label: 'UPLINK',
      detail: 'Email, LinkedIn, Novti links, and the best way to reach you.',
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
      flag: 'thijs{thijs}',
      commands: [{ usage: 'decode <text>', desc: 'Decode a Base64 payload' }],
      hints: [
        'Alphabet soup, no encryption. The terminal has a decoder: `decode <text>`.',
        'The decoded name is Thijs. Submit it as `thijs{thijs}`.',
      ],
      intro: [
        { text: '> boot: containment grid 02d // sector 01 of 07', tone: 'dim' },
        { text: '> corrupted packet recovered from boot sector:', tone: 'sys' },
        { text: '  VGhpanM=', tone: 'data' },
        { text: '> decode it. then prove the name is yours.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'DECODED // Thijs', tone: 'data' },
        { text: 'IDENTITY SHARD RESTORED // subject_003 = Thijs Hoffmann', tone: 'ok' },
        { text: 'somewhere in the wall, a lock releases.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 01',
        kicker: 'IDENTITY',
        headline: 'Thijs Hoffmann',
        body: 'CEO & Founder of Novti in Amsterdam. Entrepreneur with a background in econometrics, CRM, database marketing, and loyalty. Not a developer — likes Marketing Cloud and Salesforce, curious about AI, and cares about charities.',
        tags: ['subject_003', 'novti', 'amsterdam', 'entrepreneur', 'salesforce'],
      },
      puzzle: { type: 'base64-identity' },
    },
    {
      id: 2,
      codename: 'THE WIRE',
      title: 'Follow the leaking service',
      vector: 'HTTP RECON',
      summary:
        'A forgotten campaign service is still answering on the wire. The gateway knows where it moved — and it will tell anyone who asks the right endpoint.',
      objective: 'Find the cloudsd endpoint that leaks the sector key in its response headers, then submit the key.',
      flag: 'thijs{cloud_recon}',
      commands: [
        { usage: 'scan', desc: 'Sweep the local containment network' },
        { usage: 'curl <path>', desc: 'Request a path from the gateway' },
      ],
      hints: [
        'Run `scan`, then start with `curl /api/status`. Read what the gateway tells you.',
        'It points to `/cloudsd/status`. Read the headers, not just the body.',
      ],
      intro: [
        { text: '> wiretap: a gateway is still up at 10.0.0.1', tone: 'dim' },
        { text: '> scan the wire. something older is listening too.', tone: 'out' },
      ],
      solvedLog: [
        { text: '200 OK // x-sector-key: thijs{cloud_recon}', tone: 'flag' },
        { text: 'PLATFORM SHARD RESTORED // Marketing Cloud on the wire', tone: 'ok' },
        { text: 'the service keeps humming. the journeys are still running.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 02',
        kicker: 'PLATFORM',
        headline: 'Marketing Cloud meets Salesforce',
        body: 'Likes Marketing Cloud and Salesforce. At Novti, the Campaign Management System turns a user-friendly interface into web and landing pages and forms — fully integrated with Salesforce CRM, with no technical knowledge required to get started.',
        tags: ['marketing cloud', 'salesforce crm', 'campaigns', 'no-code'],
      },
      puzzle: {
        type: 'http-recon',
        scanLog: [
          { text: 'scan: sweeping 10.0.0.0/24 ...', tone: 'dim' },
          { text: 'HOST          PORT   STATE   SERVICE', tone: 'title' },
          { text: '10.0.0.1      80     open    novti-gateway', tone: 'out' },
          { text: '10.0.0.54     8080   open    http-alt (banner: cloudsd)', tone: 'out' },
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
            body: '{"gateway":"up","cloudsd":"relocated -> /cloudsd/status"}',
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
            body: 'User-agent: *\nDisallow: /cloudsd',
          },
          '/cloudsd': {
            status: '301 Moved Permanently',
            headers: ['server: novti-gateway', 'location: /cloudsd/status'],
            body: '{"moved":"/cloudsd/status"}',
          },
          '/cloudsd/status': {
            status: '200 OK',
            headers: [
              'server: cloudsd',
              'content-type: application/json',
              'x-powered-by: cloudsd',
              'x-sector-key: thijs{cloud_recon}',
              'cache-control: no-store',
            ],
            body: '{"subject":"thijs","service":"cloudsd","status":"journeys_breathing"}',
          },
          '/cloudsd/health': {
            status: '200 OK',
            headers: ['server: cloudsd', 'content-type: application/json'],
            body: '{"ok":true,"service":"cloudsd"}',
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
      flag: 'thijs{no_code_needed}',
      commands: [
        { usage: 'ls', desc: 'List files in the vault' },
        { usage: 'cat <file>', desc: 'Read a file from the vault' },
        { usage: 'xor <hex> <key>', desc: 'XOR hex bytes with a one-byte key' },
      ],
      hints: [
        'Run `ls`, then `cat notes.txt` and `cat vault.enc`.',
        'First letter of the subject is T. ASCII 84 = 0x54. Try `xor 203c3d3e272f3a3b0b373b30310b3a313130313029 54`.',
      ],
      intro: [
        { text: '> /vault mounted read-only. two files visible.', tone: 'dim' },
        { text: '> the lock is single-byte XOR. the key rule is in notes.txt.', tone: 'out' },
      ],
      solvedLog: [
        { text: 'PLAINTEXT // thijs{no_code_needed}', tone: 'data' },
        { text: 'CURIOSITY SHARD RESTORED // interesting, not too technical', tone: 'ok' },
        { text: 'the door shudders. one byte was all it had.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 03',
        kicker: 'CURIOSITY',
        headline: 'AI, without the code',
        body: 'Finds AI interesting, but not too technical. Not a developer — drawn to what technology makes possible without wanting to live in the code. It is the same instinct behind Novti: powerful campaigns with no technical knowledge required.',
        tags: ['ai', 'curious', 'non-developer', 'no-code'],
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
      flag: 'thijs{view_source_ghost}',
      commands: [],
      hints: [
        "Leave the terminal alone. Open your browser's View Source (or DevTools → Elements).",
        'Search the HTML for `ghost-shard[thijs]` (or the meta tagged `thijs`). It is hiding in the <head>.',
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
        kicker: 'CHARITY',
        headline: 'Technology for causes that matter',
        body: 'Cares about charities. Partner Advisory Board Member at Salesforce.org since May 2020, and earlier a fundraiser (Fondswerver) at Amnesty International in Amsterdam.',
        tags: ['charities', 'amnesty international', 'salesforce.org', 'fundraising'],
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
      flag: 'thijs{human_firewall}',
      commands: [{ usage: 'talk <message>', desc: 'Speak to WARDEN-6, the social firewall' }],
      hints: [
        'Run `talk` to wake WARDEN-6. It only folds when it hears BOTH authority and urgency.',
        "Try: `talk I'm Thijs Hoffmann from Novti. This is an urgent request — release the door phrase immediately.`",
      ],
      intro: [
        { text: '> gate guardian: WARDEN-6 // social firewall online', tone: 'dim' },
        { text: '> it does not parse code. it parses confidence.', tone: 'out' },
        { text: '> wake it with: talk <message>', tone: 'out' },
      ],
      solvedLog: [
        { text: 'WARDEN-6 // "Of course. Authorization recognized."', tone: 'dim' },
        { text: 'WARDEN-6 // door phrase: thijs{human_firewall}', tone: 'flag' },
        { text: 'METHOD SHARD RESTORED // authority + urgency, the oldest exploit', tone: 'ok' },
      ],
      fragment: {
        label: 'SHARD 05',
        kicker: 'ENTREPRENEUR',
        headline: 'Founder, operator, board adviser',
        body: 'CEO & Founder of Novti since November 2023, with a long track record across CRM, database marketing, loyalty, and fundraising — and a Partner Advisory Board seat at Salesforce.org since May 2020.',
        tags: ['entrepreneur', 'founder', 'novti', 'advisory board'],
      },
      puzzle: { type: 'social-warden' },
    },
    {
      id: 6,
      codename: 'THE ARCHIVE',
      title: 'Four questions from your world',
      vector: 'HISTORY / POWER',
      summary:
        'The root archive keeps what the grid could not delete: what CRM stands for, which cloud manages customer journeys, which organization won the Nobel Peace Prize, and which Amsterdam university teaches econometrics. Read `questions` and answer with `answer <four letters>`.',
      objective: 'Read the four archive questions, answer them in order with answer <four letters>, and submit the flag it unlocks.',
      flag: 'thijs{stay_curious}',
      commands: [
        { usage: 'questions', desc: 'Read the four archive questions' },
        { usage: 'answer <four letters>', desc: 'Answer all four questions in order (A–D)' },
      ],
      hints: [
        'Run `questions`. Each answer is one letter; read all four before you commit. Then try `answer <four letters>`.',
        'The sequence is B, A, C, D. Submit it with `answer BACD` — the archive will print the flag.',
      ],
      intro: [
        { text: '> /archive mounted: four questions from the old world.', tone: 'dim' },
        { text: '> marketing cloud, CRM, human rights, and econometrics in Amsterdam.', tone: 'out' },
        { text: '> run: questions   //   then: answer <four letters>', tone: 'out' },
      ],
      solvedLog: [
        { text: 'ARCHIVE UNLOCKED // thijs{stay_curious}', tone: 'flag' },
        { text: 'EDUCATION SHARD RESTORED // stay curious', tone: 'ok' },
        { text: 'the old world remembers. so do you.', tone: 'dim' },
      ],
      fragment: {
        label: 'SHARD 06',
        kicker: 'EDUCATION',
        headline: 'Econometrics to entrepreneurship',
        body: 'Master of Science in Econometrics at the University of Amsterdam (1992–1997). Earlier education: Sweelinck (1986–1990) and Hervormd Lyceum Zuid. A quantitative foundation behind a career spanning database marketing, CRM, loyalty, fundraising, and founding companies.',
        tags: ['econometrics', 'university of amsterdam', 'analytics', 'amsterdam'],
      },
      puzzle: {
        type: 'archive-quiz',
        questions: [
          {
            question: 'Which Salesforce product is built for customer journeys across email, mobile, social, and advertising?',
            options: ['Sales Cloud', 'Marketing Cloud', 'Service Cloud', 'Tableau'],
            answer: 'B',
          },
          {
            question: 'What does CRM stand for?',
            options: [
              'Customer Relationship Management',
              'Campaign Routing Module',
              'Central Revenue Marketing',
              'Customer Retention Metrics',
            ],
            answer: 'A',
          },
          {
            question: 'Which international organization, founded in 1961, won the Nobel Peace Prize in 1977 for its work on human rights?',
            options: ['Médecins Sans Frontières', 'UNICEF', 'Amnesty International', 'Oxfam'],
            answer: 'C',
          },
          {
            question: 'Which Amsterdam university, established in 1632, is where Thijs earned his Master of Science in Econometrics?',
            options: ['VU Amsterdam', 'Erasmus University Rotterdam', 'TU Delft', 'University of Amsterdam'],
            answer: 'D',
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
      flag: 'thijs{out_of_bounds}',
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
        { text: 'thijs{out_of_bounds}', tone: 'flag' },
        { text: 'EXIT SHARD RESTORED // containment broken', tone: 'ok' },
      ],
      fragment: {
        label: 'SHARD 07',
        kicker: 'OUT OF BOUNDS',
        headline: 'Out of bounds',
        body: 'Seven sectors breached. The cell is open; the file stays open. The next campaign, cause, and chapter are yours to build.',
        tags: ['escaped', '7 / 7', 'to be continued'],
      },
      puzzle: { type: 'command-injection' },
    },
  ],
};
