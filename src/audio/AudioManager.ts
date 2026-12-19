import { GIFT_CONFIG } from '../config/gift';

export type AudioSourceMode = 'mp3' | 'ambient' | 'idle';

/**
 * Manages background music:
 * 1. Automatically plays /audio/capital-letters.mp3 (full track or configured startTime/endTime segment)
 *    with smooth fade-in when the file is placed in public/audio/capital-letters.mp3.
 * 2. Falls back cleanly to a warm Web Audio synth-piano ambient chord progression if the MP3 is not yet added.
 */
export class AudioManager {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientTimer: number | null = null;
  private fadeTimer: number | null = null;

  private isMuted = false;
  private isStarted = false;
  private sourceMode: AudioSourceMode = 'idle';
  private onStateChange?: (state: { playing: boolean; muted: boolean; mode: AudioSourceMode }) => void;

  constructor(onStateChange?: (state: { playing: boolean; muted: boolean; mode: AudioSourceMode }) => void) {
    this.onStateChange = onStateChange;
  }

  private emitState(): void {
    this.onStateChange?.({
      playing: this.isStarted && !this.isMuted,
      muted: this.isMuted,
      mode: this.sourceMode,
    });
  }

  /**
   * Dipanggil langsung dari handler klik "Buka Buket".
   * new Audio + play() dijalankan sinkron di task yang sama dengan gestur pengguna,
   * supaya autoplay policy iOS Safari tetap mengizinkan lagu diputar.
   */
  public start(): void {
    if (this.isStarted) return;
    this.isStarted = true;
    this.isMuted = false;

    const { mp3Path, startTime, endTime, fadeInSeconds, volume } = GIFT_CONFIG.audio;

    const el = new Audio(mp3Path);
    el.loop = endTime === null;
    el.volume = 0;
    el.preload = 'auto';

    const setStartPosition = () => {
      if (startTime > 0 && Number.isFinite(el.duration) && startTime < el.duration) {
        el.currentTime = startTime;
      }
    };

    // If metadata is already known (cached), seek now; otherwise seek on loadedmetadata
    if (el.readyState >= 1) setStartPosition();
    el.addEventListener('loadedmetadata', setStartPosition, { once: true });

    if (endTime !== null) {
      el.addEventListener('timeupdate', () => {
        if (el.currentTime >= endTime) {
          el.currentTime = startTime;
        }
      });
    }

    this.audioEl = el;
    this.sourceMode = 'mp3';
    this.fadeMp3Volume(0, volume, fadeInSeconds);

    const playPromise = el.play();
    if (playPromise) {
      playPromise
        .then(() => {
          setStartPosition();
          this.emitState();
        })
        .catch(() => {
          // File MP3 tidak ada / diblokir: jatuh ke ambient piano
          this.audioEl = null;
          this.sourceMode = 'idle';
          this.startAmbientFallback(volume);
        });
    } else {
      this.emitState();
    }
  }

  private fadeMp3Volume(from: number, to: number, seconds: number): void {
    if (!this.audioEl) return;
    if (this.fadeTimer !== null) window.clearInterval(this.fadeTimer);

    const steps = Math.max(1, Math.floor(seconds * 25));
    let step = 0;
    this.audioEl.volume = from;

    this.fadeTimer = window.setInterval(() => {
      if (!this.audioEl) return;
      step += 1;
      const t = Math.min(1, step / steps);
      this.audioEl.volume = this.isMuted ? 0 : from + (to - from) * t;
      if (t >= 1 && this.fadeTimer !== null) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, 40);
  }

  private startAmbientFallback(targetVolume: number): void {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(Math.max(0.05, targetVolume * 0.24), ctx.currentTime + 2.4);
      master.connect(ctx.destination);

      this.audioCtx = ctx;
      this.masterGain = master;
      this.sourceMode = 'ambient';

      // Dreamy cinematic pop-ballad progression (Abmaj7 -> Fm9 -> Dbmaj7 -> Eb6)
      const chords = [
        [207.65, 261.63, 311.13, 392.0, 523.25],
        [174.61, 207.65, 261.63, 311.13, 392.0],
        [138.59, 207.65, 261.63, 349.23, 415.3],
        [155.56, 233.08, 311.13, 392.0, 466.16],
      ];

      let chordIdx = 0;

      const playChord = () => {
        if (!this.audioCtx || !this.masterGain || this.audioCtx.state === 'closed') return;
        const now = this.audioCtx.currentTime;
        const notes = chords[chordIdx % chords.length];
        chordIdx += 1;

        notes.forEach((freq, nIdx) => {
          if (!this.audioCtx || !this.masterGain) return;
          const osc = this.audioCtx.createOscillator();
          const filter = this.audioCtx.createBiquadFilter();
          const gain = this.audioCtx.createGain();

          osc.type = nIdx === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now + nIdx * 0.14);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1150, now);
          filter.frequency.exponentialRampToValueAtTime(420, now + 4.2);

          const startAt = now + nIdx * 0.14;
          gain.gain.setValueAtTime(0.0001, startAt);
          gain.gain.linearRampToValueAtTime(nIdx === 0 ? 0.22 : 0.13, startAt + 0.55);
          gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 4.6);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.masterGain);

          osc.start(startAt);
          osc.stop(startAt + 4.8);
        });
      };

      playChord();
      this.ambientTimer = window.setInterval(playChord, 4200);
      this.emitState();
    } catch {
      this.sourceMode = 'idle';
      this.emitState();
    }
  }

  public toggleMute(): void {
    if (!this.isStarted) {
      void this.start();
      return;
    }

    this.isMuted = !this.isMuted;

    if (this.audioEl) {
      if (this.isMuted) {
        this.audioEl.pause();
      } else {
        this.audioEl.volume = GIFT_CONFIG.audio.volume;
        void this.audioEl.play().catch(() => {});
      }
    }

    if (this.audioCtx && this.masterGain) {
      const now = this.audioCtx.currentTime;
      const target = this.isMuted ? 0.0001 : Math.max(0.05, GIFT_CONFIG.audio.volume * 0.24);
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(target, now, 0.15);
    }

    this.emitState();
  }

  public dispose(): void {
    if (this.fadeTimer !== null) window.clearInterval(this.fadeTimer);
    if (this.ambientTimer !== null) window.clearInterval(this.ambientTimer);
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = '';
      this.audioEl = null;
    }
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      void this.audioCtx.close().catch(() => {});
    }
  }
}
