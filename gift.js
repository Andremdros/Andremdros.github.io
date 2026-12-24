// The first pack is on the house: an order without a price, made together with a new account.
// A visitor may tear it on the start page first. Then its card waits here, always the same one, and the account gets the pack already opened with that card.
import { place, own, openOrder, saved, worth } from '/account.js'
import { cardsIn } from '/lots.js'
export const GIFT = 'mato'
// Not the draw of a bought pack: the gift always holds one of the cards of the pack that are worth about R$ 5, and never less.
export const LEAST = 500, MOST = 550
const draw = () => { const l = cardsIn(GIFT).filter((c) => c.worth >= LEAST && c.worth <= MOST), { id, shine } = l[crypto.getRandomValues(new Uint32Array(1))[0] % l.length]; return { id, shine } }
// One kept from before this rule does not count.
export const card = () => { const c = saved.get('gift'); return c && worth(c) >= LEAST ? c : null }
export const pull = () => { if (!card()) saved.set('gift', draw()); return card() }
export const give = () => { const c = card(), { n } = place({ pack: GIFT, qty: 1, cents: 0, gift: true, lots: [c ?? draw()] }); if (c) openOrder(n); saved.drop('gift'); return n }
export const waiting = () => own()?.orders.find((o) => o.gift && !o.opened) ?? null
