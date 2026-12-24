// The motion of the start page: one clock, one canvas for the scraps of foil, and the way a section comes in.
const calm = matchMedia('(prefers-reduced-motion:reduce)')
const stop = calm.matches
export const still = () => stop
export const wait = (ms) => new Promise((ok) => setTimeout(ok, stop ? Math.min(ms, 60) : ms))
export const go = (el, frames, o) => { const a = el.animate(frames, { fill: 'both', easing: 'cubic-bezier(.2,.8,.2,1)', ...o, duration: stop ? 1 : o.duration, delay: stop ? 0 : o.delay ?? 0 }); return a.finished.catch(() => {}) }
// Every thing that moves by itself is here with the element it lives in, and moves only while that element is on the screen.
const parts = new Map(), seen = new Set(); let last = 0, run = 0, quiet = false
const eye = new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); wake() }, { rootMargin: '80px' })
const frame = (now) => { run = 0; const dt = Math.min(.05, (now - last) / 1000); last = now; let any = false; for (const [el, fns] of parts) if (seen.has(el)) { any = true; for (const f of fns) f(now / 1000, dt) } if (any && !stop && !quiet && !document.hidden) run = requestAnimationFrame(frame) }
const wake = () => { if (!run) run = requestAnimationFrame((t) => { last = t - 16; frame(t) }) }
// While the pack is open on the stage the page under it rests, so the stage has every frame for itself.
export const hush = (on) => { quiet = on; if (!on) wake() }
export const tick = (el, fn) => { if (!parts.has(el)) { parts.set(el, []); eye.observe(el) } parts.get(el).push(fn) }
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake() })
export const onScreen = (el) => seen.has(el)
// Once, when a good part of it is on the screen.
export const once = (el, fn, at = .35) => { const o = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { o.disconnect(); fn() } }, { threshold: at }); o.observe(el) }
export const near = (el, fn) => { const o = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { o.disconnect(); fn() } }, { rootMargin: '450px 0px' }); o.observe(el) }
// A title comes up word by word, from behind an edge.
export const words = (h) => { const t = h.textContent; h.innerHTML = t.split(' ').map((w) => `<span class="w"><span>${w}</span></span>`).join(' ') }
// The big title: one line for each sentence, and every letter on its own, because the font can change its width.
export const letters = (h) => { const t = h.textContent; h.setAttribute('aria-label', t); h.innerHTML = t.split(/(?<=\.)\s/).map((l) => `<span class="ln" aria-hidden="true">${l.split(' ').map((w) => `<span class="w"><span>${[...w].map((c) => `<i>${c}</i>`).join('')}</span></span>`).join(' ')}</span>`).join(' ') }
// The letters come in narrow and open; after that a swell runs along the lines, and with a mouse the letters near it open too.
const THIN = 62
export const swell = (h) => { if (stop) return; const L = [...h.querySelectorAll('.ln')].flatMap((l, n) => { const c = [...l.querySelectorAll('i')]; return c.map((e, i) => ({ e, k: i / (c.length - 1), n, w: 0 })) }); let t0 = 0, mx = null, my = 0, near = 0
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) { h.addEventListener('pointermove', (e) => { const r = h.getBoundingClientRect(); mx = (e.clientX - r.left) / h.querySelector('.ln:last-child').offsetWidth; my = (e.clientY - r.top) / r.height * 2 - .5 }); h.addEventListener('pointerleave', () => { mx = null }) }
  tick(h, (t, dt) => { if (!h.matches('.said')) return; t0 ||= t; const s = t - t0, c = ((s * .34 + 1.1) % 2.1) * 1.3 - .3; near += ((mx === null ? 0 : 1) - near) * Math.min(1, dt * 8); for (const l of L) { const open = 1 - (1 - Math.max(0, Math.min(1, (s - .15 - l.k * .45 - l.n * .12) / .6))) ** 3, d = (l.k + l.n * .12 - c) / .1, m = mx === null ? 9 : Math.hypot((l.k - mx) / .1, (l.n - my) * .9), to = 50 + (THIN - 50) * open + 40 * Math.exp(-d * d) * open * (1 - near) + 48 * Math.exp(-m * m) * near; l.v = l.v === undefined ? to : l.v + (to - l.v) * Math.min(1, dt * 14); if (Math.abs(l.v - l.w) > .4) { l.w = l.v; l.e.style.fontStretch = `${l.v.toFixed(1)}%` } } }) }
