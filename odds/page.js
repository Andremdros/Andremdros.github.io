import '/header.js'
import { PACKS, NAMES } from '/packs.js'
import { stock, models, say, exact } from '/odds/data.js'
const $ = (s, e = document) => e.querySelector(s), q = new URLSearchParams(location.search), n = 7, saw = []
for (let i = 0; i <= n * 2; i++) saw.push(`calc(100% - ${i % 2 ? 0 : 7}px) ${i / (n * 2) * 100}%`); for (let i = n * 2; i >= 0; i--) saw.push(`${i % 2 ? 0 : 7}px ${i / (n * 2) * 100}%`)
const root = document.documentElement; root.style.setProperty('--saw', `polygon(${saw.join(',')})`)
const money = (c) => `R$ ${(c / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, big = (id) => `/public/cards/${id}.webp`, small = (id) => `/public/lib/${id}.webp`, mod = (a, b) => ((a % b) + b) % b
const calm = matchMedia('(prefers-reduced-motion: reduce)'), page = $('.odds'), hallBox = $('.hall'), canvas = $('canvas'), flat = $('.flat'), tell = $('.tell'), rail = $('.rail'), live = $('.live'), [prev, next, down, up] = ['.prev', '.next', '.down', '.up'].map((s) => $(s))
const can3d = () => { try { const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); g?.getExtension('WEBGL_lose_context')?.loseContext(); return !!g && 'DecompressionStream' in window } catch { return false } }
let mons = {}, S, i = 0, off = [], hall = null, starting = null, broken = !can3d(), pack = Object.hasOwn(PACKS, q.get('p') ?? '') ? q.get('p') : 'delta'
const stop = () => S.stops[i], size = () => stop().cards.length, ring = () => size() > 6, card = () => stop().cards[mod(Math.round(off[i]), size())]
const facts = (s, c) => ({ name: c.name, worth: money(c.worth), rar: s.rarity, odd: say(s.p), own: say(c.p) })
// Light behind the Pokémon in the list, by type of the card.
const GLOW = { Fogo: '#ff9a4a', 'Água': '#5cc4ff', 'Elétrico': '#ffe27a', Metal: '#cfe2ee', Planta: '#8fe07a', 'Psíquico': '#ff9ec4', Sombrio: '#9a86ff', Lutador: '#ff9a62', 'Dragão': '#6fe0a4', Incolor: '#6fe0a4' }
let said = ''
const words = () => {
  const s = stop(), c = card(), f = facts(s, c), at = mod(Math.round(off[i]), size()), en = s.rarity === 'Mega Attack Rare' ? ' lang="en"' : '', key = `${pack}${i}${c.id}`; if (key === said) return; said = key
  tell.innerHTML = `<p class="d"><span>${f.name}</span><span class="nb">${f.worth}</span></p><p class="rar"><span${en}>${f.rar}</span><span class="nb">${f.odd}</span></p><p class="few"><span>${s.last ? S.best ? 'A mais valiosa' : 'Uma das mais raras' : size() > 1 ? `${at + 1} de ${s.count}` : '&nbsp;'}</span><span class="nb">${s.count > 1 ? `esta carta: ${f.own}` : ''}</span></p>`
  trim()
  live.textContent = `${s.last && S.best ? 'A mais valiosa do pacote. ' : ''}${f.name}, vale ${f.worth}. ${f.rar}: ${f.odd} pacotes. Esta carta: ${f.own}.`
  for (const b of rail.querySelectorAll('button')) b.dataset.i == i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')
  prev.disabled = !ring() && at === 0; next.disabled = !ring() && at === size() - 1; prev.hidden = next.hidden = size() < 2; down.disabled = i === 0; up.disabled = i === S.stops.length - 1
  page.classList.toggle('dark', hallBox.classList.contains('on') && s.tier > 2); if (!hallBox.classList.contains('on')) hold()
}
// A long name gets smaller and narrower before it takes a second line.
const trim = () => { const d = $('.d', tell), a = d?.firstChild; if (!a) return; d.classList.remove('long', 'longer'); for (const k of ['long', 'longer']) if (a.getClientRects().length && a.offsetHeight > parseFloat(getComputedStyle(a).lineHeight) * 1.5) d.classList.add(k) }
// The free part of the screen, where the card stands.
const room = () => { const m = page.getBoundingClientRect(), t = $('.over').getBoundingClientRect(), w = tell.getBoundingClientRect(), r = rail.getBoundingClientRect(), wide = r.left > w.right - 1, foot = wide ? Math.min(r.top + 4, m.bottom - 60) : w.top; return { W: m.width, H: m.height, wide, top: t.bottom - m.top + (wide ? -26 : 2), bottom: foot - m.top - (wide ? 4 : 20), left: 0, right: m.width, words: (m.bottom - w.top) / m.height } }
// The same height as tallness() of the hall.
const high = (b) => Math.min((b.bottom - b.top) * .8, b.W * (b.W < 500 ? .61 : .4) * 1.397, 600)
const hold = () => { if (!root.classList.contains('in3d')) return; const b = room(), h = high(b), im = $('.wait'), u = small(card().id); if (!im.src.endsWith(u)) im.src = u; Object.assign(im.style, { height: `${h}px`, top: `${b.bottom - 2 - h}px`, left: `${(b.W - h / 1.397) / 2}px` }) }
const fit = () => { if (!root.classList.contains('in3d')) return; trim(); const b = room(), h = high(b), y = b.bottom - h / 2, half = h / 1.397 / 2; prev.style.top = next.style.top = `${y}px`; hallBox.style.setProperty('--l', `${Math.max(12, b.W / 2 - half - 130)}px`); hold(); hall?.size(b.W, b.H, b) }
const alone = () => stop().last && size() === 1
const walk = (to, jump) => { to = Math.max(0, Math.min(S.stops.length - 1, to)); if (to !== i) { hall?.turn(i, off[i] = Math.round(off[i])); i = to } hall?.walk(i, jump); words() }
const turn = (d) => { let to = Math.round(off[i]) + d; if (!ring()) to = Math.max(0, Math.min(size() - 1, to)); off[i] = to; hall?.turn(i, to); words() }
prev.onclick = () => turn(-1); next.onclick = () => turn(1); down.onclick = () => walk(i - 1); up.onclick = () => walk(i + 1); rail.onclick = (e) => { const b = e.target.closest('button'); if (b) walk(+b.dataset.i) }
addEventListener('keydown', (e) => { if (!root.classList.contains('in3d') || $('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('[role=dialog],[aria-modal=true]')) return; const f = { ArrowUp: () => walk(i + 1), PageDown: () => walk(i + 1), ArrowDown: () => walk(i - 1), PageUp: () => walk(i - 1), ArrowLeft: () => size() > 1 ? turn(-1) : alone() && hall?.round(-1), ArrowRight: () => size() > 1 ? turn(1) : alone() && hall?.round(1), Home: () => walk(0), End: () => walk(S.stops.length - 1) }[e.key]; if (f) { e.preventDefault(); f() } })
// Wheel: one stop for each push. A trackpad keeps sending after the fingers leave, so it has to calm down first.
let sum = 0, quiet = 0, lock = 0
canvas.addEventListener('wheel', (e) => { e.preventDefault(); const now = performance.now(), k = e.deltaMode ? 30 : 1, side = Math.abs(e.deltaX) > Math.abs(e.deltaY), d = (side ? e.deltaX : e.deltaY) * k; if (now - quiet > 160) sum = 0; quiet = now; if (now < lock) return; sum += d; if (Math.abs(sum) < 36) return; const s = Math.sign(sum); sum = 0; lock = now + (side ? 260 : 520); side ? size() > 1 && turn(s) : walk(i + s) }, { passive: false })
let drag = null
canvas.addEventListener('pointerdown', (e) => { if (e.button) return; canvas.setPointerCapture(e.pointerId); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, off: off[i], i, axis: '', t: performance.now(), lx: e.clientX, ly: e.clientY, vx: 0, vy: 0, a: hall?.angle() ?? 0 } })
canvas.addEventListener('pointermove', (e) => {
  const b = canvas.getBoundingClientRect(); if (e.pointerType === 'mouse' && !drag) hall?.tilt((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1)
  const d = drag; if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y, now = performance.now(), dt = Math.max(1, now - d.t); d.vx = d.vx * .6 + (e.clientX - d.lx) / dt * .4; d.vy = d.vy * .6 + (e.clientY - d.ly) / dt * .4; d.lx = e.clientX; d.ly = e.clientY; d.t = now
  if (!d.axis && Math.hypot(dx, dy) > 7) d.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
  if (d.axis === 'x' && alone()) { hall?.tilt(Math.max(-1, Math.min(1, dx / 160)), 0); hall?.hold(d.a + dx / Math.min(300, b.width * .7) * Math.PI) }
  else if (d.axis === 'x') { hall?.tilt(Math.max(-1, Math.min(1, dx / 120)), 0); if (size() > 1) { let to = d.off - dx / Math.min(260, b.width * .6); if (!ring()) to = Math.max(-.25, Math.min(size() - .75, to)); off[i] = to; hall?.turn(i, to); words() } }
  if (d.axis === 'y') { const to = Math.max(-.12, Math.min(S.stops.length - .88, d.i - dy / Math.min(340, b.height * .55))); hall?.walk(to) }
})
const end = (e) => { const d = drag; if (!d || e.pointerId !== d.id) return; drag = null; const dx = e.clientX - d.x, dy = e.clientY - d.y, b = canvas.getBoundingClientRect(); hall?.tilt(0, 0); hall?.let(d.vx * 1000 / Math.min(300, b.width * .7) * Math.PI)
  if (d.axis === 'x' && size() > 1) { const near = Math.round(off[i]), push = Math.abs(d.vx) > .35 && near === Math.round(d.off) ? -Math.sign(d.vx) : 0; off[i] = near; turn(push) }
  else if (d.axis === 'y') { const far = Math.round(-dy / Math.min(340, b.height * .55)), push = !far && (Math.abs(d.vy) > .3 || Math.abs(dy) > 60) ? -Math.sign(dy) : 0; walk(d.i + far + push) }
  else if (!d.axis && e.type === 'pointerup' && size() > 1) { const x = (e.clientX - b.left - b.width / 2) / b.width; if (Math.abs(x) > .2) turn(Math.sign(x)) } }
canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end); canvas.addEventListener('pointerleave', () => { if (!drag) hall?.tilt(0, 0) })
const plain = () => {
  const cardLi = (c) => `<li><img src="${small(c.id)}" width="245" height="337" loading="lazy" decoding="async" alt=""><b>${c.name}</b>${money(c.worth)}</li>`, h = S.hero, s = S.stops.at(-1), f = facts(s, h)
  flat.innerHTML = `<a class="act go" href="/pacote.html?p=${pack}">Abrir por ${money(PACKS[pack].cents)}</a>${S.kinds.map((k) => { const all = [...k.cards]; if (k.rarity === h.rarity) all.unshift(h); all.sort((a, b) => b.worth - a.worth); return `<section><h2><span style="display:inline;font:inherit"${k.rarity === 'Mega Attack Rare' ? ' lang="en"' : ''}>${k.rarity}</span><span>${say(k.p)} pacotes</span></h2><ul tabindex="0" aria-label="${k.rarity}, ${k.count} ${k.count > 1 ? 'cartas' : 'carta'}">${all.map(cardLi).join('')}</ul></section>` }).join('')}<section class="top1"><h2>${S.best ? 'A mais valiosa' : 'Uma das mais raras'}</h2><div class="duo" style="--c:${GLOW[h.type] ?? '#fff'}">${S.mon ? `<img class="mon" src="${S.mon.file}" width="${S.mon.w}" height="${S.mon.h}" loading="lazy" decoding="async" alt="${S.mon.name}">` : ''}<img src="${big(h.id)}" width="600" height="825" loading="lazy" decoding="async" alt=""></div><p class="d">${f.name}</p><p><b>${f.worth}</b></p><p>${f.rar}: ${f.odd} pacotes${s.count > 1 ? `<br>Esta carta: ${f.own}` : ''}</p></section>`
}
flat.addEventListener('error', (e) => { if (e.target.classList?.contains('mon')) e.target.remove() }, true)
const fill = () => {
  const o = PACKS[pack]; document.title = `Chances, ${o.name}`; $('h1').textContent = `Chances em ${o.name}`; $('.pick span').textContent = o.name; $('.pick').setAttribute('aria-label', `Pacote ${o.name}. Trocar de pacote`)
  const g = $('.foot .go'); g.href = `/pacote.html?p=${pack}`; g.textContent = `Abrir por ${money(o.cents)}`; g.setAttribute('aria-label', `Abrir pacote ${o.name} por ${money(o.cents)}`)
  $('.table tbody').innerHTML = S.kinds.map((k) => { const [a, b] = exact(k.p); return `<tr><th scope="row"${k.rarity === 'Mega Attack Rare' ? ' lang="en"' : ''}>${k.rarity}</th><td>${a}</td><td>${b}</td></tr>` }).join('')
  $('.table .src').textContent = 'Quanto mais cara a carta, mais rara ela é. Em média, a carta vale 89% do preço do pacote.'
  // The licence of the 3D model asks for the name of its author.
  if (S.mon?.by) $('.table .src').insertAdjacentHTML('beforeend', `<br>${S.mon.name} em 3D: adaptado do modelo de <a href="${S.mon.by[1]}" target="_blank" rel="noopener">${S.mon.by[0]}</a>, licença <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" target="_blank" rel="noopener">CC BY 4.0</a>.`)
  rail.innerHTML = S.stops.map((s, k) => `<li><button type="button" data-i="${k}" aria-label="${s.last ? `${S.best ? 'A mais valiosa' : 'Uma das mais raras'}: ${S.hero.name}` : `${s.rarity}, ${say(s.p)}`}"></button></li>`).join('')
}
const stage = async () => { const mine = S, made = await hall.load({ stations: S.stops, type: S.hero.type, file: S.mon?.file, model: S.mon?.model }); if (mine === S && S.mon && !made && !broken) { delete mons[S.hero.id]; const best = S.best; S = { ...stock(pack, best ? {} : mons) }; if (!best) { off = S.stops.map((s) => s.start); i = Math.min(i, S.stops.length - 1); said = ''; fill(); words(); await stage(); hall.walk(i, true) } } }
const show = async (id, first) => { pack = id; S = stock(pack, mons); i = 0; off = S.stops.map((s) => s.start); said = ''; fill(); if (!first) { const u = new URL(location.href); u.searchParams.set('p', id); history.replaceState(null, '', u) } if (root.classList.contains('in3d')) { words(); fit(); if (hall) await stage() } else plain() }
const lost = () => { broken = true; hall?.stop(); hall = null; view(false) }
const enter = () => starting ??= (async () => { const { makeHall } = await import('/odds/hall.js'), h = await makeHall(canvas, { onFail: lost, still: calm.matches, tier: matchMedia('(pointer:coarse)').matches ? 1 : 0 }); if (broken) { h.stop(); return } const b = room(); h.size(b.W, b.H, b); hall = h; window.hall = h; await Promise.race([stage(), new Promise((r) => setTimeout(r, 4000))]); await h.warm(); h.walk(i, true); for (let k = 0; k < 60 && !h.shown(big(card().id)); k++) await new Promise((r) => setTimeout(r, 50)); hallBox.classList.add('on'); said = ''; words() })().catch((e) => { console.warn('3D', e?.message); lost() })
const view = (deep) => {
  deep = deep && !broken; root.classList.toggle('in3d', deep); hallBox.hidden = !deep; flat.hidden = deep; page.classList.remove('dark'); for (const b of document.querySelectorAll('.swap')) { b.textContent = deep ? 'Ver em lista, sem 3D' : 'Ver em 3D'; b.hidden = broken } said = ''
  if (deep) { flat.innerHTML = ''; words(); fit(); enter() } else { live.textContent = ''; plain() }
}
for (const b of document.querySelectorAll('.swap')) b.onclick = () => { b.closest('dialog')?.close(); const deep = !root.classList.contains('in3d'); sessionStorage.setItem('odds', deep ? '3d' : 'flat'); view(deep); if (deep) hall?.wake(); (deep ? $('.pick') : $('.pick')).focus({ focusVisible: false }) }
for (const d of document.querySelectorAll('dialog')) { $('.close', d).onclick = () => d.close(); d.addEventListener('click', (e) => { if (e.target === d) d.close() }) }
$('.how').onclick = () => $('.table').showModal()
$('.pick').onclick = async () => {
  const d = $('.packs'), ul = $('ul', d); if (!ul.children.length) { const cuts = await fetch('/public/shop/cuts.json').then((r) => r.json()).catch(() => null)
    ul.innerHTML = Object.entries(NAMES).map(([id, name]) => { const c = cuts?.[`packM-${id}`], b = c?.box, p = c?.body; return `<li><button type="button" data-p="${id}">${c ? `<span class="pk" style="aspect-ratio:${p.w}/${p.h}"><img src="/public/shop/packM-${id}.avif" alt="" style="width:${b.w / p.w * 100}%;height:${b.h / p.h * 100}%;left:${(b.l - p.l) / p.w * 100}%;top:${(b.t - p.t) / p.h * 100}%"></span>` : ''}${name}</button></li>` }).join('')
    ul.onclick = (e) => { const b = e.target.closest('button'); if (b) { d.close(); if (b.dataset.p !== pack) show(b.dataset.p) } } }
  for (const b of ul.querySelectorAll('button')) b.dataset.p === pack ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); d.showModal(); $('[aria-current]', ul)?.focus()
}
addEventListener('resize', fit); new ResizeObserver(fit).observe(page); document.fonts.ready.then(fit)
mons = await models(); await show(pack, true); const kept = sessionStorage.getItem('odds'); view(q.has('plano') ? false : kept ? kept === '3d' : !calm.matches)
