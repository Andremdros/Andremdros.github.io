// Every sound is made here, from noise and sine waves. Nothing is downloaded, and no audio exists before the first touch of the visitor.
import { GRADE, beats } from './grade.js'
const KNOCKS = Object.fromEntries(Object.values(GRADE).map((g) => [g.key, g.knocks]))
// The rarest card has a voice that no pack has: a great bell, the same in every pack.
const BELL = [[0.5, 0.55, 3.4], [1, 1, 2.8], [1.19, 0.34, 2.1], [1.5, 0.22, 1.8], [2, 0.5, 1.7], [2.74, 0.26, 1.1], [3.76, 0.16, 0.8], [5.4, 0.10, 0.5]], bell = { part: BELL, up: 0.003, glide: 1 }
// A pack is one instrument: `base` in Hz, the steps of its scale, the partials of its voice [ratio, level, seconds], the colour of its foil, and the length of its room.
export const VOICE = {
  delta: { base: 293.66, steps: [1, 1.125, 1.25, 1.5, 1.6875, 2, 2.25, 3], part: [[1, 1, 1.1], [2, 0.18, 0.7], [3, 0.05, 0.4]], soft: 0.05, glide: 0.94, foil: 3400, q: 0.8, room: 2.4, low: 55, mark: 'wind' },
  herois: { base: 349.23, steps: [1, 1.25, 1.5, 1.875, 2, 2.5, 3, 3.75], part: [[1, 1, 1.8], [2, 0.5, 1.3], [3, 0.28, 0.9], [4.2, 0.16, 0.6], [5.4, 0.08, 0.4]], soft: 0.004, glide: 1, foil: 2600, q: 0.7, room: 3.2, low: 65, mark: 'sand' },
  fogo: { base: 220, steps: [1, 1.2, 1.5, 1.8, 2, 2.4, 3, 3.6], part: [[1, 1, 1.5], [1.006, 0.7, 1.5], [2.01, 0.2, 0.8]], soft: 0.09, glide: 0.97, foil: 2100, q: 0.6, room: 2.8, low: 44, mark: 'ember' },
  chaos: { base: 329.63, steps: [1, 1.0667, 1.4142, 1.5, 2, 2.1333, 2.8284, 3], part: [[1, 0.7, 0.5], [2.76, 0.6, 0.45], [5.4, 0.45, 0.3], [8.93, 0.25, 0.2]], soft: 0.001, glide: 1, foil: 5200, q: 1.4, room: 1.4, low: 50, mark: 'glass' },
  dark: { base: 130.81, steps: [1, 1.1892, 1.4983, 1.7818, 2, 2.3784, 2.9966, 4], part: [[1, 1, 2.4], [2.997, 0.22, 1.6], [6.1, 0.07, 1.1]], soft: 0.16, glide: 1.03, foil: 1500, q: 0.6, room: 4, low: 36, mark: 'void' },
  balance: { base: 392, steps: [1, 1.125, 1.3333, 1.5, 2, 2.25, 2.6667, 3], part: [[1, 1, 0.42], [3.93, 0.3, 0.16], [9.2, 0.1, 0.07]], soft: 0.001, glide: 1, foil: 2900, q: 1, room: 1.7, low: 49, mark: 'mirror' },
  mega: { base: 246.94, steps: [1, 1.2599, 1.4983, 1.8877, 2, 2.5198, 2.9966, 3.7755], part: [[1, 0.8, 0.7], [2, 0.45, 0.6], [3, 0.32, 0.5], [4, 0.24, 0.4], [5, 0.18, 0.3], [6, 0.12, 0.25]], soft: 0.008, glide: 0.98, foil: 3900, q: 0.9, room: 1.9, low: 62, mark: 'pulse' },
  mato: { base: 440, steps: [1, 1.125, 1.25, 1.5, 1.6667, 2, 2.25, 2.5], part: [[1, 1, 0.32], [2.8, 0.22, 0.14], [5.2, 0.06, 0.08]], soft: 0.003, glide: 1, foil: 4300, q: 0.9, room: 1.2, low: 58, mark: 'grass' },
  ceu: { base: 277.18, steps: [1, 1.125, 1.3333, 1.5, 1.7778, 2, 2.25, 2.6667], part: [[1, 1, 1.9], [2, 0.12, 1.2], [1.004, 0.5, 2]], soft: 0.14, glide: 0.98, foil: 3600, q: 0.6, room: 3.6, low: 52, mark: 'air' },
  mare: { base: 233.08, steps: [1, 1.1892, 1.3348, 1.4983, 1.7818, 2, 2.3784, 2.6697], part: [[1, 1, 1], [2, 0.3, 0.5], [3.01, 0.06, 0.3]], soft: 0.02, glide: 0.82, foil: 2400, q: 0.6, room: 2.6, low: 46, mark: 'wave' },
  rocha: { base: 164.81, steps: [1, 1.1892, 1.3348, 1.4983, 1.7818, 2, 2.3784, 2.9966], part: [[1, 1, 0.5], [1.58, 0.42, 0.26], [2.46, 0.2, 0.16]], soft: 0.002, glide: 1.04, foil: 1700, q: 0.7, room: 1.5, low: 34, mark: 'stone' },
  gelo: { base: 523.25, steps: [1, 1.125, 1.4142, 1.5, 1.875, 2, 2.25, 2.8284], part: [[1, 1, 2.6], [2.76, 0.34, 1.9], [5.4, 0.14, 1.1]], soft: 0.003, glide: 1, foil: 6100, q: 1.6, room: 3.6, low: 48, mark: 'ice' },
  aco: { base: 196, steps: [1, 1.125, 1.4983, 1.6818, 2, 2.25, 2.9966, 3.3636], part: [[1, 0.8, 1.1], [2.41, 0.5, 0.9], [3.9, 0.34, 0.7], [6.24, 0.2, 0.5]], soft: 0.002, glide: 1, foil: 4700, q: 1.8, room: 1.3, low: 42, mark: 'blade' },
  ouro: { base: 174.61, steps: [1, 1.2599, 1.4983, 1.6818, 2, 2.5198, 2.9966, 3.3636], part: [[1, 1, 2.6], [1.5, 0.3, 1.9], [2.01, 0.42, 1.6], [2.9, 0.16, 1]], soft: 0.01, glide: 1, foil: 3000, q: 0.8, room: 3, low: 40, mark: 'coin' },
  prisma: { base: 311.13, steps: [1, 1.2599, 1.4983, 1.8877, 2, 2.2449, 2.5198, 2.9966], part: [[1, 1, 2.8], [1.005, 0.5, 2.8], [2, 0.3, 2], [3, 0.16, 1.4], [5.04, 0.07, 1]], soft: 0.03, glide: 1, foil: 5600, q: 1.2, room: 4.4, low: 39, mark: 'spin' },
}
const random = (s) => () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
// `C` is any audio context, so a test can render the same sounds offline and measure them.
export const instrument = (C, name, to = C.destination) => {
  const V = VOICE[name], R = random(name.length * 977 + V.foil), jit = (k = 0.04) => 1 + (R() - 0.5) * 2 * k
  const master = C.createGain(), squash = C.createDynamicsCompressor(), dry = C.createGain(), wet = C.createGain(), room = C.createConvolver()
  squash.threshold.value = -14; squash.ratio.value = 12; squash.attack.value = 0.003; squash.release.value = 0.2; dry.connect(master); wet.connect(room).connect(master); master.connect(squash).connect(to); wet.gain.value = 0.34
  const noise = C.createBuffer(1, C.sampleRate * 2, C.sampleRate); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1 }
  { const n = Math.round(C.sampleRate * V.room), b = C.createBuffer(2, n, C.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; const k = name === 'dark' ? 0.10 : name === 'chaos' ? 0.7 : 0.32; for (let i = 0; i < n; i++) { lp += (R() * 2 - 1 - lp) * k; d[i] = lp * (1 - i / n) ** 3.2 } } room.buffer = b }
  const now = () => C.currentTime + 0.005, bus = (vol, pan = 0) => { const g = C.createGain(); g.gain.value = vol; if (pan) { const p = C.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(dry); p.connect(wet) } else { g.connect(dry); g.connect(wet) } return g }
  const shape = (g, t, up, hold, down, v) => { g.setValueAtTime(0.0001, t); g.exponentialRampToValueAtTime(v, t + up); g.setValueAtTime(v, t + up + hold); g.exponentialRampToValueAtTime(0.0001, t + up + hold + down) }
  const hiss = (t, { up = 0.005, hold = 0, down = 0.1, f0, f1 = f0, q = 0.8, vol, type = 'bandpass', pan = 0 }) => { const s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + up + hold + down); shape(g.gain, t, up, hold, down, vol); s.connect(f).connect(g).connect(bus(1, pan)); s.start(t, R() * 1.5); s.stop(t + up + hold + down + 0.05) }
  const tone = (t, f, { vol = 0.1, up = V.soft, len = 1, pan = 0, part = V.part, glide = V.glide } = {}) => { const o = bus(1, pan); for (const [r, l, d] of part) { if (f * r > 15000) continue; const s = C.createOscillator(), g = C.createGain(); s.frequency.setValueAtTime(f * r * glide, t); s.frequency.exponentialRampToValueAtTime(f * r, t + Math.max(0.03, up * 1.5)); if (name === 'fogo') { const w = C.createOscillator(), a = C.createGain(); w.frequency.value = 5.2; a.gain.value = f * 0.007; w.connect(a).connect(s.frequency); w.start(t); w.stop(t + up + d * len + 0.1) } shape(g.gain, t, Math.max(0.002, up), 0, d * len, Math.max(0.0002, vol * l)); s.connect(g).connect(o); s.start(t); s.stop(t + up + d * len + 0.05) } }
  const thud = (t, f0, f1, d, vol) => { const s = C.createOscillator(), g = C.createGain(); s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + d * 0.6); shape(g.gain, t, 0.004, 0, d, vol); s.connect(g).connect(bus(1)); s.start(t); s.stop(t + d + 0.05) }
  const drone = (t, f, up, down, vol, wave = 'triangle') => { for (const k of [0.994, 1.007]) { const s = C.createOscillator(), l = C.createBiquadFilter(), g = C.createGain(); s.type = wave; s.frequency.value = f * k; l.type = 'lowpass'; l.frequency.setValueAtTime(f * 2, t); l.frequency.exponentialRampToValueAtTime(f * 9, t + up); shape(g.gain, t, up, 0, down, vol); s.connect(l).connect(g).connect(bus(1)); s.start(t); s.stop(t + up + down + 0.05) } }
  // the material that only this pack has; k is how much of it, from 0 to 1
  const mark = (t, k) => {
    const n = Math.round(3 + 13 * k)
    if (V.mark === 'wind') { hiss(t, { up: 0.25 + 0.3 * k, down: 0.7 + 0.8 * k, f0: 500, f1: 1900, q: 2.2, vol: 0.05 + 0.09 * k, pan: -0.5 }); hiss(t + 0.12, { up: 0.3, down: 0.6 + 0.7 * k, f0: 900, f1: 2900, q: 3, vol: 0.03 + 0.05 * k, pan: 0.5 }) }
    if (V.mark === 'sand') for (let i = 0; i < n * 2; i++) hiss(t + i * 0.035 + R() * 0.03, { down: 0.05 + 0.05 * R(), f0: 5200 + 3500 * R(), q: 3, vol: 0.02 + 0.03 * k, pan: -0.8 + 1.6 * i / n / 2 })
    if (V.mark === 'ember') { hiss(t, { up: 0.12, down: 0.6 + 0.9 * k, f0: 240, f1: 760, q: 0.7, vol: 0.12 + 0.16 * k }); for (let i = 0; i < n; i++) hiss(t + R() * (0.5 + 0.9 * k), { up: 0.001, down: 0.018 + 0.02 * R(), f0: 1400 + 2600 * R(), q: 5, vol: 0.10 + 0.12 * k, pan: R() * 1.4 - 0.7 }) }
    if (V.mark === 'glass') for (let i = 0; i < n; i++) tone(t + (R() ** 1.7) * (0.2 + 0.7 * k), 1900 + 3600 * R(), { vol: 0.018 + 0.03 * k * R(), len: 0.4 + 0.5 * R(), pan: R() * 1.6 - 0.8 })
    if (V.mark === 'void') { drone(t, V.low * 1.5, 0.3 + 0.4 * k, 1 + 1.4 * k, 0.07 + 0.12 * k, 'sawtooth'); hiss(t, { up: 0.5 + 0.4 * k, down: 0.06, f0: 2600, f1: 300, q: 1.2, vol: 0.05 + 0.08 * k }) }
    if (V.mark === 'mirror') for (let i = 0; i < Math.min(8, n); i++) { const f = V.base * V.steps[i % 8]; tone(t + i * 0.085, f, { vol: 0.05 + 0.04 * k, pan: i % 2 ? 0.85 : -0.85 }) }
    if (V.mark === 'grass') for (let i = 0; i < n; i++) hiss(t + i * 0.05 + R() * 0.03, { up: 0.012, down: 0.06 + 0.07 * R(), f0: 2600 + 1800 * R(), f1: 5200, q: 1.6, vol: 0.05 + 0.06 * k, pan: -0.7 + 1.4 * i / n })
    if (V.mark === 'air') { hiss(t, { up: 0.5 + 0.4 * k, hold: 0.1, down: 1 + 1.1 * k, f0: 800, f1: 1500, q: 1.4, vol: 0.05 + 0.08 * k, pan: -0.4 }); tone(t + 0.15, V.base * 2, { vol: 0.03 + 0.04 * k, up: 0.4, len: 1, pan: 0.4 }) }
    if (V.mark === 'wave') { hiss(t, { up: 0.35 + 0.35 * k, down: 0.8 + 1.1 * k, f0: 320, f1: 1500, q: 0.6, vol: 0.10 + 0.14 * k, pan: -0.3 }); hiss(t + 0.45, { up: 0.3, down: 0.7 + 0.8 * k, f0: 2400, f1: 600, q: 0.8, vol: 0.04 + 0.06 * k, pan: 0.4 }) }
    if (V.mark === 'stone') for (let i = 0; i < Math.min(9, n); i++) { const at = t + (R() ** 1.5) * (0.2 + 0.5 * k); thud(at, 150 + 90 * R(), 60, 0.09, 0.14 + 0.16 * k); hiss(at, { up: 0.001, down: 0.03 + 0.03 * R(), f0: 700 + 900 * R(), q: 1.2, vol: 0.10 + 0.10 * k, pan: R() - 0.5 }) }
    if (V.mark === 'ice') for (let i = 0; i < n; i++) { const at = t + (R() ** 1.4) * (0.15 + 0.6 * k); hiss(at, { up: 0.001, down: 0.012 + 0.02 * R(), f0: 5200 + 4200 * R(), q: 6, vol: 0.06 + 0.08 * k, pan: R() * 1.4 - 0.7 }); if (i % 3 === 0) tone(at, V.base * V.steps[i % 8] * 4, { vol: 0.02 + 0.02 * k, len: 0.5, pan: R() - 0.5 }) }
    if (V.mark === 'blade') { hiss(t, { up: 0.16 + 0.12 * k, down: 0.35 + 0.4 * k, f0: 2600, f1: 8200, q: 5, vol: 0.06 + 0.08 * k, pan: -0.5 }); tone(t + 0.2, V.base * 4, { vol: 0.03 + 0.04 * k, len: 0.8, pan: 0.5 }) }
    if (V.mark === 'coin') { tone(t, V.base, { vol: 0.05 + 0.07 * k, len: 0.9 }); for (let i = 0; i < n; i++) tone(t + 0.08 + R() * (0.4 + 0.7 * k), 3100 + 2300 * R(), { vol: 0.010 + 0.014 * k, up: 0.001, len: 0.10, pan: R() * 1.6 - 0.8 }) }
    if (V.mark === 'spin') { for (let i = 0; i < n; i++) tone(t + i * 0.06, V.base * V.steps[(i * 3) % 8] * (i % 3 === 2 ? 4 : 2), { vol: 0.022 + 0.024 * k, len: 0.6, pan: Math.sin(i * 1.1) * 0.9 }); hiss(t, { up: 0.3 + 0.2 * k, down: 0.7 + 0.8 * k, f0: 4200, f1: 9800, q: 4, vol: 0.025 + 0.035 * k }) }
    if (V.mark === 'pulse') for (let i = 0; i < n; i++) tone(t + i * 0.075, V.base * V.steps[(i * 2) % 5] * (i % 8 > 3 ? 2 : 1), { vol: (0.03 + 0.03 * k) * (1 - i / n * 0.6), len: 0.28, pan: Math.sin(i) * 0.5 })
  }
  const step = (i) => V.base * V.steps[i % 8] * 2 ** Math.floor(i / 8), chord = (t, list, o) => { for (const i of list) tone(t, step(i), o) }
  const knock = (t, sec, key) => beats(KNOCKS[key]).forEach((x, i, all) => {
    const at = t + sec * x, v = 0.5 + 0.5 * i / all.length
    if (key === 'ouro') { thud(at, 88, 36, 0.5, 0.5 * v); tone(at, [73.42, 73.42, 82.41, 87.31, 98][i], { ...bell, vol: 0.10 * v + 0.03, len: 0.8 }); return }
    thud(at, key === 'ataque' ? 120 : 74, 38, key === 'ataque' ? 0.42 : 0.24, (key === 'ataque' ? 0.62 : key === 'ilustra' ? 0.24 : 0.42) * v); if (key !== 'ilustra') thud(at + 0.11, 66, 36, 0.2, 0.22 * v)
    if (key === 'ataque') hiss(at, { up: 0.001, hold: 0.02, down: 0.16, f0: V.foil * 0.5, f1: V.foil, q: 0.6, vol: 0.22 * v })
    if (key === 'ilustra') tone(at, step([0, 2, 4][i]), { vol: 0.05, up: 0.25, len: 1 })
    if (key === 'especial') tone(at, step(i * 2 + 1) * 2, { vol: 0.035, len: 0.8, pan: i % 2 ? 0.6 : -0.6 })
    if (key === 'ultra') hiss(at, { up: 0.02, down: 0.22, f0: 5200, f1: 8200, q: 4, vol: 0.05 * v }) })
  // what the burst of one rarity has over the others
  const extra = {
    ultra: (t) => { hiss(t, { up: 0.02, down: 1.1, f0: 3600, f1: 9800, q: 3, vol: 0.10 }); tone(t, step(7) * 2, { vol: 0.05, len: 1.4 }) },
    ilustra: (t) => chord(t, [0, 2, 4], { vol: 0.07, up: 0.5, len: 2 }),
    ataque: (t) => { for (const d of [0, 0.13, 0.26]) { thud(t + d, 150, 40, 0.55, 0.55); hiss(t + d, { up: 0.001, down: 0.12, f0: 1500, f1: 420, q: 0.7, vol: 0.26 }) } },
    especial: (t) => { for (let i = 0; i < 16; i++) tone(t + 0.05 + i * 0.055, step(i) * 2, { vol: 0.032, len: 0.7, pan: Math.sin(i * 0.9) * 0.8 }) },
    ouro: (t) => { thud(t, 70, 30, 2.2, 0.6); tone(t, 73.42, { ...bell, vol: 0.24, len: 1.7 }); tone(t + 0.02, 146.83, { ...bell, vol: 0.10, len: 1.3 }); for (let i = 0; i < 26; i++) hiss(t + 0.1 + i * 0.05 + R() * 0.04, { up: 0.001, down: 0.05 + 0.05 * R(), f0: 6200 + 4200 * R(), q: 7, vol: 0.05, pan: R() * 1.6 - 0.8 }) },
  }
  const run = (t, list, gap, o) => list.forEach((i, k) => tone(t + k * gap, step(i), { ...o, len: k === list.length - 1 ? 2 : 0.9, pan: name === 'balance' ? (k % 2 ? 0.7 : -0.7) : 0 }))
  // the phrase when the face is seen, longer and fuller with the rarity
  const phrase = {
    dupla: (t) => { run(t, [0, 2, 4], 0.11, { vol: 0.11 }); for (const d of [0.36, 0.52]) chord(t + d, [4, 7], { vol: 0.08, len: 1.1 }) },
    ultra: (t) => { run(t, [0, 2, 4, 7, 9], 0.10, { vol: 0.12 }); chord(t + 0.5, [0, 4], { vol: 0.08, up: 0.2, len: 1.8 }) },
    ilustra: (t) => { run(t, [4, 2, 0, 2, 4, 7], 0.24, { vol: 0.09, up: Math.max(V.soft, 0.06) }); chord(t + 1.2, [0, 2, 4], { vol: 0.06, up: 0.5, len: 2.4 }) },
    ataque: (t) => { for (const [d, l] of [[0, [0, 4]], [0.16, [0, 4]], [0.32, [2, 7]], [0.62, [4, 7, 9]]]) { chord(t + d, l, { vol: 0.10, up: 0.004, len: d > 0.5 ? 2.4 : 0.5 }); thud(t + d, 110, 50, 0.2, 0.3) } },
    especial: (t) => { run(t, [0, 1, 2, 4, 5, 7, 9, 12], 0.13, { vol: 0.12 }); chord(t + 1.05, [0, 2, 4, 7], { vol: 0.065, up: 0.35, len: 3 }) },
    // in D whatever the pack: a rising call of bells, then the whole chord
    ouro: (t) => { [293.66, 369.99, 440, 587.33, 554.37, 587.33, 739.99, 880, 1174.66].forEach((f, i) => tone(t + [0, 0.17, 0.34, 0.51, 0.93, 1.10, 1.27, 1.44, 1.78][i], f, { ...bell, vol: 0.085, len: i > 7 ? 1.4 : 0.6, pan: Math.sin(i * 1.3) * 0.5 })); for (const [d, l] of [[0.51, [146.83, 220]], [1.78, [73.42, 146.83, 220, 293.66, 369.99]]]) for (const f of l) { tone(t + d, f, { ...bell, vol: 0.06, len: 1.6 }); drone(t + d, f, 0.3, d > 1 ? 3 : 1, 0.028) } },
  }
  let grains = 0
  const S = {
    master, squash,
    // speed: how fast the fold moves, 0 to 1. Called on every frame of the tear.
    tear: (speed, dt) => { grains += (12 + 170 * speed) * speed * dt; let k = Math.min(9, Math.floor(grains)); grains -= Math.floor(grains); while (k-- > 0) hiss(now() + R() * dt, { up: 0.001, down: 0.006 + 0.012 * R(), f0: V.foil * (0.7 + 0.9 * R()) * (1 + 0.5 * speed), q: 1.6, vol: (0.10 + 0.22 * speed) * (0.4 + 0.6 * R()), pan: R() * 0.5 - 0.25 }) },
    rip: () => { const t = now(); for (let i = 0; i < 18; i++) hiss(t + i * 0.011 + R() * 0.006, { up: 0.001, down: 0.010 + 0.016 * R(), f0: V.foil * (0.6 + 0.055 * i + 0.5 * R()), q: 2, vol: 0.16 + 0.012 * i, pan: -0.6 + 1.2 * i / 17 }); hiss(t + 0.02, { up: 0.05, hold: 0.09, down: 0.22, f0: V.foil * 0.7, f1: V.foil * 2.2, q: V.q, vol: 0.34 }); thud(t + 0.17, 210, 62, 0.20, 0.36); hiss(t + 0.17, { up: 0.002, down: 0.30, f0: 900, f1: 240, q: 0.6, vol: 0.20 }); mark(t + 0.06, 0.35); for (const d of [0.62, 0.80]) hiss(t + d, { up: 0.002, down: 0.05, f0: V.foil * 0.8, q: 1.5, vol: 0.07, pan: 0.5 }) },
    rise: () => { const t = now(); hiss(t, { up: 0.30, down: 0.40, f0: 600, f1: 2400, q: 0.9, vol: 0.20 }); for (let i = 0; i < 7; i++) hiss(t + 0.05 + i * 0.075 + R() * 0.02, { up: 0.004, down: 0.03, f0: V.foil * (0.8 + 0.1 * i), q: 3, vol: 0.05, pan: i % 2 ? 0.3 : -0.3 }); for (let i = 0; i < 4; i++) tone(t + 0.10 + i * 0.13, V.base * V.steps[i * 2 % 8], { vol: 0.05 + 0.014 * i, up: 0.05, len: 0.7, pan: i % 2 ? 0.4 : -0.4 }) },
    // The card waits: two soft beats of a heart.
    heart: (v = 1) => { const t = now(); thud(t, 92, 44, 0.20, 0.34 * v); thud(t + 0.26, 80, 40, 0.24, 0.24 * v); hiss(t, { up: 0.001, down: 0.03, f0: V.foil * 0.6, q: 2, vol: 0.05 * v }) },
    // The card shakes: the heart runs, the foil rattles faster, a tone climbs under it, and all stops at once just before the turn.
    shiver: (sec) => { const t = now(); hiss(t, { up: sec * 0.97, down: 0.03, f0: 220, f1: 5200, q: 1.1, vol: 0.17 }); drone(t, V.low * 1.5, sec * 0.95, 0.04, 0.15, 'sawtooth'); { const s = C.createOscillator(), g = C.createGain(); s.type = 'triangle'; s.frequency.setValueAtTime(V.base * 0.5, t); s.frequency.exponentialRampToValueAtTime(V.base * 2, t + sec); shape(g.gain, t, sec * 0.95, 0, 0.04, 0.07); s.connect(g).connect(bus(1)); s.start(t); s.stop(t + sec + 0.1) } for (let x = 0, i = 0; x < sec - 0.06; x += Math.max(0.10, 0.36 - 0.045 * i), i++) thud(t + x, 96 + 5 * i, 42, 0.18, 0.26 + 0.035 * i); for (let x = 0.05; x < sec - 0.03; x += 0.075 - 0.05 * x / sec) hiss(t + x, { up: 0.001, down: 0.018, f0: V.foil * (0.7 + 0.8 * R()), q: 2.4, vol: 0.03 + 0.12 * (x / sec) ** 2, pan: R() * 1.2 - 0.6 }) },
    // The turn itself: the edge of the card whips past, and it snaps flat.
    flip: (tier) => { const t = now(); hiss(t, { up: 0.09, down: 0.15, f0: 600, f1: 4600, q: 1.2, vol: 0.30, pan: -0.5 }); hiss(t + 0.08, { up: 0.07, down: 0.20, f0: 4800, f1: 900, q: 1, vol: 0.24, pan: 0.5 }); thud(t + 0.23, 180, 34, 0.75, 0.55); hiss(t + 0.23, { up: 0.001, down: 0.05, f0: 2600, q: 0.8, vol: 0.26 }); for (let i = 0; i < 6 + tier * 3; i++) tone(t + 0.26 + i * 0.045, V.base * V.steps[i % 8] * 2 ** (1 + Math.floor(i / 8)), { vol: 0.030, up: 0.002, len: 0.8, pan: Math.sin(i * 1.2) * 0.8 }) },
    // the time before the turn. A common card has nearly none; the rarest one gets a heart, a rising drone, and a breath of silence.
    // A special card (`key`) knocks on the foil at the same moments as in the picture, `lead` seconds after the start.
    hold: (tier, sec, key, lead = 0) => { if (sec < 0.1) return; const t = now(); hiss(t, { up: sec * 0.92, down: 0.05, f0: 260, f1: 900 + 1100 * tier, q: 1.4, vol: 0.035 + 0.032 * tier }); for (let x = 0.04; tier && x < sec - 0.04; x += 0.10 - 0.05 * x / sec) hiss(t + x, { up: 0.001, down: 0.018, f0: V.foil * (0.7 + 0.8 * R()), q: 2.4, vol: (0.015 + 0.02 * tier) * (x / sec) ** 1.5, pan: R() * 1.2 - 0.6 }); if (tier < 2) return; drone(t, V.low, sec * 0.9, 0.08, 0.10 + 0.05 * tier); if (key) return knock(t + lead, sec - lead, key); for (const [k, v] of [[0.06, 0.5], [0.32, 0.6], [0.54, 0.75], [0.72, 0.9], [0.86, 1]]) if (sec > 0.7 || k > 0.5) thud(t + sec * k, 78, 38, 0.20, 0.42 * v) },
    turn: (tier) => { const t = now(); hiss(t, { up: 0.07, down: 0.16, f0: 900, f1: 3200, q: 0.8, vol: 0.15, pan: -0.3 }); thud(t + 0.15, 150, 70, 0.10, 0.20); hiss(t + 0.15, { up: 0.001, down: 0.03, f0: 2400, q: 1, vol: 0.10, pan: 0.3 }); if (tier === 1) mark(t + 0.05, 0.2) },
    burst: (tier, key) => { const t = now(), k = key === 'ilustra' ? 0.4 : (tier - 1) / 3; extra[key]?.(t); hiss(t, { up: 0.003, hold: 0.06 * tier, down: 0.35 + 0.3 * k, f0: V.foil * 0.6, f1: V.foil * 1.7, q: 0.5, vol: 0.34 + 0.24 * k }); thud(t, 120, V.low, 0.5 + 0.9 * k, 0.5 + 0.4 * k); mark(t + 0.05, 0.4 + 0.6 * k); if (tier > 2) drone(t, V.low * 2, 0.05, 1.6 + 1.6 * k, 0.12) },
    land: (tier, key) => { const t = now(); if (key === 'ouro') { thud(t, 96, 41, 1.1, 0.42); tone(t, 73.42, { ...bell, vol: 0.13, len: 1.2 }) } if (key === 'ataque') thud(t, 130, 45, 0.5, 0.4); thud(t, 190 - 24 * tier, 88 - 10 * tier, 0.10 + 0.04 * tier, 0.26 + 0.09 * tier); hiss(t, { up: 0.001, down: 0.03, f0: 1800, q: 1, vol: 0.10 }) },
    // A strike in the water, in three moments that the scene calls: the throw, the star past the ear, and the catch. `blades` and `kick` are shorter moves.
    throw: () => { const t = now(); hiss(t, { up: 0.16, down: 0.30, f0: 420, f1: 2600, q: 1.3, vol: 0.20, pan: -0.45 }); for (let i = 0; i < 4; i++) hiss(t + 0.05 + i * 0.075, { up: 0.02, down: 0.05, f0: 1500 + 260 * i, f1: 2300 + 300 * i, q: 3.2, vol: 0.07 + 0.02 * i, pan: -0.4 + 0.15 * i }) },
    pass: () => { const t = now(); hiss(t, { up: 0.05, down: 0.42, f0: 5200, f1: 700, q: 0.8, vol: 0.44, pan: -0.55 }); hiss(t + 0.03, { up: 0.06, down: 0.55, f0: 2600, f1: 320, q: 0.6, vol: 0.34, pan: 0.6 }); thud(t + 0.02, 150, 42, 0.55, 0.42); for (let i = 0; i < 16; i++) { const f = 900 + 1900 * R(); tone(t + 0.12 + 0.75 * R() ** 1.4, f, { vol: 0.012 + 0.014 * R(), up: 0.002, len: 0.09, part: [[1, 1, 1]], glide: 0.72, pan: R() * 1.6 - 0.8 }) } },
    catch: () => { const t = now(); thud(t, 210, 84, 0.18, 0.34); hiss(t, { up: 0.003, down: 0.22, f0: 1500, f1: 520, q: 0.7, vol: 0.18 }); tone(t + 0.02, V.base * 2, { vol: 0.05, len: 0.7 }) },
    blades: () => { const t = now(); for (const [d, p] of [[0.36, -0.6], [0.58, 0.6], [0.80, -0.5], [1.02, 0.5]]) hiss(t + d, { up: 0.03, down: 0.13, f0: 1700, f1: 5600, q: 1.8, vol: 0.20, pan: p }); hiss(t + 1.08, { up: 0.02, down: 0.40, f0: 3000, f1: 600, q: 0.7, vol: 0.22 }) },
    kick: () => { const t = now(); hiss(t + 0.40, { up: 0.14, down: 0.32, f0: 380, f1: 2400, q: 1, vol: 0.28, pan: -0.4 }); hiss(t + 0.78, { up: 0.10, down: 0.36, f0: 2600, f1: 420, q: 0.9, vol: 0.26, pan: 0.5 }); thud(t + 0.74, 140, 52, 0.30, 0.30) },
    // the face is seen: one note for a common card, a whole phrase over a held chord for the rarest
    show: (tier, key) => { const t = now(); if (phrase[key]) return phrase[key](t); const n = [1, 2, 3, 5, 8][tier], gap = [0, 0.13, 0.12, 0.11, 0.13][tier], v = [0.07, 0.09, 0.11, 0.12, 0.13][tier]; for (let i = 0; i < n; i++) tone(t + i * gap, V.base * V.steps[tier ? i : 2], { vol: v, len: i === n - 1 ? 1 + 0.5 * tier : 1, pan: name === 'balance' ? (i % 2 ? 0.7 : -0.7) : 0 }); if (tier > 2) for (const s of [0, 2, 4]) tone(t + n * gap, V.base * V.steps[s] / 2, { vol: 0.09, up: 0.35, len: tier === 4 ? 3 : 1.8 }) },
    sale: (k = 1) => { const t = now(); hiss(t, { up: 0.2, down: 0.25, f0: 800, f1: 4200, q: 1.1, vol: 0.07 }); for (let i = 0; i < 2 + Math.min(3, k); i++) tone(t + 0.30 + i * 0.07, V.base * V.steps[[0, 2, 4, 6, 7][i]], { vol: 0.07, len: 0.6 }) },
    keep: () => { const t = now(); thud(t, 150, 90, 0.12, 0.2); tone(t + 0.04, V.base, { vol: 0.07 }) },
    // The camera rushes through the grass, and the pack stops it.
    rush: () => { const t = now(); hiss(t, { up: 0.42, hold: 0.04, down: 0.10, f0: 420, f1: 4200, q: 0.7, vol: 0.20 }); for (let i = 0; i < 6; i++) hiss(t + 0.10 + i * 0.07, { up: 0.01, down: 0.07, f0: 2600 + i * 500, q: 1.4, vol: 0.05 + i * 0.012 }) },
    slam: () => { const t = now(); thud(t, 130, 34, 0.60, 0.62); thud(t + 0.012, 260, 70, 0.14, 0.34); hiss(t, { up: 0.002, down: 0.40, f0: 3000, f1: 400, q: 0.6, vol: 0.34 }) },
    tap: () => hiss(now(), { up: 0.001, down: 0.03, f0: 2300, q: 1.2, vol: 0.09 }),
  }
  return S
}
const KEY = 'som', kept = () => { try { return JSON.parse(localStorage.getItem(KEY)) !== false } catch { return true } }
let C = null, I = null, on = kept(), name = 'delta'
const level = (v, s = 0.12) => { const g = I.master.gain, t = C.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(v, t, s / 3) }
export const isOn = () => on
export const ready = () => Boolean(C)
export const tune = (pack) => { name = pack }
// Browsers allow sound only after a touch or a key, and so does this shop. Safari counts a tap, never a drag.
// An iPhone on silent mutes a page that does not say it plays media. After a call or a locked screen the state is 'interrupted', not 'suspended'.
const media = (v) => { try { if (navigator.audioSession) navigator.audioSession.type = v } catch {} }
export const tapFirst = () => on && Boolean(navigator.audioSession) && matchMedia('(pointer:coarse)').matches && C?.state !== 'running'
const wake = () => { if (!on) return; if (!C) { const A = window.AudioContext ?? window.webkitAudioContext; if (!A) return; media('playback'); C = new A(); I = instrument(C, name); I.master.gain.value = 0.9 } if (C.state !== 'running' && !document.hidden) C.resume().catch(() => {}) }
for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, wake, true)
document.addEventListener('visibilitychange', () => { if (document.hidden) C?.suspend(); else if (C) wake() })
export const mute = (off) => { on = !off; localStorage.setItem(KEY, JSON.stringify(on)); media(on ? 'playback' : 'auto'); if (on) { wake(); if (C) level(0.9) } else if (C) level(0) }
// The sound of the very tap that wakes the audio comes a moment later instead of getting lost.
export const play = (id, ...a) => { if (!on || !C) return; if (C.state === 'running') return I[id](...a); if (id === 'tear' || !navigator.userActivation?.isActive) return; const t = performance.now(); C.resume().then(() => { if (on && performance.now() - t < 300) I[id](...a) }, () => {}) }
export const buzz = (p) => { if (on && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate?.(p) }
