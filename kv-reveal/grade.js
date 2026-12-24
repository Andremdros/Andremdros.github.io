// Each special rarity has its own scene. The 3D scene, the one without 3D and the sound all read this table, from the least to the most rare.
// `knocks`: how many times the light hits the foil before it tears. `wait`: seconds added to the base time of the scene. `soft`: strength of the press.
// `tint`: metal the foil turns into. `lite`: seconds and sizes of the version without 3D.
const GOLD = { core: [1.62, 1.22, 0.50], edge: [0.90, 0.47, 0.05], deep: [0.052, 0.024, 0.002] }
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), full = (c, k) => { const m = Math.max(...c); return c.map((v) => 1 - k + k * v / m) }
export const GRADE = {
  'Rara Dupla': { key: 'dupla', knocks: 2, soft: 0.42, shake: 0.7, kick: 0, rays: 0.40, motes: 0.75, hole: [0.86, 0.80], slit: true, lite: { rise: 0.58, hold: 1.05, turn: 0.66, foil: 0.85, hole: 62, bits: 22 } },
  'Ultra Rara': { key: 'ultra', knocks: 3, soft: 0.6, shake: 1, kick: 0.16, rays: 0.80, glow: 1.7, motes: 0.88, hole: [0.72, 1.16], slit: true, spin: 1, light: (t) => ({ core: [1.5, 1.52, 1.6], edge: mix(t.edge, [0.62, 0.76, 1.0], 0.78), deep: mix(t.deep, [0.020, 0.026, 0.040], 0.5) }), css: (c) => ['#ffffff', `color-mix(in srgb,${c[1]},#8fa6cf 60%)`], lite: { rise: 0.62, hold: 1.4, turn: 0.95, foil: 0.95, hole: 84, notch: 0.42, bits: 30, spin: 1 } },
  'Ilustração Rara': { key: 'ilustra', knocks: 3, soft: 0.36, shake: 0.35, kick: 0, rays: 0.26, motes: 0.7, hole: [1.12, 0.74], near: 1.08, sweep: 1, lite: { rise: 0.66, hold: 1.5, turn: 1.15, foil: 0.75, hole: 86, notch: 0.96, bits: 24 } },
  'Mega Attack Rare': { key: 'ataque', knocks: 3, wait: -0.3, soft: 1.15, shake: 2.1, kick: 0.62, rays: 0.50, motes: 1, wave: 0.7, fam: 'volt', light: (t) => ({ core: t.core, edge: t.edge.map((v) => v * 1.2), deep: t.deep.map((v) => v * 1.4) }), tint: (t) => [...full(t.edge, 0.62), 0.8], lite: { rise: 0.6, hold: 1.85, turn: 0.7, foil: 1, hole: 104, notch: 0.56, bits: 46 } },
  'Ilustração Rara Especial': { key: 'especial', knocks: 4, wait: 0.35, soft: 1, shake: 1, kick: 0.2, rays: 0.36, motes: 1, holo: 0.85, lite: { rise: 0.72, hold: 2.3, turn: 1.0, foil: 1, hole: 108, bits: 48, spin: 1 } },
  'Mega Hiper Raro': { key: 'ouro', knocks: 5, wait: 1.7, soft: 1.1, shake: 1.5, kick: 0.42, rays: 0.52, glow: 1.55, motes: 1, again: true, wave: 0.55, spin: 1, fam: 'mind', beam: 0, metal: true, light: () => GOLD, tint: () => [1.12, 0.74, 0.24, 1], spark: [1.7, 1.15, 0.36], css: () => ['#ffdf86', '#a86a08'], lite: { rise: 0.85, hold: 3.4, turn: 1.6, foil: 1, hole: 128, bits: 76, spin: 2 } },
}
// The names that other collections give to a card of the same kind.
GRADE['Rara Secreta'] = GRADE['Rara Preto e Branco'] = GRADE['Ilustração Rara Especial']
// When each knock falls, from 0 to 1 of the press: they come closer and closer.
export const beats = (n) => Array.from({ length: n }, (_, i) => (i / n) ** 0.9)
