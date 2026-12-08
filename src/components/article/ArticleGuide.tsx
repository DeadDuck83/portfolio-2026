import Label from '../../ui/Label';
import '../../styles/article.css';

/**
 * The article's guide: its sections down the side, docs-style, with the one you're
 * reading marked (`aria-current`). It stays in view as you scroll, on wide screens
 * only; on a phone the numbered headings do the job. Data: the article's sections
 * (`number`, or `id` for one without a number, and `title`) and the index of the one in view (from useScrollProgress).
 *
 * @import import ArticleGuide from '../components/article/ArticleGuide';
 */
export default function ArticleGuide({
  sections,
  active,
}: {
  sections: { number?: string; id?: string; title: string }[];
  active: number;
}) {
  return (
    <nav className="art-guide" aria-label="In this article">
      <Label tone="muted">In this article</Label>
      <ol className="art-guide__list">
        {sections.map((s, i) => (
          <li key={s.number ?? s.id}>
            <a href={`#s-${s.number ?? s.id}`} className="art-guide__link" aria-current={i === active ? 'location' : undefined}>
              {s.number && <span className="art-guide__num">{s.number}. </span>}
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
