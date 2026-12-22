export type CardProgress = {
  cardId: string;
  box: number;       // 1 to 5
  seen: number;
  correct: number;
  lastSeen: number;  // timestamp in ms
};