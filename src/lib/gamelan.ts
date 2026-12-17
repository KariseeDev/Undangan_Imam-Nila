/**
 * Musik latar gamelan yang DISINTESIS dengan Web Audio API —
 * tanpa berkas audio eksternal, ringan, dan berjalan offline.
 *
 * Meniru laras pelog/slendro sederhana: pukulan saron dengan
 * partial metalik, gong rendah tiap 32 ketukan, kenong tiap 16,
 * plus ruang gema (delay + lowpass) agar terasa meditatif.
 *
 * Musik TIDAK autoplay — hanya mulai saat tamu menekan
 * "Buka Undangan" atau tombol musik (sesyarat interaksi pengguna).
 */

type Listener = (playing: boolean) => void;

/** D — E — G — A — C' (nuansa pelog lima nada) */
const SCALE = [293.66, 329.63, 392.0, 440.0, 523.25];
const PHRASE_A = [0, -1, 2, -1, 3, -1, 2, 1, 0, -1, 1, 2, 1, -1, 0, -1];
const PHRASE_B = [2, -1, 3, -1, 4, -1, 3, 2, 3, 2, 1, -1, 0, -1, -1, -1];
const STEP_SECONDS = 0.52;

class GamelanPlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: number | null = null;
  private nextTime = 0;
  private step = 0;
  private listeners = new Set<Listener>();

  playing = false;

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.playing);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  private ensureContext() {
    if (this.ctx) return;
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0.16;

    // Ruang gema: delay + feedback + lowpass (nuansa pendopo)
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.42;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.3;
    const damp = ctx.createBiquadFilter();
    damp.type = "lowpass";
    damp.frequency.value = 1700;
    const wet = ctx.createGain();
    wet.gain.value = 0.32;

    this.master.connect(ctx.destination);
    this.master.connect(delay);
    delay.connect(damp);
    damp.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(ctx.destination);
  }

  /** Satu pukulan nada bergaya saron/bonang. */
  private strike(freq: number, when: number, velocity: number, decay = 2.4) {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(velocity, 0.001), when + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + decay);

    const fundamental = ctx.createOscillator();
    fundamental.type = "sine";
    fundamental.frequency.value = freq;

    const overtone = ctx.createOscillator();
    overtone.type = "sine";
    overtone.frequency.value = freq * 2.76; // partial metalik khas gamelan
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.26;

    const shimmer = ctx.createOscillator();
    shimmer.type = "sine";
    shimmer.frequency.value = freq * 5.4;
    const shimmerGain = ctx.createGain();
    shimmerGain.gain.value = 0.07;

    fundamental.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(gain);
    gain.connect(master);

    [fundamental, overtone, shimmer].forEach((osc) => {
      osc.start(when);
      osc.stop(when + decay + 0.1);
    });
  }

  private gong(when: number) {
    this.strike(73.42, when, 0.5, 6.5);
    this.strike(146.83, when, 0.12, 4);
  }

  /** Penjadwalan look-ahead agar tempo stabil. */
  private scheduleAhead() {
    const ctx = this.ctx;
    if (!ctx) return;
    while (this.nextTime < ctx.currentTime + 0.6) {
      const idx = this.step % 32;
      const phrase = idx < 16 ? PHRASE_A : PHRASE_B;
      const note = phrase[idx % 16];
      const jitter = (Math.random() - 0.5) * 0.02;

      if (note >= 0) {
        this.strike(SCALE[note], this.nextTime + jitter, 0.34 + Math.random() * 0.3);
      }
      if (idx % 16 === 8) this.strike(SCALE[4] * 2, this.nextTime, 0.22, 1.6); // kenong
      if (idx === 0) this.gong(this.nextTime);

      this.step += 1;
      this.nextTime += STEP_SECONDS;
    }
  }

  async start() {
    if (this.playing) return;
    try {
      this.ensureContext();
      const ctx = this.ctx;
      if (!ctx) return;
      await ctx.resume();
      this.nextTime = ctx.currentTime + 0.12;
      this.playing = true;
      this.emit();
      this.scheduleAhead();
      this.timer = window.setInterval(() => this.scheduleAhead(), 200);
    } catch {
      // Audio tidak tersedia — abaikan secara anggun.
    }
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    void this.ctx?.suspend();
    this.emit();
  }

  toggle() {
    if (this.playing) this.stop();
    else void this.start();
  }
}

/** Singleton — dipakai Cover (mulai saat buka) & MusicPlayer. */
export const gamelan = new GamelanPlayer();
