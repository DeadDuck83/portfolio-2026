import { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import type { ArticleHeader, FindGame } from '../../data/articles/types';
import Button from '../../ui/Button';
import Label from '../../ui/Label';
import { counted, hit, needed, spotKey, totalNeeded } from './findGame';
import { usePhone } from './usePhone';
import '../../styles/article.css';

const MISS_MS = 800;

type Miss = { id: number; x: number; y: number };

type BoardProps = {
  header: ArticleHeader;
  game: FindGame;
  found: ReadonlySet<string>;
  counts: number[];
  revealed: boolean;
  misses: Miss[];
  /** A click in the picture, in its own pixels; left out where the board only shows the game. */
  onSpot?: (x: number, y: number) => void;
  sizes: string;
};

/** The picture, with the game drawn over it: a count under each item along the top, a ring round each find. */
function Board({ header, game, found, counts, revealed, misses, onSpot, sizes }: BoardProps) {
  const click = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    onSpot?.(((e.clientX - r.left) / r.width) * game.width, ((e.clientY - r.top) / r.height) * game.height);
  };
  return (
    <div
      className="art-find__board"
      style={{ '--ratio': `${game.width} / ${game.height}` } as CSSProperties}
      onClick={onSpot && click}
      data-playing={onSpot ? '' : undefined}
    >
      <img src={header.src} srcSet={header.srcSet} sizes={sizes} alt={header.alt} width={header.width} height={header.height} decoding="async" />
      <svg className="art-find__marks" viewBox={`0 0 ${game.width} ${game.height}`} aria-hidden="true">
        {game.items.map((item, i) => {
          const cx = (item.key[0] + item.key[2]) / 2;
          const done = counts[i] >= needed(game, i);
          return (
            <g key={item.id} className={done ? 'art-find__count art-find__count--done' : 'art-find__count'}>
              <rect x={cx - 62} y={410} width={124} height={54} rx={27} />
              <text x={cx} y={449}>
                {done ? '✓' : `${counts[i]}/${needed(game, i)}`}
              </text>
            </g>
          );
        })}
        {game.items.flatMap((item, i) =>
          item.copies.map((b, j) => {
            const isFound = found.has(spotKey(i, j));
            if (!isFound && !revealed) return null;
            return (
              <ellipse
                key={spotKey(i, j)}
                className={isFound ? 'art-find__ring' : 'art-find__ring art-find__ring--shown'}
                cx={(b[0] + b[2]) / 2}
                cy={(b[1] + b[3]) / 2}
                rx={(b[2] - b[0]) / 2 + 34}
                ry={(b[3] - b[1]) / 2 + 34}
              />
            );
          }),
        )}
        {misses.map((m) => (
          <circle key={m.id} className="art-find__miss" cx={m.x} cy={m.y} r={46} />
        ))}
      </svg>
    </div>
  );
}

/**
 * A search-and-find game in a section's header picture: click (or tap) the
 * elements shown along the picture's top wherever they hide in the scene. Each
 * find gets a ring, and each element's count fills in up top; find a few of each
 * (the game's `goal`, or every copy where there are fewer). Under the picture, a
 * line keeps score, with Show me (rings round what's left) and Start over. On a
 * phone the picture is too small to play in place, so Play opens it full screen,
 * scrolling sideways. Used by ArticleBanner for a header with a `game`.
 *
 * @import import ArticleFindGame from '../components/article/ArticleFindGame';
 */
export default function ArticleFindGame({ header, game }: { header: ArticleHeader; game: FindGame }) {
  const [found, setFound] = useState<ReadonlySet<string>>(() => new Set());
  const [revealed, setRevealed] = useState(false);
  const [misses, setMisses] = useState<Miss[]>([]);
  const [note, setNote] = useState('');
  const missId = useRef(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const phone = usePhone();

  const total = totalNeeded(game);
  const counts = counted(game, found);
  const got = counts.reduce((a, b) => a + b, 0);
  const done = got === total;

  const spot = (x: number, y: number) => {
    if (done || revealed) return;
    const h = hit(game, x, y);
    if (!h) {
      const id = ++missId.current;
      setMisses((m) => [...m, { id, x, y }]);
      window.setTimeout(() => setMisses((m) => m.filter((n) => n.id !== id)), MISS_MS);
      return;
    }
    const key = spotKey(h.item, h.copy);
    if (found.has(key)) return;
    const next = new Set(found).add(key);
    setFound(next);
    const c = counted(game, next)[h.item];
    const need = needed(game, h.item);
    setNote(`${game.items[h.item].label}${c >= need ? `, all ${need}` : `, ${c} of ${need}`}`);
  };

  const reset = () => {
    setFound(new Set());
    setRevealed(false);
    setNote('');
  };

  const status = done
    ? `All ${total} found. Nice eye.`
    : revealed
      ? `${got} of ${total} found. The rest are circled.`
      : got === 0
        ? `${phone ? 'Tap Play, then tap' : 'Click'} the ones you spot: a few of each, up to ${game.goal}.`
        : `${got} of ${total} found${note ? ` · ${note}` : ''}`;

  const boardProps = { header, game, found, counts, revealed, misses };

  return (
    <>
      <div className="art-banner art-banner--game">
        <Board {...boardProps} onSpot={phone ? undefined : spot} sizes="(max-width: 647px) 100vw, 1188px" />
        {phone && (
          <div className="art-find__play">
            <Button variant="solid" onClick={() => dialogRef.current?.showModal()}>
              Play
            </Button>
          </div>
        )}
      </div>
      <div className="art-game__status">
        <Label>Find-it game</Label>
        <p className="art-game__text" aria-live="polite">
          {status}
        </p>
        {(got > 0 || revealed) && (
          <div className="art-game__actions">
            {!done && !revealed && (
              <Button variant="outline" onClick={() => setRevealed(true)}>
                Show me
              </Button>
            )}
            <Button variant="outline" onClick={reset}>
              Start over
            </Button>
          </div>
        )}
      </div>
      {phone && (
        <dialog ref={dialogRef} className="art-find__dialog" aria-label="Find-it game">
          <div className="art-find__bar">
            <p className="art-game__text" aria-live="polite">
              {got === 0 && !revealed ? `Find ${total}: a few of each` : status}
            </p>
            <Button variant="outline" onClick={() => dialogRef.current?.close()}>
              Done
            </Button>
          </div>
          <div className="art-find__scroll">
            <Board {...boardProps} onSpot={spot} sizes="220vh" />
          </div>
        </dialog>
      )}
    </>
  );
}
