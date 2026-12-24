// Rooms, seats, money, and the match. The screen only sends join, create, leave, pick and reads rooms() and game().
// All of it runs in the browser today. A server can take this file over with the same calls and events: it would keep the cards, the clock, and the balance.
// The running match lives in the account as `arena`, so a reload goes on where it was: { id, pack, cents, me, seats, phase: 'wait' | 'play' | 'over', paid, cards, picks, out, won, seen, sold }.
import { me, change, move, gain, sell, worth } from '/account.js'
import { draw } from '/lots.js'
import { PACKS } from '/packs.js'
import { SEATS, TIMES, CALM, match, outcome, shuffle } from './match.js'
import { name, mind } from './bots.js'
const sure = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32, ALL = Object.keys(PACKS), ROOMS = Math.max(9, ALL.length + 2), FULL = 2400
const heard = new Set(), say = (e) => { for (const fn of heard) fn(e) }
let list = [], held = null, run = null, wait = null, owner = null, steady = false, awake = false, count = 0

const rec = () => me()?.arena ?? null
// A write only counts for the match that this page plays. After a sign-out or a new match in another tab it stops here.
const keep = (fn) => { const r = rec(); if (!r || me().email !== owner?.email || r.id !== owner.id) { run = wait = null; say({ type: 'lost' }); return false } change((a) => fn(a.arena)); return true }

const names = (n, not = []) => { const l = [...not]; for (let i = 0; i < n; i++) l.push(name([...l, me()?.nick ?? ''])); return l.slice(not.length) }
const seats = (taken) => [...taken, ...Array(SEATS - taken.length).fill(null)], open = (r) => r.seats.filter((s) => !s).length, pace = () => 2600 + 9500 * Math.random()
const room = (pack, n = 1 + Math.floor(Math.random() * 3)) => ({ id: `s${++count}`, pack, seats: seats(names(n)), next: pace(), gone: 0 })
// Two rooms of the same pack never stand beside or above each other.
const fill = () => { let l; do l = shuffle([...ALL, ...shuffle(ALL).slice(0, ROOMS - ALL.length)]); while (l.some((k, i) => k === l[i + 1] || k === l[i + 2])); list = l.map((k) => room(k)) }
// A room keeps its place in the list, and the next one with the same pack takes that place, so nothing slides away under a finger.
const live = (ms) => {
  let news = false
  list.forEach((r, i) => {
    if (r.gone) { if ((r.gone -= ms) <= 0) { list[i] = room(r.pack); news = true } return }
    if ((r.next -= ms) > 0) return; r.next = pace()
    if (open(r) === 1 && held === r.id) return
    r.seats[r.seats.indexOf(null)] = names(1, r.seats.filter(Boolean))[0]; if (!open(r)) r.gone = 1900; news = true
  })
  if (news) say({ type: 'rooms' })
}

const begin = () => { const cards = shuffle(Array.from({ length: SEATS }, () => draw(rec().pack)), sure); if (keep((r) => { r.phase = 'play'; r.cards = cards; r.picks = [] })) play(false) }
const settle = () => {
  const r = rec(), out = outcome(r.cards.map(worth), r.picks)
  if (!keep((r) => { r.phase = 'over'; r.out = out; r.won = [] }) || out.seat !== r.me) return
  const won = out.prize.map((c) => gain(r.cards[c].id, { shine: r.cards[c].shine, from: 'arena' }).u); keep((r) => { r.won = won })
}
const play = (again) => {
  const r = rec(); wait = null; awake = false
  run = match({ minds: r.seats.map((_, i) => (i === r.me ? null : mind())), picks: r.picks, own: r.calm ? CALM : TIMES, on: (e) => {
    if (e.type === 'pick' && !keep((r) => { r.picks.push({ seat: e.seat, card: e.card, auto: e.auto }) })) return
    if (e.phase === 'over') { run = null; settle() }
    say(e)
  } }); run.start(again)
}
const sit = (pack, taken) => {
  const a = me(), old = a?.arena, { cents, name: title } = PACKS[pack]
  if (!steady) return 'busy'; if (!a) return 'account'; if (old && !(old.phase === 'over' && old.seen)) return 'playing'; if (a.balance < cents) return 'balance'
  if (!move('arena', `Arena, ${title}`, -cents)) return 'balance'
  const id = `${Date.now().toString(36)}${Math.floor(sure() * 1e6).toString(36)}`, at = taken.length; owner = { email: a.email, id }
  change((a) => { a.arena = { id, pack, cents, at: Date.now(), me: at, seats: seats([...taken, a.nick || a.name.split(' ')[0]]), phase: 'wait', paid: a.entries[0].at, calm: table.calm } }); arrive(); return 'ok'
}
const arrive = () => { const free = open(rec()); wait = { next: free ? 900 + 2600 * Math.random() : FULL }; run = null; say({ type: 'seat' }) }

