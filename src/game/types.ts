export type Tone =
  | 'sys'
  | 'dim'
  | 'out'
  | 'ok'
  | 'warn'
  | 'err'
  | 'input'
  | 'data'
  | 'flag'
  | 'title';

export interface LogLine {
  text: string;
  tone?: Tone;
}

export interface CommandSpec {
  usage: string;
  desc: string;
}

export interface Fragment {
  label: string;
  kicker: string;
  headline: string;
  body: string;
  tags: string[];
}

export interface HttpRoute {
  status: string;
  headers: string[];
  body?: string;
}

export interface ArchiveQuestion {
  question: string;
  options: [string, string, string, string];
  answer: string;
}

export type Puzzle =
  | { type: 'base64-identity' }
  | { type: 'http-recon'; routes: Record<string, HttpRoute>; scanLog: LogLine[] }
  | { type: 'xor-vault'; files: Record<string, string> }
  | { type: 'source-inspection' }
  | { type: 'social-warden' }
  | { type: 'archive-quiz'; questions: ArchiveQuestion[] }
  | { type: 'command-injection' };

export interface Sector {
  id: number;
  codename: string;
  title: string;
  vector: string;
  summary: string;
  objective: string;
  flag: string;
  commands: CommandSpec[];
  hints: [string, string];
  intro: LogLine[];
  solvedLog: LogLine[];
  fragment: Fragment;
  puzzle: Puzzle;
}

export interface CommandResult {
  handled: boolean;
  lines: LogLine[];
  clear?: boolean;
}
