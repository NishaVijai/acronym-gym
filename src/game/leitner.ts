import type { CardProgress } from "../types/progress";

export const MAX_BOX = 5;

// A higher weight means the card is more likely to be picked for a round.
const BOX_WEIGHTS: Record<number, number> = { 1: 8, 2: 5, 3: 3, 4: 2, 5: 1 };
const UNSEEN_WEIGHT = 6;

export function nextBox(current: number, correct: boolean): number {
  return correct ? Math.min(current + 1, MAX_BOX) : 1;
}

export function weightFor(progress: CardProgress | undefined): number {
  if (!progress) return UNSEEN_WEIGHT;
  return BOX_WEIGHTS[progress.box] ?? UNSEEN_WEIGHT;
}