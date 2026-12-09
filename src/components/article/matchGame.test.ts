import { describe, expect, it } from 'vitest';
import { componentMatchGame as game } from '../../data/articles/some-assembly-required/match-game';
import { deal, flip, hide, isWon, newRound, pairsFound } from './matchGame';

const fixed = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5];

describe('the match game', () => {
  it('deals a pair of each face', () => {
    const tiles = deal(6);
    expect(tiles).toHaveLength(12);
    expect([...tiles].sort()).toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  });

  it('keeps a match up and counts the try', () => {
    const s = flip(flip(newRound(fixed), 0), 6);
    expect(s).toMatchObject({ up: [], matched: [0, 6], tries: 1 });
    expect(pairsFound(s)).toBe(1);
  });

  it('leaves a miss up until it is hidden or the next tile is turned', () => {
    const miss = flip(flip(newRound(fixed), 0), 1);
    expect(miss).toMatchObject({ up: [0, 1], matched: [], tries: 1 });
    expect(hide(miss).up).toEqual([]);
    expect(flip(miss, 2)).toMatchObject({ up: [2], tries: 1 });
  });

  it('ignores a tile that is already up or matched', () => {
    const one = flip(newRound(fixed), 0);
    expect(flip(one, 0)).toBe(one);
    const matched = flip(one, 6);
    expect(flip(matched, 6)).toBe(matched);
  });

  it('is won when every pair is up', () => {
    let s = newRound(fixed);
    for (let i = 0; i < 6; i++) s = flip(flip(s, i), i + 6);
    expect(isWon(s)).toBe(true);
    expect(s.tries).toBe(6);
  });

  it('has a tile for each of the deal, inside the picture, and in a phone’s view', () => {
    expect(game.cols.length * game.rows.length).toBe(game.faces.length * 2);
    const [px0, py0, px1, py1] = game.phone;
    for (const [l, r] of game.cols) {
      expect(l).toBeGreaterThanOrEqual(px0);
      expect(r).toBeLessThanOrEqual(Math.min(px1, game.width));
    }
    for (const [t, b] of game.rows) {
      expect(t).toBeGreaterThanOrEqual(py0);
      expect(b).toBeLessThanOrEqual(Math.min(py1, game.height));
    }
  });
});
