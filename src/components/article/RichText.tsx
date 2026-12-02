import type { ReactNode } from 'react';

/** The marks an article's text can carry: **bold**, `code`, [a link](https://…) and [a blank]. */
const MARK = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^)\s]+\)|\[[^\]]+\])/g;
const LINK = /^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/;

/**
 * An article's text with its marks drawn: `**bold**` as `<strong>`, `` `code` `` as
 * inline code, `[words](https://…)` as a link to another site (it opens in a new
 * tab), and `[a blank]` as a visible to-do for the author. Everything else is plain
 * text, exactly as written. Styles are in article.css.
 */
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(MARK).map((part, i): ReactNode => {
        if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.length > 2 && part.startsWith('`') && part.endsWith('`'))
          return (
            <code key={i} className="art-code">
              {part.slice(1, -1)}
            </code>
          );
        const link = LINK.exec(part);
        if (link)
          return (
            <a key={i} className="art-link" href={link[2]} target="_blank" rel="noopener">
              {link[1]}
            </a>
          );
        if (part.length > 2 && part.startsWith('[') && part.endsWith(']')) return <ToDo key={i}>{part.slice(1, -1)}</ToDo>;
        return part;
      })}
    </>
  );
}

/** Something the author still has to write: marked so it can't be missed, and never shipped by accident. */
export function ToDo({ children }: { children: ReactNode }) {
  return (
    <span className="art-todo">
      <span className="art-todo__tag">To do</span> {children}
    </span>
  );
}
