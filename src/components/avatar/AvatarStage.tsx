import { useEffect } from 'react';
import { Alignment, Fit, Layout, useRive, type Rive } from '@rive-app/react-webgl2';
import { lookAsset, type AvatarLook } from './look';

/**
 * The call card's avatar canvas. useRive doesn't reload when its src changes,
 * so the card keys this by `look`: switching avatars mounts a fresh one with
 * the other file, and the card (chat, shirt, sound) stays as it was.
 */
export default function AvatarStage({ look, onRive }: { look: AvatarLook; onRive: (rive: Rive | null) => void }) {
  const { rive, RiveComponent } = useRive({
    src: lookAsset(look, 'avatar.riv'),
    stateMachine: 'Avatar',
    autoplay: true,
    autoBind: true,
    layout: new Layout({ fit: Fit.Cover, alignment: Alignment.TopCenter }),
  });

  useEffect(() => {
    if (!rive) return;
    onRive(rive);
    return () => onRive(null);
  }, [rive, onRive]);

  return <RiveComponent />;
}
