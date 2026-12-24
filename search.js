export const words = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'´`.]/g, '').replace(/♀/g, ' f ').replace(/♂/g, ' m ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
export const key = (s) => words(s).join('')
const GROUPS = { l: ['lendario', 'lendarios', 'lendaria', 'legendary'], m: ['mitico', 'miticos', 'mitica', 'mythical'], b: ['bebe', 'bebes', 'baby'] }, UNSURE = ['naosei', 'nenhum', 'qualquer', 'qualquerum'], LIST = 6, NEAR = 3, PREFIX = 3
const FEMALE = ['f', 'femea', 'female'], MALE = ['m', 'macho', 'male']
const apart = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1) } return d[a.length][b.length] }
const slips = (k) => Math.min(3, Math.floor(k.length / 4))
export const search = (species, packs) => {
  const byKey = new Map(), all = []
  const put = (k, hit) => { if (k && !byKey.has(k)) { byKey.set(k, hit); all.push([k, hit]) } }
  for (const [id, name] of Object.entries(packs)) put(key(name), { kind: 'pack', id, name })
  for (const s of species) { const hit = { kind: 'species', ...s }; for (const name of [s.name, ...s.also ?? []]) { const k = key(name); put(k, hit); const sign = /♀/.test(name) ? FEMALE : /♂/.test(name) ? MALE : []; for (const e of sign) put(k.slice(0, -1) + e, hit) } }
  const inside = (list) => { for (let size = list.length; size > 0; size--) for (let i = 0; i + size <= list.length; i++) { const hit = byKey.get(list.slice(i, i + size).join('')); if (hit?.kind === 'species') return hit } return null }
  const exact = (text) => { const list = words(text), k = list.join(''); return byKey.get(k) ?? inside(list) ?? (k.startsWith('mega') ? byKey.get(k.slice(4)) : null) ?? (k.endsWith('ex') ? byKey.get(k.slice(0, -2)) : null) ?? null }
  const near = (k) => {
    const rank = (list) => [...new Map(list.map((h) => [h.name, h])).values()].sort((a, b) => !!b.n - !!a.n).slice(0, NEAR), starts = k.length >= PREFIX ? all.filter(([n]) => n.startsWith(k)).map(([, h]) => h) : []
    if (starts.length) return rank(starts)
    const most = slips(k); if (!most) return []
    const far = all.map(([n, h]) => [Math.abs(n.length - k.length) > most ? 9 : apart(k, n), h]), best = Math.min(...far.map(([d]) => d)); return best > most ? [] : rank(far.filter(([d]) => d === best).map(([, h]) => h))
  }
  const starts = (text) => { const k = key(text), begins = (part) => all.some(([n]) => n.startsWith(part)) || [...Object.values(GROUPS).flat(), ...UNSURE].some((n) => n.startsWith(part)); return k !== '' && (begins(k) || (k.startsWith('mega') && begins(k.slice(4)))) }
  const answer = (text, sent) => {
    const k = key(text); if (!k) return { kind: text.trim() && sent ? 'unknown' : 'idle' }
    const hit = exact(text); if (hit) return hit.kind === 'pack' ? hit : { ...hit, kind: hit.n ? 'cards' : 'none' }
    const group = Object.keys(GROUPS).find((g) => GROUPS[g].includes(k)); if (group) return { kind: 'group', group, names: species.filter((s) => s.g === group && s.n).slice(0, LIST).map((s) => s.name) }
    if (UNSURE.includes(k)) return { kind: 'unsure' }
    if (!sent) return { kind: 'typing' }
    const names = near(k).map((h) => h.name); return names.length ? { kind: 'near', names } : { kind: 'unknown' }
  }
  return Object.assign(answer, { starts })
}
