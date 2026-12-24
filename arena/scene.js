// The table: four cards made of HTML buttons and CSS 3D. It shows what table.js says and sends back one thing, the card that was touched.
import { pic, NAMES } from '/shop.js'
import { me, cents, esc } from '/account.js'
import { CARD, tier } from '/kv-reveal/cards.js'
import { table } from './table.js'
import { sound } from './sound.js'
import { ask } from '/sheet.js'
import { settle } from './firm.js'
const $ = (s, e = document) => e.querySelector(s), stage = $('.mesa'), spots = $('.spots'), foot = $('.foot'), whos = $('.who'), clock = $('.clock'), three = $('.three'), up = $('.up'), down = $('.down'), light = $('.light'), rays = $('.rays'), spill = $('.spill')
const calm = matchMedia('(prefers-reduced-motion:reduce)'), SETTLE = 'cubic-bezier(.33,1,.68,1)', TRAVEL = 'cubic-bezier(.65,0,.35,1)', LEAVE = 'cubic-bezier(.32,0,.67,0)', LIGHT = 'cubic-bezier(.37,0,.63,1)'
// The light of each energy, near the ground and above it, from the KV.
const GLOW = { '': ['#fff3e0', '#a8977f'], Incolor: ['#ffc4a2', '#6fa1d4'], Planta: ['#efffa0', '#2f9a22'], Fogo: ['#ffb02e', '#e02a0c'], 'Água': ['#8fe3ff', '#0b55c9'], 'Elétrico': ['#fffbd0', '#ffc400'], 'Psíquico': ['#ffd0dc', '#f0286e'], Lutador: ['#ffb27a', '#96240f'], Sombrio: ['#f7a8ff', '#7d1fae'], 'Dragão': ['#ffc13b', '#00ce8f'], Metal: ['#f4fbff', '#5f7d92'] }
let li = [], g = null, epoch = 0, keys = false, told = '', shown = '', calls = { again() {}, left() {} }, alive = []
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms)), A = (el, frames, o) => { const a = el.animate(frames, { fill: 'forwards', easing: SETTLE, ...o }); alive.push(a); return a }, still = () => { for (const a of alive) a.cancel(); alive = [] }
// A sequence stops as soon as another one begins.
const run = (fn) => { const my = ++epoch; return fn(() => my === epoch) }
const mineAt = () => g.picks.find((p) => p.seat === g.me), named = (seat) => (seat === g.me ? 'Você' : g.seats[seat]), join = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l[0]), title = (id) => CARD(id)?.name ?? 'Carta'
const say = (h, p = '') => { $('.say h2').textContent = h; $('.say p').textContent = p }, tell = (t) => { if (t !== told) $('#live').textContent = told = t }
const load = (src) => { const i = new Image(); i.src = src; ready.set(src, i); return i.decode().catch(() => {}) }, ready = new Map(), big = (id) => `/public/cards/${id}.webp`

const build = () => {
  still(); stage.classList.remove('final', 'ticking'); stage.style.removeProperty('--near'); stage.style.removeProperty('--far'); spots.style.transform = ''; clock.textContent = three.textContent = shown = ''; foot.replaceChildren(); whos.replaceChildren(); for (const f of stage.querySelectorAll('.flake')) f.remove()
  spots.innerHTML = [0, 1, 2, 3].map((i) => `<li class="spot"><i class="pool"></i><button type="button" class="card" data-i="${i}" aria-disabled="true"><span class="move"><span class="edge"></span><span class="turn"><span class="face"></span><span class="face front"></span></span></span></button><p class="whose"><b></b><span></span></p></li>`).join(''); li = [...spots.children]
  $('.what').textContent = `${NAMES[g.pack]}, ${cents(g.cents)}`
}
const mute = () => { $('#sound').textContent = sound.on ? 'Som ligado' : 'Som desligado'; $('#sound').setAttribute('aria-pressed', sound.on) }

