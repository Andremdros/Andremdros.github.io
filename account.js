import { DECKS } from '/kv-reveal/decks.js'
import { CARD } from '/kv-reveal/cards.js'
import { VALUES } from '/values.js'
export const saved = { get: (k) => JSON.parse(localStorage.getItem(k)), set: (k, v) => localStorage.setItem(k, JSON.stringify(v)), drop: (k) => localStorage.removeItem(k) }
const GUEST = 'visitante', ROUNDS = 210000
const book = () => saved.get('accounts') ?? {}, who = () => saved.get('who'), blank = () => ({ balance: 0, entries: [], orders: [], cards: [] })
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')
const seal = async (pass, salt) => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: ROUNDS, salt: new TextEncoder().encode(salt) }, await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']), 256))
const tidy = (email) => email.trim().toLowerCase()

export const me = () => (who() ? book()[who()] ?? null : null)
export const own = () => me() ?? book()[GUEST] ?? null
export const change = (fn) => { const b = book(), k = me() ? who() : GUEST, a = b[k] ??= blank(), out = fn(a); saved.set('accounts', b); return out }
export const cents = (v) => `R$ ${(v / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
export const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
export const day = (at) => new Date(at).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' })

const enter = (email) => {
  const b = book(), g = b[GUEST], a = b[email]
  if (g) { const last = Math.max(1041, a.last ?? 0, ...a.orders.map((o) => o.n)); g.orders.forEach((o, i) => { a.orders.push({ ...o, n: last + 1 + i }) }); a.last = last + g.orders.length; a.cards.push(...g.cards); delete b[GUEST] }
  saved.set('accounts', b); saved.set('who', email)
}
// The CPF itself is never kept: only its sealed form, to find the account, and its last two digits, to show which one it is.
export const digits = (t) => String(t).replace(/\D/g, '')
// Any number is taken: the shop is a prototype, and nobody should type a real one.
export const cpfMask = (t) => digits(t).slice(0, 11).replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2').replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, '$1-$2')
export const nickOk = (t) => /^[a-z][a-z0-9_.]{2,15}$/i.test(t.trim())
const cpfSeal = (t) => seal(digits(t), 'rasgou-cpf'), plain = (nick) => nick.trim().replace(/^@/, '').toLowerCase()
// '' when it worked, else 'email' or 'nick' for the field that is already taken. The nick is optional.
export const signUp = async ({ name, email, cpf, nick = '', pass }) => {
  const k = tidy(email), all = Object.values(book()); if (book()[k]) return 'email'
  const id = await cpfSeal(cpf); if (nick && all.some((a) => a.nick && plain(a.nick) === plain(nick))) return 'nick'
  const salt = hex(crypto.getRandomValues(new Uint8Array(16))), lock = await seal(pass, salt), b = book()
  b[k] = { ...blank(), name: name.trim(), email: k, cpf: id, cpfEnd: digits(cpf).slice(-2), nick: nick.trim().replace(/^@/, ''), salt, lock, since: Date.now() }; saved.set('accounts', b); enter(k); return ''
}
// login: an e-mail, a CPF, or a nick. '' when it worked, else 'wrong'.
export const signIn = async ({ login, pass }) => {
  const t = login.trim(), id = !t.includes('@') && /^[\d.-]+$/.test(t) ? await cpfSeal(t) : '', b = book(), k = Object.keys(b).find((k) => k !== GUEST && (k === tidy(t) || id && b[k].cpf === id || b[k].nick && plain(b[k].nick) === plain(t))), a = b[k], lock = await seal(pass, a?.salt ?? 'nada')
  if (!a || a.lock !== lock) return 'wrong'; enter(k); return ''
}
// '' when it worked, else 'bad' or 'taken'.
export const setNick = (nick) => { if (!nickOk(nick.replace(/^@/, ''))) return 'bad'; const b = book(); if (Object.keys(b).some((k) => k !== who() && b[k].nick && plain(b[k].nick) === plain(nick))) return 'taken'; change((a) => { a.nick = nick.trim().replace(/^@/, '') }); return '' }
export const signOut = () => { for (const k of ['who', 'due']) saved.drop(k) }
export const erase = () => { const b = book(); delete b[who()]; saved.set('accounts', b); signOut() }

export const move = (kind, note, value) => change((a) => { if (a.balance + value < 0) return false; a.balance += value; a.entries.unshift({ kind, note, value, at: Date.now() }); a.entries.length = Math.min(a.entries.length, 100); return true })
const uid = () => hex(crypto.getRandomValues(new Uint8Array(8)))
// An order is one purchase: { n, pack, qty, cents, at, opened, cards: [{ u, id, shine }] }. Its cards join the collection when it is opened.
export const orderOf = (n) => own()?.orders.find((o) => o.n === n) ?? null
export const place = ({ pack, qty, cents, lots, gift }) => change((a) => { const n = Math.max(1041, a.last ?? 0, ...a.orders.map((o) => o.n)) + 1, o = { n, pack, qty, cents, at: Date.now(), opened: false, ...(gift && { gift }), cards: lots.map((l) => ({ u: uid(), ...l })) }; a.last = n; a.orders.push(o); return o })
export const openOrder = (n) => change((a) => { const o = a.orders.find((o) => o.n === n); if (!o || o.opened) return o; o.opened = true; for (const c of o.cards) a.cards.push({ ...c, at: Date.now(), from: 'pack', n }); return o })
// A sealed order can still be undone; the price goes back to the balance.
export const cancel = (n) => { const o = orderOf(n); if (!o || o.opened || o.gift) return false; change((a) => { a.orders = a.orders.filter((x) => x.n !== n) }); move('refund', `Cancelamento do pedido ${n}`, o.cents); return true }

// Every card a person has: { u, id, shine, at, from: 'pack' | 'arena' | 'scan', n }. Scanned cards are paper cards of the person, so they are never for sale.
export const gain = (id, { shine = false, from = 'arena', n } = {}) => change((a) => { const c = { u: uid(), id, shine, at: Date.now(), from, n }; a.cards.push(c); return c })
export const worth = (c) => VALUES[c.id]?.[c.shine ? 1 : 0] ?? 0
export const sellable = (c) => c.from !== 'scan' && worth(c) > 0
// Sells the cards with these u and puts their value on the balance. Returns the cents.
export const sell = (list) => { const want = new Set([list].flat()), gone = (own()?.cards ?? []).filter((c) => want.has(c.u) && sellable(c)), sum = gone.reduce((x, c) => x + worth(c), 0); if (!gone.length) return 0; const u = new Set(gone.map((c) => c.u)); change((a) => { a.cards = a.cards.filter((c) => !u.has(c.u)) }); move('sale', gone.length > 1 ? `Venda de ${gone.length} cartas` : `Venda de ${CARD(gone[0].id)?.name ?? 'carta'}`, sum); return sum }

export const sealed = (o) => (o.opened ? [] : Array(o.qty).fill(o.pack))
export const torn = (o) => (o.opened ? Array(o.qty).fill(o.pack) : [])
export const seen = (o) => (o.opened ? o.cards.map((c) => c.id) : [])
export const pulls = (o) => (o.opened ? [{ k: o.pack, ids: seen(o) }] : [])
export const scan = (id) => gain(id, { from: 'scan' })
export const unscan = (id) => change((a) => { const i = a.cards.findLastIndex((c) => c.id === id && c.from === 'scan'); if (i >= 0) a.cards.splice(i, 1) })

// Accounts of the first version held six cards a pack and a bag. Opened packs become cards, sealed ones go back to the balance.
if (saved.get('v') !== 2) { const b = book(); for (const a of Object.values(b)) { a.cards = a.cards.map((c) => (c.u ? c : { u: uid(), shine: false, from: 'scan', ...c })); for (const o of a.orders.filter((o) => o.packs)) { let left = 0, all = 0; for (const [k, q] of Object.entries(o.packs)) { all += q; for (let i = 0; i < q; i++) if (i < (o.opened?.[k] ?? 0)) for (const id of o.cards?.[k]?.[i]?.ids ?? DECKS[k].cards.map((c) => c[0])) a.cards.push({ u: uid(), id, shine: false, at: o.at ?? Date.now(), from: 'pack', n: o.n }); else left++ } if (left && o.pay === 'saldo') a.balance += Math.round((+String(o.total).replace(/\D/g, '') || 0) * left / all) } a.orders = a.orders.filter((o) => !o.packs) } saved.set('accounts', b); for (const k of ['order', 'bag', 'due', 'lots', 'avisos']) saved.drop(k); saved.set('v', 2) }
