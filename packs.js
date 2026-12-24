// Name, price in cents, and look of each pack, from the cheapest up. Seven packs are a collection and hold only its cards (SETS in pool.js). The others mix all collections. `guests` lets in the cards of other collections, and `floor` is the least a card is worth, as a part of the price.
export const PACKS = {
  mato: { name: 'Mato Alto', cents: 349 },
  dark: { name: 'Escuridão Absoluta', cents: 649 },
  delta: { name: 'Reinado Delta', cents: 849 },
  chaos: { name: 'Caos Ascendente', cents: 1190, logo: 'me04' },
  balance: { name: 'Equilíbrio Perfeito', cents: 1590, logo: 'me03', cut: .06 },
  mega: { name: 'Megaevolução', cents: 2190, logo: 'me01' },
  fogo: { name: 'Fogo Fantasmagórico', cents: 2990, logo: 'me02', cut: .12 },
  herois: { name: 'Heróis Excelsos', cents: 3990, logo: 'me02.5', cut: .44 },
  ceu: { name: 'Céu Aberto', cents: 5990 },
  mare: { name: 'Maré Alta', cents: 7990 },
  rocha: { name: 'Rocha Rubra', cents: 9490 },
  gelo: { name: 'Gelo Eterno', cents: 14990 },
  aco: { name: 'Aço Polido', cents: 37990 },
  ouro: { name: 'Ouro Real', cents: 62990 },
  prisma: { name: 'Prisma Celeste', cents: 500000, floor: .5, guests: true },
}
export const NAMES = Object.fromEntries(Object.entries(PACKS).map(([id, o]) => [id, o.name]))
