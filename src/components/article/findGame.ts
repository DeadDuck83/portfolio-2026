import type { Box, FindGame } from '../../data/articles/types';

/** How many copies of an item make it found: the game's goal, or every copy where there are fewer. */
export const needed = (game: FindGame, item: number) => Math.min(game.goal, game.items[item].copies.length);

/** Every find the game asks for. */
export const totalNeeded = (game: FindGame) => game.items.reduce((n, _, i) => n + needed(game, i), 0);

/** A found copy: "item:copy". */
export const spotKey = (item: number, copy: number) => `${item}:${copy}`;

/** Finds that count: per item, no more than it needs. */
export function counted(game: FindGame, found: ReadonlySet<string>) {
  return game.items.map((item, i) => Math.min(needed(game, i), item.copies.filter((_, j) => found.has(spotKey(i, j))).length));
}

// a tap needn't land on the drawing's lines: each copy's area grows by PAD, to at least MIN across
const PAD = 24;
const MIN = 120;

/** The area that counts as a click on a copy. */
export function hitBox([x0, y0, x1, y1]: Box): Box {
  const grow = (a: number, b: number) => {
    const extra = Math.max(PAD, (MIN - (b - a)) / 2);
    return [a - extra, b + extra] as const;
  };
  const [l, r] = grow(x0, x1);
  const [t, b] = grow(y0, y1);
  return [l, t, r, b];
}

/** The copy a click at (x, y), in the picture's pixels, lands on; the nearest one where areas overlap. */
export function hit(game: FindGame, x: number, y: number): { item: number; copy: number } | null {
  let best: { item: number; copy: number } | null = null;
  let bestD = Infinity;
  for (const [i, item] of game.items.entries()) {
    for (const [j, box] of item.copies.entries()) {
      const [l, t, r, b] = hitBox(box);
      if (x < l || x > r || y < t || y > b) continue;
      const d = Math.hypot(x - (box[0] + box[2]) / 2, y - (box[1] + box[3]) / 2);
      if (d < bestD) {
        bestD = d;
        best = { item: i, copy: j };
      }
    }
  }
  return best;
}
