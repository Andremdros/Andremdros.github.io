// The one sheet of the site: it rises from the bottom on a phone and is a window in the middle of the screen elsewhere.
// It closes with a touch outside, a pull down, or Esc. Screen readers find a button that a phone does not show.
export const style = (href) => new Promise((ok) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.onload = l.onerror = ok; document.head.append(l) })
export const css = style('/sheet.css')
const n = 7, d = 7, p = []
for (let i = 0; i <= n * 2; i++) p.push(`calc(100% - ${i % 2 ? 0 : d}px) ${i / (n * 2) * 100}%`)
for (let i = n * 2; i >= 0; i--) p.push(`${i % 2 ? 0 : d}px ${i / (n * 2) * 100}%`)
const wide = matchMedia('(min-width:43.75em) and (min-height:31.3em)'), calm = matchMedia('(prefers-reduced-motion:reduce)')
// The back button of the browser closes the sheet on top and not the page: an open sheet stands on an entry of its own in the history.
const stack = []; let mute = null
addEventListener('popstate', () => { if (mute) { mute(); return } const s = stack.at(-1); if (s) { s.held = false; s.leave() } })
const undo = (s) => new Promise((ok) => { if (!s.held || !history.state?.sheet) { ok(); return } s.held = false; const t = setTimeout(() => mute?.(), 400); mute = () => { mute = null; clearTimeout(t); ok() }; history.back() })
// gone() runs when the person leaves. close() is for the page itself and does not call it.
// art: a picture that stands on the left of the window. A phone does not show it.
export const sheet = async ({ title = '', gone = () => {}, art = '' } = {}) => {
  await css
  const box = document.createElement('dialog'), view = window.visualViewport; box.className = 'sheet'; box.style.setProperty('--saw', `polygon(${p.join(',')})`); box.setAttribute('aria-labelledby', 'sheet-title')
  box.innerHTML = '<div class="sheet-top"><i aria-hidden="true"></i><h2 class="sheet-title" id="sheet-title" tabindex="-1"></h2><button type="button" class="sheet-x" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.500l7 7 7-7L21.500 5l-7 7 7 7-2.500 2.500-7-7-7 7L2.500 19l7-7-7-7z"/></svg></button></div><div class="sheet-body"></div>'
  if (art) { box.classList.add('duo'); box.insertAdjacentHTML('afterbegin', `<div class="sheet-art" aria-hidden="true">${art}</div>`) }
  document.body.append(box)
  const top = box.querySelector('.sheet-top'), body = box.lastChild, name = box.querySelector('h2'), x = box.querySelector('.sheet-x'), late = []; let from = null, by = 0, over = false, down = null
  const end = () => { if (over) return; over = true; late.forEach(clearTimeout); for (const t of ['resize', 'scroll']) view?.removeEventListener(t, fit); if (box.open) box.close(); box.remove(); stack.splice(stack.indexOf(mine), 1) }
  const slide = (then) => new Promise((ok) => { if (over || box.classList.contains('out')) { ok(); return } box.classList.add('out'); late.push(setTimeout(async () => { end(); await undo(mine); then?.(); ok() }, calm.matches ? 0 : 230)) })
  const leave = () => slide(gone), mine = { held: true, leave }
  // The keyboard covers the bottom of the page, so the sheet stands on top of it.
  const fit = () => { box.style.setProperty('--kb', `${Math.max(0, Math.round(innerHeight - view.height - view.offsetTop))}px`); box.style.setProperty('--room', `${Math.round(view.height)}px`) }
  const outside = (e) => { const r = box.getBoundingClientRect(); return e.target === box && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) }
  box.addEventListener('cancel', (e) => { if (e.target !== box) return; e.preventDefault(); leave() }); box.addEventListener('close', () => { if (!over) { end(); undo(mine).then(gone) } }); x.addEventListener('click', leave)
  // Both ends of the touch have to be outside, so selecting text in a field does not close it.
  box.addEventListener('pointerdown', (e) => { down = outside(e) }); box.addEventListener('click', (e) => { if (down && outside(e)) leave() })
  top.addEventListener('pointerdown', (e) => { if (wide.matches || e.target.closest('button')) return; from = e.clientY; by = 0; top.setPointerCapture(e.pointerId) }); top.addEventListener('pointermove', (e) => { if (from === null) return; by = Math.max(0, e.clientY - from); box.style.translate = `0 ${by}px` })
  for (const t of ['pointerup', 'pointercancel']) top.addEventListener(t, () => { if (from === null) return; from = null; if (by > 80) leave(); else box.style.translate = '' })
  if (view) { for (const t of ['resize', 'scroll']) view.addEventListener(t, fit); fit() }
  // Out of the tab order where nobody sees it: Esc does the same there.
  x.tabIndex = wide.matches ? 0 : -1
  const call = (t) => { name.textContent = t }; call(title); box.showModal(); stack.push(mine); history.pushState({ ...history.state, sheet: true }, ''); name.focus({ focusVisible: false })
  return { box, body, call, leave, close: () => slide(), focus: () => { body.scrollTop = 0; name.focus({ focusVisible: false }) } }
}
// A question with one answer that acts. Resolves to true only for that answer. more is HTML that stands between the text and the buttons.
export const ask = ({ title, text, yes, no = 'Voltar', more = '' }) => new Promise(async (ok) => {
  const s = await sheet({ title, gone: () => ok(false) })
  s.body.innerHTML = `<p class="lead">${text}</p>${more}<div class="sheet-do"><button type="button" class="act">${yes}</button><button type="button" class="link">${no}</button></div>`
  s.body.querySelector('.sheet-do .act').addEventListener('click', async () => { await s.close(); ok(true) }); s.body.querySelector('.sheet-do .link').addEventListener('click', s.leave)
})
