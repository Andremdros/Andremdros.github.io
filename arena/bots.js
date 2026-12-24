// The other players. There is no server, so the program plays them: invented names, human times, and no knowledge of the cards.
const NAMES = 'lumi tato_ nanquim jupi bento.r pipa zeca3 marola caju iris.k tuca vento_sul biscoito dodo fubá nico.la ameixa rafa_z trovão kiwi teca pingo maré olivo bia.h sushi faísca leco nuvem7 toddy cacau yuri.p gibi amora ravi_ paçoca zuzu.m farol tomate luna_b'.split(' ')
export const name = (not = [], roll = Math.random) => { const l = NAMES.filter((n) => !not.includes(n)); return l[Math.floor(roll() * l.length)] }
// Most people choose between one and five seconds after the cards are free. One in six hesitates into the visible count.
export const mind = (roll = Math.random) => ({
  wait: ({ free, hurry }) => (roll() < 1 / 6 ? free + hurry * (.1 + .75 * roll()) : 900 + 4300 * (roll() + roll()) / 2),
  choose: (places) => places[Math.floor(roll() * places.length)],
})
