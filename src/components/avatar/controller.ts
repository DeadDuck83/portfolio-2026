/**
 * The avatar's control surface: its view model numbers. The Rive file's
 * director script owns all motion; the page sets the state, and while a line
 * plays it drives the mouth (`speechHost` = 1) from the audio clock, and
 * sends the line's speech cues (head angle per phrase, brow beats, smiles...)
 * so the whole face punctuates the words, not just the mouth.
 */
import type { Rive, ViewModelInstance } from '@rive-app/react-webgl2';
import { SILENCE, voiceElement } from './audioUnlock';
import { lineAudio, lineTrack, type LineId, type Track } from './lines';

export const State = { Idle: 0, Listening: 1, Thinking: 2, Confused: 3, WarmAck: 4, Shocked: 5, Speaking: 6 } as const;

const ANTICIPATION_MS = 220; // re-centre gaze, settle the mouth, then speak

/** How a line ended: played out, cut off (stopped or interrupted), or the browser wouldn't (or couldn't) play it. */
export type Spoken = 'done' | 'cut' | 'blocked';

export class AvatarController {
  private vm: ViewModelInstance;
  /** One element for every line: see unlock(). */
  private el: HTMLAudioElement | null = null;
  /** Bumped per line, so a cut-off line's late events are ignored. */
  private line = 0;
  private detach: (() => void) | null = null;
  private raf = 0;
  private startTimer = 0;
  private pending: ((r: Spoken) => void) | null = null;
  private tracks = new Map<LineId, Track>();
  private cueSeq = 0;
  /** Picks a paused line up where it stopped (see pause()). */
  private resumeLine: (() => void) | null = null;
  muted = false;
  /** A line is held by pause(), waiting for resume(). */
  paused = false;
  /** Told when a line pauses or picks up again, and when a paused line is cut off. */
  onPausedChange: ((paused: boolean) => void) | null = null;

  constructor(rive: Rive) {
    const vm = rive.viewModelInstance;
    if (!vm) throw new Error('avatar.riv has no bound view model instance');
    this.vm = vm;
    this.set('speechHost', 1);
    this.set('grain', 0); // the site has its own grain
  }

  set(path: string, value: number) {
    try {
      const p = this.vm.number(path);
      if (p) p.value = value;
    } catch {
      // the Rive instance is already gone (switched to the other avatar, or unmounted)
    }
  }

  setState(s: number) {
    this.set('state', s);
  }

  async track(id: LineId): Promise<Track> {
    let t = this.tracks.get(id);
    if (!t) {
      t = (await (await fetch(lineTrack(id))).json()) as Track;
      this.tracks.set(id, t);
    }
    return t;
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.el) this.el.muted = m;
  }

  private player() {
    // the page-wide element: a tap may already have started it (audioUnlock.ts)
    if (!this.el) this.el = voiceElement();
    return this.el;
  }

  /**
   * Call straight from a tap or click. Phones (iOS Safari especially) only let
   * an audio element make sound once a tap has started it, and a line starts
   * later, after a fetch and a timer. With a new element per line, lines in a
   * walk got blocked and the walk raced ahead in silence. Starting the one
   * shared element here unlocks it for every line after.
   */
  unlock() {
    const el = this.player();
    if (!el.paused) return; // already playing, so already allowed
    // a line about to start: start it now, inside the tap; otherwise a silent clip
    if (!this.pending) el.src = SILENCE;
    el.play().catch(() => {});
  }

  private setPaused(p: boolean) {
    if (p === this.paused) return;
    this.paused = p;
    this.onPausedChange?.(p);
  }

  /**
   * Hold the line where it is: the voice stops, the mouth closes and he listens.
   * The line's promise waits, so a walk waits with it. False if nothing is playing.
   */
  pause(): boolean {
    if (!this.pending || this.paused) return false;
    cancelAnimationFrame(this.raf);
    this.el?.pause();
    this.set('viseme', 0);
    this.setState(State.Listening);
    this.setPaused(true);
    return true;
  }

  /** Pick a paused line up where it stopped. Call from a tap: phones need one to play. */
  resume() {
    if (!this.paused) return;
    this.setPaused(false);
    this.setState(State.Speaking);
    this.resumeLine?.();
  }

  stop() {
    this.line++;
    this.resumeLine = null;
    this.setPaused(false);
    // a line cut off mid-word: close the mouth now (the director would after 1.25 s)
    if (this.pending) this.set('viseme', 0);
    this.pending?.('cut');
    this.pending = null;
    this.detach?.();
    this.detach = null;
    window.clearTimeout(this.startTimer);
    cancelAnimationFrame(this.raf);
    this.el?.pause();
  }

  /** Speak a pre-rendered line. Resolves when it ends, is cut off, or can't play. */
  async speak(id: LineId, onTime?: (t: number) => void): Promise<Spoken> {
    this.stop();
    const track = await this.track(id);
    this.stop(); // another line may have started while this one loaded
    const line = this.line;
    const audio = this.player();
    audio.src = lineAudio(id);
    audio.muted = this.muted;
    this.setState(State.Speaking);
    this.set('viseme', 0);

    return new Promise<Spoken>((resolve) => {
      this.pending = resolve;
      let k = 0;
      let c = 0;
      const cues = track.cues ?? [];
      const tick = () => {
        if (this.line !== line) return;
        const t = audio.currentTime;
        while (k + 1 < track.keys.length && track.keys[k + 1][0] <= t) k++;
        if (track.keys[k][0] <= t) this.set('viseme', track.keys[k][1]);
        // cues fire once each, in order, one per frame (the director reads one per frame)
        if (c < cues.length && cues[c][0] <= t) {
          this.set('hostCue', cues[c][1]);
          this.set('hostCueSeq', ++this.cueSeq);
          c++;
        }
        onTime?.(t);
        this.raf = requestAnimationFrame(tick);
      };
      const onEnded = () => {
        if (this.line !== line) return;
        cancelAnimationFrame(this.raf);
        this.detach?.();
        this.detach = null;
        this.pending = null;
        this.resumeLine = null;
        this.setState(State.WarmAck); // nod, settle the mouth, back to idle
        resolve('done');
      };
      audio.addEventListener('ended', onEnded);
      this.detach = () => audio.removeEventListener('ended', onEnded);
      const start = () => {
        audio
          .play()
          .then(() => {
            if (this.line === line && !this.paused) this.raf = requestAnimationFrame(tick);
          })
          .catch(() => {
            if (this.line !== line) return; // cut off before it started: stop() already resolved it
            if (this.paused) return; // paused before it got going: resume() starts it again
            this.detach?.();
            this.detach = null;
            this.pending = null;
            this.resumeLine = null;
            this.setState(State.Idle);
            resolve('blocked');
          });
      };
      this.resumeLine = start;
      // paused during the run-up: resume() starts it instead
      this.startTimer = window.setTimeout(() => !this.paused && start(), ANTICIPATION_MS);
    });
  }

  dispose() {
    this.stop();
    // let the browser free the media player
    this.el?.removeAttribute('src');
    this.el?.load();
    this.el = null;
  }
}
