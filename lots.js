// One pack holds one card. This file says which cards a pack can hold, how likely each one is, and draws one.
import { SETS, GUESTS } from '/kv-reveal/pool.js'
import { CARD } from '/kv-reveal/cards.js'
import { VALUES } from '/values.js'
import { PACKS } from '/packs.js'
// On average the card is worth 89% of the price. None is worth less than 18% of it, or than the `floor` of the pack, and a pack that mixes collections stops at 12 times the price. Cards of other collections come only in a pack with `guests`.
const BACK = .89, FLOOR = .18, CEIL = 12, made = new Map()
// Every card, and its reverse holo when that has a value of its own. The weight is value ^ t, so a dearer card is rarer, and t is the one that gives BACK.
const lots = (pack) => {
  if (made.has(pack)) return made.get(pack)
  const { cents, floor = FLOOR, guests } = PACKS[pack], set = SETS[pack], list = []
  for (const [id, [plain, shine]] of Object.entries(VALUES)) if (set ? id.startsWith(`${set}-`) : guests || !GUESTS[id]) for (const [v, on] of plain === shine ? [[plain, false]] : [[plain, false], [shine, true]]) if (v >= cents * floor && (set || v <= cents * CEIL)) list.push({ id, shine: on, v })
  const mean = (t) => { let s = 0, m = 0; for (const { v } of list) { const w = (v / cents) ** t; s += w; m += w * v } return m / s }; let a = -12, b = 6
  for (let i = 0; i < 60; i++) { const t = (a + b) / 2; if (mean(t) < BACK * cents) a = t; else b = t }
  const all = list.reduce((s, { v }) => s + (v / cents) ** a, 0); for (const l of list) l.p = (l.v / cents) ** a / all
  made.set(pack, list); return list
}
// The cards of a pack, from the most valuable: { ...CARD, p, worth, shine }. shine is true when only the reverse holo is in the pack.
export const cardsIn = (pack) => { const m = new Map(); for (const { id, shine, v, p } of lots(pack)) { const c = m.get(id); if (c) c.p += p; else m.set(id, { ...CARD(id), p, worth: v, shine }) } return [...m.values()].sort((a, b) => b.worth - a.worth) }
export const range = (pack) => { const v = lots(pack).map((l) => l.v); return [Math.min(...v), Math.max(...v)] }
// The chance of each rarity of a pack. They sum to 1.
export const chances = (pack) => { const c = {}; for (const { id, p } of lots(pack)) { const r = CARD(id).rarity; c[r] = (c[r] ?? 0) + p } return c }
const chance = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32
export const draw = (pack, roll = chance) => { let r = roll(); const l = lots(pack), { id, shine } = l.find(({ p }) => (r -= p) < 0) ?? l[0]; return { id, shine } }
