import { useEffect, useMemo, useRef } from 'react';
import type { ArticleBlock } from '../../data/articles/types';
import { useMotionOff } from '../../lib/motion';
import RichText from './RichText';
import '../../styles/article.css';

type Media = Extract<ArticleBlock, { kind: 'media' }>;

/**
 * A picture, video or diagram in an article, with its caption. A video is a muted
 * loop that plays only while it's on screen; with motion off (paused, or reduced by
 * the system) it holds on its poster and shows its controls, so it can still be
 * played. A diagram is inline SVG, so its own CSS and hover work; on a narrow screen
 * it shrinks to fit (nothing on a phone scrolls sideways), and its moving dot stops
 * with motion off. Data: a media block with `src` (and `poster`, `width`, `height`,
 * `alt`, `caption`) or `svg`.
 *
 * @import import ArticleMedia from '../components/article/ArticleMedia';
 */
export default function ArticleMedia({ block }: { block: Media }) {
  const video = /\.(mp4|webm)$/i.test(block.src ?? '');
  // the same object on every render: a new one makes React write the SVG again, which
  // restarts its animation each time the page re-renders (the guide does as you scroll)
  const svg = useMemo(() => (block.svg ? { __html: block.svg } : undefined), [block.svg]);
  return (
    <figure className="art-figure">
      {svg ? (
        // our own SVG files (src/data/articles/), with their <title> and <desc>
        <div className="art-svg" dangerouslySetInnerHTML={svg} />
      ) : video ? (
        <ArticleVideo block={block} />
      ) : (
        // a dense screenshot opens full size in a new tab
        <a className="art-img-link" href={block.src} target="_blank" rel="noopener">
          <img className="art-img" src={block.src} alt={block.alt ?? ''} width={block.width} height={block.height} loading="lazy" decoding="async" />
        </a>
      )}
      {block.caption && (
        <figcaption className="art-figcap">
          <RichText text={block.caption} />
        </figcaption>
      )}
    </figure>
  );
}

function ArticleVideo({ block }: { block: Media }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const off = useMotionOff();

  // play while at least a quarter of it is on screen, pause when it leaves
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // React doesn't reflect `muted` to the attribute, and autoplay needs it
    el.muted = true;
    if (off) {
      el.pause();
      return;
    }
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void Promise.resolve(el.play()).catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [off]);

  return (
    <video
      ref={ref}
      className="art-video"
      src={block.src}
      poster={block.poster}
      width={block.width}
      height={block.height}
      aria-label={block.alt}
      muted
      loop
      playsInline
      preload="metadata"
      controls={off}
    />
  );
}
