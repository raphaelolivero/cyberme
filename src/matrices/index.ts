import type { MatrixDefinition } from './types';
import { rafaelMatrix } from './rafael';
import { peterMatrix } from './peter';
import { thijsMatrix } from './thijs';

export const matrixList: MatrixDefinition[] = [rafaelMatrix, peterMatrix, thijsMatrix];

export const matrices: Record<string, MatrixDefinition> = Object.fromEntries(
  matrixList.map((matrix) => [matrix.slug, matrix]),
);

export const DEFAULT_ACCESS_ALIAS = matrixList[0].alias;

export function findMatrixByAlias(raw: string | undefined): MatrixDefinition | null {
  const normalized = (raw ?? '').trim().toLowerCase();
  if (!normalized) return null;
  return matrixList.find((matrix) => matrix.alias.toLowerCase() === normalized) ?? null;
}

export function getMatrixBySlug(slug: string): MatrixDefinition {
  return matrices[slug] ?? matrixList[0];
}