export const table = {
  calm: false,
  on: (fn) => { heard.add(fn); return () => heard.delete(fn) },
  // Only one tab plays at a time. The others wait for its lock.
  open: () => new Promise((ok) => { const go = () => { steady = true; table.resume(); ok(true) }; if (!navigator.locks) return go(); navigator.locks.request('rasgou-arena', () => { go(); return new Promise(() => {}) }); setTimeout(() => ok(steady), 400) }),
  steady: () => steady,
  resume: () => { const r = rec(); if (!r || !steady) return false; owner = { email: me().email, id: r.id }; if (r.phase === 'wait') arrive(); else if (r.phase === 'play') play(true); else run = wait = null; return true },
  rooms: () => list, hold: (id) => { held = id },
  join: (id) => { const r = list.find((r) => r.id === id); if (!r || !open(r)) return 'gone'; const ok = sit(r.pack, r.seats.filter(Boolean)); if (ok === 'ok') { list[list.indexOf(r)] = room(r.pack); held = null } return ok },
  create: (pack) => sit(pack, []),
  // The next match of the same pack: a waiting room if there is one, else a new room.
  again: (pack) => { const r = list.find((r) => r.pack === pack && open(r)); return r ? table.join(r.id) : table.create(pack) },
  // Leaves before the match and gets the price back. false once the packs are open.
  leave: () => { const r = rec(); if (r?.phase !== 'wait' || !keep(() => {})) return false; wait = null; change((a) => { delete a.arena }); move('refund', `Arena, saída da sala de ${PACKS[r.pack].name}`, r.cents); return true },
  // What the player may know. The cards appear only when all four are chosen.
  game: () => {
    const r = rec(); if (!r) return null; const { pack, cents, me: seat, seats, phase, calm, seen, sold, out, won } = r
    return { pack, cents, me: seat, seats, calm, seen, sold, phase: phase === 'play' ? run?.phase ?? 'deal' : phase, left: run?.left ?? 0, picks: r.picks ?? [], ...(phase === 'over' ? { out, won, faces: r.cards.map((c) => ({ ...c, value: worth(c) })) } : {}) }
  },
  // The phase and the time that is left, cheap enough for every frame.
  clock: () => (run ? { phase: run.phase, left: run.left } : null),
  // The clock of the match starts when the screen shows the table. deal: a shorter opening, for a screen without motion.
  ready: (deal) => { awake = true; if (deal && run?.phase === 'deal') run.left = Math.min(run.left, deal) },
  pick: (card) => { const r = rec(); return run && r ? run.pick(r.me, card) : 'closed' },
  // The end was shown, so the statement may say it too.
  seen: () => { if (keep((r) => { r.seen = true })) change((a) => { const r = a.arena, e = a.entries.find((e) => e.kind === 'arena' && e.at === r.paid && !e.note.includes(':')); if (e) e.note += r.out.seat === r.me ? ': ganhou' : ': perdeu' }) },
  sell: () => { const r = rec(); if (!r?.won?.length || r.sold) return 0; const sum = sell(r.won); keep((r) => { r.sold = sum || -1 }); return sum },
  close: () => { const r = rec(); if (r?.phase === 'over' && keep(() => {})) change((a) => { delete a.arena }) },
  step: (ms) => {
    live(ms)
    if (wait && (wait.next -= ms) <= 0) { const r = rec(); if (!r) return say({ type: 'lost' }); if (!open(r)) return begin(); const who = names(1, r.seats.filter(Boolean))[0]; if (keep((r) => { r.seats[r.seats.indexOf(null)] = who })) arrive() }
    else if (run && awake) run.step(ms)
  },
}
fill()
