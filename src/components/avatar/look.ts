import { useSyncExternalStore } from 'react';
import { AVATAR_BASE } from './lines';

/**
 * Which avatar the guide shows: the illustrated cartoon (the default) or the
 * real one. The visitor picks it in the footer, and this browser remembers it.
 *
 * Both avatars take the same inputs (state, mouth shapes, cues, cursor, shirt)
 * and speak the same lines in the same voice (`speech/`, 1.25x, Derek
 * 2026-12-03). Each has its own picture files: `<look>/avatar.riv`, the hero
 * tile's `poster.webp`, the dock button's `face.webp` and the footer band's
 * `shirts/<n>.webp`.
 */
export type AvatarLook = 'cartoon' | 'real';

const KEY = 'avatar_look';
export const DEFAULT_LOOK: AvatarLook = 'cartoon';

function readLook(): AvatarLook {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'cartoon' || v === 'real' ? v : DEFAULT_LOOK;
  } catch {
    return DEFAULT_LOOK;
  }
}

let look: AvatarLook = typeof window !== 'undefined' ? readLook() : DEFAULT_LOOK;
const listeners = new Set<() => void>();

export function avatarLook(): AvatarLook {
  return look;
}

/** Show the other avatar everywhere at once, and remember it in this browser. */
export function setAvatarLook(next: AvatarLook): void {
  if (next === look) return;
  look = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // storage blocked: the choice lasts for this page only
  }
  listeners.forEach((fn) => fn());
}

export function subscribeLook(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** The avatar being shown; re-renders when the visitor switches. */
export function useAvatarLook(): AvatarLook {
  return useSyncExternalStore(subscribeLook, avatarLook, () => DEFAULT_LOOK);
}

/** One of an avatar's picture files, e.g. lookAsset('real', 'poster.webp'). */
export const lookAsset = (l: AvatarLook, file: string) => `${AVATAR_BASE}/${l}/${file}`;