/* before the match: a pack in every taken place */
const waiting = () => {
  const n = g.seats.filter((s) => !s).length
  li.forEach((e, i) => {
    const s = g.seats[i], bag = $('.bag', e), was = e.dataset.seat ?? ''; $('.card', e).style.visibility = 'hidden'; e.dataset.seat = s ?? ''; $('.whose span', e).textContent = s ? named(i) : 'Vaga'; e.classList.toggle('mine', i === g.me)
    $('.void', e)?.remove(); if (!s) { e.insertAdjacentHTML('beforeend', '<i class="void"></i>'); return }
    if (!bag) { e.insertAdjacentHTML('beforeend', `<div class="bag" aria-hidden="true"><span class="half rest0">${pic(g.pack, 'packM', true)}</span><span class="half cap">${pic(g.pack, 'packM', true)}</span></div>`); if (!was && !calm.matches) A($('.bag', e), [{ transform: 'translateY(-26%) scale(1.08)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, fill: 'none' }) }
  })
  say(n ? (n > 1 ? `Faltam ${n} jogadores` : 'Falta 1 jogador') : 'Mesa completa', n ? 'Começa com a mesa cheia.' : 'Os pacotes vão abrir.'); tell(n ? `${$('.say h2').textContent}.` : 'Mesa completa. Os pacotes vão abrir.')
  if (!foot.children.length) { foot.innerHTML = `<button type="button" class="act dark" data-firm>Sair e receber ${cents(g.cents)}</button>`; foot.firstChild.addEventListener('click', () => { const back = g.cents; if (table.leave()) hide(`${cents(back)} voltaram para o seu saldo.`) }) }
}

/* the packs tear, the cards meet in the middle, are mixed, and go to their places */
const middle = () => { const b = spots.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; return li.map((e) => { const r = $('.card', e).getBoundingClientRect(); return [x - r.left - r.width / 2, y - r.top - r.height / 2, r.width] }) }
// The shuffle: in each step two cards leave the pile, one to each side, and trade places in it. The order changes only while they are clear of the others, or cards would pop in and out of sight.
const STEP = 350, STEPS = 4, PILE = .72
const riffle = () => {
  const slot = [0, 1, 2, 3], path = slot.map((z) => [{ z, side: 0 }])
  for (let s = 0; s < STEPS; s++) { const low = s % 2 ? 1 : 0, high = s % 2 ? 2 : 3, a = slot.indexOf(low), b = slot.indexOf(high), way = s & 2 ? -1 : 1; slot[a] = high; slot[b] = low; for (const i of [0, 1, 2, 3]) path[i].push({ z: slot[i], side: i === a ? -way : i === b ? way : 0 }) }
  return path
}
const deal = async (on) => {
  foot.replaceChildren(); say('Abrindo os pacotes', 'As quatro cartas são embaralhadas.'); tell('Os quatro pacotes abriram. As cartas estão sendo embaralhadas.')
  if (calm.matches) { table.ready(1400); await sleep(700); if (on()) cards(); return }
  if (!li.every((e) => $('.bag', e))) { cards(); return table.ready(900) }
  const to = middle(), path = riffle(), end = 2870 + STEP * STEPS, at = ([x, y, w], { z, side }) => `translate(${x + (z - 1.5) * w * .016 + side * w * PILE * 1.1}px,${y - (z - 1.5) * w * .02}px) rotate(${side * 4 + (z - 1.5) * .8}deg) scale(${PILE})`
  li.forEach((e, i) => {
    const t = 420 + i * 170, m = $('.move', e); $('.card', e).style.visibility = ''; A($('.whose', e), [{ opacity: 1 }, { opacity: 0 }], { duration: 400, delay: 1900 })
    A($('.rest0', e), [{ transform: 'none' }, { transform: 'rotate(-1.6deg)', offset: .3 }, { transform: 'rotate(1.2deg)', offset: .7 }, { transform: 'none' }], { duration: 480, delay: t })
    A($('.cap', e), [{ transform: 'none', opacity: 1 }, { transform: 'translate(9%,-3%) rotate(5deg)', opacity: 1, offset: .35 }, { transform: 'translate(70%,-16%) rotate(34deg)', opacity: 1, offset: .65 }, { transform: 'translate(130%,50%) rotate(96deg)', opacity: 0 }], { duration: 880, delay: t, easing: 'ease-in-out' })
    A(m, [{ transform: 'translateY(4%) scale(.56)', opacity: 0 }, { transform: 'translateY(4%) scale(.56)', opacity: 1, offset: .02 }, { transform: 'translateY(-30%) scale(.6)', opacity: 1, offset: .5 }, { transform: 'none', opacity: 1 }], { duration: 1050, delay: t + 380, fill: 'both' })
    A($('.rest0', e), [{ transform: 'none', opacity: 1 }, { transform: 'translateY(46%) rotate(-7deg)', opacity: 0 }], { duration: 460, delay: t + 800, easing: LEAVE })
    A($('.pool', e), [{ opacity: 1 }, { opacity: 0, offset: .1 }, { opacity: 0, offset: .9 }, { opacity: 1 }], { duration: 2350, delay: 2450 + i * 40 })
    const spot = (k) => path[i][k], total = STEP * STEPS
    A(m, [{ transform: 'none' }, { transform: at(to[i], spot(0)) }], { duration: 420, delay: 2450, easing: TRAVEL })
    A(m, [{ transform: at(to[i], spot(0)), easing: SETTLE }, ...path[i].slice(1).flatMap((p, k) => [{ transform: at(to[i], { z: spot(k).z, side: p.side }), offset: (k + .45) / STEPS, easing: 'linear' }, { transform: at(to[i], p), offset: (k + .55) / STEPS, easing: TRAVEL }, { transform: at(to[i], { z: p.z, side: 0 }), offset: (k + 1) / STEPS, easing: SETTLE }])], { duration: total, delay: 2870, easing: 'linear' })
    A(e, [{ zIndex: spot(0).z + 1, offset: 0 }, ...path[i].slice(1).flatMap((p, k) => [{ zIndex: spot(k).z + 1, offset: (k + .5) / STEPS }, { zIndex: p.z + 1, offset: (k + .5) / STEPS }]), { zIndex: spot(STEPS).z + 1, offset: 1 }], { duration: total, delay: 2870, easing: 'linear', fill: 'both' })
    A(m, [{ transform: at(to[i], { z: spot(STEPS).z, side: 0 }) }, { transform: 'none' }], { duration: 460, delay: end + 30 + (3 - spot(STEPS).z) * 110 })
  })
  table.ready(); up.animate([{ transform: 'none' }, { transform: 'translateY(-7px)' }, { transform: 'none' }], { duration: 1500, delay: 500, easing: LIGHT })
  for (const i of [0, 1, 2, 3]) setTimeout(() => on() && sound.tear(), 420 + i * 170); for (let s = 0; s < STEPS; s++) setTimeout(() => on() && sound.swish(), 2870 + s * STEP); for (const i of [0, 1, 2, 3]) setTimeout(() => on() && sound.tap(.22), 4620 + i * 110)
}
const cards = () => { still(); li.forEach((e) => { $('.bag', e)?.remove(); $('.void', e)?.remove(); $('.card', e).style.visibility = ''; e.classList.remove('mine') }); draw() }

/* the choice */
const draw = () => {
  const my = mineAt(), pickable = g.phase === 'free' || g.phase === 'hurry'
  li.forEach((e, i) => {
    const p = g.picks.find((p) => p.card === i), own = p?.seat === g.me, b = $('.card', e); e.classList.toggle('free', pickable && !p && !my); e.classList.toggle('mine', !!own); e.classList.toggle('dim', !!p && !own); e.classList.toggle('idle', !p && !!my)
    $('.whose span', e).textContent = p ? (own ? 'Sua' : named(p.seat)) : ''; b.setAttribute('aria-disabled', !(pickable && !p && !my)); b.setAttribute('aria-label', `Carta ${i + 1}${p ? (own ? ', sua' : `, de ${named(p.seat)}`) : ', livre'}`)
  })
  if (g.phase !== 'over') { if (!whos.children.length) whos.innerHTML = g.seats.map((_, i) => `<li>${esc(named(i))}<span class="sr"></span></li>`).join(''); [...whos.children].forEach((e, i) => { const on = g.picks.some((p) => p.seat === i); e.classList.toggle('on', on); $('.sr', e).textContent = on ? ', escolheu' : ', escolhendo' }) }
  if (my) { const left = g.seats.map((_, i) => i).filter((i) => !g.picks.some((p) => p.seat === i)).map(named); if (left.length) say('Essa é a sua', `Esperando ${join(left)}.`); else say(my.auto ? 'O tempo acabou' : 'Todos escolheram', my.auto ? 'Sua carta foi aleatória.' : 'As cartas vão virar.') }
  else if (g.phase === 'count') say('Prepare-se', 'Pegue a sua antes dos outros.')
  else if (g.phase === 'free') say('Escolha uma carta', 'Todos escolhem ao mesmo tempo.')
  else if (g.phase === 'hurry') say('Escolha agora', 'Ou a carta será aleatória.')
}
const beat = (hard) => {
  sound.beat(hard); sound.buzz(14 + hard * 24); if (calm.matches) return
  up.animate([{ transform: 'none' }, { transform: `translateY(${-3 - hard * 9}px)`, offset: .22 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); for (const [e, lo, hi] of [[light, .62, .7 + hard * .3], [spill, 0, .2 + hard * .5]]) e.animate([{ opacity: lo }, { opacity: hi, offset: .2 }, { opacity: lo }], { duration: 460 })
  for (const e of stage.querySelectorAll('.tense .edge,.next .edge')) e.animate([{ opacity: .55 }, { opacity: .85, offset: .3 }, { opacity: .55 }], { duration: 440, easing: 'ease-in-out' }); for (const e of stage.querySelectorAll('.tense .move')) e.animate([{ scale: 1 }, { scale: 1 + .02 + hard * .025, offset: .2 }, { scale: 1 }], { duration: 420, easing: 'ease-out' })
}
const push = (e) => { if (calm.matches) return; const a = e.getBoundingClientRect(), b = spots.getBoundingClientRect(); spots.style.transformOrigin = `${a.left + a.width / 2 - b.left}px ${a.top + a.height / 2 - b.top}px`; spots.style.transform = 'scale(1.06)' }
// Touched: the card comes closer, trembles, and the horizon beats with it until everybody has chosen.
const hold = async (on, e, again) => {
  e.classList.add('tense'); push(e); if (!again) { sound.lock(); sound.buzz([28, 50, 60]); if (!calm.matches) { $('.move', e).animate([{ scale: .94 }, { scale: 1.1, offset: .45 }, { scale: 1 }], { duration: 520, easing: SETTLE }); $('.edge', e).animate([{ opacity: 1 }, { opacity: .55 }], { duration: 700 }) } await sleep(560) }
  for (let gap = 860, hard = .3, a = 1; on() && e.classList.contains('tense'); gap = Math.max(420, gap * .95), hard = Math.min(1, hard + .06), a = Math.min(3.4, a + .22)) { e.style.setProperty('--a', a); beat(hard); await sleep(gap) }
}
const picked = (p, again) => {
  const e = li[p.card]; draw(); if (p.seat === g.me) { tell(p.auto ? `O tempo acabou. Você recebeu a carta ${p.card + 1}.` : `A carta ${p.card + 1} é sua.`); clock.classList.add('off'); run((on) => hold(on, e, again)) }
  else if (!again) { sound.tap(.3); if (!mineAt()) tell(`${named(p.seat)} pegou a carta ${p.card + 1}.`); if (!calm.matches) $('.turn', e).animate([{ transform: 'none' }, { transform: 'scale(.93)', offset: .3 }, { transform: 'none' }], { duration: 320 }) }
}
const touch = (i) => { if (stage.hidden || !li[i]) return; const r = table.pick(i); if (r === 'taken') { sound.no(); const p = table.game().picks.find((p) => p.card === i); if (p && !mineAt()) { say('Essa já saiu', `${named(p.seat)} pegou antes. Escolha outra.`); tell(`${named(p.seat)} pegou antes. Escolha outra.`) } } }

/* all four are chosen: the two smallest one by one, then the two largest at the same moment */
const by = (c) => g.picks.find((p) => p.card === c).seat, tells = (c) => `${title(g.faces[c].id)}, ${cents(g.faces[c].value)}, ${by(c) === g.me ? 'a sua' : `de ${named(by(c))}`}`
const front = (c) => { const f = g.faces[c], e = li[c]; const src = big(f.id), img = ready.get(src) ?? Object.assign(new Image(), { src }); ready.delete(src); img.alt = ''; $('.front', e).replaceChildren(img); return () => { $('.whose b', e).textContent = cents(f.value); $('.card', e).setAttribute('aria-label', tells(c)) } }
// Everything in this turn is the same for each card of the list, so nothing gives the winner away.
const turn = async (list) => {
  const pair = list.length > 1, ms = calm.matches ? 0 : pair ? 950 : 620, values = list.map(front); sound.flip(pair ? 3 : 0)
  for (const c of list) { const e = li[c]; e.classList.remove('tense', 'dim', 'next'); if (ms) A($('.turn', e), [{ transform: 'rotateY(0) scale(1)' }, { transform: `rotateY(92deg) scale(${pair ? 1.18 : 1.1})`, offset: .5 }, { transform: 'rotateY(180deg) scale(1)' }], { duration: ms, easing: TRAVEL }); else $('.front', e).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 }) }
  if (ms) light.animate([{ opacity: .62 }, { opacity: 1 }, { opacity: .62 }], { duration: ms + 500 }); await sleep(ms); for (const c of list) li[c].classList.add('open', 'lit'); for (const show of values) show()
}
const quiet = () => { for (const b of stage.querySelectorAll('.card')) b.tabIndex = -1 }
const reveal = async (on) => {
  const { order } = g.out, mine = mineAt().card, two = order.slice(2).sort((a, b) => by(a) - by(b)); quiet(); clock.textContent = three.textContent = ''; stage.classList.remove('ticking'); draw(); for (const e of li) e.classList.remove('dim', 'idle'); foot.innerHTML = '<button type="button" class="link">Pular</button>'; foot.firstChild.addEventListener('click', () => run((on) => finale(on, true)))
  await Promise.all([Promise.race([Promise.all(order.map((c) => load(big(g.faces[c].id)))), sleep(5000)]), sleep(1300)]); if (!on()) return
  const drum = async (n, hard, gap) => { for (let i = 0; i < n; i++) { beat(Math.min(1, hard + i * .1)); await sleep(gap - i * 40); if (!on()) return false } return true }
  spots.style.transform = ''; say('Virando', 'As duas menores primeiro.'); tell('As cartas viram: primeiro as duas menores, depois as duas maiores juntas.')
  for (const [k, c] of order.slice(0, 2).entries()) {
    for (const x of order.slice(k)) li[x].classList.add('next'); if (!await drum(2, .3 + k * .2, 520)) return
    await turn([c]); if (!on()) return; tell(`${tells(c)}.`); if (c === mine) say('A sua carta', `${title(g.faces[c].id)}, ${cents(g.faces[c].value)}.`); await sleep(calm.matches ? 1100 : 850); if (!on()) return; li[c].classList.add('dim')
  }
  say('Restam duas', two.includes(mine) ? 'A sua é uma delas.' : `De ${join(two.map((c) => named(by(c))))}.`); tell(`Restam duas. ${$('.say p').textContent}`)
  // The heart goes faster, then nothing for a moment.
  if (!await drum(7, .4, 660)) return; await sleep(520); if (!on()) return
  await turn(two); if (!on()) return; tell(`${two.map(tells).join('. ')}.`); await sleep(calm.matches ? 1500 : 1150); if (on()) finale(on, true)
}

/* the end */
const flakes = (n) => { for (let i = 0; i < n; i++) { const f = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 24 + Math.random() * 52, s = 6 + Math.random() * 12; f.className = 'flake'; f.style.cssText = `position:absolute;left:50%;top:46%;width:${s}px;height:${s * (.5 + Math.random())}px;pointer-events:none;z-index:6;background:linear-gradient(${Math.random() * 360}deg,#fff,#8d979d 60%,var(--near));clip-path:polygon(0 20%,60% 0,100% 50%,70% 100%,10% 80%)`; stage.append(f); f.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d * .8}vmin,${Math.sin(a) * d * .8 - 12}vmin) rotate3d(1,1,0,${300 + Math.random() * 400}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * d}vmin,${Math.sin(a) * d + 46}vmin) rotate3d(1,1,0,${900 + Math.random() * 500}deg)`, opacity: 0 }], { duration: 1700 + Math.random() * 1300, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' }).finished.then(() => f.remove(), () => {}) } }
const finale = async (on, moving) => {
  const { out } = g, won = out.seat === g.me, best = g.faces[out.card], my = mineAt().card, k = tier(best.id), [near, far] = GLOW[CARD(best.id)?.type ?? ''] ?? GLOW['']; moving &&= !calm.matches
  quiet(); const from = li.map((e) => $('.card', e).getBoundingClientRect()); still(); clock.textContent = three.textContent = ''; spots.style.transition = 'none'; spots.style.transform = ''; stage.classList.add('final'); stage.style.setProperty('--near', near); stage.style.setProperty('--far', far)
  li.forEach((e, c) => { if (!$('.front img', e)) front(c)(); else $('.whose b', e).textContent = cents(g.faces[c].value); e.classList.remove('tense', 'dim', 'idle', 'free', 'next'); e.classList.add('open'); e.classList.toggle('best', c === out.card); $('.whose span', e).textContent = named(g.picks.find((p) => p.card === c).seat) })
  const tie = out.tie ? ' Empate: leva quem escolheu primeiro.' : ''
  if (won) say('Você ganhou', `${title(best.id)} é sua.${tie}`); else say('Não foi desta vez', `${title(best.id)} fica com ${named(out.seat)}. A sua valia ${cents(g.faces[my].value)}.${tie}`); tell(`${$('.say h2').textContent}. ${$('.say p').textContent}`)
  table.seen(); if (won && !g.sold) choose(); else after()
  const wide = (won ? [6, 7, 9, 13, 18][k] : 3) * innerHeight / 100, o = { duration: moving ? 1100 : 0, easing: 'cubic-bezier(.2,1.25,.4,1)' }; A(up, [{ transform: 'none' }, { transform: `translateY(${-wide}px)` }], o); A(down, [{ transform: 'none' }, { transform: `translateY(${wide * .6}px)` }], o); A(light, [{ opacity: .62 }, { opacity: won ? 1 : .7 }], { duration: moving ? 700 : 0 }); A(spill, [{ opacity: moving ? 1 : 0 }, { opacity: won ? .75 + k * .06 : .3 }], { duration: moving ? 900 : 0 })
  if (won) { A(rays, [{ opacity: 0 }, { opacity: .16 + k * .07 }], { duration: moving ? 1200 : 0 }); if (!calm.matches) A(rays, [{ rotate: '0deg' }, { rotate: '360deg' }], { duration: 90000, iterations: Infinity, easing: 'linear' }) }
  $('.say h2').focus({ preventScroll: true, focusVisible: false }); if (!moving) return
  li.forEach((e) => { $('.whose', e).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 600, fill: 'backwards' }); const m = $('.move', e), a = from[li.indexOf(e)], b = $('.card', e).getBoundingClientRect(); m.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 760, easing: TRAVEL }) })
  if (won) { sound.win(k); sound.buzz([60, 60, 140]); flakes(26 + k * 8) } else sound.loss()
}
const act = (text, cls, fn) => { const b = Object.assign(document.createElement('button'), { type: 'button', className: cls, textContent: text }); b.dataset.firm = ''; b.addEventListener('click', () => { if (b.isConnected) fn() }); return b }
const DEAR = 10000
const choose = () => { const v = g.out.prize.reduce((s, c) => s + g.faces[c].value, 0); foot.replaceChildren(act('Guardar na coleção', 'act', () => after('Guardada em Minhas cartas.', true)), ...(v ? [act(`Vender por ${cents(v)}`, 'act dark', async () => { if (v >= DEAR) settle(); if (v >= DEAR && !(await ask({ title: 'Vender a carta?', text: `${esc(title(g.faces[g.out.card].id))} sai da sua coleção e ${cents(v).replace(' ', '\u00a0')} entram no seu saldo.`, yes: `Vender por ${cents(v)}` }))) return; const got = table.sell(); after(got ? `${cents(got)} entraram no seu saldo.` : 'Esta carta já não está na sua coleção.', true) })] : [])) }
const after = (text = '', focus) => { const p = document.createElement('p'); p.setAttribute('role', 'status'); p.textContent = `${text} Saldo: ${cents(me()?.balance ?? 0)}.`.trim(); const again = act(`Jogar de novo por ${cents(g.cents)}`, 'act', () => calls.again(g.pack)); foot.replaceChildren(p, again, act('Voltar às salas', 'act dark', () => hide())); if (focus) again.focus({ preventScroll: true, focusVisible: keys }) }

const show = async () => {
  g = table.game(); if (!g) return; scene.on = true; build(); mute(); stage.hidden = false; for (const e of document.querySelectorAll('header.top,main')) e.inert = true
  $('.say h2').focus({ preventScroll: true, focusVisible: false }); if (g.phase === 'wait') waiting(); else if (g.phase !== 'over') { say('Voltando à mesa'); cards() } else cards()
  const my = ++epoch; await Promise.race([Promise.all(['/public/shop/card-back.webp', '/arena/sky.avif', '/arena/floor.avif', `/public/shop/packM-${g.pack}.avif`].map(load)), sleep(4000)]); if (my !== epoch && g.phase !== 'deal') return
  g = table.game(); if (!g) return; if (g.phase === 'over') return run((on) => (g.seen ? finale(on, false) : reveal(on))); if (g.phase === 'deal') return run(deal); if (g.phase !== 'wait') { hear({ type: 'phase', phase: g.phase }); const p = mineAt(); if (p) picked(p, true); table.ready() }
}
const hide = (text) => { table.close(); epoch++; still(); scene.on = false; stage.hidden = true; for (const e of document.querySelectorAll('header.top,main')) e.inert = false; calls.left(text) }
const hear = (e) => {
  if (!scene.on) return; g = table.game() ?? g
  if (e.type === 'seat') { waiting(); sound.tap(.25) }
  else if (e.type === 'pick') picked(e)
  else if (e.phase === 'deal') run(deal)
  else if (e.phase === 'count') { epoch++; cards(); tell('Escolha em 3 segundos. Teclas 1 a 4, ou Tab.'); li[0] && $('.card', li.find((x, i) => !g.picks.some((p) => p.card === i)) ?? li[0]).focus({ preventScroll: true, focusVisible: keys }) }
  else if (e.phase === 'free') { three.textContent = shown = ''; draw(); if (!mineAt()) tell('Escolha uma carta agora.') }
  else if (e.phase === 'hurry') { draw(); clock.classList.toggle('off', !!mineAt()); stage.classList.add('ticking'); if (!mineAt()) tell(`${g.calm ? 10 : 5} segundos para escolher.`) }
  else if (e.phase === 'over') setTimeout(() => run(reveal), 0)
}
const tick = () => {
  const c = scene.on && table.clock(); if (!c || c.phase !== 'count' && c.phase !== 'hurry') return
  const n = String(Math.max(1, Math.ceil(c.left / 1000))), el = c.phase === 'count' ? three : clock; if (shown === c.phase + n) return; shown = c.phase + n; el.textContent = n; sound.tick(n === '1')
  if (!calm.matches) { el.animate([{ scale: c.phase === 'count' ? 1.7 : 1.35, opacity: 0 }, { scale: 1, opacity: 1, offset: .25 }, { scale: .96, opacity: 1 }], { duration: 900, easing: SETTLE }); if (c.phase === 'hurry' && !mineAt()) beat(1 - n * .12) }
}
spots.addEventListener('click', (e) => { const b = e.target.closest('.card'); if (b) touch(+b.dataset.i) }); $('#sound').addEventListener('click', () => { sound.set(!sound.on); mute() })
addEventListener('keydown', (e) => {
  keys = true; if (!scene.on || e.metaKey || e.ctrlKey || e.altKey || g?.phase === 'over' || g?.phase === 'wait') return
  if (/^[1-4]$/.test(e.key)) { if (!e.repeat) touch(e.key - 1) } else if (/^Arrow/.test(e.key)) { const i = li.findIndex((x) => x.contains(document.activeElement)), d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: innerWidth < innerHeight ? 2 : 1, ArrowUp: innerWidth < innerHeight ? -2 : -1 }[e.key]; $('.card', li[i < 0 ? 0 : (i + d + 4) % 4]).focus({ focusVisible: true }); e.preventDefault() }
}); addEventListener('pointerdown', () => { keys = false }, true)
export const scene = { on: false, show, hide, hear, tick, wire: (c) => { calls = { ...calls, ...c } } }
