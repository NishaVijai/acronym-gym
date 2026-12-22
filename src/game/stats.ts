import { deck } from "../data/deck";
import { loadBestPercent, loadProgress } from "../storage/progress";
import { MAX_BOX } from "./leitner";

export type Stats = {
  seen: number;
  mastered: number;
  total: number;
  bestPercent: number | null;
};

export async function loadStats(): Promise<Stats> {
  const [progress, bestPercent] = await Promise.all([
    loadProgress(),
    loadBestPercent(),
  ]);
  const deckIds = new Set(deck.map((card) => card.id));

  let seen = 0;
  let mastered = 0;
  for (const [id, row] of progress) {
    if (!deckIds.has(id)) continue; // ignore cards removed from the deck
    seen++;
    if (row.box >= MAX_BOX) mastered++;
  }

  return { seen, mastered, total: deck.length, bestPercent };
}