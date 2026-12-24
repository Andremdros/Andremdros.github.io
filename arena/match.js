// The rules of one match, without screen, money, or storage. step(ms) moves its clock, so a hidden tab or a slow phone never eats the time to choose.
export const SEATS = 4
// How many of the four cards the winner takes, from the most valuable down. The others leave the game.
export const PRIZE = 1
// deal: packs tear and the cards are shuffled. free: choosing without a clock on screen. hurry: the visible count. CALM: the longer clock that a person can ask for.
export const TIMES = { deal: 5200, count: 3000, free: 5000, hurry: 5000 }, CALM = { free: 25000, hurry: 10000 }

export const shuffle = (list, roll = Math.random) => { const l = [...list]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(roll() * (i + 1)); [l[i], l[j]] = [l[j], l[i]] } return l }
// picks: [{ seat, card, auto }] in the order of the choices. On equal value, the card that was chosen first wins.
export const rank = (values, picks) => picks.map((p, turn) => ({ ...p, turn, value: values[p.card] })).sort((a, b) => b.value - a.value || a.turn - b.turn)
export const outcome = (values, picks) => { const r = rank(values, picks); return { seat: r[0].seat, card: r[0].card, prize: r.slice(0, PRIZE).map((p) => p.card), order: [...r].reverse().map((p) => p.card), tie: r[1].value === r[0].value } }

// minds: for each seat null (a person) or { wait(), choose(free) }. A mind is told only which places are free, never what lies there.
// on(event): phase, pick, over. Every state that matters can be read from the object, so a reload continues with the picks made so far.
// own: the times of the person, while that person has no card. The others always keep the normal pace, and so does the end of the match.
export const match = ({ minds, picks = [], times = TIMES, own = times, roll = Math.random, on = () => {} }) => {
  const m = { phase: 'deal', left: times.deal, picks: [...picks] }, free = () => [0, 1, 2, 3].filter((c) => !m.picks.some((p) => p.card === c)), chose = (seat) => m.picks.some((p) => p.seat === seat)
  let due = [], spent = 0; const now = () => (minds.some((x, seat) => !x && !chose(seat)) ? own : times), limit = (phase) => now().free + (phase === 'hurry' ? now().hurry : 0) - spent
  const enter = (phase) => { m.phase = phase; if (phase === 'free') spent = 0; m.left = phase === 'free' || phase === 'hurry' ? limit(phase) : times[phase] ?? 0; if (phase === 'free') due = minds.map((x, seat) => (x && !chose(seat) ? { seat, in: x.wait(times) } : null)).filter(Boolean); on({ type: 'phase', phase }) }
  const take = (seat, card, auto = false) => { m.picks.push({ seat, card, auto }); on({ type: 'pick', seat, card, auto }); if (m.picks.length === SEATS) enter('over') }
  // 'ok', or why not: 'closed' (not the time), 'done' (this seat has a card), 'taken' (somebody was faster).
  m.pick = (seat, card) => { if (m.phase !== 'free' && m.phase !== 'hurry') return 'closed'; if (chose(seat)) return 'done'; if (!free().includes(card)) return 'taken'; take(seat, card); return 'ok' }
  m.step = (ms) => {
    if (m.phase === 'over') return
    if (m.phase === 'free' || m.phase === 'hurry') for (const d of shuffle(due, roll)) { d.in -= ms; if (d.in <= 0 && !chose(d.seat) && m.phase !== 'over') { due = due.filter((x) => x !== d); take(d.seat, minds[d.seat].choose(free())) } }
    if (m.phase === 'over') return; if (m.phase === 'free' || m.phase === 'hurry') { spent += ms; m.left = limit(m.phase) } else m.left -= ms
    if (m.left > 0) return
    if (m.phase === 'hurry') { for (const seat of shuffle([0, 1, 2, 3].filter((s) => !chose(s)), roll)) { const f = free(); take(seat, f[Math.floor(roll() * f.length)], true) } return }
    enter({ deal: 'count', count: 'free', free: 'hurry' }[m.phase])
  }
  // A match that was cut off goes on with the count, never with less time than before.
  m.start = (again) => enter(m.picks.length === SEATS ? 'over' : again ? 'count' : 'deal')
  return m
}
