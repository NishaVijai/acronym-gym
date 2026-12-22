export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Picks `count` different items at random, favoring higher weights.
export function pickWeighted<T>(
  items: T[],
  weightOf: (item: T) => number,
  count: number,
): T[] {
  const pool = [...items];
  const picked: T[] = [];

  while (picked.length < count && pool.length > 0) {
    const total = pool.reduce((sum, item) => sum + weightOf(item), 0);
    let roll = Math.random() * total;
    let chosen = pool.length - 1;

    for (let i = 0; i < pool.length; i++) {
      roll -= weightOf(pool[i]);
      if (roll < 0) {
        chosen = i;
        break;
      }
    }

    picked.push(pool[chosen]);
    pool.splice(chosen, 1);
  }

  return picked;
}