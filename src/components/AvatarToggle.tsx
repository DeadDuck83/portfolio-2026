import type { ButtonHTMLAttributes } from 'react';
import { track, type AnalyticsEvents } from '../lib/analytics';
import { lookAsset, setAvatarLook, useAvatarLook } from './avatar/look';
import './AvatarToggle.css';

/**
 * Cartoon or real: which avatar the guide shows (the cartoon by default,
 * Derek 2026-12-03). A switch with his cartoon face on one side and his real
 * face on the other (Derek: "a toggle that you can kind of click back and
 * forth"); the knob sits toward the one on show. Both speak the same lines in
 * the same voice. Remembered in this browser; switching mid-call swaps him on
 * the spot.
 */
export default function AvatarToggle({
  source,
  className,
  ...rest
}: {
  source: AnalyticsEvents['AvatarLookChanged']['source'];
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'onClick' | 'children' | 'role'>) {
  const look = useAvatarLook();
  const real = look === 'real';
  const next = real ? 'cartoon' : 'real';
  return (
    <button
      {...rest}
      type="button"
      role="switch"
      aria-checked={real}
      aria-label="Real avatar"
      title={real ? 'Switch to cartoon avatar' : 'Switch to real avatar'}
      className={['avatar-toggle', className].filter(Boolean).join(' ')}
      data-look={look}
      onClick={() => {
        setAvatarLook(next);
        track('AvatarLookChanged', { look: next, source });
      }}
    >
      <img
        className="avatar-toggle__face"
        data-on={!real || undefined}
        src={lookAsset('cartoon', 'face.webp')}
        alt=""
        width={26}
        height={26}
        loading="lazy"
      />
      <span className="avatar-toggle__track" aria-hidden="true">
        <span className="avatar-toggle__knob" />
      </span>
      <img
        className="avatar-toggle__face"
        data-on={real || undefined}
        src={lookAsset('real', 'face.webp')}
        alt=""
        width={26}
        height={26}
        loading="lazy"
      />
    </button>
  );
}
