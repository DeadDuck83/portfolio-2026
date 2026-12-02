import type { ReactNode } from 'react';
import type { ArticleBlock as Block, MediaType, WayIcon } from '../../data/articles/types';
import type { Figure } from '../../data/caseStudies/types';
import Callout from '../../ui/Callout';
import Aside from '../../ui/Aside';
import Label from '../../ui/Label';
import PlaceholderFigure from '../PlaceholderFigure';
import RichText, { ToDo } from './RichText';
import ArticleMedia from './ArticleMedia';
import ArticleSnippet from './ArticleSnippet';
import '../../styles/article.css';

const MEDIA_NAME: Record<MediaType, string> = {
  video: 'Video',
  diagram: 'Diagram',
  screenshot: 'Screenshot',
  picture: 'Picture',
  text: 'Text',
  prompt: 'Prompt',
};

/**
 * One block of an article, drawn from the design system where it has a piece:
 * a gotcha or a labelled note is a Callout, a quoted rule or a note for one kind
 * of reader is an Aside, and a media slot without its file yet is a grey
 * PlaceholderFigure saying what goes there; a gotcha is a Callout with the caution
 * tone. Paragraphs, subheadings, lists (a list of files gets a Markdown file icon per
 * item), tables, numbered steps and an accordion (each holding its own blocks),
 * pictures in a pair and to-dos are the article's own (article.css; logged in GAPS.md). Use it
 * only inside an article page's reading column. Data: one `ArticleBlock` from an
 * article's data file (`src/data/articles/`).
 *
 * @import import ArticleBlock from '../components/article/ArticleBlock';
 */
export default function ArticleBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return (
        <p className="art-p">
          <RichText text={block.text} />
        </p>
      );
    case 'h3':
      return (
        <h3 className="art-h3">
          <RichText text={block.text} />
        </h3>
      );
    case 'list': {
      const files = block.marker === 'file';
      const items = block.items.map((item) => (
        <li key={item}>
          {files && <MarkdownFileIcon />}
          <RichText text={item} />
        </li>
      ));
      if (block.ordered) return <ol className="art-list art-list--ordered">{items}</ol>;
      // without its bullets, Safari stops calling it a list: say so outright
      return files ? (
        <ul className="art-list art-list--files" role="list">
          {items}
        </ul>
      ) : (
        <ul className="art-list">{items}</ul>
      );
    }
    case 'gotcha':
    case 'note':
      return (
        <Callout
          className={`art-callout art-callout--${block.kind}`}
          label={block.kind === 'gotcha' ? 'Gotcha' : block.label}
          tone={block.kind === 'gotcha' ? 'caution' : 'note'}
        >
          <strong>
            <RichText text={block.title} />
          </strong>{' '}
          <RichText text={block.text} />
        </Callout>
      );
    case 'rule':
      return (
        <Aside className="art-rule">
          <blockquote className="art-rule__quote">
            <RichText text={block.quote} />
          </blockquote>
          <p className="art-rule__by">
            <RichText text={block.text} />
          </p>
        </Aside>
      );
    case 'aside':
      return (
        <Aside className="art-aside">
          <Label>{block.label}</Label>
          <p className="art-aside__text">
            <RichText text={block.text} />
          </p>
        </Aside>
      );
    case 'table':
      return (
        <figure className="art-table-wrap">
          <table className="art-table">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row">
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={i}>
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {block.caption && (
            <figcaption className="art-figcap">
              <RichText text={block.caption} />
            </figcaption>
          )}
        </figure>
      );
    case 'media':
      return (
        <div className="art-media">
          {block.src || block.svg ? <ArticleMedia block={block} /> : <PlaceholderFigure figure={placeholderFor(block)} />}
        </div>
      );
    case 'todo':
      return (
        <p className="art-p">
          <ToDo>{block.text}</ToDo>
        </p>
      );
    case 'snippet':
      return <ArticleSnippet label={block.label} text={block.text} />;
    case 'snippets':
      return (
        <details className="art-snippets">
          <summary className="art-snippets__summary">{block.summary}</summary>
          {block.items.map((item) => (
            <ArticleSnippet key={item.label} label={item.label} text={item.text} />
          ))}
        </details>
      );
    case 'change':
      return (
        <div className="art-change">
          <div className="art-change__head">
            <Label as="span">Commit</Label>
            <span className="art-change__title">{block.title}</span>
            <code className="art-code">{block.branch}</code>
          </div>
          {block.files.map((file) => (
            <figure key={file.path} className="art-file">
              <figcaption className="art-file__path">{file.path}</figcaption>
              {/* long lines wrap: nothing scrolls sideways */}
              <pre className="art-pre">
                <code>{file.code}</code>
              </pre>
            </figure>
          ))}
        </div>
      );
    case 'steps':
      return (
        <ol className="art-steps">
          {block.steps.map((step, n) => (
            <li key={step.label} className="art-step">
              <span className="art-step__num" aria-hidden="true">
                {String(n + 1).padStart(2, '0')}
              </span>
              <h4 className="art-step__title">{step.label}</h4>
              <ArticleBlocks blocks={step.blocks} />
            </li>
          ))}
        </ol>
      );
    case 'accordion':
      return (
        <div className="art-accordion">
          {block.items.map((item) => (
            <details key={item.title} className="art-acc">
              <summary className="art-acc__summary">
                <svg className="art-acc__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  {WAY_ICONS[item.icon]}
                </svg>
                <h3 className="art-acc__title">{item.title}</h3>
                <svg className="art-acc__chev" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3.5 6 L8 10.5 L12.5 6" />
                </svg>
              </summary>
              <div className="art-acc__body">
                <ArticleBlocks blocks={item.blocks} />
              </div>
            </details>
          ))}
        </div>
      );
    case 'pair':
      return (
        <figure className="art-pair">
          <div className="art-pair__items">
            {block.items.map((item) => (
              <div key={item.src} className="art-pair__item">
                <Label as="span" tone="muted" className="art-pair__tag">
                  {item.tag}
                </Label>
                <a className="art-img-link" href={item.src} target="_blank" rel="noopener">
                  <img className="art-img" src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
                </a>
              </div>
            ))}
          </div>
          {block.caption && (
            <figcaption className="art-figcap">
              <RichText text={block.caption} />
            </figcaption>
          )}
        </figure>
      );
    case 'tasks':
      return (
        <ul className="art-tasks">
          {block.items.map((item) => (
            <li key={item}>
              <ToDo>
                <RichText text={item} />
              </ToDo>
            </li>
          ))}
        </ul>
      );
  }
}

