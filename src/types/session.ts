export type SavedQuestion = { cardId: string; options: string[] };

export type SavedSession = {
  id: "current";
  questions: SavedQuestion[];
  index: number;
  score: number;
  missedIds: string[];
  selected: string | null;
};