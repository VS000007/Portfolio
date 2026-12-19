/**
 * SoundManager — calm ambient music + soft typing ticks.
 *
 * Everything is generated live with the Web Audio API, so there are NO audio
 * files to download or license. The music is a slow, endless pattern built on
 * Raag Bhupali (D E F# A B), a gentle pentatonic scale that suits an Indian
 * portfolio: a soft drone underneath, with an occasional bell-like note.
 *
 * Browsers block sound until the visitor interacts with the page, so call
 * sound.start() from a click handler (the BEGIN button).
 */

const STORAGE_KEY = 'portfolio-sound';

// D major pentatonic (Bhupali): D4 E4 F#4 A4 B4 D5 E5 F#5 A5
const SCALE = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
const DRONE_ROOT = 73.42; // D2
const DRONE_FIFTH = 110.0; // A2

const MUSIC_LEVEL = 0.5; // overall music loudness (0–1)
const SFX_LEVEL = 0.8; // overall typing-tick loudness (0–1)

/** Build a soft synthetic "room" so notes bloom and fade like in a hall. */
function makeImpulse(ctx, seconds = 3.4, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return impulse;
}

function makeNoise(ctx, seconds = 0.08) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/** Create the shared audio graph. Returns the nodes other helpers need. */
export function buildGraph(ctx) {
  const master = ctx.createGain();
  master.gain.value = 0;

  // Safety net so nothing can ever get painfully loud
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.knee.value = 12;
  limiter.ratio.value = 6;
  limiter.attack.value = 0.005;
  limiter.release.value = 0.25;
  master.connect(limiter);
  limiter.connect(ctx.destination);

  // Music: dry + reverb
  const musicBus = ctx.createGain();
  musicBus.gain.value = MUSIC_LEVEL;
  const reverb = ctx.createConvolver();
  reverb.buffer = makeImpulse(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.55;
  musicBus.connect(master);
  musicBus.connect(reverb);
  reverb.connect(wet);
  wet.connect(master);

  // Typing ticks: dry only
  const sfxBus = ctx.createGain();
  sfxBus.gain.value = SFX_LEVEL;
  sfxBus.connect(master);

  return { master, musicBus, sfxBus, noise: makeNoise(ctx) };
}

/** One soft, bell-like note with a slow fade. */
export function playNote(ctx, bus, when, freq, level = 0.085) {
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, when);
  out.gain.exponentialRampToValueAtTime(level, when + 0.05);
  out.gain.exponentialRampToValueAtTime(0.0001, when + 4.2);
  out.connect(bus);

  const a = ctx.createOscillator();
  a.type = 'sine';
  a.frequency.value = freq;

  const b = ctx.createOscillator();
  b.type = 'triangle';
  b.frequency.value = freq * 2;
  b.detune.value = 4;
  const bGain = ctx.createGain();
  bGain.gain.value = 0.18;

  a.connect(out);
  b.connect(bGain);
  bGain.connect(out);

  a.start(when);
  b.start(when);
  a.stop(when + 4.4);
  b.stop(when + 4.4);
}

/** A soft keyboard-style tick (tiny filtered click + faint low "thock"). */
export function playTick(ctx, bus, noise, when) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 1900 + Math.random() * 1500;
  band.Q.value = 1.1;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, when);
  env.gain.exponentialRampToValueAtTime(0.16, when + 0.002);
  env.gain.exponentialRampToValueAtTime(0.0001, when + 0.04);
  src.connect(band);
  band.connect(env);
  env.connect(bus);
  src.start(when);
  src.stop(when + 0.06);

  const thock = ctx.createOscillator();
  thock.type = 'sine';
  thock.frequency.setValueAtTime(210 + Math.random() * 50, when);
  thock.frequency.exponentialRampToValueAtTime(110, when + 0.03);
  const tGain = ctx.createGain();
  tGain.gain.setValueAtTime(0.0001, when);
  tGain.gain.exponentialRampToValueAtTime(0.05, when + 0.003);
  tGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.045);
  thock.connect(tGain);
  tGain.connect(bus);
  thock.start(when);
  thock.stop(when + 0.06);
}

/** Warm, barely-moving drone (D + A) that the notes float on top of. */
function startDrone(ctx, bus) {
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.06;
  filter.connect(droneGain);
  droneGain.connect(bus);

  [
    [DRONE_ROOT, 'sine', 1],
    [DRONE_ROOT * 2, 'triangle', 0.4],
    [DRONE_FIFTH, 'sine', 0.7],
  ].forEach(([f, type, amp]) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = f;
    osc.detune.value = (Math.random() - 0.5) * 8;
    const g = ctx.createGain();
    g.gain.value = amp;
    osc.connect(g);
    g.connect(filter);
    osc.start();
  });

  // Slow breathing in the drone volume
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoDepth = ctx.createGain();
  lfoDepth.gain.value = 0.02;
  lfo.connect(lfoDepth);
  lfoDepth.connect(droneGain.gain);
  lfo.start();
}

class SoundManager {
  constructor() {
    this.ctx = null;
    this.graph = null;
    this.started = false;
    this.noteTimer = null;
    this.noteIndex = 3;
    this.lastTick = 0;
    this.enabled = true;
    try {
      this.enabled = window.localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch (e) {
      /* storage can be blocked; default to on */
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx || !this.started) return;
        if (document.hidden) {
          this.ctx.suspend();
        } else if (this.enabled) {
          this.ctx.resume();
        }
      });
    }
  }

  isEnabled() {
    return this.enabled;
  }

  /** Call from a click handler. Safe to call more than once. */
  start() {
    if (this.started) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.graph = buildGraph(this.ctx);
      startDrone(this.ctx, this.graph.musicBus);
      this.started = true;
      if (this.enabled) {
        this.ctx.resume();
        this._fadeTo(1, 2.5);
        this._scheduleNote(1200);
      } else {
        this.ctx.suspend();
      }
    } catch (e) {
      this.started = false;
    }
  }

  setEnabled(on) {
    this.enabled = on;
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch (e) {
      /* ignore */
    }
    if (!this.started) {
      this.start();
      return;
    }
    if (on) {
      this.ctx.resume();
      this._fadeTo(1, 0.8);
      this._scheduleNote(600);
    } else {
      this._fadeTo(0, 0.5);
      clearTimeout(this.noteTimer);
      setTimeout(() => {
        if (!this.enabled && this.ctx) this.ctx.suspend();
      }, 700);
    }
  }

  /** Soft tick for each typed character (rate-limited so it never buzzes). */
  typeTick() {
    if (!this.started || !this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (now - this.lastTick < 0.055) return;
    this.lastTick = now;
    playTick(this.ctx, this.graph.sfxBus, this.graph.noise, now + 0.005);
  }

  _fadeTo(value, seconds) {
    const g = this.graph.master.gain;
    const t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(value, t + seconds);
  }

  _scheduleNote(delayMs) {
    clearTimeout(this.noteTimer);
    this.noteTimer = setTimeout(() => {
      if (!this.enabled || !this.ctx) return;
      if (this.ctx.state === 'running' && Math.random() > 0.2) {
        // Wander gently up and down the scale
        const step = Math.random() < 0.5 ? -1 : 1;
        const jump = Math.random() < 0.25 ? 2 : 1;
        this.noteIndex = Math.max(0, Math.min(SCALE.length - 1, this.noteIndex + step * jump));
        playNote(this.ctx, this.graph.musicBus, this.ctx.currentTime + 0.05, SCALE[this.noteIndex]);
      }
      this._scheduleNote(2400 + Math.random() * 3200);
    }, delayMs);
  }
}

export const sound = new SoundManager();
