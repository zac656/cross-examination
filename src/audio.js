// Synthesised sound effects (Web Audio API). No audio files, no music.
// Sound is off until the player turns it on; the AudioContext is only
// created then (browsers require a click before audio can start).

import { onSettingsChange } from './settings.js';

let ctx = null;
let master = null;
let enabled = false;
let noise = null;

onSettingsChange(s => setEnabled(s.sound));

function setEnabled(on) {
  enabled = on;
  if (!on) return;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
}

function noiseBuffer() {
  if (noise) return noise;
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return noise;
}

function env(gainNode, t, peak, attack, decay) {
  const g = gainNode.gain;
  g.setValueAtTime(0.0001, t);
  g.exponentialRampToValueAtTime(peak, t + attack);
  g.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function tone(t, { type = 'sine', from, to = from, dur, peak = 0.5, attack = 0.005 }) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  if (to !== from) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  env(g, t, peak, attack, dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + attack + dur + 0.05);
}

function burst(t, { type = 'bandpass', freq = 1000, q = 1, dur = 0.1, peak = 0.4, attack = 0.003 }) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer();
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = ctx.createGain();
  env(g, t, peak, attack, dur);
  src.connect(f).connect(g).connect(master);
  src.start(t, Math.random());
  src.stop(t + attack + dur + 0.05);
}

const SOUNDS = {
  // two wooden knocks
  gavel(t) {
    for (const dt of [0, 0.2]) {
      tone(t + dt, { from: 180, to: 70, dur: 0.14, peak: 0.7 });
      burst(t + dt, { freq: 1400, q: 1.2, dur: 0.05, peak: 0.5 });
    }
  },
  // exhibit set down on the easel
  thunk(t) {
    tone(t, { from: 110, to: 48, dur: 0.22, peak: 0.6 });
    burst(t, { type: 'lowpass', freq: 500, dur: 0.08, peak: 0.35 });
  },
  // crowd murmur: band-passed noise with a wobbling swell
  murmur(t) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer();
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.value = 450;
    f1.Q.value = 0.9;
    const g = ctx.createGain();
    const dur = 1.8;
    const steps = 40;
    const curve = new Float32Array(steps);
    for (let i = 0; i < steps; i++) {
      const x = i / (steps - 1);
      const shape = Math.sin(Math.PI * x) ** 1.5;
      curve[i] = 0.0001 + 0.22 * shape * (0.65 + 0.35 * Math.random());
    }
    g.gain.setValueCurveAtTime(curve, t, dur);
    src.connect(f1).connect(g).connect(master);
    src.start(t, Math.random());
    src.stop(t + dur + 0.05);
  },
  // paper
  rustle(t) {
    for (let i = 0; i < 4; i++) {
      burst(t + i * 0.07 + Math.random() * 0.03, { type: 'highpass', freq: 2600, dur: 0.06, peak: 0.18 });
    }
  },
  // Kant's pocket watch
  tick(t) {
    tone(t, { type: 'square', from: 2400, dur: 0.012, peak: 0.08, attack: 0.001 });
    tone(t + 0.28, { type: 'square', from: 1900, dur: 0.012, peak: 0.07, attack: 0.001 });
  },
};

export function play(name) {
  if (!enabled || !ctx || !SOUNDS[name]) return;
  try {
    SOUNDS[name](ctx.currentTime + 0.01);
  } catch (err) {
    console.warn('sound failed', name, err);
  }
}