export const say = (h, delay = 0) => { h.classList.add('said'); h.querySelectorAll('.w>span').forEach((w, i) => go(w, [{ transform: 'translateY(112%) scaleX(.5)' }, { transform: 'translateY(0) scaleX(1.08)', offset: .6 }, { transform: 'none' }], { duration: 720, delay: delay + i * 70 })) }
export const enter = (list, { delay = 0, gap = 70, y = 26 } = {}) => [...list].forEach((e, i) => go(e, [{ opacity: 0, translate: `0 ${y}px` }, { opacity: 1, translate: '0 0' }], { duration: 620, delay: delay + i * gap }))
export const count = (el, to, show, ms = 800) => new Promise((ok) => { if (stop) { el.textContent = show(to); return ok() } const t0 = performance.now(), f = (n) => { const k = Math.min(1, (n - t0) / ms); el.textContent = show(Math.round(to * (1 - (1 - k) ** 3))); k < 1 ? requestAnimationFrame(f) : ok() }; requestAnimationFrame(f) })
// Scraps of foil that fly out of a point and fall. The canvas exists only while there are some.
let cv = null, bits = []
const fly = () => { const g = cv.getContext('2d'), d = cv.width / innerWidth; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight)
  bits = bits.filter((b) => (b.life -= 1 / 60) > 0); for (const b of bits) { b.vy += .32; b.vx *= .975; b.vy *= .985; b.x += b.vx; b.y += b.vy; b.a += b.s; b.r += b.s * .7; g.save(); g.globalAlpha = Math.min(1, b.life * 3); g.translate(b.x, b.y); g.rotate(b.r); g.scale(1, Math.cos(b.a)); g.fillStyle = Math.cos(b.a) > .82 ? '#fff' : b.c; g.beginPath(); g.moveTo(-b.w, -b.w * .5); g.lineTo(b.w, -b.w * .3); g.lineTo(b.w * .4, b.w * .7); g.lineTo(-b.w * .7, b.w * .4); g.fill(); g.restore() }
  if (bits.length) requestAnimationFrame(fly); else { cv.remove(); cv = null } }
export const burst = (x, y, { colors = ['#b9bfc4', '#eceff1', '#101314'], n = 26, power = 11, up = 6 } = {}) => {
  if (stop) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = power * (.35 + Math.random() * .75); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - up, a: Math.random() * 6, r: Math.random() * 6, s: .1 + Math.random() * .2, w: 4 + Math.random() * 6, c: colors[i % colors.length], life: 1.1 + Math.random() * .7 }) }
  if (!cv) { cv = document.createElement('canvas'); cv.className = 'bits'; const d = Math.min(2, devicePixelRatio); cv.width = innerWidth * d; cv.height = innerHeight * d; cv.setAttribute('aria-hidden', 'true'); (document.querySelector('.stage[open]') ?? document.body).append(cv); requestAnimationFrame(fly) }
}
export const mid = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }
// Leaves that drift in the hero.
export const leaves = (canvas, n, colors) => { const g = canvas.getContext('2d'), L = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), z: .5 + Math.random(), p: Math.random() * 6, c: colors[Math.floor(Math.random() * colors.length)] })); let W = 0, H = 0, mx = 0
  const size = () => { const d = Math.min(1.5, devicePixelRatio), r = canvas.getBoundingClientRect(); W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0) }; new ResizeObserver(size).observe(canvas); size()
  addEventListener('pointermove', (e) => { mx += (e.movementX || 0) * .0006; mx = Math.max(-.03, Math.min(.03, mx)) }, { passive: true })
  tick(canvas, (t, dt) => { g.clearRect(0, 0, W, H); mx *= .96; for (const l of L) { l.x += (.028 * l.z + mx) * dt * 6 * .4; l.y += .05 * l.z * dt; if (l.y > 1.05) { l.y = -.05; l.x = Math.random() } if (l.x > 1.05) l.x = -.05; if (l.x < -.05) l.x = 1.05; const s = 5 * l.z; g.save(); g.translate(l.x * W + Math.sin(t * .8 + l.p) * 24, l.y * H); g.rotate(Math.sin(t * 1.1 + l.p) * .9 + .6); g.scale(1, .35 + .65 * Math.abs(Math.cos(t * 1.7 + l.p))); g.fillStyle = l.c; g.beginPath(); g.ellipse(0, 0, s * 1.7, s * .62, 0, 0, 6.283); g.fill(); g.restore() } }) }
