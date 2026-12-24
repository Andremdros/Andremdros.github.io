// The words, buttons, and sale around an opening. The scene in 3D and the one without it both use this file.
import { cents } from '/account.js'
import { PACKS } from '/packs.js'
import { balance, canSell, cards, exit, pack, qty, sale, trial } from './order.js'
import { isOn, mute, play, tapFirst, tune } from './sound.js'
import { GRADE } from './grade.js'
const $ = (s) => document.querySelector(s), make = (tag, cls = '', html = '') => Object.assign(document.createElement(tag), { className: cls, innerHTML: html })
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
export const N = cards.length, NAME = PACKS[pack].name
export const ui = Object.fromEntries(['hint', 'open', 'bar', 'count', 'purse', 'sound', 'leave', 'title', 'acts', 'live'].map((k) => [k, $(`.${k}`)]))
export const set = (el, on) => { if (el.dataset.on !== String(on)) { el.dataset.on = on; el.inert = !on } }
export const say = (t) => { ui.live.textContent = t }
const back = '/public/shop/card-back.webp', face = (c) => `/public/cards/${c.id}.webp`
export const setup = () => {
  document.title = 'Abrir pacote'; document.documentElement.classList.toggle('trial', trial); $('h1').textContent = `Abrir ${N > 1 ? `${N} pacotes` : 'pacote'} ${NAME}`; tune(pack)
  const p = []; for (let i = 0; i <= 14; i++) p.push(`calc(100% - ${i % 2 ? 0 : 7}px) ${i / 14 * 100}%`); for (let i = 14; i >= 0; i--) p.push(`${i % 2 ? 0 : 7}px ${i / 14 * 100}%`); document.documentElement.style.setProperty('--saw', `polygon(${p.join(',')})`)
  const voice = () => { ui.sound.setAttribute('aria-pressed', isOn()); ui.sound.innerHTML = `Som<span> ${isOn() ? 'ligado' : 'desligado'}</span>` }; ui.sound.onclick = () => { mute(isOn()); voice(); play('tap') }; voice(); ui.leave.onclick = exit
  // Where only a tap lets the sound out, the pack asks for the tap first. Who drags at once still opens it, in silence.
  const root = document.documentElement, pull = () => { ui.hint.textContent = calm ? '' : 'Arraste para rasgar' }; pull()
  if (!calm && tapFirst()) { ui.hint.textContent = 'Toque no pacote'; root.dataset.tap = ''; addEventListener('click', (e) => { delete root.dataset.tap; pull(); if (!e.target.closest('button,a')) play('keep') }, { once: true }) }
  ui.open.classList.add('act'); ui.open.textContent = N > 1 ? `Abrir os ${N}` : 'Abrir'
}
// Buttons at the bottom. `key` names a state, so a scene can ask for it on every frame.
let shown = ''
// Someone who taps "Pular" again and again must not sell a card or buy a pack: a button of money (`guard`) wakes up after a moment without a tap.
let tapped = -1e9, last = -1e9, since = 0; addEventListener('pointerdown', () => { const t = performance.now(); tapped = last; last = t }, true); addEventListener('keydown', (e) => { if (e.repeat) last = performance.now() }, true)
const awake = () => { const t = performance.now(); return t - since > (calm ? 1800 : 1000) && Math.min(t - tapped, t - since) > 400 }, DEAR = 10000
const sure = async (list) => { const sum = list.reduce((a, c) => a + c.worth, 0); if (sum < DEAR) return true; const { ask } = await import('/sheet.js'); return ask({ title: list.length > 1 ? `Vender ${list.length} cartas?` : 'Vender esta carta?', text: `${list.length > 1 ? 'Elas saem' : 'Ela sai'} da sua coleção e ${cents(sum)} entram no seu saldo. Não dá para desfazer.`, yes: `Vender por ${cents(sum)}` }) }
export const acts = (key, list = []) => {
  if (key === shown) return; const held = ui.acts.contains(document.activeElement), first = !shown; shown = key; since = performance.now(); ui.acts.replaceChildren(...list.map(([text, on, cls = '']) => { const b = make('button', `buy ${cls || 'act'}`); b.type = 'button'; b.innerHTML = text; b.onclick = /<small>|^Guardar/.test(text) ? () => { if (awake()) on() } : on; return b })); ui.acts.classList.toggle('two', list.length > 1)
  set(ui.acts, list.length > 0); if (list.length && (held || first || document.activeElement === document.body)) ui.acts.firstChild.focus({ focusVisible: false, preventScroll: true })
}
// The value of the card and the balance count at the same time, so each element has its own run.
const runs = new WeakMap()
const count = (el, a, b, ms = 850) => { const me = {}, t0 = performance.now(), step = (n) => { if (runs.get(el) !== me) return; const k = Math.min(1, (n - t0) / ms), v = a + (b - a) * (1 - (1 - k) ** 3); el.textContent = cents(Math.round(v)); if (k < 1) requestAnimationFrame(step) }; runs.set(el, me); if (calm || a === b) el.textContent = cents(b); else step(t0) }
const kindOf = (c) => c.rarity + (c.shine ? ', holo\u00a0reversa' : '')
export const title = (c) => {
  if (!c) { set(ui.title, false); return }
  ui.title.innerHTML = `<b class="d"></b><span><i></i><strong class="d"></strong></span>`; ui.title.querySelector('b').textContent = c.name; ui.title.querySelector('i').textContent = kindOf(c); if (trial) ui.title.append(make('small', 'try', 'Teste: não fica com você')); const v = ui.title.querySelector('strong'); if (c.tier > 2) count(v, 0, c.worth, 900); else v.textContent = cents(c.worth); set(ui.title, true)
}
const purse = (from = balance()) => { const v = ui.purse.querySelector('b'); set(ui.purse, true); count(v, from, balance()); if (balance() > from) { ui.purse.classList.remove('up'); void ui.purse.offsetWidth; ui.purse.classList.add('up') } }
const links = '<span class="ways"><a href="/collection.html">Minhas cartas</a><a href="/pacotes.html">Pacotes</a></span>'
let busy = false
const again = async (n = qty) => { if (busy) return; busy = true; play('tap'); const { start } = await import('/buy.js'); try { await start(pack, n) } finally { busy = false } }
const more = () => [trial ? `Abrir de verdade <small>${cents(PACKS[pack].cents)}</small>` : `${qty > 1 ? `Abrir mais ${qty}` : 'Abrir outro'} <small>${cents(PACKS[pack].cents * qty)}</small>`, () => again(trial ? 1 : qty)]
const words = (t, sub = links) => { ui.title.innerHTML = `<b class="d"></b>${sub}`; ui.title.querySelector('b').textContent = t; ui.title.classList.add('last'); set(ui.title, true) }
// One card at the end: sell it or keep it. `gone` is the scene's own way to send the card off.
export const verdict = (c, { gone }) => {
  set(ui.count, false); if (!trial) purse()
  if (trial) { ui.title.classList.add('last'); acts('trial', [more()]); return say(`${c.name}, ${c.rarity}. Vale ${cents(c.worth)}. Era um teste: a carta não fica com você.`) }
  let sold = false
  const after = (t) => { words(t); say(t); acts('after', [more()]) }, keep = () => { play('keep'); after('Guardada') }
  if (!canSell(c)) return after(c.worth ? 'Carta já vendida' : 'Guardada')
  acts('choose', [[`Vender <small>${cents(c.worth)}</small>`, async () => { if (sold) return; sold = true; if (!await sure([c])) { sold = false; return } const was = balance(), got = sale([c]); if (!got) return after('Carta já vendida'); play('sale', 1); gone(); setTimeout(() => purse(was), calm ? 0 : 480); after(`Vendida por ${cents(got)}`) }], ['Guardar', keep, 'day']])
}
// All cards at once. Those not yet seen lie on their face and turn in a wave; the best one is larger and turns last.
export const gather = ({ seen = 0, onTurn = () => {}, onBest = () => {} } = {}) => {
  if ($('.sum')) return; title(null); set(ui.count, false); acts('turning'); ui.bar.classList.add('dark')
  const top = Math.max(...cards.map((c) => c.tier)), best = cards.at(-1), big = N > 3 && (top > 1 || best.worth > 2 * cards.at(-2).worth), order = big ? [best, ...cards.slice(0, -1).reverse()] : [...cards].reverse(), total = () => cards.filter(canSell)
  const box = make('section', 'sum', `<h2 class="d" tabindex="-1">${N} cartas</h2><ol></ol><p class="tip"></p>`), ol = box.querySelector('ol'), tip = box.querySelector('.tip'), chosen = new Set(), at = new Map()
  for (const c of order) { const li = make('li', `t${c.tier} g-${GRADE[c.rarity]?.key ?? 'none'}${c === best && big ? ' big' : ''}`, `<button type="button" disabled><i class="flip"><img alt="" src="${back}"><img alt="" src="${face(c)}"></i><em>${cents(c.worth)}</em><small>${kindOf(c)}</small></button>`); at.set(c, li); ol.append(li) }
  $('main').append(box)
  // The largest cards that fit: every number of columns is tried. Below LEAST the words under a card have no room, so the list scrolls instead.
  const LEAST = 78
  const fit = () => { const cs = getComputedStyle(ol), W = ol.clientWidth - parseFloat(cs.paddingLeft) * 2, H = ol.clientHeight, gap = parseFloat(cs.columnGap), foot = parseFloat(cs.getPropertyValue('--foot')), cells = N + (big ? 3 : 0); let win = [0, 1]; for (let n = big ? 3 : 1; n <= Math.max(3, N); n++) { const rows = Math.max(big ? 2 : 1, Math.ceil(cells / n)), w = Math.min((W - gap * (n - 1)) / n, ((H - gap * (rows - 1)) / rows - foot) / 1.375); if (w > win[0]) win = [w, n] } const long = win[0] < LEAST; ol.classList.toggle('long', long); if (long) { const n = Math.min(cells, Math.max(big ? 3 : 1, Math.floor((W + gap) / (LEAST + gap)))); win = [(W - gap * (n - 1)) / n, n] } ol.style.setProperty('--w', `${Math.floor(Math.min(win[0], 300))}px`); const n = Math.min(win[1], cells), rest = big && Math.ceil(cells / n) < 3 ? 0 : cells % n; ol.style.setProperty('--n', n); [...ol.children].forEach((li, i) => { li.style.translate = rest && cells > n && i >= N - rest ? `${(n - rest) * (Math.floor(Math.min(win[0], 300)) + gap) / 2}px` : '' }) }
  fit(); addEventListener('resize', fit); document.fonts.ready.then(fit)
  const mine = (c) => canSell(c), state = () => {
    for (const [c, li] of at) { const b = li.firstChild, ok = !trial && mine(c); b.disabled = !ok; if (ok) b.setAttribute('aria-pressed', chosen.has(c)); else b.removeAttribute('aria-pressed'); b.setAttribute('aria-label', `${c.name}, ${kindOf(c)}, ${cents(c.worth)}${li.classList.contains('sold') ? ', vendida' : ''}`) }
    const left = total(), sum = (l) => l.reduce((a, c) => a + c.worth, 0), some = [...chosen]
    if (some.length) { tip.textContent = `${some.length} de ${left.length} ${left.length > 1 ? 'escolhidas' : 'escolhida'}`; return acts(`some${some.length}-${sum(some)}`, [[`Vender ${some.length} <small>${cents(sum(some))}</small>`, () => sellNow(some)], ['Limpar', () => { chosen.clear(); state() }, 'day']]) }
    if (!done && left.length) { tip.textContent = 'Toque nas cartas que quer vender.'; return acts(`all${left.length}`, [[`Vender ${left.length > 1 ? 'todas' : 'a carta'} <small>${cents(sum(left))}</small>`, () => sellNow(left)], ['Guardar todas', () => { done = true; play('keep'); say('Guardadas na sua coleção.'); tip.dataset.word = 'Guardadas na sua coleção.'; state() }, 'day']]) }
    tip.innerHTML = `<span>${tip.dataset.word ?? 'Guardadas na sua coleção.'}</span>${links}`; acts('after', [more()])
  }
  let done = false, asking = false
  const sellNow = async (list) => { if (asking) return; asking = true; const yes = await sure(list); asking = false; if (!yes) return; const was = balance(), got = sale(list), p = ui.purse.getBoundingClientRect(); if (!got) { chosen.clear(); done = true; return state() }
    play('sale', list.length); list.forEach((c, i) => { const li = at.get(c), f = li.querySelector('.flip'), r = f.getBoundingClientRect(); li.classList.add('sold'); li.querySelector('em').textContent = 'Vendida'; if (!calm) f.animate([{ transform: 'rotateY(180deg)' }, { transform: `translate(${p.left + p.width / 2 - r.left - r.width / 2}px,${p.top + p.height / 2 - r.top - r.height / 2}px) rotateY(540deg) scale(.08)`, opacity: 0.9 }], { duration: 620, delay: i * 45, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'both' }) })
    chosen.clear(); done = true; const left = total().length; tip.dataset.word = `${list.length > 1 ? `${list.length} vendidas` : 'Vendida'} por ${cents(got)}.${left ? ` ${left} na sua coleção.` : ''}`; say(tip.dataset.word); setTimeout(() => purse(was), calm ? 0 : 520); state() }
  ol.onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled || box.dataset.busy) return; const c = [...at].find(([, li]) => li.firstChild === b)[0]; if (chosen.has(c)) chosen.delete(c); else chosen.add(c); play('tap'); state() }
  const end = () => { if (!box.dataset.busy) return; delete box.dataset.busy; ol.scrollTo({ top: 0 }); for (const li of at.values()) li.classList.add('up'); if (trial) { tip.textContent = 'Era um teste: as cartas não ficam com você.'; acts('trial', [more()]) } else { purse(); state() } say(`${N} cartas: ${[...cards].reverse().map((c) => `${c.name}, ${cents(c.worth)}`).join('; ')}.`) }
  box.dataset.busy = true; cards.slice(0, seen).forEach((c) => at.get(c).classList.add('up')); const rest = cards.slice(seen), wait = (ms) => new Promise((ok) => setTimeout(ok, ms)); box.querySelector('h2').focus({ focusVisible: false, preventScroll: true })
  // a tap in the middle of the wave turns all the others at once
  let fast = calm || !rest.length; box.addEventListener('pointerdown', () => { fast = true });
  (async () => { await Promise.all([...ol.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))); box.dataset.on = true; if (!fast) await wait(480); for (const c of rest) { const last = c === best && c.tier > 1; if (last && !fast) { at.get(c).classList.add('hold'); play('hold', c.tier, 0.9, GRADE[c.rarity]?.key); await wait(900) } const li = at.get(c); li.classList.remove('hold'); li.classList.add('up'); if (ol.classList.contains('long')) li.scrollIntoView({ block: 'nearest', behavior: fast ? 'auto' : 'smooth' }); if (!fast) { if (last) { li.classList.add('flash'); play('burst', c.tier, GRADE[c.rarity]?.key); play('show', c.tier, GRADE[c.rarity]?.key); onBest(c) } else { play('turn', 0); if (c.tier > 1) play('show', c.tier, GRADE[c.rarity]?.key) } onTurn(c); await wait(last ? 800 : c.tier > 1 ? 420 : 150) } } end() })()
}
