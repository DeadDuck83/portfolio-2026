import { forwardRef } from 'react';
import { useGuideShirt } from '../../lib/guide';
import { lookAsset, useAvatarLook } from '../avatar/look';

/**
 * What's under the site when you pull the footer up: just the Hawaiian print
 * of whichever shirt the avatar has on (navy by default).
 */
const ShirtBay = forwardRef<HTMLElement, { active: boolean; chromeVisible: boolean }>(function ShirtBay(
  { active, chromeVisible },
  ref,
) {
  const shirt = useGuideShirt();
  // the print of the avatar on show (same order as its `shirt`): the real shirts, or the cartoon's flat ones
  const look = useAvatarLook();
  return (
    <section
      ref={ref}
      data-telemetry-bay
      aria-hidden
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        height: 'min(320px, 40vh)',
        overflow: 'hidden',
        pointerEvents: active ? 'auto' : 'none',
        backgroundImage: `url(${lookAsset(look, `shirts/${shirt}.webp`)})`,
        backgroundSize: '320px 320px',
        backgroundRepeat: 'repeat',
        boxShadow: chromeVisible ? 'inset 0 16px 32px rgba(0,0,0,0.35)' : 'none',
      }}
    />
  );
});

export default ShirtBay;
