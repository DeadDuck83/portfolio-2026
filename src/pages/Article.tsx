import { useCallback, useEffect, useRef } from 'react';
import { Navigate, useParams } from 'react-router';
import { getArticle } from '../data/articles';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useGuideFocus } from '../lib/guide';
import { motionOff } from '../lib/motion';
import { openAvatar } from '../components/avatar/dock';
import { isArticleWalk } from '../components/avatar/lines';
import Grain from '../components/Grain';
import SiteFooter from '../components/SiteFooter';
import CaseStudyHeader from '../components/casestudy/CaseStudyHeader';
import NextCaseFooter from '../components/casestudy/NextCaseFooter';
import ArticleBlock from '../components/article/ArticleBlock';
import ArticleBanner from '../components/article/ArticleBanner';
import ArticleBulb from '../components/article/ArticleBulb';
import ArticleGuide from '../components/article/ArticleGuide';
import RichText from '../components/article/RichText';
import Button from '../ui/Button';
import Eyebrow from '../ui/Eyebrow';
import Label from '../ui/Label';
import '../styles/article.css';

/**
 * An article: a long read in one column, rendered from its data file
 * (`src/data/articles/`). Same frame as a case study (its header without the
 * chapter row, the reading-progress line, the "Next case study" row and the case
 * footer), but its own body:
 * a short intro under the title, sections (the number in the heading, as written, or a lead like "In
 * conclusion" in its place, or neither for an opening section; some on a band of
 * their own color, some under a picture edge to edge), the article's
 * blocks, optional footnotes, and a guide down the side that marks the section
 * you're in. An article with a narrated walk (the avatar's `ARTICLE_WALKS`) gets
 * a Listen button under its intro; as he talks, each section he names comes up.
 * New articles are new data files.
 */
export default function Article() {
  const { slug } = useParams();
  const article = getArticle(slug);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { barRef, chapter } = useScrollProgress(rootRef);

  useEffect(() => {
    if (article) document.title = `${article.title.lead.replace(/:$/, '')} — Derek Moore`;
  }, [article]);

  // The avatar narrates the article: bring each section up as he starts it.
  const focusSection = useCallback((id: string) => {
    const behavior: ScrollBehavior = motionOff() ? 'auto' : 'smooth';
    if (id === 'top') window.scrollTo({ top: 0, behavior });
    else document.getElementById(`s-${id}`)?.scrollIntoView({ behavior, block: 'start' });
  }, []);
  useGuideFocus('article', focusSection);

  if (!article) return <Navigate to="/" replace />;
  const walk = isArticleWalk(article.slug) ? article.slug : null;

  return (
    <div ref={rootRef} className="art">
      <div ref={barRef} className="art-progress" />
      <Grain enabled />
      <CaseStudyHeader chapters={[]} active={-1} section="Writing" />

      <article>
        <header className="art-hero">
          <div className="art-hero__eyebrows">
            <Eyebrow>Article</Eyebrow>
            <span className="art-hero__line" aria-hidden="true" />
            <Eyebrow>
              {article.date} · {article.author}
            </Eyebrow>
          </div>
          <h1 className="art-title">
            <span className="art-title__lead">{article.title.lead}</span>{' '}
            <span className="art-title__rest">{article.title.rest}</span>
          </h1>
          {article.intro && (
            <p className="art-intro">
              <RichText text={article.intro} />
            </p>
          )}
          {walk && (
            <div className="art-listen">
              <Button variant="outline" onClick={() => openAvatar('article', walk)}>
                Listen to a 3-minute walk-through
              </Button>
            </div>
          )}
        </header>

        <div className="art-column">
          <div className="art-read">
            {article.sections.map((section, n) => {
              // a numbered section's anchor is its number; an opening section has an id instead
              const id = section.number ?? section.id;
              const before = section.lead ? `${section.lead}:` : section.number && `${section.number}.`;
              return (
                <section
                  key={id}
                  id={`s-${id}`}
                  data-chapter={n}
                  className={section.band ? 'art-section art-section--band' : 'art-section'}
                  aria-labelledby={`s-${id}-title`}
                >
                  {section.header && <ArticleBanner header={section.header} />}
                  {section.ornament === 'bulb' && <ArticleBulb />}
                  <h2 id={`s-${id}-title`} className="art-h2">
                    {before && <span className="art-h2__num">{before} </span>}
                    {section.title}
                  </h2>
                  {section.blocks.map((block, i) => (
                    <ArticleBlock key={i} block={block} />
                  ))}
                </section>
              );
            })}
            {article.footnotes && (
              <div className="art-footnote">
                {article.footnotes.map((note) => (
                  <div key={note.label} className="art-footnote__note">
                    <Label>{note.label}</Label>
                    <p className="art-footnote__text">
                      <RichText text={note.text} />
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <ArticleGuide sections={article.sections} active={chapter} />
        </div>
      </article>

      {article.nextCase && <NextCaseFooter nextCase={article.nextCase} />}
      <SiteFooter variant="case" />
    </div>
  );
}
