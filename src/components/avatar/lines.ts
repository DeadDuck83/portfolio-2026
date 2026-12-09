/**
 * Avatar guide content: pre-rendered lines (ElevenLabs audio + viseme track,
 * built in the hey-avatar repo) and the question chips.
 */
import type { GuideFocus } from '../../lib/guide';

export const AVATAR_BASE = '/avatar';

export const WISDOM = ['wisdom1', 'wisdom2', 'wisdom3', 'wisdom4', 'wisdom5', 'wisdom6', 'wisdom7'] as const;

export type LineId =
  | 'join'
  | 'showwork'
  | 'journey'
  | 'casestudy'
  | 'skills'
  | 'realai'
  | 'wisdomintro'
  | 'tourintro'
  | 'tour1'
  | 'tour2'
  | 'tour3'
  | 'tour4'
  | 'tour5'
  | 'shirt'
  | 'shirt0'
  | 'shirt1'
  | 'shirt2'
  | 'shirt4'
  | 'footer'
  | 'typing'
  | `cs-${CaseId}-${'short' | 1 | 2 | 3 | 4}`
  | `art-sar-${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}`
  | (typeof WISDOM)[number];

export type Track = {
  text: string;
  words: [string, number][]; // [word, start seconds]
  keys: [number, number][]; // [seconds, viseme]
  cues?: [number, number][]; // [seconds, cue] - head/brow accents: 1 phrase, 2 beat, 3 question, 4 smile, 5 ponder
  duration: number;
};

export const lineAudio = (id: LineId) => `${AVATAR_BASE}/speech/${id}.mp3`;
export const lineTrack = (id: LineId) => `${AVATAR_BASE}/speech/${id}.json`;

/** Somewhere on the site the guide can take the visitor (`walk`: he narrates it there). */
export type Destination = { label: string; to: string; walk?: CaseId };

export type CaseId = 'sage' | 'bexa' | 'parker-ace' | 'plmc';

/**
 * Narrated case studies (Derek's scripts, hey-avatar scripts/case-walks.json).
 * Landing from the avatar plays the short version at the top of the page;
 * "Keep going" plays the full story from beat 2 - the short already covers the
 * context - anchoring each beat on its section as he starts it.
 */
export type CaseWalk = { short: LineId; beats: { line: LineId; anchor: string }[] };
const beats = (id: CaseId, anchors: string[]) => anchors.map((anchor, i) => ({ line: `cs-${id}-${i + 1}` as LineId, anchor }));
export const CASE_WALKS: Record<CaseId, CaseWalk> = {
  sage: { short: 'cs-sage-short', beats: beats('sage', ['c1', 'c-process', 'c-solution', 'c-outcome']) },
  bexa: { short: 'cs-bexa-short', beats: beats('bexa', ['c1', 'c-process', 'c-solution', 'c-outcome']) },
  'parker-ace': {
    short: 'cs-parker-ace-short',
    beats: beats('parker-ace', ['c1', 'c-process', 'c-solution', 'c-outcome']),
  },
  plmc: { short: 'cs-plmc-short', beats: beats('plmc', ['c1', 'c-users', 'c-process', 'c-solution']) },
};
/** "Keep going" starts here (0-based): the short version stands in for the context beat. */
export const KEEP_GOING_FROM = 1;

export type ArticleWalkId = 'some-assembly-required';

/**
 * Narrated articles (Derek's script, word for word:
 * portfolio-2026-case-study/handoff/narration-script.md). The Listen button under
 * the article's intro opens the card and plays the whole walk, no short version
 * first. A beat with an `anchor` brings that part of the page up as he starts it
 * ('top', a section's number or id, or a subheading's id); one without stays
 * where the page is.
 * `label` is what the visitor "says" in the chat.
 */
export type ArticleWalk = { label: string; beats: { line: LineId; anchor?: string }[] };
export const ARTICLE_WALKS: Record<ArticleWalkId, ArticleWalk> = {
  'some-assembly-required': {
    label: 'Walk me through the article',
    beats: [
      { line: 'art-sar-1', anchor: 'top' }, // why he tried it
      { line: 'art-sar-2', anchor: 'setup' }, // Christine's flow
      { line: 'art-sar-3' }, // how things were
      { line: 'art-sar-4', anchor: 'files' }, // the four files, where the article lists them; then the audit
      { line: 'art-sar-5', anchor: '1' }, // the heavy lifting: the audit and the sorting
      { line: 'art-sar-6', anchor: '3' }, // swapping it in
      { line: 'art-sar-7', anchor: '5' }, // the Figma round trip
      { line: 'art-sar-8' },
      { line: 'art-sar-9', anchor: '7' }, // wrap up
      { line: 'art-sar-10' },
    ],
  },
};
export const isArticleWalk = (slug: string | undefined): slug is ArticleWalkId => !!slug && slug in ARTICLE_WALKS;

