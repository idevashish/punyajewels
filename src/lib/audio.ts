"use client";

/**
 * Optional ambient shimmer sound using Web Audio API.
 * Strictly off by default; initialized only on explicit user toggle.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private active = false;

  public isPlaying() {
    return this.active;
  }

  public start() {
    if (typeof window === "undefined" || this.active) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.032, ctx.currentTime + 2.2);
    master.connect(ctx.destination);

    // Soft warm harmonic fifth drone (D3, A3, F#4) very low in volume
    const freqs = [146.83, 220.0, 369.99];
    const oscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = idx === 2 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(idx === 2 ? 900 : 420, ctx.currentTime);
      g.gain.setValueAtTime(idx === 2 ? 0.14 : 0.28, ctx.currentTime);
      osc.connect(filter);
      filter.connect(g);
      g.connect(master);
      osc.start();
      return osc;
    });

    this.ctx = ctx;
    this.gainNode = master;
    this.oscillators = oscs;
    this.active = true;
  }

  public stop() {
    if (!this.active || !this.ctx || !this.gainNode) return;
    const now = this.ctx.currentTime;
    this.gainNode.gain.cancelScheduledValues(now);
    this.gainNode.gain.setValueAtTime(Math.max(this.gainNode.gain.value, 0.0001), now);
    this.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    const oldCtx = this.ctx;
    const oldOscs = this.oscillators;
    window.setTimeout(() => {
      oldOscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      oldCtx.close().catch(() => {});
    }, 680);

    this.ctx = null;
    this.gainNode = null;
    this.oscillators = [];
    this.active = false;
  }

  public toggle(): boolean {
    if (this.active) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

export const ambientAudio = new AmbientAudioEngine();
