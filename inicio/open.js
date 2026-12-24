// The gift of the start page. The visitor tears the pack in the middle of the screen (stage.js) and gets a card that is really drawn. It waits in this browser until the visitor makes an account.
import { $, money } from '/shop.js'
import { worth } from '/account.js'
import { GIFT, pull, card } from '/gift.js'
import { CARD } from '/kv-reveal/cards.js'
import { still } from './motion.js'
import { openStage, back } from './stage.js'
const name = (c) => CARD(c.id).name.replace(/ /g, '\u00a0')
const thumb = (c) => `<img class="pk card" src="/public/cards/${c.id}.webp" alt="">`
const view = (c) => `<span class="pull"><span class="turn"><span class="f a"><img src="/public/cards/${c.id}.webp" alt=""></span><span class="f b"><img src="/public/shop/card-back.webp" alt=""></span></span><span class="tag" aria-hidden="true"><b>${money(worth(c))}</b></span></span>`
// In the keys the card stays a secret: grey before the pack is torn, black after it.
export const GREY = '<span class="pk card dark grey" aria-hidden="true"><b>?</b></span>'
const DARK = '<span class="pk card dark" aria-hidden="true"><b>?</b></span>'
// The page around the card: the words, the keys, and the last section.
export const tellCard = (c) => {
  const say = $('.hero .say'); say.innerHTML = `Saiu <b>${name(c)}</b>! Crie sua conta para ficar com a carta ou vender por <b>${money(worth(c))}</b>.`
  for (const k of document.querySelectorAll('.key.gift')) { k.classList.add('won'); k.querySelector('.cap').innerHTML = '<span><b>Resgatar carta</b></span>'; k.querySelector('.pk')?.remove(); k.insertAdjacentHTML('beforeend', DARK) }
  $('.last h2').textContent = 'Sua carta está esperando.'; const one = $('.last .one'); one.setAttribute('aria-label', 'Sacudir a sua carta'); one.classList.add('has'); one.innerHTML = thumb(c) }
// The pack keeps its place, unseen, so nothing on the page moves.
const settle = (b, c) => { b.classList.add('got'); b.setAttribute('aria-label', `${CARD(c.id).name}, ${money(worth(c))}. Criar conta para resgatar`); b.parentElement.classList.add('open') }
export const show = (b) => { const c = card(); b.querySelectorAll('.tip,.stick').forEach((e) => e.remove()); b.insertAdjacentHTML('beforeend', view(c)); settle(b, c) }
let busy = false
export const tearGift = async (b) => {
  if (busy) return; busy = true
  if (still()) { const c = pull(); show(b); tellCard(c); busy = false; return }
  try { const won = await openStage(b, GIFT, pull); if (won) { show(b); tellCard(won.card); await won.land(b.querySelector('.pull')); back() } } finally { busy = false } }
