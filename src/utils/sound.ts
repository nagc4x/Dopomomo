import { SoundSettings } from '../shared/types';

export type SoundEffectName =
  | 'click'
  | 'addToCart'
  | 'coupon'
  | 'orderConfirmed'
  | 'payment'
  | 'partnerAssigned'
  | 'notification'
  | 'delivered'
  | 'achievement';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private settings: SoundSettings = {
    soundEnabled: true,
    musicEnabled: false,
    volume: 0.65,
    trackingSpeed: 1,
  };
  private userInteracted = false;

  public updateSettings(next: SoundSettings) {
    const wasMusic = this.settings.musicEnabled;
    this.settings = next;
    if (this.userInteracted) {
      if (!wasMusic && next.musicEnabled) {
        this.startMusicLoop();
      } else if (wasMusic && !next.musicEnabled) {
        this.stopMusicLoop();
      }
    }
  }

  public unlock() {
    this.userInteracted = true;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.settings.musicEnabled && this.musicTimer === null) {
      this.startMusicLoop();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    delay = 0,
    gainScale = 0.22
  ) {
    if (!this.ctx || !this.settings.soundEnabled) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    const peak = Math.max(0.001, gainScale * this.settings.volume);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public play(effect: SoundEffectName) {
    this.unlock();
    if (!this.settings.soundEnabled || !this.ctx) return;

    switch (effect) {
      case 'click':
        this.playTone(540, 0.06, 'triangle', 0, 0.12);
        break;
      case 'addToCart':
        this.playTone(523.25, 0.09, 'sine', 0, 0.18);
        this.playTone(659.25, 0.12, 'sine', 0.06, 0.2);
        break;
      case 'coupon':
        this.playTone(523.25, 0.1, 'triangle', 0, 0.18);
        this.playTone(659.25, 0.1, 'triangle', 0.07, 0.18);
        this.playTone(783.99, 0.12, 'triangle', 0.14, 0.2);
        this.playTone(1046.5, 0.22, 'sine', 0.21, 0.22);
        break;
      case 'payment':
        this.playTone(880, 0.08, 'sine', 0, 0.2);
        this.playTone(1318.5, 0.2, 'sine', 0.07, 0.22);
        break;
      case 'orderConfirmed':
        this.playTone(440, 0.14, 'triangle', 0, 0.18);
        this.playTone(554.37, 0.14, 'triangle', 0.09, 0.18);
        this.playTone(659.25, 0.26, 'sine', 0.18, 0.24);
        break;
      case 'partnerAssigned':
        this.playTone(587.33, 0.09, 'square', 0, 0.08);
        this.playTone(783.99, 0.13, 'square', 0.11, 0.08);
        break;
      case 'notification':
        this.playTone(987.77, 0.16, 'sine', 0, 0.15);
        this.playTone(1318.51, 0.2, 'sine', 0.08, 0.12);
        break;
      case 'delivered':
        // Playful comedic reveal: bright setup then gentle comical slide
        this.playTone(523.25, 0.12, 'triangle', 0, 0.18);
        this.playTone(493.88, 0.12, 'triangle', 0.13, 0.16);
        this.playTone(466.16, 0.12, 'triangle', 0.26, 0.15);
        this.playTone(392.0, 0.36, 'sawtooth', 0.39, 0.09);
        break;
      case 'achievement':
        this.playTone(587.33, 0.1, 'triangle', 0, 0.2);
        this.playTone(739.99, 0.1, 'triangle', 0.08, 0.2);
        this.playTone(880, 0.12, 'triangle', 0.16, 0.22);
        this.playTone(1174.66, 0.28, 'sine', 0.24, 0.25);
        break;
    }
  }

  public startMusicLoop() {
    if (typeof window === 'undefined' || this.musicTimer !== null) return;
    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23];
    let step = 0;

    const tick = () => {
      if (!this.settings.musicEnabled || !this.ctx) return;
      const freq = notes[step % notes.length];
      step += 1;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const level = Math.max(0.001, 0.045 * this.settings.volume);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(level, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.58);
    };

    tick();
    this.musicTimer = window.setInterval(tick, 650);
  }

  public stopMusicLoop() {
    if (this.musicTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
