/**
 * BGM Engine for TURN-TA (v1.3)
 *
 * - Supports seamless looping via Web Audio API (AudioBufferSourceNode.loop = true)
 *   over HTTP/HTTPS, with automatic HTMLAudioElement fallback for direct file:// usage.
 * - Smooth fade-in / fade-out / crossfade on screen transitions.
 * - Respects browser autoplay restrictions (starts only after first user gesture).
 * - Synchronized with global sound ON/OFF (muted) setting and tab visibility.
 */

export type BgmTrack = 'battle' | 'story' | null;

const TRACK_URLS: Record<Exclude<BgmTrack, null>, string> = {
  battle: 'assets/audio/bgm-battle.mp3',
  story: 'assets/audio/bgm-story.mp3',
};

const TARGET_VOLUME = 0.36;
const FADE_IN_SEC = 0.42;
const FADE_OUT_SEC = 0.36;
const MUTE_FADE_SEC = 0.14;

interface ActiveWebAudioNode {
  track: Exclude<BgmTrack, null>;
  source: AudioBufferSourceNode;
  gain: GainNode;
}

class BgmEngine {
  private desiredTrack: BgmTrack = null;
  private playingTrack: BgmTrack = null;
  private muted = false;
  private unlocked = false;
  private transitionSeq = 0;

  // Web Audio API path (gapless loop + click-free GainNode fades over HTTP/HTTPS)
  private ctx: AudioContext | null = null;
  private buffers = new Map<Exclude<BgmTrack, null>, AudioBuffer>();
  private inflightLoads = new Map<Exclude<BgmTrack, null>, Promise<AudioBuffer | null>>();
  private failedTracks = new Set<Exclude<BgmTrack, null>>();
  private activeWebNode: ActiveWebAudioNode | null = null;

  // HTMLAudioElement fallback path (used for file:// where fetch() is blocked by CORS)
  private htmlAudios = new Map<Exclude<BgmTrack, null>, HTMLAudioElement>();
  private htmlFadeRaf: number | null = null;
  private activeHtmlTrack: Exclude<BgmTrack, null> | null = null;

  private listenersBound = false;

  constructor() {
    this.bindLifecycleListeners();
  }

  private useWebAudio(): boolean {
    if (typeof window === 'undefined') return false;
    if (window.location?.protocol === 'file:') return false;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    return typeof AC === 'function' && typeof window.fetch === 'function';
  }

