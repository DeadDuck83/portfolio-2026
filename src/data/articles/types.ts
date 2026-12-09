/**
 * Content model for an article: a piece of writing, not a case study. Every
 * article is one object of this shape rendered by the Article page
 * (`src/pages/Article.tsx`); a new article is a new data file, not a new layout.
 *
 * Text fields are `Rich`: plain text with three marks, written as in the
 * Markdown it came from. `**bold**`, `` `code` ``, and `[a blank]` for something
 * the author still has to fill in, shown on the page as a visible to-do.
 */
export type Rich = string;

/** The icon beside an accordion item: a new component, a color, a state of a component, code. */
export type WayIcon = 'component' | 'color' | 'state' | 'code';

/** What a media slot will hold once its file is in. */
export type MediaType = 'video' | 'diagram' | 'screenshot' | 'picture' | 'text' | 'prompt';

export type ArticleBlock =
  /** A paragraph. */
  | { kind: 'p'; text: Rich }
  /** A subheading inside a section. `id`: a place to link or scroll to (`#s-{id}`), like the avatar's walk. */
  | { kind: 'h3'; text: Rich; id?: string }
  /** A bulleted or numbered list. `marker: 'file'`: a list of files, each item led by a small Markdown file icon instead of a dash. */
  | { kind: 'list'; ordered: boolean; items: Rich[]; marker?: 'file' }
  /** "Gotcha: {title}" and what it means: a step the assembly instructions left out. */
  | { kind: 'gotcha'; title: Rich; text: Rich }
  /** A short labelled note, like "Still refining: {title}". */
  | { kind: 'note'; label: string; title: Rich; text: Rich }
  /** A rule someone else wrote, quoted, with a line about it. */
  | { kind: 'rule'; quote: Rich; text: Rich }
  /** A labelled aside for one kind of reader, like "For developers". */
  | { kind: 'aside'; label: string; text: Rich }
  /** A small table: a header row and body rows. */
  /** A table. Cells take the article's marks; a value in **bold** is flagged, outlined in red (the odd one out). An optional caption sits under it. */
  | { kind: 'table'; head: string[]; rows: Rich[][]; caption?: Rich }
  /**
   * A picture, video, diagram or text sample. `slot` and `file` tie it to the
   * article's media map; until the file is in, the page shows a grey box saying
   * what goes there.
   */
  | {
      kind: 'media';
      type: MediaType;
      text: string;
      slot?: number;
      file?: string | null;
      /** Once the file is in `public/`: its path, and what the page shows with it. */
      src?: string;
      /**
       * A diagram drawn inline instead: its SVG markup (imported with `?raw`), so its
       * own CSS, hover and focus work. Its <title> and <desc> describe it.
       */
      svg?: string;
      /** A video's still, shown before it plays and while motion is off. */
      poster?: string;
      width?: number;
      height?: number;
      /** What it shows, for screen readers. */
      alt?: string;
      /** The line under it. */
      caption?: Rich;
    }
  /** A blank on its own line, for the author to write. */
  | { kind: 'todo'; text: string }
  /** A checklist of things still to write. */
  | { kind: 'tasks'; items: Rich[] }
  /** Text to copy: a prompt as it was run, or what a command printed. */
  | { kind: 'snippet'; label: string; text: string }
  /** Several snippets under one disclosure, closed until it's opened. */
  | { kind: 'snippets'; summary: string; items: { label: string; text: string }[] }
  /**
   * A change to the code, shown file by file: the commit's title, its branch, and
   * each file's path with the code that matters (an excerpt, as written).
   */
  | { kind: 'change'; title: string; branch: string; files: { path: string; code: string }[] }
  /**
   * Numbered steps down a dashed line, each with a short label and its own blocks:
   * one change followed from where it started to where it landed.
   */
  | { kind: 'steps'; steps: { label: string; blocks: ArticleBlock[] }[] }
  /**
   * Several ways of doing something, each closed under its title and a small icon;
   * the reader opens the ones they want. Each holds its own blocks.
   */
  | { kind: 'accordion'; items: { title: string; icon: WayIcon; blocks: ArticleBlock[] }[] }
  /** Pictures side by side, each with a small tag ("Before", "After"), under one caption. */
  | { kind: 'pair'; items: { src: string; alt: string; width: number; height: number; tag: string }[]; caption?: Rich };

/** A box in a picture's own pixels: left, top, right, bottom. */
export type Box = readonly [x0: number, y0: number, x1: number, y1: number];

/**
 * A search-and-find game in a header picture: the picture shows what to find
 * along its top (each item's `key`), and hides copies of each in the scene below.
 * Find `goal` copies of each item, or all of them where there are fewer. Boxes are
 * in the pixels of a picture `width` x `height` (its largest file).
 */
export type FindGame = {
  kind: 'find';
  width: number;
  height: number;
  goal: number;
  items: { id: string; label: string; key: Box; copies: Box[] }[];
};

/**
 * A memory game in a header picture: twelve tiles face down where the picture
 * has its board (the picture is drawn with the board empty), a pair of each
 * face. Flip two: a match stays up. `cols` and `rows` are the tiles' edges, in
 * the pixels of a picture `width` x `height`. Each face, and the tiles' back, is
 * a picture file. `phone`: the part of the picture a phone shows, so the tiles
 * are big enough to tap.
 */
export type MatchGame = {
  kind: 'match';
  /** Remembers the visitor's best score, in this browser. */
  id: string;
  width: number;
  height: number;
  cols: (readonly [number, number])[];
  rows: (readonly [number, number])[];
  back: string;
  faces: { id: string; label: string; src: string }[];
  phone: Box;
};

/**
 * A section's header picture: a file in `public/`, with what it shows for screen
 * readers. `srcSet` offers bigger files (a phone's full-screen game needs one).
 * `game`: the picture is a game (ArticleFindGame, ArticleMatchGame).
 */
export type ArticleHeader = {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  game?: FindGame | MatchGame;
};

export interface ArticleSection {
  /**
   * As written in the article: "1", "3a". Shown before the title ("1."); also the
   * section's id (`#s-1`). Leave it out for a section before the numbered ones,
   * like the opening, and give it an `id` instead.
   */
  number?: string;
  /** The id of a section with no number (`#s-setup`). A section has one or the other. */
  id?: string;
  title: string;
  /**
   * Shown in the heading in place of the number, like "In conclusion" ("In
   * conclusion: What I learned along the way"). The guide keeps the number.
   */
  lead?: string;
  /** A drawing beside the heading. `bulb`: a light bulb that lights up as the section comes into view (ArticleBulb). */
  ornament?: 'bulb';
  /** Set the whole section on a band of its own color (`bgBand`), to break up a long read. */
  band?: boolean;
  /** A picture across the top of the section, edge to edge, on a light band (ArticleBanner): a file in `public/`. */
  header?: ArticleHeader;
  blocks: ArticleBlock[];
}

export interface Article {
  /** URL slug: the page is `/writing/{slug}`. */
  slug: string;
  /** The title, split where the article's title has its colon. */
  title: { lead: string; rest: string };
  /** Shown under the title. */
  date: string;
  author: string;
  /** A short paragraph under the title that sets the article up, a size up from the body text. */
  intro?: Rich;
  sections: ArticleSection[];
  /**
   * The full-width "Next case study" row after the article, as on a case study
   * (NextCaseFooter): the case study's name, an optional italic note, and its route.
   */
  nextCase?: { label: string; note?: string; to?: string };
  /** Short notes after the last section, like "Would I do it again?" and what's next, in order. */
  footnotes?: { label: string; text: Rich }[];
}
