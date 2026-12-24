import { SETS, POOL, GUESTS } from './pool.js'
const all = new Map(Object.entries(POOL).flatMap(([pack, kinds]) => Object.entries(kinds).flatMap(([rarity, list]) => list.map(([n, name, type]) => [`${SETS[pack]}-${n}`, { id: `${SETS[pack]}-${n}`, pack, name, type, rarity }]))))
for (const [id, c] of Object.entries(GUESTS)) all.set(id, { id, pack: '', ...c })
// { id, pack, name, type, rarity }. type is '' for a Trainer or an Energy. A guest is of none of the seven collections: its pack is '' and it brings `set`, the name of its own.
export const CARD = (id) => all.get(id) ?? null
export const cardsOf = (pack) => [...all.values()].filter((c) => c.pack === pack)
export const TOP = ['Rara Preto e Branco', 'Rara Secreta', 'Ilustração Rara Especial', 'Mega Attack Rare', 'Mega Hiper Raro'], HIGH = ['Rara Dupla', 'Ilustração Rara', 'Ultra Rara']
// 0 common, 1 uncommon, 2 rare, 3 special, 4 the rarest.
export const tier = (id) => { const r = CARD(id)?.rarity; return TOP.includes(r) ? 4 : HIGH.includes(r) ? 3 : { Comum: 0, Incomum: 1, Rara: 2 }[r] ?? 0 }
