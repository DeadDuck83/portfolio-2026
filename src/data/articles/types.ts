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

/** What a media slot will hold once its file is in. */
export type MediaType = 'video' | 'diagram' | 'screenshot' | 'picture' | 'text' | 'prompt';

export type ArticleBlock =
  /** A paragraph. */
  | { kind: 'p'; text: Rich }
  /** A subheading inside a section. */
  | { kind: 'h3'; text: Rich }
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
  | { kind: 'change'; title: string; branch: string; files: { path: string; code: string }[] };

export interface ArticleSection {
  /** As written in the article: "1", "3a". Shown before the title ("1."); also the section's id (`#s-3a`). */
  number: string;
  title: string;
  /** A drawing beside the heading. `bulb`: a light bulb that lights up as the section comes into view (ArticleBulb). */
  ornament?: 'bulb';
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
  sections: ArticleSection[];
  /** Short notes after the last section, like "Would I do it again?" and what's next, in order. */
  footnotes?: { label: string; text: Rich }[];
}
