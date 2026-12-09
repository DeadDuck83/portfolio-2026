import { describe, expect, it } from 'vitest';
import { auditFindGame as game } from '../../data/articles/some-assembly-required/find-game';
import { counted, hit, needed, spotKey, totalNeeded } from './findGame';

describe('the find-it game', () => {
  it('asks for 3 of each, or every copy where there are fewer', () => {
    expect(game.items.map((_, i) => needed(game, i))).toEqual(game.items.map((item) => Math.min(3, item.copies.length)));
    expect(totalNeeded(game)).toBe(29);
  });

  it('keeps every box inside the picture', () => {
    for (const item of game.items)
      for (const [x0, y0, x1, y1] of [item.key, ...item.copies]) {
        expect(x0).toBeGreaterThanOrEqual(0);
        expect(y0).toBeGreaterThanOrEqual(0);
        expect(x1).toBeLessThanOrEqual(game.width);
        expect(y1).toBeLessThanOrEqual(game.height);
        expect(x1).toBeGreaterThan(x0);
        expect(y1).toBeGreaterThan(y0);
      }
  });

  it('finds each copy by a click on its middle, and nothing in the list along the top', () => {
    game.items.forEach((item, i) =>
      item.copies.forEach((b, j) => expect(hit(game, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2)).toEqual({ item: i, copy: j })),
    );
    for (const item of game.items) expect(hit(game, (item.key[0] + item.key[2]) / 2, (item.key[1] + item.key[3]) / 2)).toBeNull();
  });

  it('counts no more finds than an item needs', () => {
    const star = game.items.findIndex((item) => item.id === 'star');
    const found = new Set(game.items[star].copies.map((_, j) => spotKey(star, j)));
    expect(counted(game, found)[star]).toBe(3);
  });
});
