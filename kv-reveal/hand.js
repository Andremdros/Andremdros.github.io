// Shows how to open: a hand with one finger presses the edge of the pack and pulls along the line, and light follows it. It waits while nobody touches, and comes back when a tear stops halfway.
// `line()` answers with { l: [x, y], r: [x, y], done, dir } in pixels of the window, with null while the visitor is pulling, and with false when the pack is open.
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), LOOP = 2.9
export const teach = (line) => {
  const box = document.createElement('div'); box.className = 'teach'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = '<span class="seam"><i></i></span><span class="hand"><i></i><svg viewBox="0 0 70 76"><path d="M18 40V10a6 6 0 0 1 12 0v18a5.500 5.500 0 0 1 11 0v2a5.500 5.500 0 0 1 11 1v2a5 5 0 0 1 10 1v14c0 12-7 20-19 20h-6c-7 0-11-3-15-8L7 45c-3-4-2-7 0-9 3-2 6-1 8 1z"/><path class="fold" d="M30 28v9M41 30v8M52 33v6"/></svg></span>'
  document.querySelector('main').append(box); const [seam, hand] = box.children, trail = seam.firstChild; let idle = 0, last = performance.now()
  const step = (now) => {
    const dt = Math.min(.05, (now - last) / 1000), at = line(); last = now; if (at === false) return box.remove(); requestAnimationFrame(step)
    idle = at ? idle + dt : 0; const wait = at?.done > .02 ? .9 : .5, t = idle - wait; if (!at || t < 0) { box.style.opacity = 0; return }
    const { l, r, done, dir } = at, z = t % LOOP / LOOP, k = clamp((z - .2) / .5), q = k * k * (3 - 2 * k), a = .05 + .9 * done, b = a + (.97 - a) * q, side = (v) => dir > 0 ? v : 1 - v, len = Math.hypot(r[0] - l[0], r[1] - l[1]), press = clamp((z - .1) / .08) * (1 - clamp((z - .74) / .08)), x = l[0] + (r[0] - l[0]) * side(b), y = l[1] + (r[1] - l[1]) * side(b)
    box.style.opacity = 1; box.style.setProperty('--press', press.toFixed(3)); const from = side(Math.max(.02, done)), to = side(.98)
    seam.style.cssText = `width:${(len * Math.abs(to - from)).toFixed(1)}px;transform:translate(${l[0].toFixed(1)}px,${l[1].toFixed(1)}px) rotate(${Math.atan2(r[1] - l[1], r[0] - l[0]).toFixed(4)}rad) translateX(${(len * Math.min(from, to)).toFixed(1)}px)`
    trail.style.cssText = `${dir > 0 ? 'left' : 'right'}:0;width:${(clamp((b - Math.max(.02, done)) / (.98 - Math.max(.02, done))) * 100).toFixed(1)}%;--to:${dir > 0 ? '90deg' : '270deg'}`
    hand.style.opacity = Math.min(clamp(z / .1), clamp((1 - z) / .12)).toFixed(3); hand.style.width = `${clamp(len * .34, 62, 92).toFixed(0)}px`
    hand.style.transform = `translate(${x.toFixed(1)}px,${(y + (1 - press) * 16).toFixed(1)}px) rotate(${(-14 + 16 * q * dir).toFixed(1)}deg) scale(${(1.12 - .12 * press).toFixed(3)})` }
  requestAnimationFrame(step) }
