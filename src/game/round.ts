import type { Card } from "../types/card";
import type { CardProgress } from "../types/progress";
import { weightFor } from "./leitner";
import { pickWeighted, shuffle } from "./random";

export type Question = { card: Card; options: string[] };

export function buildQuestion(card: Card, deck: Card[]): Question {
  const others = deck.filter((c) => c.id !== card.id);
  const sameCategory = shuffle(others.filter((c) => c.category === card.category));
  const rest = shuffle(others.filter((c) => c.category !== card.category));
  const distractors = [...sameCategory, ...rest].slice(0, 3).map((c) => c.full);
  return { card, options: shuffle([card.full, ...distractors]) };
}

export function buildRound(
  deck: Card[],
  size: number,
  progress: Map<string, CardProgress>,
): Question[] {
  const picked = pickWeighted(deck, (card) => weightFor(progress.get(card.id)), size);
  return picked.map((card) => buildQuestion(card, deck));
}