  private bindLifecycleListeners(): void {
    if (this.listenersBound || typeof window === 'undefined') return;
    this.listenersBound = true;

    const onFirstGesture = () => {
      if (this.unlocked) return;
      this.unlocked = true;
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
      window.removeEventListener('touchstart', onFirstGesture, true);
      window.removeEventListener('click', onFirstGesture, true);
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (!this.muted && this.desiredTrack) {
        void this.syncPlayback();
      }
    };

    window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
    window.addEventListener('click', onFirstGesture, { capture: true, passive: true });

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.unlocked) return;
        if (document.hidden) {
          this.pauseForBackground();
        } else if (!this.muted) {
          this.resumeFromBackground();
        }
      });
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.useWebAudio()) return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /** Set muted state (syncs with sfx.muted and persisted settings). */
  setMuted(muted: boolean): void {
    if (this.muted === muted) return;
    this.muted = muted;
    if (this.muted) {
      this.fadeOutAll(MUTE_FADE_SEC);
    } else if (this.unlocked && this.desiredTrack) {
      void this.syncPlayback();
    }
  }

  /** Request a track for the current screen ('battle' | 'story' | null). */
  setTrack(track: BgmTrack): void {
    if (this.desiredTrack === track && (track === null || this.playingTrack === track)) {
      return;
    }
    this.desiredTrack = track;
    if (!this.unlocked) return;
    if (this.muted) {
      if (track === null) this.playingTrack = null;
      return;
    }
    void this.syncPlayback();
  }

  private async loadBuffer(track: Exclude<BgmTrack, null>): Promise<AudioBuffer | null> {
    if (this.buffers.has(track)) return this.buffers.get(track)!;
    if (this.failedTracks.has(track)) return null;
    const existing = this.inflightLoads.get(track);
    if (existing) return existing;

    const promise = (async () => {
      const ctx = this.ensureContext();
      if (!ctx) return null;
      try {
        const res = await fetch(TRACK_URLS[track]);
        if (!res.ok) {
          this.failedTracks.add(track);
          return null;
        }
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr.slice(0));
        this.buffers.set(track, decoded);
        return decoded;
      } catch {
        this.failedTracks.add(track);
        return null;
      } finally {
        this.inflightLoads.delete(track);
      }
    })();

    this.inflightLoads.set(track, promise);
    return promise;
  }

  private async syncPlayback(): Promise<void> {
    const seq = ++this.transitionSeq;
    const target = this.desiredTrack;

    if (this.muted || !this.unlocked || target === null) {
      this.fadeOutAll(FADE_OUT_SEC);
      return;
    }

    if (this.playingTrack === target) {
      return;
    }

    if (this.useWebAudio()) {
      await this.playWebAudioTrack(target, seq);
    } else {
      this.playHtmlAudioTrack(target, seq);
    }
  }

  private async playWebAudioTrack(track: Exclude<BgmTrack, null>, seq: number): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) {
      this.playHtmlAudioTrack(track, seq);
      return;
    }

    const buffer = await this.loadBuffer(track);
    // Abort if a newer transition occurred, muted, or load failed
    if (seq !== this.transitionSeq || this.muted || this.desiredTrack !== track) return;
    if (!buffer) {
      // Missing track (e.g. bgm-story.mp3 not yet placed): fade out any previous BGM cleanly
      this.fadeOutAll(FADE_OUT_SEC);
      return;
    }

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Ignore autoplay suspend errors
      }
    }
    if (seq !== this.transitionSeq || this.muted || this.desiredTrack !== track) return;

    // Fade out previous track for smooth crossfade
    this.stopWebAudioNode(this.activeWebNode, FADE_OUT_SEC);
    this.activeWebNode = null;

    try {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SEC);

      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);

      this.activeWebNode = { track, source, gain };
      this.playingTrack = track;
    } catch {
      this.playingTrack = null;
    }
  }

  private stopWebAudioNode(node: ActiveWebAudioNode | null, fadeSec: number): void {
    if (!node || !this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      const currentVal = Math.max(0.0001, node.gain.gain.value);
      node.gain.gain.cancelScheduledValues(now);
      node.gain.gain.setValueAtTime(currentVal, now);
      node.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      node.source.stop(now + fadeSec + 0.04);
      node.source.onended = () => {
        try {
          node.source.disconnect();
          node.gain.disconnect();
        } catch {
          // ignore
        }
      };
    } catch {
      try {
        node.source.stop();
      } catch {
        // ignore
      }
    }
  }

  private getOrCreateHtmlAudio(track: Exclude<BgmTrack, null>): HTMLAudioElement {
    let audio = this.htmlAudios.get(track);
    if (!audio) {
      audio = new Audio(TRACK_URLS[track]);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      audio.addEventListener('error', () => {
        this.failedTracks.add(track);
        if (this.activeHtmlTrack === track) {
          this.activeHtmlTrack = null;
          this.playingTrack = null;
        }
      });
      this.htmlAudios.set(track, audio);
    }
    return audio;
  }

  private cancelHtmlFade(): void {
    if (this.htmlFadeRaf !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.htmlFadeRaf);
      this.htmlFadeRaf = null;
    }
  }

  private playHtmlAudioTrack(track: Exclude<BgmTrack, null>, seq: number): void {
    if (this.failedTracks.has(track)) {
      this.fadeOutAll(FADE_OUT_SEC);
      return;
    }

    const prevTrack = this.activeHtmlTrack;
    const prevAudio = prevTrack ? this.htmlAudios.get(prevTrack) ?? null : null;
    const nextAudio = this.getOrCreateHtmlAudio(track);

    this.cancelHtmlFade();
    nextAudio.volume = 0;
    const playPromise = nextAudio.play();
    if (playPromise) {
      playPromise.catch(() => {
        if (this.activeHtmlTrack === track) {
          this.activeHtmlTrack = null;
          this.playingTrack = null;
        }
      });
    }

    this.activeHtmlTrack = track;
    this.playingTrack = track;

    const startTime = performance.now();
    const prevStartVol = prevAudio ? prevAudio.volume : 0;
    const durMs = FADE_IN_SEC * 1000;

    const step = (now: number) => {
      if (seq !== this.transitionSeq || this.muted) return;
      const t = Math.min(1, (now - startTime) / durMs);
      nextAudio.volume = Math.min(TARGET_VOLUME, TARGET_VOLUME * t);
      if (prevAudio && prevAudio !== nextAudio) {
        prevAudio.volume = Math.max(0, prevStartVol * (1 - t));
        if (t >= 1) {
          prevAudio.pause();
          prevAudio.currentTime = 0;
        }
      }
      if (t < 1) {
        this.htmlFadeRaf = requestAnimationFrame(step);
      } else {
        this.htmlFadeRaf = null;
      }
    };
    this.htmlFadeRaf = requestAnimationFrame(step);
  }

  private fadeOutAll(fadeSec: number): void {
    this.transitionSeq++;
    this.playingTrack = null;

    if (this.activeWebNode) {
      this.stopWebAudioNode(this.activeWebNode, fadeSec);
      this.activeWebNode = null;
    }

    if (this.activeHtmlTrack) {
      const audio = this.htmlAudios.get(this.activeHtmlTrack);
      this.activeHtmlTrack = null;
      this.cancelHtmlFade();
      if (audio && !audio.paused) {
        const startVol = audio.volume;
        const startTime = performance.now();
        const durMs = Math.max(60, fadeSec * 1000);
        const step = (now: number) => {
          const t = Math.min(1, (now - startTime) / durMs);
          audio.volume = Math.max(0, startVol * (1 - t));
          if (t < 1) {
            this.htmlFadeRaf = requestAnimationFrame(step);
          } else {
            audio.pause();
            this.htmlFadeRaf = null;
          }
        };
        this.htmlFadeRaf = requestAnimationFrame(step);
      }
    }
  }

  private pauseForBackground(): void {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
    if (this.activeHtmlTrack) {
      const audio = this.htmlAudios.get(this.activeHtmlTrack);
      if (audio && !audio.paused) audio.pause();
    }
  }

  private resumeFromBackground(): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.activeHtmlTrack) {
      const audio = this.htmlAudios.get(this.activeHtmlTrack);
      if (audio && audio.paused) audio.play().catch(() => {});
    }
  }

  getDebugState(): {
    desiredTrack: BgmTrack;
    playingTrack: BgmTrack;
    muted: boolean;
    unlocked: boolean;
    mode: 'webaudio' | 'htmlaudio';
    loadedTracks: string[];
    failedTracks: string[];
  } {
    return {
      desiredTrack: this.desiredTrack,
      playingTrack: this.playingTrack,
      muted: this.muted,
      unlocked: this.unlocked,
      mode: this.useWebAudio() ? 'webaudio' : 'htmlaudio',
      loadedTracks: [...this.buffers.keys()],
      failedTracks: [...this.failedTracks],
    };
  }
}

export const bgm = new BgmEngine();
