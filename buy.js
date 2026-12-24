// Opening packs with the balance. Every "Abrir" button of the site goes through start().
import { me, move, place, saved } from '/account.js'
import { draw } from '/lots.js'
import { PACKS } from '/packs.js'
export const MOST = 10
export const url = (n) => `/kv-reveal/play.html?pedido=${n}`
// From the first tap until the page is gone, a second tap does nothing. A page that comes back from the history is free again.
let going = false
addEventListener('pageshow', (e) => { if (e.persisted) going = false })
const sheet = async (file, opts) => { try { const m = await import(file); going = false; await m.open(opts) } finally { going = false } }
// Signed out: the sign-in comes first. Not enough balance: the deposit comes first. Then it pays, draws, and goes to the opening.
export const start = async (pack, qty = 1) => {
  if (going) return; going = true
  qty = Math.min(MOST, Math.max(1, Math.round(qty) || 1)); const cents = PACKS[pack].cents * qty, on = () => start(pack, qty), a = me()
  if (!a) return sheet('/enter.js', { para: 'abrir', done: on, wide: true })
  if (a.balance < cents) return sheet('/deposit.js', { need: cents - a.balance, done: on })
  try { const lots = Array.from({ length: qty }, () => draw(pack)), o = place({ pack, qty, cents, lots }); move('purchase', `${qty > 1 ? `${qty} pacotes` : 'Pacote'} ${PACKS[pack].name}`, -cents); location.assign(url(o.n)) } catch (e) { going = false; throw e }
}
// A free try: one card, drawn with the same chances, that is not kept and cannot be sold.
export const trial = (pack) => { if (going) return; going = true; saved.set('trial', { pack, qty: 1, trial: true, cards: [{ u: 'teste', ...draw(pack) }] }); location.assign('/kv-reveal/play.html?teste') }
