import { useEffect, useState, type CSSProperties } from 'react';
import type { ArticleHeader, MatchGame } from '../../data/articles/types';
import Button from '../../ui/Button';
import Label from '../../ui/Label';
import { deal, flip, hide, isWon, newRound, pairsFound, type MatchState } from './matchGame';
import { usePhone } from './usePhone';
import '../../styles/article.css';

const MISS_MS = 1000;
const bestKey = (id: string) => `game_best:${id}`;

function readBest(id: string): number | null {
  try {
    const n = Number(localStorage.getItem(bestKey(id)));
    return n > 0 ? n : null;
  } catch {
    return null;
  }
}

function saveBest(id: string, tries: number) {
  try {
    localStorage.setItem(bestKey(id), String(tries));
  } catch {
    // private mode: the best just isn't kept
  }
}

const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const tries = (n: number) => `${n} ${n === 1 ? 'try' : 'tries'}`;

type Props = {
  header: ArticleHeader;
  game: MatchGame;
  /** The first round's tiles (a face index for each), for stories; shuffled otherwise. */
  tiles?: number[];
};

/**
 * A memory game in a section's header picture: twelve tiles face down on the
 * picture's board, a pair of each face. Flip two: a match stays up, a miss turns
 * back down after a moment (or when you flip the next). Under the picture, a line
 * keeps score (pairs found, tries) and Start over deals again; a finished game
 * remembers your best in this browser. On a phone the picture shows only its
 * board, so the tiles are big enough to tap. Used by ArticleBanner for a header
 * with a `match` game.
 *
 * @import import ArticleMatchGame from '../components/article/ArticleMatchGame';
 */
export default function ArticleMatchGame({ header, game, tiles }: Props) {
  const [round, setRound] = useState<MatchState>(() => newRound(tiles ?? deal(game.faces.length)));
  const [note, setNote] = useState('');
  const [best, setBest] = useState(() => readBest(game.id));
  const [bestNote, setBestNote] = useState('');
  const phone = usePhone();

  // a pair that didn't match turns back down after a moment
  useEffect(() => {
    if (round.up.length !== 2) return;
    const t = window.setTimeout(() => setRound(hide), MISS_MS);
    return () => window.clearTimeout(t);
  }, [round.up]);

  const total = game.faces.length;
  const won = isWon(round);

  const turn = (tile: number) => {
    const next = flip(round, tile);
    if (next === round) return;
    setRound(next);
    if (next.tries === round.tries) return; // the first of a pair
    const face = game.faces[next.deal[tile]].label;
    setNote(next.up.length === 2 ? 'No match' : `A match: ${face}`);
    if (!isWon(next)) return;
    if (best === null || next.tries < best) {
      if (best !== null) setBestNote(' Your best yet.');
      saveBest(game.id, next.tries);
      setBest(next.tries);
    } else setBestNote(` Your best: ${tries(best)}.`);
  };

  const again = () => {
    setRound(newRound(deal(total)));
    setNote('');
    setBestNote('');
  };

  const status = won
    ? `All ${total} pairs in ${tries(round.tries)}.${bestNote}`
    : round.tries === 0
      ? 'Flip two tiles. If they match, they stay up.'
      : `${note} · ${pairsFound(round)} of ${total} pairs · ${tries(round.tries)}`;

  // the part of the picture in view: all of it, or on a phone the board
  const [x0, y0, x1, y1] = phone ? game.phone : [0, 0, game.width, game.height];
  const w = x1 - x0;
  const h = y1 - y0;

  return (
    <>
      <div className="art-banner art-banner--game">
        <div className="art-match" style={{ '--ratio': `${w} / ${h}` } as CSSProperties}>
          <div
            className="art-match__picture"
            style={{ left: pct(-x0, w), top: pct(-y0, h), width: pct(game.width, w), height: pct(game.height, h) }}
          >
            <img
              src={header.src}
              srcSet={header.srcSet}
              sizes={`(max-width: 647px) ${Math.ceil((game.width / (game.phone[2] - game.phone[0])) * 100)}vw, 1340px`}
              alt={header.alt}
              width={header.width}
              height={header.height}
              decoding="async"
            />
            <div role="group" aria-label="Tiles">
              {round.deal.map((face, i) => {
                const [left, right] = game.cols[i % game.cols.length];
                const [top, bottom] = game.rows[Math.floor(i / game.cols.length)];
                const matched = round.matched.includes(i);
                const up = matched || round.up.includes(i);
                const label = game.faces[face].label;
                return (
                  <button
                    key={i}
                    type="button"
                    className="art-match__tile"
                    style={{
                      left: pct(left, game.width),
                      top: pct(top, game.height),
                      width: pct(right - left, game.width),
                      height: pct(bottom - top, game.height),
                    }}
                    data-up={up ? '' : undefined}
                    aria-disabled={matched || undefined}
                    aria-label={up ? `Tile ${i + 1}: ${label}${matched ? ', matched' : ''}` : `Tile ${i + 1}, face down`}
                    onClick={() => turn(i)}
                  >
                    <span className="art-match__card">
                      <img className="art-match__face" src={game.back} alt="" />
                      <img className="art-match__face art-match__face--front" src={game.faces[face].src} alt="" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="art-game__status">
        <Label>Match game</Label>
        <p className="art-game__text" aria-live="polite">
          {status}
        </p>
        {(round.tries > 0 || round.up.length > 0) && (
          <div className="art-game__actions">
            <Button variant="outline" onClick={again}>
              {won ? 'Play again' : 'Start over'}
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
