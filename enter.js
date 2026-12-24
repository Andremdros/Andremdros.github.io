// Entrar, Cadastrar, and the choice of a user name: the same forms in the sheet of any page and on entrar.html.
import { me, saved, orderOf, worth, cents, signIn, signUp, setNick, nickOk, cpfMask, digits, esc } from '/account.js'
import { sheet, style } from '/sheet.js'
import { CARD } from '/kv-reveal/cards.js'
const css = style('/enter.css'), opening = (n) => `/kv-reveal/play.html?pedido=${n}`
// What the person was about to do. Except abrir, each is also the page to go to.
export const PAGES = { collection: 'ver as suas cartas', orders: 'ver os seus pedidos', conta: 'ver o seu perfil', escanear: 'escanear', depositar: 'depositar', arena: 'jogar na arena', abrir: 'abrir o pacote' }
export const known = (para) => (Object.hasOwn(PAGES, para ?? '') ? para : '')
// The card the visitor already pulled on the start page.
const won = () => { const c = saved.get('gift'); return c && worth(c) >= 500 ? c : null }
const people = () => Object.entries(saved.get('accounts') ?? {}).filter(([k]) => k !== 'visitante'), bare = (t) => t.trim().replace(/^@/, '').toLowerCase()
const box = (k, label, more, tip = '') => `<div class="field"><input id="in-${k}" name="${k}" placeholder=" " aria-describedby="in-t-${k} in-e-${k}" ${more}><label for="in-${k}">${label}</label>${tip && `<p class="tip" id="in-t-${k}">${tip}</p>`}<p class="err" id="in-e-${k}"></p></div>`
const tools = (root) => { const $ = (s) => root.querySelector(s), field = (k) => $(`#in-${k}`), warn = (k, m) => { const w = field(k).parentElement.closest('.field,.tick'); w.classList.toggle('bad', !!m); field(k).setAttribute('aria-invalid', !!m); $(`#in-e-${k}`).innerHTML = m; return !m }; return { $, field, warn } }

export const nickForm = (root, { call, done, skip, now = '' }) => {
  call(now ? 'Mudar usuário' : 'Escolha seu usuário')
  root.innerHTML = `<p class="lead">${now ? 'É o nome que aparece na arena. Também serve para entrar.' : 'Sua conta está pronta. O usuário é o nome que aparece na arena, e também serve para entrar.'}</p><form class="in-form" novalidate>${box('nick', 'Usuário', `maxlength="17" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" value="${esc(now)}"`)}<p class="in-free" role="status"></p><button class="act">Salvar usuário</button><button type="button" class="link in-skip">${now ? 'Cancelar' : 'Agora não'}</button></form>`
  const { $, field, warn } = tools(root), e = field('nick'), free = $('.in-free'), HOW = 'Use de 3 a 16 letras, números, ponto ou _. A primeira é uma letra.'
  const taken = () => people().some(([k, a]) => k !== saved.get('who') && a.nick && bare(a.nick) === bare(e.value)), used = () => `Já tem alguém com @${esc(bare(e.value))}. Tente outro.`
  const look = () => { const t = e.value.trim().replace(/^@/, ''), wrong = /[^a-z0-9_.]/i.test(t) || /^[^a-z]/i.test(t), ok = nickOk(t); warn('nick', ok && taken() ? used() : wrong ? HOW : ''); free.textContent = e.closest('.bad') ? '' : ok && bare(t) !== bare(now) ? `@${t} está livre.` : HOW; free.classList.toggle('yes', ok && bare(t) !== bare(now)) }
  e.addEventListener('input', look); look(); $('.in-skip').addEventListener('click', skip)
  $('form').addEventListener('submit', (v) => { v.preventDefault(); if (now && e.value.trim() === now) { skip(); return } const no = setNick(e.value); if (!no) { done(); return } free.textContent = ''; warn('nick', no === 'taken' ? used() : HOW); e.focus() })
}

