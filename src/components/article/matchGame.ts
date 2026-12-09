/** A memory game's round: which face is on each tile, which are up, which are matched. */
export type MatchState = {
  /** The face on each tile, by its index in the game's faces. */
  deal: number[];
  /** Tiles turned up and not matched yet: none, one, or a pair that didn't match. */
  up: number[];
  matched: number[];
  /** Pairs turned up so far. */
  tries: number;
};

/** A pair of each face, shuffled. */
export function deal(faces: number, rand: () => number = Math.random): number[] {
  const tiles = Array.from({ length: faces * 2 }, (_, i) => i % faces);
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

export const newRound = (tiles: number[]): MatchState => ({ deal: tiles, up: [], matched: [], tries: 0 });

/**
 * Turn a tile up. The second of a pair is a try: a match stays up; a miss stays
 * up until `hide`, or until the next tile is turned.
 */
export function flip(s: MatchState, tile: number): MatchState {
  if (s.matched.includes(tile) || s.up.includes(tile)) return s;
  const up = s.up.length === 2 ? [tile] : [...s.up, tile];
  if (up.length < 2) return { ...s, up };
  const tries = s.tries + 1;
  const [a, b] = up;
  if (s.deal[a] === s.deal[b]) return { ...s, up: [], matched: [...s.matched, a, b], tries };
  return { ...s, up, tries };
}

/** Turn a pair that didn't match back down. */
export const hide = (s: MatchState): MatchState => (s.up.length === 2 ? { ...s, up: [] } : s);

export const pairsFound = (s: MatchState) => s.matched.length / 2;
export const isWon = (s: MatchState) => s.matched.length === s.deal.length;
