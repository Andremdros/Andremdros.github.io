// The rooms, the sheet with the rules, and the way in: account, balance, seat.
import { $, PACKS, NAMES, pic, floor } from '/shop.js'
import { me, cents, esc, saved } from '/account.js'
import { sheet, style } from '/sheet.js'
import { table } from './table.js'
import { scene } from './scene.js'
import { settle } from './firm.js'
const BUSY = 'A Arena já está aberta em outra aba. Continue por lá.', list = $('.list'), note = $('.note0'), ALL = Object.keys(PACKS)
let only = '', make = ALL[0], rules = null, pend = 0
let hush = 0; const toast = (t = '') => { clearTimeout(hush); $('.toast').textContent = t; if (t) hush = setTimeout(toast, 6500) }
const header = () => dispatchEvent(new Event('conta'))
const chip = (k, group, on) => `<label><input type="radio" name="${group}" value="${k}"${on ? ' checked' : ''}>${k ? `${pic(k)}<span class="sr">${NAMES[k]}, R$</span>${cents(PACKS[k].cents).slice(3).replace(/,00$/, '')}` : '<span class="all">Todos</span>'}</label>`
const vacant = (r) => r.seats.filter((s) => !s).length, gaps = (n) => (n > 1 ? `${n} vagas` : `${n} vaga`), who = (r) => r.seats.filter(Boolean).join(', ')

const draw = () => {
  table.rooms().forEach((r, i) => {
    const li = list.children[i] ?? list.appendChild(Object.assign(document.createElement('li'), { className: 'room' })), n = vacant(r); li.hidden = !!only && r.pack !== only
    if (li.dataset.id !== r.id) { const had = li.contains(document.activeElement); li.dataset.id = r.id; li.innerHTML = `${pic(r.pack)}<div><h3>${NAMES[r.pack]}</h3><span class="price">${cents(PACKS[r.pack].cents)}</span><ul class="seats" aria-hidden="true">${'<li></li>'.repeat(4)}</ul><p class="names"></p></div><button type="button" class="act"></button>`; if (had) $('button', li).focus({ preventScroll: true }) }
    r.seats.forEach((s, j) => $('.seats', li).children[j].classList.toggle('on', !!s))
    const b = $('button', li); $('.names', li).textContent = who(r); b.textContent = n ? 'Entrar' : 'Começou'; b.toggleAttribute('aria-disabled', !n); if (!n) b.setAttribute('aria-disabled', 'true')
    b.setAttribute('aria-label', n ? `Entrar na sala de ${NAMES[r.pack]}, ${cents(PACKS[r.pack].cents)}, ${gaps(n)}` : `A sala de ${NAMES[r.pack]} já começou`)
  })
  if (rules?.room) $('.ru-who', rules.body).textContent = says(rules.room)
}
const says = (id) => { const r = table.rooms().find((r) => r.id === id); return r ? `Na sala: ${who(r)}. ${gaps(vacant(r))}.` : '' }

// The rules and the price, always before the first payment.
const show = async (room) => {
  if (rules) return; const r = table.rooms().find((r) => r.id === room); if (room && (!r || !vacant(r))) return; if (r) table.hold(room); else if (only) make = only
  rules = { room }; settle(); const s = await sheet({ title: r ? NAMES[r.pack] : 'Criar sala', gone: () => { rules = null; table.hold(null) } }), w = r ? { room, pack: r.pack, go: () => table.join(room) } : { pack: make, go: () => table.create(w.pack) }; rules.body = s.body
  s.body.innerHTML = `${r ? `<div class="ru-top">${pic(r.pack)}<p class="ru-who">${esc(says(room))}</p></div>` : `<fieldset class="shelf"><legend class="sr">Pacote da sala</legend>${ALL.map((k) => chip(k, 'which', k === make)).join('')}</fieldset>`}
<dl class="ru"><dt>Entrada</dt><dd class="ru-fee"></dd><dt>Quem ganha</dt><dd>leva só a carta de maior valor</dd><dt>Quem perde</dt><dd>não recebe nada</dd><dt>Empate</dt><dd>leva quem escolheu primeiro</dd></dl>
<p class="small">A chance é de 1 em 4. Nem sempre a carta que ganha vale mais que a entrada. Antes de começar, dá para sair e receber a entrada de volta.</p>
<label class="calm"><input type="checkbox"${table.calm ? ' checked' : ''}><span>Mais tempo para escolher <small>35 segundos em vez de 10</small></span></label><button type="button" class="act ru-pay" data-firm></button>`
  const price = () => { $('.ru-fee', s.body).textContent = `${cents(PACKS[w.pack].cents)}, do seu saldo`; $('.ru-pay', s.body).textContent = `${r ? 'Entrar' : 'Criar'} por ${cents(PACKS[w.pack].cents)}` }; price()
  $('.shelf', s.body)?.addEventListener('change', (e) => { make = w.pack = e.target.value; price() }); $('.calm input', s.body).addEventListener('change', (e) => { table.calm = e.target.checked; saved.set('calma', table.calm) })
  $('.ru-pay', s.body).addEventListener('click', () => enter(w, async () => { rules = null; await s.close() }))
}
// One way in for a room, a new room, and the next match. Signing in or a deposit comes back here.
const enter = async (w, shut = async () => {}) => {
  if (pend) return; pend = 1; toast()
  try {
    let r = w.go(); if (r === 'gone') r = table.again(w.pack); await shut(); const closed = () => table.hold(null)
    if (r === 'account') return (await import('/enter.js')).open({ para: 'arena', wide: true, closed, done: () => { header(); if (table.resume()) scene.show(); else enter(w) } })
    if (r === 'balance') return (await import('/deposit.js')).open({ need: PACKS[w.pack].cents - me().balance, closed, done: () => { header(); enter(w) } })
    if (r === 'busy') { toast(BUSY); return }
    header(); scene.show()
  } finally { pend = 0 }
}
list.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !b.ariaDisabled) show(b.closest('li').dataset.id) })
$('#new').addEventListener('click', () => show()); table.calm = !!saved.get('calma')
$('#filter').insertAdjacentHTML('beforeend', ['', ...ALL].map((k) => chip(k, 'filter', !k)).join('')); $('#filter').addEventListener('change', (e) => { only = e.target.value; draw() })

scene.wire({ again: (pack) => enter({ pack, go: () => table.again(pack) }), left: (text) => { settle(); header(); toast(text); draw(); $('h1').tabIndex = -1; $('h1').focus({ preventScroll: true, focusVisible: false }) } })
table.on((e) => { if (e.type === 'rooms') draw(); else if (e.type === 'lost') location.reload(); else scene.hear(e) })
// Another tab signed out, sold, or paid.
addEventListener('storage', (e) => { if (e.key === 'who') location.reload(); else if (e.key === 'accounts' && !scene.on) header() })

const ground = () => { const st = $('.shop'), f = $('.fan').getBoundingClientRect(); floor(st, $('.plate'), innerWidth >= 700 ? 'plate-home' : 'plate-homeM', { horizon: f.bottom + scrollY - st.offsetTop - f.height * .2 }) }
draw(); ground(); addEventListener('resize', ground); document.fonts.ready.then(ground)
let last = performance.now(); setInterval(() => { const now = performance.now(), ms = Math.min(250, now - last); last = now; if (document.hidden) return; table.step(ms); scene.tick() }, 50)
if (await table.open()) { if (table.game()) scene.show() }
else { note.textContent = BUSY; const wait = setInterval(() => { if (table.steady()) { clearInterval(wait); note.textContent = ''; header(); if (table.game()) scene.show() } }, 500) }