export const form = (root, { call, done, focus = () => {} }) => {
  let fresh = false, para = '', login = '', born = 0
  const RULES = {
    name: (v) => v.trim().length > 1 ? '' : 'Escreva o seu nome.', email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Escreva um e-mail completo, como nome@exemplo.com.', cpf: (v) => digits(v) ? '' : 'Escreva um número.',
    login: (v) => v.trim() ? '' : 'Escreva o seu e-mail, CPF ou usuário.', pass: (v) => v.length >= (fresh ? 8 : 1) ? '' : fresh ? 'A senha precisa de 8 caracteres ou mais.' : 'Escreva a sua senha.', age: (v, e) => e.checked ? '' : 'O Rasgou é só para maiores de 18 anos.',
  }
  const draw = () => {
    const name = fresh ? 'Cadastrar' : 'Entrar'; call(name); root.closest('.sheet')?.classList.toggle('fresh', fresh)
    root.innerHTML = `<p class="lead">${fresh && won() ? `Crie sua conta para ficar com ${esc(CARD(won().id).name)}, que vale ${cents(worth(won()))}.` : fresh ? `Crie sua conta${para ? ` para ${PAGES[para]}` : ''} e ganhe 1 pacote com uma carta de R$ 5.` : para ? `Entre para ${PAGES[para]}.` : 'Suas cartas e seu saldo esperam por você.'}</p><form class="in-form" novalidate>${fresh
      ? box('name', 'Nome', 'autocomplete="name" autocapitalize="words" enterkeyhint="next"') + box('email', 'E-mail', 'type="email" autocomplete="email" autocapitalize="none" spellcheck="false" enterkeyhint="next"') + box('cpf', 'CPF', 'inputmode="numeric" autocomplete="off" enterkeyhint="next"').replace('placeholder=" "', 'placeholder="000.000.000-00"').replace('CPF</label>', 'CPF (invente um número)</label>') + box('pass', 'Senha', 'type="password" autocomplete="new-password" enterkeyhint="done"', 'No mínimo 8 caracteres. Invente uma só para o teste.') + '<div class="tick"><label for="in-age"><input type="checkbox" id="in-age" aria-describedby="in-e-age">Tenho 18 anos ou mais</label><p class="err" id="in-e-age"></p></div>'
      : box('login', 'E-mail, CPF ou usuário', `inputmode="email" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value="${esc(login)}"`) + box('pass', 'Senha', 'type="password" autocomplete="current-password" enterkeyhint="done"')}
<p class="in-alert" role="alert"></p><button class="act">${name}</button></form><p class="in-swap">${fresh ? 'Já tem conta?' : 'Ainda não tem conta?'} <button type="button" class="link" data-swap>${fresh ? 'Entrar' : 'Cadastrar'}</button></p>`
    const { $, field, warn } = tools(root), keys = fresh ? ['name', 'email', 'cpf', 'pass', 'age'] : ['login', 'pass'], test = (k) => warn(k, RULES[k](field(k).value, field(k)))
    for (const k of keys) field(k).addEventListener('input', () => { $('.in-alert').textContent = ''; if (field(k).closest('.bad')) test(k) })
    // The caret stays after the same digit when the mask adds a point.
    field('cpf')?.addEventListener('input', (e) => { const i = e.target, at = digits(i.value.slice(0, i.selectionStart)).length; i.value = cpfMask(i.value); let p = 0; for (let k = 0; k < at && p < i.value.length; p++) if (/\d/.test(i.value[p])) k++; i.setSelectionRange(p, p) })
    if (fresh) for (const k of ['email', 'cpf']) field(k).addEventListener('change', () => { if (field(k).value) test(k) })
    $('form').addEventListener('submit', async (e) => {
      e.preventDefault(); const bad = keys.filter((k) => !test(k)); if (bad.length) { field(bad[0]).focus(); return }
      const b = $('.act'); if (b.ariaBusy) return; b.ariaBusy = 'true'; const v = Object.fromEntries(keys.map((k) => [k, field(k).value])), no = await (fresh ? signUp(v) : signIn(v)); b.ariaBusy = null
      if (no === 'wrong') { $('.in-alert').textContent = 'Não encontramos essa conta com essa senha. Confira os dois.'; field('pass').select(); return }
      if (no) { warn(no, `Já existe uma conta com este e-mail. <button type="button" class="link" data-swap="${no}">Entrar nela</button>`); field(no).focus(); return }
      if (!fresh) { done(para); return }
      // The gift is made here, so it is there even if the person leaves at the user name.
      born = await import('/gift.js').then((m) => m.give(), () => 0)
      nickForm(root, { call, done: () => done(para, born), skip: () => done(para, born) }); focus()
    })
  }
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-swap]'); if (!b) return; login = b.dataset.swap ? root.querySelector(`#in-${b.dataset.swap}`).value : ''; fresh = !fresh; draw(); focus() })
  return { born: () => born, show: (o) => { fresh = o.fresh ?? !people().length; para = known(o.para); draw() } }
}

const stay = (para) => { const to = para && para !== 'abrir' && `/${para}.html`; if (to && to !== location.pathname) location.assign(to); else location.reload() }
// A new person who only wanted an account goes on to open the gift, or to its card when it is already open.
export const land = (para, born) => { const o = born && !para && orderOf(born); if (o) location.assign(o.opened ? `/card.html?u=${o.cards[0].u}` : opening(born)); else stay(para) }
// The page hears "conta" on the window when the balance, the name, or the person changes. The header listens to it.
export const tell = () => dispatchEvent(new Event('conta'))
let busy = false
const art = () => `<img class="in-room" src="/public/shop/plate-home.avif" alt=""><div class="in-gift${won() ? ' won' : ''}"><img src="${won() ? `/public/cards/${won().id}.webp` : '/public/shop/pack-mato.avif'}" alt=""><span class="stick"><b>Por<br>nossa<br>conta</b></span></div><div class="in-fan">${['me06-058', 'me06-138', 'me06-042'].map((id) => `<img src="/public/cards/${id}.webp" alt="">`).join('')}</div>`
// A sheet on a phone and a window on a computer. done() goes on with what the person was about to do; closed() runs when they leave without it.
export const open = async ({ fresh, para, done, closed } = {}) => {
  if (busy) return; busy = true; await css
  // Someone who leaves at the user name already has an account, so the page must know it.
  let f; const s = await sheet({ art: art(), gone: () => { busy = false; if (me()) tell(); if (closed) closed(); else if (me() && !done) land(known(para), f?.born()) } })
  f = form(s.body, { call: s.call, focus: s.focus, done: async (p, n) => { await s.close(); busy = false; tell(); (done ?? land)(p, n) } }); f.show({ fresh, para })
}
export const openNick = async ({ done = () => {} } = {}) => {
  if (busy || !me()) return; busy = true; await css
  const s = await sheet({ gone: () => { busy = false } }), out = async () => { await s.close(); busy = false }
  nickForm(s.body, { call: s.call, now: me().nick ?? '', done: async () => { await out(); tell(); done() }, skip: out })
}
