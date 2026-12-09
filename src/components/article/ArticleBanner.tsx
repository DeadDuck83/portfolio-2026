import type { ArticleHeader } from '../../data/articles/types';
import ArticleFindGame from './ArticleFindGame';
import ArticleMatchGame from './ArticleMatchGame';
import '../../styles/article.css';

/**
 * A section's header picture, from one edge of the window to the other, above the
 * section's heading: the whole picture, centered on a light band that takes its
 * white. Where the band is wider than the picture, the picture's sides fade into it;
 * on a phone it fills the width. It passes over the article's guide as you scroll by.
 * A header with a `game` is played in place (ArticleFindGame, ArticleMatchGame).
 * Data: a section's `header`.
 *
 * @import import ArticleBanner from '../components/article/ArticleBanner';
 */
export default function ArticleBanner({ header }: { header: ArticleHeader }) {
  if (header.game?.kind === 'find') return <ArticleFindGame header={header} game={header.game} />;
  if (header.game?.kind === 'match') return <ArticleMatchGame header={header} game={header.game} />;
  return (
    <div className="art-banner">
      <img src={header.src} alt={header.alt} width={header.width} height={header.height} decoding="async" />
    </div>
  );
}
