// A second tap that was meant for the button before must not spend, sell, or keep anything. Buttons with data-firm, and the answer of a question sheet,
// take a press only when they have been on screen for a while and nothing was pressed just before. It holds for touch, mouse, keyboard, and screen readers.
const FIRM = '[data-firm],.sheet-do .act', AGE = 700, GAP = 400, born = new WeakMap(); let last = -1e9, gap = 1e9, fresh = false, held = false, calm = 0
// The time of the tap itself, not of when a busy page got to it. A key held down is one press, however slowly it repeats.
const press = (e) => { gap = e.timeStamp - last; last = e.timeStamp; held = !!e.repeat; fresh = true }
addEventListener('pointerdown', press, true)
addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') press(e) }, true)
addEventListener('click', (e) => {
  if (!fresh) press(e); fresh = false
  const b = e.target.closest?.(FIRM); if (gap >= GAP && (!b || !held && last - (born.get(b) ?? 0) >= AGE) || !b && last > calm) return
  e.preventDefault(); e.stopImmediatePropagation()
}, true)
const meet = (b) => { born.set(b, performance.now()); b.animate([{ opacity: .4 }, { opacity: .4, offset: .7 }, { opacity: 1 }], AGE) }
new MutationObserver((l) => { for (const m of l) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches(FIRM)) meet(n); n.querySelectorAll(FIRM).forEach(meet) } }).observe(document.body, { childList: true, subtree: true })
// The screen below another one comes back: for a moment a repeated tap does nothing at all.
export const settle = () => { calm = performance.now() + AGE }
