// A film of the real opening, inside a section. It is read whole before it plays, so it can follow a finger to any frame.
import { near, still, tick, go } from './motion.js'
const small = matchMedia('(max-width:43.74em)')
// AV1 is half the size, but only where the device plays it without effort.
const kind = async (w, h) => { try { const r = await navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/webm; codecs="av01.0.13M.08"', width: w, height: h, bitrate: 3e6, framerate: 60 } }); if (r.supported && r.smooth) return 'webm' } catch {} return 'mp4' }
export const film = (sec, name) => {
  const v = sec.querySelector('video'), c = sec.querySelector('.melt'), F = { v, sec, ready: false, on: false, want: null, end: Infinity, then: null, start: () => {} }
  F.load = () => (F.loading ??= (async () => { const m = small.matches, ext = await kind(m ? 1088 : 2304, m ? 1792 : 1216), f = await fetch(`/public/shop/${name}-${m ? 'm' : 'd'}.${ext}`); if (!f.ok) return; v.src = URL.createObjectURL(new Blob([await f.arrayBuffer()], { type: `video/${ext}` })); await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = no }); F.ready = true; await F.seek(0); v.dataset.on = ''; F.start() })().catch(() => {}))
  // The next place to go to waits until the last one is drawn.
  F.to = (t) => { F.want = t; if (!v.seeking) v.currentTime = t }
  v.addEventListener('seeked', () => { if (F.want !== null && Math.abs(v.currentTime - F.want) > .012 && v.paused) v.currentTime = F.want })
  F.seek = (t) => new Promise((ok) => { F.want = null; if (Math.abs(v.currentTime - t) < .001 && v.readyState > 1) return ok(); v.addEventListener('seeked', ok, { once: true }); v.currentTime = t })
  // A cut between two places is hidden by the last picture, which melts away.
  F.cut = async (t, ms = 240) => { const w = v.videoWidth, h = v.videoHeight; c.width = w; c.height = h; c.getContext('2d').drawImage(v, 0, 0, w, h); c.style.opacity = 1; await F.seek(t); go(c, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'linear' }).then(() => { c.style.opacity = 0 }) }
  // Plays up to `end` and then calls `then`.
  F.play = (end, then) => { F.want = null; F.end = end; F.then = then; F.on = true; v.play().catch(() => { F.on = false }) }
  const check = () => { if (F.on && (v.currentTime >= F.end - .025 || v.ended)) { const f = F.then; F.on = false; F.then = null; f?.() } }
  // A living end: it goes round between two marks, strikes by itself now and then, and whenever strike(true) is called. hits: [from, to, name].
  F.live = (from, to, hits, cue) => { let n = 0, laps = 0; const A = { state: 'wait', loop() { A.state = 'loop'; if (still()) return; F.play(to, async () => { if (++laps % 3 === 0) return A.strike(false); await F.seek(from); if (A.state === 'loop') A.loop() }) }, async strike(loud) { if (A.state !== 'loop') return; A.state = 'hit'; const [a, b, s] = hits[n++ % hits.length]; if (loud) cue(s); F.on = false; await F.cut(a, 160); if (A.state !== 'hit') return; F.play(b, async () => { v.pause(); await F.cut(from); if (A.state === 'hit') A.loop() }) }, stop() { A.state = 'wait'; F.on = false; F.then = null; v.pause() } }; return A }
  tick(sec, check); v.addEventListener('ended', check)
  new IntersectionObserver((l) => { const on = l.at(-1).isIntersecting; if (!on) v.pause(); else if (F.on && !still()) v.play().catch(() => {}) }, { threshold: .08 }).observe(sec.querySelector('.reel'))
  // Nobody pays for a film before the first scroll.
  if (!navigator.connection?.saveData) { const go = () => near(sec, F.load); scrollY > 40 ? go() : addEventListener('scroll', go, { once: true, passive: true }) } return F
}
