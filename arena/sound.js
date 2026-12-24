// Everything is made live from noise and low sines, like thin foil in a quiet room. No file is loaded, and nothing sounds before the first touch.
import { saved } from '/account.js'
let ctx = null, out = null, noise = null, on = saved.get('som') !== false
const calm = matchMedia('(prefers-reduced-motion:reduce)'), jit = (v, by = .04) => v * (1 + (Math.random() * 2 - 1) * by)
const wake = () => {
  // Before the first touch the browser would refuse the sound and complain about it.
  if (!on || document.hidden || navigator.userActivation?.hasBeenActive === false) return null
  if (!ctx) {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch {}
    try { ctx = new AudioContext() } catch { return null }
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 16; lim.attack.value = .002; out = ctx.createGain(); out.gain.value = .8; out.connect(lim).connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {}); return ctx
}
const env = (t, peak, a, len) => { const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(out); return g }
const tone = (t, from, to, peak, len, a = .006, type = 'sine') => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(jit(from), t); o.frequency.exponentialRampToValueAtTime(to, t + len); o.connect(env(t, peak, a, len)); o.start(t); o.stop(t + len + .02) }
const hiss = (t, hz, q, peak, len, a = .002) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = noise; f.type = 'bandpass'; f.frequency.value = jit(hz, .12); f.Q.value = q; s.connect(f).connect(env(t, peak, a, len)); s.start(t, Math.random() * .7); s.stop(t + len + .02) }
const play = (fn) => (...a) => { if (wake()?.state === 'running') fn(ctx.currentTime + .005, ...a) }
const buzz = (p) => { if (on && !calm.matches && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(p) }
export const sound = {
  get on() { return on }, set: (v) => { on = v; saved.set('som', v); if (out) out.gain.setTargetAtTime(v ? .8 : 0, ctx.currentTime, .08); if (v) wake(); else navigator.vibrate?.(0) },
  wake, buzz,
  tear: play((t) => { for (let i = 0; i < 46; i++) hiss(t + i * .0105 + Math.random() * .008, 3200 + i * 70, 1.4, .1 + Math.random() * .16, .012 + Math.random() * .014); hiss(t + .5, 5200, .8, .3, .16) }),
  swish: play((t, v = .1) => hiss(t, 900, .7, v, .2, .07)),
  tap: play((t, v = .35) => { hiss(t, 1800, 1, v * .35, .03); tone(t, 180, 90, v, .11) }),
  tick: play((t, last) => { hiss(t, last ? 3400 : 2400, 2, .22, .04); tone(t, last ? 330 : 247, last ? 320 : 240, .2, .13) }),
  // Two dull knocks, felt more than heard. hard goes from 0 to 1.
  beat: play((t, hard = .5) => { const v = .3 + .5 * hard; tone(t, 74, 40, v, .19, .008); tone(t, 148, 62, v * .28, .09); tone(t + .17, 62, 36, v * .7, .2, .01) }),
  // The card is yours: the foil takes the weight, and a large sheet starts to groan.
  lock: play((t) => { hiss(t, 2600, 1, .3, .05); tone(t, 210, 58, .6, .34); for (const f of [47, 48.6]) tone(t + .05, f, f * 1.12, .3, 1.5, .5, 'triangle'); for (let i = 0; i < 16; i++) hiss(t + .06 + Math.random() * .6, 4200, 2, .07, .014) }),
  no: play((t) => tone(t, 130, 98, .3, .12)),
  flip: play((t, k = 0) => { hiss(t, 1100, .8, .13, .2, .06); hiss(t + .24, 1500, 1, .12 + k * .02, .03); tone(t + .24, 170 - k * 14, 70, .3 + k * .06, .16) }),
  win: play((t, k = 0) => { tone(t, 90, 34, .8, .7); hiss(t, 2400, .5, .35, .5, .004); for (let i = 0; i < 40; i++) hiss(t + .05 + Math.random() * .8, 5200, 2, .06, .016); for (const [i, f] of [146.8, 220, 293.7, 370, ...(k > 2 ? [440, 587.3] : [])].entries()) for (const [m, v] of [[1, .12], [2.76, .022], [5.4, .008]]) tone(t + .12 + i * .03, f * m, f * m, v, 3.4 / Math.sqrt(m), .03) }),
  loss: play((t) => { tone(t, 98, 73.4, .28, 1.1, .04, 'triangle'); hiss(t, 500, .6, .1, .7, .15) }),
}
// Sound stops while the page is hidden.
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : on && ctx.resume() })
for (const t of ['pointerup', 'keydown']) addEventListener(t, () => { if (ctx || document.querySelector('.mesa:not([hidden]),dialog[open]')) wake() })
