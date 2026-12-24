// What the page shows of a pack: the rarities in order, their chance, and their cards from the most valuable to the least.
import { cardsIn, chances } from '/lots.js'
import { tier } from '/kv-reveal/cards.js'
const ORDER = ['Comum', 'Incomum', 'Rara', 'Rara Dupla', 'Ilustração Rara', 'Ultra Rara', 'Mega Attack Rare', 'Rara Preto e Branco', 'Rara Secreta', 'Ilustração Rara Especial', 'Mega Hiper Raro']
const FIN = { Comum: 'plain', Incomum: 'plain', Rara: 'window', 'Rara Dupla': 'sheet', 'Mega Hiper Raro': 'bullion' }
const int = (n) => Math.round(n).toLocaleString('pt-BR'), dec = (n, d) => n.toLocaleString('pt-BR', { maximumFractionDigits: d })
// 0.3 is '3 em 10', because '1 em 3' would promise more than the draw gives.
export const say = (p) => { const n = 1 / p, r = Math.round(n); return p > 0.1 && Math.abs(r - n) / n > 0.06 ? `${Math.round(p * 10)} em 10` : `1 em ${int(n)}` }
export const exact = (p) => { const n = 1 / p; return [`1 em ${n < 100 ? dec(n, 1) : int(n)}`, `${dec(p * 100, p < 0.01 ? 2 : 1)}%`] }
// The official pictures of the Pokémon, by card id. Without one the card floats alone.
export const models = () => fetch('/public/mons/render/index.json').then((r) => r.ok ? r.json() : {}).catch(() => ({}))
export const stock = (pack, mons = {}) => {
  const odds = chances(pack), cards = cardsIn(pack), best = cards[0], hero = mons[best.id]?.file ? best : cards.find((c) => tier(c.id) === 4 && mons[c.id]?.file) ?? best
  const kinds = ORDER.filter((r) => odds[r]).map((rarity) => { const all = cards.filter((c) => c.rarity === rarity); return { rarity, p: odds[rarity], count: all.length, fin: FIN[rarity] ?? 'etched', tier: tier(all[0].id), cards: all.filter((c) => c !== hero) } })
  const own = kinds.find((k) => k.rarity === hero.rarity), stops = kinds.filter((k) => k.cards.length).map((k) => {
    // Up to six cards do not go round, so the most valuable one stands in the middle of them.
    if (k.cards.length > 6) return { ...k, start: 0 }; const row = []; k.cards.forEach((c, i) => i % 2 ? row.unshift(c) : row.push(c)); return { ...k, cards: row, start: row.indexOf(k.cards[0]) }
  })
  return { pack, kinds, stops: [...stops, { ...own, cards: [hero], start: 0, last: true }], hero, best: hero === best, mon: mons[hero.id]?.file ? mons[hero.id] : null }
}
