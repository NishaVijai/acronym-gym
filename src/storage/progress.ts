import { nextBox } from "../game/leitner";
import type { CardProgress } from "../types/progress";
import { db } from "./db";

const BEST_KEY = "bestPercent";

export async function loadProgress(): Promise<Map<string, CardProgress>> {
  try {
    const rows = await db.progress.toArray();
    return new Map(rows.map((row) => [row.cardId, row]));
  } catch (error) {
    console.warn("Could not load progress", error);
    return new Map();
  }
}

export async function saveAnswer(cardId: string, correct: boolean): Promise<void> {
  try {
    await db.transaction("rw", db.progress, async () => {
      const existing = await db.progress.get(cardId);
      await db.progress.put({
        cardId,
        box: nextBox(existing?.box ?? 1, correct),
        seen: (existing?.seen ?? 0) + 1,
        correct: (existing?.correct ?? 0) + (correct ? 1 : 0),
        lastSeen: Date.now(),
      });
    });
  } catch (error) {
    console.warn("Could not save answer", error);
  }
}

export async function loadBestPercent(): Promise<number | null> {
  try {
    const row = await db.meta.get(BEST_KEY);
    return row?.value ?? null;
  } catch (error) {
    console.warn("Could not load best score", error);
    return null;
  }
}

export async function saveBestPercent(
  percent: number,
): Promise<{ best: number; isNewBest: boolean }> {
  try {
    const previous = await loadBestPercent();
    if (previous === null || percent > previous) {
      await db.meta.put({ key: BEST_KEY, value: percent });
      return { best: percent, isNewBest: previous !== null };
    }
    return { best: previous, isNewBest: false };
  } catch (error) {
    console.warn("Could not save best score", error);
    return { best: percent, isNewBest: false };
  }
}

export async function resetProgress(): Promise<void> {
  try {
    await db.transaction("rw", db.progress, db.meta, async () => {
      await db.progress.clear();
      await db.meta.clear();
    });
  } catch (error) {
    console.warn("Could not reset progress", error);
  }
}