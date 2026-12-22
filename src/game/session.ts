import type { Card } from "../types/card";
import type { SavedSession } from "../types/session";
import type { Question } from "./round";

export type RoundState = {
  round: Question[];
  index: number;
  score: number;
  missed: Card[];
  selected: string | null;
};

export function toSavedSession(state: RoundState): SavedSession {
  return {
    id: "current",
    questions: state.round.map((q) => ({
      cardId: q.card.id,
      options: q.options,
    })),
    index: state.index,
    score: state.score,
    missedIds: state.missed.map((card) => card.id),
    selected: state.selected,
  };
}

export function restoreRound(
  saved: SavedSession | null,
  deck: Card[],
): RoundState | null {
  if (!saved) return null;
  const byId = new Map(deck.map((card) => [card.id, card]));

  const round: Question[] = [];
  for (const q of saved.questions) {
    const card = byId.get(q.cardId);
    if (!card || !q.options.includes(card.full)) return null;
    round.push({ card, options: q.options });
  }

  if (round.length === 0 || saved.index < 0 || saved.index >= round.length) {
    return null;
  }
  const current = round[saved.index];
  if (saved.selected !== null && !current.options.includes(saved.selected)) {
    return null;
  }

  const missed = saved.missedIds
    .map((id) => byId.get(id))
    .filter((card): card is Card => card !== undefined);

  return {
    round,
    index: saved.index,
    score: saved.score,
    missed,
    selected: saved.selected,
  };
}