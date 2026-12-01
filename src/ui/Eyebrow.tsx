import type { HTMLAttributes } from 'react';
import './Eyebrow.css';

export type EyebrowProps = HTMLAttributes<HTMLSpanElement> & {
  /** A thin dashed olive line along the top. Only for a case study's chapter names (ChapterHeading). */
  rule?: boolean;
};

/**
 * The small uppercase label that introduces a section or headline: a case study's
 * chapter names, and the "Case study 04" line above its title. Not for field and
 * panel labels (Role, Org, TL;DR, What I learned: use Label), nav links or stat
 * labels. Use `rule` for the chapter names, which have a thin dashed olive line along
 * the top; the line above a case study's title has none. Styles are in Eyebrow.css.
 * Import Eyebrow (a default export) from src/ui/Eyebrow with a relative path; the
 * project has no `src/` alias.
 *
 * @import import Eyebrow from '../ui/Eyebrow';
 */
export default function Eyebrow({ rule = false, className, ...props }: EyebrowProps) {
  const cls = ['ui-eyebrow', rule && 'ui-eyebrow--rule', className].filter(Boolean).join(' ');
  return <span {...props} className={cls} />;
}
