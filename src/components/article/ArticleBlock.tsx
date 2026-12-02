import type { ArticleBlock as Block, MediaType } from '../../data/articles/types';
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
 * PlaceholderFigure saying what goes there. Paragraphs, subheadings, lists (a list
 * of files gets a Markdown file icon per item), tables and to-dos are the article's own (article.css; logged in GAPS.md). Use it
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
        <Callout className={`art-callout art-callout--${block.kind}`} label={block.kind === 'gotcha' ? 'Gotcha' : block.label}>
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
