import { describe, it, expect } from 'vitest';
import { articles, getArticle } from '.';

describe('articles', () => {
  it('are keyed by their slug', () => {
    for (const [slug, a] of Object.entries(articles)) expect(a.slug).toBe(slug);
    expect(getArticle('some-assembly-required')?.title.lead).toBe('Some Assembly Required:');
    expect(getArticle('nope')).toBeUndefined();
  });

  // a slot can be dropped (12 was), but the rest keep the numbers they have in the hand-off
  it('number their media slots in order', () => {
    for (const a of Object.values(articles)) {
      const slots = a.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === 'media' && b.slot ? [b.slot] : [])));
      expect(slots).toEqual([...new Set(slots)].sort((x, y) => x - y));
    }
  });

  // each section's anchor (#s-…) is its number, or its id if it has no number
  it('give every section one anchor of its own', () => {
    for (const a of Object.values(articles)) {
      for (const s of a.sections) expect(Boolean(s.number) !== Boolean(s.id)).toBe(true);
      const ids = a.sections.map((s) => s.number ?? s.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("don't carry draft notes", () => {
    const text = JSON.stringify(articles);
    expect(text).not.toMatch(/Draft notes/);
  });
});
