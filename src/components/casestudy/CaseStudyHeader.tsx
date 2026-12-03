import { Fragment } from 'react';
import { Link } from 'react-router';
import Wordmark from '../../ui/Wordmark';
import Eyebrow from '../../ui/Eyebrow';
import EmailLink from '../../ui/EmailLink';
import { border, colors } from '../../theme/tokens';
import { buttonClass } from '../../ui/buttonClass';

export interface Chapter {
  id: string;
  label: string;
}

/**
 * Case-study header: wordmark + "All work"/Contact, plus a second row with a
 * horizontally scrollable chapter nav: plain chapter names split by dots. The
 * active chapter (from scroll-spy) gets accent-tint text and a 2px accent
 * underline. Links jump to #c0…#c5. With `section` (an article passes "Writing"),
 * the part of the site the page lives in shows beside the wordmark, or under it on
 * a phone.
 */
export default function CaseStudyHeader({
  chapters,
  active,
  section,
}: {
  chapters: Chapter[];
  active: number;
  section?: string;
}) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        background: 'rgba(26,23,18,0.78)',
        borderBottom: `1px solid ${border.hairline}`,
      }}
    >
      <div
        className="cs-head__row"
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '1rem clamp(1.5rem, 6vw, 6rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div className="cs-head__where">
          <Link to="/" className="cs-head__brand">
            <Wordmark size={1.5} />
          </Link>
          {section && (
            <>
              <span className="cs-head__sep" aria-hidden="true" />
              <Eyebrow className="cs-head__section">{section}</Eyebrow>
            </>
          )}
        </div>
        <nav className="cs-head__nav" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.9rem, 3vw, 2rem)' }}>
          <Link
            to="/#work"
            className="cs-head__link"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: colors.textBody,
              whiteSpace: 'nowrap',
            }}
          >
            ← <span className="cs-head__all">All </span>work
          </Link>
          <EmailLink
            source="case-header"
            plain={false}
            className={buttonClass({ variant: 'outline', size: 'compact' }, 'cs-head__cta')}
          >
            Contact
          </EmailLink>
        </nav>
      </div>

      {/* the chapter row; an article passes no chapters and has none */}
      {chapters.length > 0 && (
        <nav style={{ borderTop: `1px solid ${border.hairlineFaint}`, overflowX: 'auto' }}>
          <div
            className="cs-head__chapters"
            style={{
              maxWidth: 1240,
              margin: '0 auto',
              padding: '0 clamp(1.5rem, 6vw, 6rem)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.9rem',
              whiteSpace: 'nowrap',
            }}
          >
            {chapters.map((c, i) => {
              const isActive = i === active;
              return (
                <Fragment key={c.id}>
                  {i > 0 && (
                    <span aria-hidden="true" style={{ color: colors.textFaintest, fontSize: '0.8rem', lineHeight: 1 }}>
                      ·
                    </span>
                  )}
                  <a
                    href={`#${c.id}`}
                    style={{
                      display: 'inline-block',
                      padding: '0.7rem 0',
                      fontSize: '0.62rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: isActive ? colors.accentTint : colors.textFaint,
                      borderBottom: `2px solid ${isActive ? colors.accent : 'transparent'}`,
                      transition: 'color 0.3s ease, border-color 0.3s ease',
                    }}
                  >
                    {c.label}
                  </a>
                </Fragment>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
