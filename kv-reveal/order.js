// The sealed order on this page. Its cards were drawn when it was paid, so nothing here is random: the scene only shows them, from the least to the most rare.
import { me, own, orderOf, openOrder, saved, sell, sellable, worth } from '/account.js'
import { CARD, tier } from './cards.js'
const q = new URLSearchParams(location.search), n = +q.get('pedido')
export const trial = q.has('teste')
const order = trial ? saved.get('trial') : n ? orderOf(n) : null
export const pack = order?.pack ?? 'delta', qty = order?.qty ?? 1
// `from`: the scene without 3D takes over an opening that already began. It is spent at once, so a reload goes to the order.
export const from = q.has('from') ? +q.get('from') : -1
export const away = !order || !order.cards?.length ? '/home.html' : order.opened && from < 0 ? `/pedido.html?pedido=${n}` : ''
if (from >= 0) { const u = new URL(location.href); u.searchParams.delete('from'); history.replaceState(null, '', u) }
export const cards = (order?.cards ?? []).map((c) => ({ ...c, ...CARD(c.id), tier: tier(c.id), worth: worth(c) })).sort((a, b) => a.tier - b.tier || a.worth - b.worth)
let torn = false
export const tear = () => { if (torn) return; torn = true; if (!trial) openOrder(n) }
export const balance = () => me()?.balance ?? 0
// Only a card that is still in the collection can be sold, so a second sale of the same card finds nothing.
export const canSell = (c) => { const mine = !trial && own()?.cards.find((x) => x.u === c.u); return Boolean(mine) && sellable(mine) }
export const sale = (list) => (trial ? 0 : sell(list.map((c) => c.u)))
export const exit = () => location.assign(trial ? `/pacote.html?p=${pack}` : torn || order?.opened ? `/pedido.html?pedido=${n}` : '/orders.html')