/** One stop on a guided tour: optionally bring part of the page into focus, then say a line. */
export type TourStep = { line: LineId; focus?: GuideFocus };

export type Chip = {
  /** stable id for analytics (labels get reworded) */
  id: string;
  label: string;
  line?: LineId;
  pick?: readonly LineId[]; // one at random, no repeats until all are heard
  intro?: LineId; // before the first pick only
  go?: string; // navigate here as he starts answering
  offer?: Destination; // a link in his message
  choices?: Destination[]; // follow-up options in his message
  tour?: TourStep[]; // a guided walk through part of the site, step by step
  shirts?: boolean; // offer Derek's other shirts in his message
};

/**
 * Derek's other Hawaiian shirts (the avatar's `shirt` value) and his reaction
 * when you pick one - a short line, or (no line) just a big grin.
 */
export type Shirt = { id: number; label: string; line?: LineId };
export const SHIRTS: Shirt[] = [
  { id: 1, label: 'Light blue', line: 'shirt1' }, // "Nice!"
  { id: 2, label: 'Red', line: 'shirt2' }, // "Bold. I like it."
  { id: 3, label: 'Beige' }, // a delighted grin, no words
  { id: 4, label: 'Green', line: 'shirt4' }, // "Good choice."
  { id: 0, label: 'The original', line: 'shirt0' }, // "Good call."
];

export const CASE_STUDIES: Destination[] = [
  { label: 'Sage', to: '/work/sage', walk: 'sage' },
  { label: 'Bexa', to: '/work/bexa', walk: 'bexa' },
  { label: 'Parker & Ace', to: '/work/parker-ace', walk: 'parker-ace' },
  { label: 'PLMC', to: '/work/plmc', walk: 'plmc' },
];

export const CHIPS: Chip[] = [
  {
    // walks the "nonlinear path" section, anchoring each chapter as he talks
    id: 'journey',
    label: 'Tell me about your work journey',
    go: '/#about',
    tour: [
      { line: 'tourintro' },
      { line: 'tour1', focus: { section: 'about', step: 1 } },
      { line: 'tour2', focus: { section: 'about', step: 2 } },
      { line: 'tour3', focus: { section: 'about', step: 3 } },
      { line: 'tour4', focus: { section: 'about', step: 4 } },
      { line: 'tour5', focus: { section: 'about', step: 5 } }, // "Today, I bring it together"
    ],
  },
  { id: 'work', label: 'Show me your work', line: 'showwork', go: '/#work' },
  { id: 'case-study', label: 'Walk me through a case study', line: 'casestudy', choices: CASE_STUDIES },
  { id: 'skills', label: 'What are your technical skills?', line: 'skills' },
  { id: 'real-ai', label: 'Are you really an AI?', line: 'realai' },
  { id: 'wisdom', label: 'Words of wisdom', pick: WISDOM, intro: 'wisdomintro' },
  { id: 'shirt', label: 'I like your shirt', line: 'shirt', shirts: true },
];

/** Character offset where each word of `track.words` ends inside `track.text`. */
export function wordEnds(track: Track): number[] {
  const ends: number[] = [];
  let from = 0;
  for (const [w] of track.words) {
    const i = track.text.indexOf(w, from);
    if (i >= 0) from = i + w.length;
    ends.push(from);
  }
  return ends;
}

/** Shuffle bag: every item once before any repeat, never the same twice in a row. */
export function makeBag<T>(items: readonly T[], random: () => number = Math.random) {
  let bag: T[] = [];
  let last: T | undefined;
  return (): T => {
    if (bag.length === 0) {
      bag = [...items].sort(() => random() - 0.5);
      if (bag.length > 1 && bag[0] === last) bag.push(bag.shift()!);
    }
    last = bag.shift()!;
    return last;
  };
}
