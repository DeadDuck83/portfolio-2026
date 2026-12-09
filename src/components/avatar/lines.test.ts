import { describe, expect, it } from 'vitest';
import { makeBag, wordEnds, type Track } from './lines';

describe('wordEnds', () => {
  it('maps each spoken word to the end of it in the display text', () => {
    const track = { text: "Hey — you made it.", words: [['Hey', 0], ['you', 0.6], ['made', 0.7], ['it', 1]] } as Track;
    expect(wordEnds(track)).toEqual([3, 9, 14, 17]);
  });
});

describe('makeBag', () => {
  it('plays every item once before repeating, and never twice in a row', () => {
    const next = makeBag(['a', 'b', 'c']);
    const seen = [next(), next(), next()];
    expect(new Set(seen).size).toBe(3);
    let prev = seen[2];
    for (let i = 0; i < 60; i++) {
      const v = next();
      expect(v).not.toBe(prev);
      prev = v;
    }
  });
});

import { nearestCorner } from './corner';

describe('nearestCorner', () => {
  it('snaps to the quadrant the card was dropped in', () => {
    expect(nearestCorner(100, 700, 1200, 800)).toEqual({ h: 'left', v: 'bottom' });
    expect(nearestCorner(1100, 50, 1200, 800)).toEqual({ h: 'right', v: 'top' });
  });
});

import { existsSync, readFileSync } from 'node:fs';
import { articles } from '../../data/articles';
import { ARTICLE_WALKS } from './lines';

describe('ARTICLE_WALKS', () => {
  it('plays recorded lines and anchors on sections the article has', () => {
    for (const [slug, walk] of Object.entries(ARTICLE_WALKS)) {
      // sections, and subheadings with an id
      const sections = articles[slug].sections;
      const ids = new Set([
        ...sections.map((s) => s.number ?? s.id),
        ...sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === 'h3' && b.id ? [b.id] : []))),
      ]);
      for (const { line, anchor } of walk.beats) {
        if (anchor && anchor !== 'top') expect(ids.has(anchor), `${line} anchors on ${anchor}`).toBe(true);
        for (const ext of ['mp3', 'json']) expect(existsSync(`public/avatar/speech/${line}.${ext}`), `${line}.${ext}`).toBe(true);
        // sped up like every other line (hey-avatar cartoon/tools/voice.py), never twice
        const track = JSON.parse(readFileSync(`public/avatar/speech/${line}.json`, 'utf8')) as Track & { voice?: object };
        expect(track.voice, line).toBeDefined();
      }
    }
  });
});
