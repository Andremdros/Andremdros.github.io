const C = 'Comum', I = 'Incomum', R = 'Rara', D = 'Rara Dupla', S = 'Ilustração Rara Especial'
export const DECKS = {
  delta: { name: 'Reinado Delta', cards: [['me06-004', 'Cacnea', C], ['me06-058', 'Spinarak', C], ['me06-086', 'Fletchling', C], ['me06-042', 'Miraidon', I], ['me06-052', 'Steelix', R], ['me06-138', 'Mega Rayquaza ex', S]] },
  herois: { name: 'Heróis Excelsos', holo: 'fire', last: ['electric', 'volt'], cards: [['me02.5-016', 'Budew', C], ['me02.5-039', 'Psyduck', C], ['me02.5-020', 'Charmander', C], ['me02.5-021', 'Charmeleon', I], ['me02.5-025', 'Entei', R], ['me02.5-276', 'Pikachu ex', S]] },
  fogo: { name: 'Fogo Fantasmagórico', holo: 'fire', last: ['water', 'fire'], cards: [['me02-023', 'Swinub', C], ['me02-027', 'Piplup', C], ['me02-011', 'Charmander', C], ['me02-055', 'Haunter', I], ['me02-014', 'Moltres', R], ['me02-125', 'Mega Charizard X ex', S]] },
  chaos: { name: 'Caos Ascendente', holo: 'electric', last: ['water', 'water'], cards: [['me04-001', 'Weedle', C], ['me04-070', 'Patrat', C], ['me04-028', 'Flaaffy', C], ['me04-021', 'Frogadier', C], ['me04-029', 'Ampharos', R], ['me04-116', 'Mega Greninja ex', S]] },
  dark: { name: 'Escuridão Absoluta', holo: 'ghost', last: ['dark', 'mind'], cards: [['me05-002', 'Grubbin', C], ['me05-015', 'Wailmer', C], ['me05-003', 'Fomantis', C], ['me05-037', 'Lampent', I], ['me05-038', 'Mega Chandelure ex', D], ['me05-116', 'Mega Darkrai ex', S]] },
  balance: { name: 'Equilíbrio Perfeito', holo: 'electric', last: ['grass', 'grass'], cards: [['me03-004', 'Snivy', C], ['me03-010', 'Rowlet', C], ['me03-026', 'Shinx', C], ['me03-027', 'Luxio', I], ['me03-028', 'Luxray', R], ['me03-120', 'Mega Zygarde ex', S]] },
  mega: { name: 'Megaevolução', holo: 'fairy', last: ['fighting', 'air'], cards: [['me01-001', 'Bulbasaur', C], ['me01-008', 'Chikorita', C], ['me01-019', 'Vulpix', C], ['me01-020', 'Ninetales', I], ['me01-064', 'Xerneas', R], ['me01-179', 'Mega Lucario ex', S]] },
}
export const next = (o) => Object.keys(o?.packs ?? {}).find((k) => DECKS[k] && o.packs[k] > (o.opened?.[k] ?? 0)) ?? ''
export const tear = (o, k = next(o)) => (k ? `/kv-reveal/play.html?pacote=${k}&loja=${o.opened?.[k] ?? 0}` : '')
