import type { Card } from "../types/card";

export type Question = { card: Card; options: string[] };

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuestion(card: Card, deck: Card[]): Question {
  const others = deck.filter((c) => c.id !== card.id);
  const sameCategory = shuffle(others.filter((c) => c.category === card.category));
  const rest = shuffle(others.filter((c) => c.category !== card.category));
  const distractors = [...sameCategory, ...rest].slice(0, 3).map((c) => c.full);
  return { card, options: shuffle([card.full, ...distractors]) };
}

export function buildRound(deck: Card[], size: number): Question[] {
  return shuffle(deck)
    .slice(0, size)
    .map((card) => buildQuestion(card, deck));
}