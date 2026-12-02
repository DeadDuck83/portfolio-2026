import { useEffect, useId, useRef, useState } from 'react';
import { useMotionOff } from '../../lib/motion';
import '../../styles/article.css';

/**
 * A light bulb beside a section's heading, drawn in the style of Derek's
 * illustrated avatar: bold navy outlines over flat fills, golden sparks. It marks
 * the moment an idea started things off. When its section scrolls into view it
 * slides in from the side unlit, flickers on like an old bulb, then the sparkles
 * pop in. It plays once. With motion off
 * (paused, or reduced by the system) it's simply there, lit. On a wide screen it
 * sits in the margin left of the heading; narrower, it floats at the heading's
 * right. It's decoration, hidden from screen readers. Use it for one section at
 * most. Data: `ornament: 'bulb'` on an article section.
 *
 * @import import ArticleBulb from '../components/article/ArticleBulb';
 */
export default function ArticleBulb() {
  const ref = useRef<HTMLSpanElement | null>(null);
  // without IntersectionObserver there's nothing to wait for: lit from the start
  const [lit, setLit] = useState(() => typeof IntersectionObserver === 'undefined');
  // with motion off there's no show to wait for: it's there, lit, before you reach it
  const off = useMotionOff();
  // an id for the lit glass's gradient, unique on the page
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  useEffect(() => {
    const el = ref.current;
    if (lit || !el) return;
    // light up once it's well inside the window, not as it peeks in at the bottom
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLit(true);
        io.disconnect();
      },
      { threshold: 0.6, rootMargin: '0px 0px -15% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lit]);

  return (
    <span ref={ref} className="art-bulb" data-lit={lit || off} aria-hidden="true">
      <svg viewBox="0 0 160 200" focusable="false">
        <defs>
          <radialGradient id={`${uid}-glass`} cx="0.45" cy="0.4" r="0.65">
            <stop offset="0.25" className="art-bulb__glass-core" />
            <stop offset="1" className="art-bulb__glass-edge" />
          </radialGradient>
        </defs>

        {/* unlit: grey glass, a navy filament */}
        <g className="art-bulb__off">
          <Glass fill="art-bulb__glass--off" />
          <Filament className="art-bulb__filament--off" />
        </g>

        {/* lit: warm glass, a golden filament; flickers on over the unlit one */}
        <g className="art-bulb__on">
          <Glass fill={`url(#${uid}-glass)`} />
          <path className="art-bulb__shine" d="M48 66 C49 54 57 44 68 40" />
          <Filament className="art-bulb__filament--on" />
        </g>

        {/* the base doesn't change */}
        <g className="art-bulb__base">
          <path d="M57 132 H103 L101 160 C94 165 66 165 59 160 Z" />
          <path className="art-bulb__thread" d="M58 141 C72 144 88 144 102 141" />
          <path className="art-bulb__thread" d="M59 151 C72 154 88 154 101 151" />
          <path className="art-bulb__tip" d="M68 163 C72 172 88 172 92 163 Z" />
        </g>

        {/* sparks like the avatar's, and sparkles like the sketch */}
        <g className="art-bulb__sparks">
          <path className="art-bulb__spark" d="M124 20 L131 8" />
          <path className="art-bulb__spark" d="M137 33 L150 27" />
          <path className="art-bulb__spark" d="M141 51 L154 51" />
          <path className="art-bulb__sparkle" d={star(20, 58, 9)} />
          <path className="art-bulb__sparkle" d={star(26, 124, 6)} />
          <path className="art-bulb__sparkle" d={star(144, 112, 7)} />
          <circle className="art-bulb__dot" cx="34" cy="34" r="3" />
          <circle className="art-bulb__dot" cx="134" cy="140" r="2.5" />
          <circle className="art-bulb__dot" cx="12" cy="94" r="2" />
        </g>
      </svg>
    </span>
  );
}

/** The glass, with its navy outline. */
function Glass({ fill }: { fill: string }) {
  const d = 'M58 132 C56 116 35 104 33 76 C31 46 53 23 80 23 C107 23 129 46 127 76 C125 104 104 116 102 132 Z';
  // a class names a fill set in CSS; a url() points at the lit gradient
  return fill.startsWith('url(') ? (
    <path className="art-bulb__glass" d={d} fill={fill} />
  ) : (
    <path className={`art-bulb__glass ${fill}`} d={d} />
  );
}

/** Two wires and the loop between them. */
function Filament({ className }: { className: string }) {
  return (
    <g className={className}>
      <path d="M71 132 L73 101" />
      <path d="M89 132 L87 101" />
      <path d="M73 101 C69 88 81 83 80 93 C79 83 91 88 87 101" />
    </g>
  );
}

/** A four-point sparkle centred on (x, y). */
function star(x: number, y: number, r: number) {
  return `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`;
}
