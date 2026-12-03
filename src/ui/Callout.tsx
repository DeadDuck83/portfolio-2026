import type { HTMLAttributes, ReactNode } from 'react';
import Label from './Label';
import './Callout.css';

export type CalloutProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** The short label beside the text, shown as a green Label ("TL;DR", "Feature this"); with `caution`, read by screen readers only ("Gotcha"). */
  label: ReactNode;
  /** The note itself, one or two sentences. */
  children: ReactNode;
  /**
   * An optional link under the text, drawn as an italic accent link. It's a button,
   * for something that happens on the page (the TL;DR opens the image collage).
   */
  link?: { label: ReactNode; onClick: () => void };
  /**
   * `note` (the default) is the dashed box. `caution` is a quick note in the margin
   * of the text (an article's "Gotcha"): a gold rule down its left, no box, and the
   * label for screen readers only.
   */
  tone?: 'note' | 'caution';
};

/**
 * A short note in a box, set off from the text around it: the TL;DR under a case
 * study's intro (with its "Show me the images →" link) and the "Feature this" note
 * in Solution are the dashed `note`; an article's gotchas, the steps the assembly
 * instructions left out, are `caution`. Use it for one or two sentences that sum
 * something up or warn about something, not for longer asides (Aside) or headings.
 * Styles are in Callout.css. Import Callout (a default export) from src/ui/Callout
 * with a relative path; the project has no `src/` alias.
 *
 * @import import Callout from '../ui/Callout';
 */
export default function Callout({ label, children, link, tone = 'note', className, ...props }: CalloutProps) {
  const cls = ['ui-callout', tone === 'caution' && 'ui-callout--caution', className].filter(Boolean).join(' ');
  return (
    <div {...props} className={cls}>
      {tone === 'caution' ? (
        // the rule says "careful" to the eye; the label says it to a screen reader
        <span className="ui-callout__sr">{label}</span>
      ) : (
        <Label as="span" className="ui-callout__label">
          {label}
        </Label>
      )}
      <div className="ui-callout__body">
        <p className="ui-callout__text">{children}</p>
        {link && (
          <button type="button" className="ui-callout__link" onClick={link.onClick}>
            {link.label}
          </button>
        )}
      </div>
    </div>
  );
}