/**
 * A run of blocks, as the article shows them: each gotcha, or a run of gotchas in a
 * row, goes in one holder (`.art-gotchas`), which a wide screen hangs in the margin
 * left of the text, beside the block that follows it, and a narrower one keeps in the
 * flow. One holder per run, so cards in a row stack instead of landing on each other.
 * Data: a section's blocks, or a step's or an accordion item's.
 */
export function ArticleBlocks({ blocks }: { blocks: Block[] }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].kind !== 'gotcha') {
      out.push(<ArticleBlock key={i} block={blocks[i]} />);
      continue;
    }
    const start = i;
    while (blocks[i + 1]?.kind === 'gotcha') i++;
    out.push(
      <div key={start} className="art-gotchas">
        {blocks.slice(start, i + 1).map((g, k) => (
          <ArticleBlock key={k} block={g} />
        ))}
      </div>,
    );
  }
  return <>{out}</>;
}

/** A grey box for a media slot whose file isn't in yet: what it is, where it comes from, what it shows. */
function placeholderFor(block: Extract<Block, { kind: 'media' }>): Figure {
  const name = MEDIA_NAME[block.type];
  const sample = block.type === 'text' || block.type === 'prompt';
  return {
    placeholder: block.slot ? `${block.slot} · ${name}` : name,
    dims: block.file ? (block.file.split('/').pop() ?? block.file) : sample ? 'From the Nov 30 session' : 'Still to find',
    aspect: sample ? '16/4' : '16/9',
    innerLabel: name,
    // what goes here, in the slot's own words, readable under the box
    caption: { desc: block.text },
  };
}

/**
 * The accordion's icons, in the file icon's line style: a component (four diamonds,
 * Figma's mark for one), a color (a drop), a state (a cursor pressing a button), code.
 */
const WAY_ICONS: Record<WayIcon, ReactNode> = {
  component: <path d="M12 2.9 L15.1 6 L12 9.1 L8.9 6 Z M6 8.9 L9.1 12 L6 15.1 L2.9 12 Z M18 8.9 L21.1 12 L18 15.1 L14.9 12 Z M12 14.9 L15.1 18 L12 21.1 L8.9 18 Z" />,
  color: (
    <>
      <path d="M12 3 C12 3 5.5 10.4 5.5 14.6 A6.5 6.5 0 0 0 18.5 14.6 C18.5 10.4 12 3 12 3 Z" />
      <path d="M8.9 15.2 A3.2 3.2 0 0 0 12 18.2" />
    </>
  ),
  state: (
    <>
      <rect x="2.5" y="4.5" width="15.5" height="9" rx="3" />
      <path className="art-acc__cursor" d="M12.6 10.6 L12.6 20.6 L15 18.3 L16.9 21.9 L18.7 21 L16.9 17.5 L20.2 17.2 Z" />
    </>
  ),
  code: <path d="M8 7 L3 12 L8 17 M16 7 L21 12 L16 17 M13.6 4.5 L10.4 19.5" />,
};

/** A Markdown file: a page with its corner folded, the Markdown mark (an M and a down arrow) on it. */
function MarkdownFileIcon() {
  return (
    <svg className="art-file-icon" viewBox="0 0 20 24" aria-hidden="true" focusable="false">
      <path d="M3.5 1.5 H12.5 L17 6 V22.5 H3.5 Z" />
      <path d="M12.5 1.5 V6 H17" />
      <path className="art-file-icon__mark" d="M5.6 18 V12.5 L7.85 15.25 L10.1 12.5 V18" />
      <path className="art-file-icon__mark" d="M13.1 12.5 V17.6 M11.35 15.85 L13.1 17.6 L14.85 15.85" />
    </svg>
  );
}
