import { useEffect, useRef } from 'react';
import { Navigate, useParams } from 'react-router';
import { getArticle } from '../data/articles';
import { useScrollProgress } from '../hooks/useScrollProgress';
import Grain from '../components/Grain';
import SiteFooter from '../components/SiteFooter';
import CaseStudyHeader from '../components/casestudy/CaseStudyHeader';
import ArticleBlock from '../components/article/ArticleBlock';
import ArticleBulb from '../components/article/ArticleBulb';
import ArticleGuide from '../components/article/ArticleGuide';
import RichText from '../components/article/RichText';
import Eyebrow from '../ui/Eyebrow';
import Label from '../ui/Label';
import '../styles/article.css';

/**
 * An article: a long read in one column, rendered from its data file
 * (`src/data/articles/`). Same frame as a case study (its header without the
 * chapter row, the reading-progress line, the case footer), but its own body:
 * numbered sections (the number in the heading, as written), the article's
 * blocks, optional footnotes, and a guide down the side that marks the section
 * you're in. New articles are new data files.
 */
export default function Article() {
  const { slug } = useParams();
  const article = getArticle(slug);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { barRef, chapter } = useScrollProgress(rootRef);

  useEffect(() => {
    if (article) document.title = `${article.title.lead.replace(/:$/, '')} — Derek Moore`;
  }, [article]);

  if (!article) return <Navigate to="/" replace />;

  return (
    <div ref={rootRef} className="art">
      <div ref={barRef} className="art-progress" />
      <Grain enabled />
      <CaseStudyHeader chapters={[]} active={-1} />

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
        </header>

        <div className="art-column">
          <div className="art-read">
            {article.sections.map((section, n) => (
              <section
                key={section.number}
                id={`s-${section.number}`}
                data-chapter={n}
                className="art-section"
                aria-labelledby={`s-${section.number}-title`}
              >
                {section.ornament === 'bulb' && <ArticleBulb />}
                <h2 id={`s-${section.number}-title`} className="art-h2">
                  <span className="art-h2__num">{section.number}.</span> {section.title}
                </h2>
                {section.blocks.map((block, i) => (
                  <ArticleBlock key={i} block={block} />
                ))}
              </section>
            ))}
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

      <SiteFooter variant="case" />
    </div>
  );
}
