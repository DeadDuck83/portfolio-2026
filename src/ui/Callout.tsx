import type { HTMLAttributes, ReactNode } from 'react';
import Label from './Label';
import './Callout.css';

export type CalloutProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** The short label beside the text, shown as a green Label ("TL;DR", "Feature this"). */
  label: ReactNode;
  /** The note itself, one or two sentences. */
  children: ReactNode;
  /**
   * An optional link under the text, drawn as an italic accent link. It's a button,
   * for something that happens on the page (the TL;DR opens the image collage).
   */
  link?: { label: ReactNode; onClick: () => void };
  /**
   * `note` (the default) is the dashed box. `caution` is a warning the reader
   * shouldn't skim past, as a card: a gold strip with a caution sign and the label,
   * over a light card in navy text (an article's "Gotcha"). Where it sits (an
   * article floats it beside the text) is up to the page.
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
        <div className="ui-callout__head">
          <CautionSign />
          <Label as="span" className="ui-callout__label">
            {label}
          </Label>
        </div>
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

/** A caution sign drawn like the site's illustrations: a navy triangle with a gold mark, on the gold strip. Decoration: the label says it. */
function CautionSign() {
  return (
    <svg className="ui-callout__sign" viewBox="0 0 32 29" aria-hidden="true" focusable="false">
      <path className="ui-callout__sign-plate" d="M16 2.5 L30 26.5 H2 Z" />
      <path className="ui-callout__sign-mark" d="M16 10.5 V18" />
      <circle className="ui-callout__sign-dot" cx="16" cy="22.4" r="1.75" />
    </svg>
  );
}
