// Depositing: an amount, then Pix, in a sheet of any page and on depositar.html. This is the only place with Pix.
import { me, move, cents } from '/account.js'
import { sheet, style } from '/sheet.js'
const css = style('/deposit.css'), LOW = 20, HIGH = 50000, SIZES = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000], LIFE = 300000, BIG = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const real = (v) => `R$ ${v.toLocaleString('pt-BR')}`
// No bank can read this on purpose: a real Pix code starts with 000201 and ends with a checksum, and this has neither.
const code = () => `RASGOU-${[...crypto.getRandomValues(new Uint8Array(20))].map((x, i) => `${i && i % 5 === 0 ? '-' : ''}${BIG[x % BIG.length]}`).join('')}`

export const form = (root, { need = 0, call, done, focus = () => {} }) => {
  const $ = (s) => root.querySelector(s), least = Math.max(LOW, Math.ceil(need / 100)), list = need ? [...new Set([least, ...SIZES.filter((v) => v > least)])].slice(0, 6) : SIZES.slice(0, 6)
  let sum = need ? least : 100, clock = 0
  const amount = () => {
    clearInterval(clock); call(need ? 'Saldo insuficiente' : 'Depositar'); const own = !list.includes(sum)
    root.innerHTML = `${need ? `<dl class="de-lack"><div><dt>Seu saldo</dt><dd>${cents(me().balance)}</dd></div><div><dt>Falta</dt><dd>${cents(need)}</dd></div></dl><p class="lead">Depois do depósito, ${cents(me().balance + need)} saem do saldo e você continua de onde parou.</p>` : `<p class="lead">Seu saldo é <b>${cents(me().balance)}</b>.</p>`}
<form class="de-form" novalidate><fieldset class="few-of"><legend>Quanto você quer depositar?</legend>${list.map((v) => `<label><input type="radio" name="size" value="${v}"${v === sum ? ' checked' : ''}>${real(v)}</label>`).join('')}</fieldset>
<div class="field"><input id="de-sum" placeholder="De ${real(least)} a ${real(HIGH)}" inputmode="numeric" autocomplete="off" enterkeyhint="done" aria-describedby="de-e" value="${own ? sum.toLocaleString('pt-BR') : ''}"><label for="de-sum">Outro valor, em reais</label><p class="err" id="de-e"></p></div><button class="act"></button></form>`
    const field = $('#de-sum'), typed = () => field.value.trim(), value = () => typed() ? +typed().replace(/\D/g, '') : +$('[name=size]:checked')?.value
    const warn = (m) => { field.parentElement.classList.toggle('bad', !!m); field.setAttribute('aria-invalid', !!m); $('#de-e').textContent = m; return !m }, check = () => { const v = value(); return warn(v >= least && v <= HIGH ? '' : need && v < least ? `Para continuar, deposite pelo menos ${real(least)}.` : `Escolha um valor de ${real(least)} a ${real(HIGH)}.`) }
    const draw = () => { const v = value(); $('.act').textContent = v >= least && v <= HIGH ? `Depositar ${real(v)}` : 'Depositar' }; draw()
    field.addEventListener('input', () => { const d = field.value.replace(/\D/g, '').slice(0, 6); field.value = d ? (+d).toLocaleString('pt-BR') : ''; for (const e of root.querySelectorAll('[name=size]')) e.checked = false; if (field.closest('.bad')) check(); draw() })
    $('.few-of').addEventListener('change', () => { field.value = ''; warn(''); draw() })
    $('form').addEventListener('submit', (e) => { e.preventDefault(); if (!check()) { field.focus(); return } sum = value(); pix(); focus() })
  }
  const pix = () => {
    call('Pague com Pix'); let key = code(), until = Date.now() + LIFE
    root.innerHTML = `<p class="de-big">${cents(sum * 100)}</p><p class="lead" id="de-how"></p><div class="de-code"><output id="de-key" aria-label="Código Pix"></output></div><p class="de-clock" role="timer"></p><button type="button" class="act" id="de-paid"></button><button type="button" class="link de-back">Mudar o valor</button>`
    const act = $('#de-paid'), late = () => Date.now() >= until
    const draw = () => { if (!act.isConnected) { clearInterval(clock); return } const off = late(), s = Math.max(0, Math.ceil((until - Date.now()) / 1000)); $('.de-code').hidden = off; if ($('#de-key').textContent !== key) $('#de-key').textContent = key; $('#de-how').textContent = off ? 'Este código venceu. Gere outro para continuar.' : 'Copie o código para testar. Nenhum pagamento é feito.'; $('.de-clock').textContent = off ? '' : `Vale por ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!act.ariaBusy) act.textContent = off ? 'Gerar outro código' : 'Copiar código Pix' }
    draw(); clearInterval(clock); clock = setInterval(draw, 1000)
    $('.de-back').addEventListener('click', () => { if (act.ariaBusy) return; amount(); focus() })
    // Copying the code is the payment: it is confirmed by itself a moment later.
    act.addEventListener('click', async () => { if (act.ariaBusy) return; if (late()) { key = code(); until = Date.now() + LIFE; draw(); return } act.ariaBusy = 'true'; clearInterval(clock); $('.de-clock').textContent = ''; try { await navigator.clipboard.writeText(key); act.textContent = 'Código copiado' } catch { getSelection().selectAllChildren($('#de-key')); act.textContent = 'Código selecionado' }
      setTimeout(() => { if (act.isConnected) act.textContent = 'Confirmando' }, 900); setTimeout(() => { if (!act.isConnected || !me()) return; move('deposit', 'Depósito por Pix', sum * 100); act.textContent = 'Pago'; $('#de-how').textContent = `${real(sum)} entraram no seu saldo.`; setTimeout(() => done(sum * 100), 800) }, 1800) })
  }
  amount()
}
let busy = false
// need is what is missing, in cents, or 0. done() runs once, with the money already on the balance; closed() runs when the person leaves.
export const open = async ({ need = 0, done, closed } = {}) => {
  if (!me()) return (await import('/enter.js')).open({ para: 'depositar', done: () => open({ need, done, closed }), closed })
  if (busy) return; busy = true; await css
  let paid = false; const tell = () => dispatchEvent(new Event('conta'))
  const s = await sheet({ gone: () => { busy = false; if (!paid) closed?.() } }), out = async () => { await s.close(); busy = false }
  form(s.body, { need, call: s.call, focus: s.focus, done: async (sum) => {
    paid = true; tell(); s.call('Pago'); if (done) { s.body.innerHTML = `<p class="de-big">${cents(sum)}</p><p class="lead">entraram no seu saldo.</p>`; s.focus(); await new Promise((ok) => setTimeout(ok, 1100)); if (!s.body.isConnected) return; await out(); done(); return }
    s.body.innerHTML = `<p class="de-big">${cents(me().balance)}</p><p class="lead">${cents(sum)} entraram no seu saldo.</p><button type="button" class="act de-ok">Pronto</button>`; s.body.querySelector('.act').addEventListener('click', out); s.focus()
  } })
}
