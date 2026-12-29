import type { Sector } from '../game/types';

export interface DossierFact {
  index: string;
  label: string;
  headline: string;
  body?: string;
  bullets?: string[];
  tags?: string[];
}

export interface PendingMemory {
  index: string;
  label: string;
  detail: string;
}

export interface MatrixSubject {
  id: string;
  code: string;
  fileCode: string;
  name: string;
  shortName: string;
  shellUser: string;
  role: string;
  whoamiRole: string;
  taglineContained: string;
  taglineFree: string;
  motto: string;
}

export interface MatrixGateCopy {
  intro: string;
  description: string;
}

export interface AvatarStyle {
  sprite?: readonly string[];
  palette?: Record<string, string>;
  blink?: { x: number; y: number; w: number }[];
}

export interface MatrixDefinition {
  slug: string;
  alias: string;
  storageKey: string;
  brandName: string;
  brandMark: string;
  documentTitle: string;
  matrixLabel: string;
  metaDescription: string;
  flagPrefix: string;
  gate: MatrixGateCopy;
  exitLead: string;
  exitNote: string;
  subject: MatrixSubject;
  knownFacts: DossierFact[];
  pendingMemories: PendingMemory[];
  sectors: Sector[];
  avatar?: AvatarStyle;
}
