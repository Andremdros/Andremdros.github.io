import { me, own, cents } from '/account.js'
import '/kv-reveal/touch.js'
export const LOGO = '<svg class="brand-mark" viewBox="0 0 32 40" aria-hidden="true"><path d="M3 15l4.330 3.200L11.670 15 16 18.200 20.330 15l4.340 3.200L29 15v22l-4.330 3-4.340-3L16 40l-4.330-3-4.340 3L3 37z"/><path d="M3 3l4.330-3 4.340 3L16 0l4.330 3 4.340-3L29 3v8.500l-4.330 3.200-4.340-3.200L16 14.700l-4.330-3.200-4.340 3.200L3 11.500z" transform="rotate(7 29 12)"/></svg>'
const tab = document.createElement('link'); tab.rel = 'icon'; tab.type = 'image/svg+xml'; tab.href = '/public/logo.svg'; document.head.append(tab)
// Signed out, the site begins at the page that presents it. Signed in, it begins at the packs.
const mark = () => `<a class="brand" href="${me() ? '/pacotes.html' : '/home.html'}" aria-label="Rasgou, início">${LOGO}<span>Rasgou</span></a>`
export const brand = mark()
// Solid shapes with torn edges, like the packs and the shop's envelope.
const ICONS = {
  home: 'M12 1L23.500 10.200 21.700 12.400 20.500 11.450V22l-2.125-1.600L16.250 22l-2.125-1.600L12 22l-2.125-1.600L7.750 22l-2.125-1.600L3.500 22V11.450L2.300 12.400.500 10.200zM7.800 12.300h2.500a1.750 1.750 0 0 1 3.400 0h2.500a4.200 4.200 0 0 0-8.400 0zM7.800 13.900a4.200 4.200 0 0 0 8.400 0h-2.500a1.750 1.750 0 0 1-3.400 0z',
  pacotes: 'M5 1l1.750 1.500L8.500 1l1.750 1.500L12 1l1.750 1.500L15.500 1l1.750 1.500L19 1v22l-1.750-1.500L15.500 23l-1.750-1.500L12 23l-1.750-1.500L8.500 23l-1.750-1.500L5 23zM7.500 14.500h9V17h-9z',
  collection: 'M9 5h9.500A1.500 1.500 0 0 1 20 6.500v14a1.500 1.500 0 0 1-1.500 1.500H9a1.500 1.500 0 0 1-1.500-1.500v-14A1.500 1.500 0 0 1 9 5zm1 2.500v6h7.500v-6zM5.500 18.500L3.200 5.300a1.500 1.500 0 0 1 1.200-1.750l9-1.550.3 1.600H9A3 3 0 0 0 5.500 6.500z',
  escanear: 'M2 2h6v2.500H4.500V8H2zM16 2h6v6h-2.500V4.500H16zM2 16h2.500v3.500H8V22H2zM19.500 16H22v6h-6v-2.500h3.500zM5 10.750h14v2.500H5z',
  arena: 'M2 2l4.200.800L16.600 13.200 13.200 16.600 2.800 6.200zM18.600 11.800L20 13.200 14 19.200 12.600 17.800zM17.600 16.200L22 20.600 20.600 22 16.200 17.600zM22 2l-4.200.800L12.500 8.100 15.900 11.500 21.200 6.200zM8.100 12.500L11.500 15.900 10.800 16.600 7.400 13.200zM5.400 11.800L4 13.200 10 19.200 11.400 17.800zM6.400 16.200L2 20.600 3.400 22 7.800 17.600z',
  conta: 'M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM2.500 22c.3-5 3.900-8 9.500-8s9.200 3 9.500 8l-2.400-1.500L16.750 22l-2.400-1.500L12 22l-2.350-1.500L7.250 22 4.900 20.500z',
}
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${ICONS[k]}"/></svg>`
let last = null
const UNDER = { pacote: 'pacotes', chances: 'pacotes', orders: 'conta', pedido: 'conta', depositar: 'conta', card: 'collection', empty: 'collection' }
export const bar = (page, to = (u) => u) => {
  const here = UNDER[page] ?? page
  last = [page, to]; queueMicrotask(measure)
  const a = me(), para = here === 'entrar' && new URLSearchParams(location.search).get('para'), then = para && /^[a-z]+$/.test(para) ? `para=${para}` : ''
  const item = (k, u, long, short = long, more = '', extra = '') => `<a href="${to(u)}"${more}${here === k ? ' aria-current="page"' : ''}>${icon(k)}<span class="bar-long">${long}</span><span class="bar-short">${short}</span>${extra}</a>`
  return `${mark()}<span class="bar-nav">${a ? '' : item('home', '/home.html', 'Início')}${item('pacotes', '/pacotes.html', 'Pacotes')}${item('collection', '/collection.html', 'Minhas cartas', 'Cartas', ' data-to="/collection.html"')}${item('arena', '/arena.html', 'Arena')}${item('escanear', '/escanear.html', 'Escanear')}${a ? item('conta', '/conta.html', 'Perfil') : ''}</span><span class="bar-you">${a ? `<a href="/depositar.html" class="bar-btn bar-purse"><span class="sr">Depositar. Saldo </span>${cents(a.balance)}</a>` : `<a href="/entrar.html${then && `?${then}`}" class="bar-btn">Entrar</a><a href="/entrar.html?nova${then && `&${then}`}" class="bar-btn main">Cadastrar</a>`}</span>`
}
// The header stays in view, so a jump to a field or a section has to stop below it.
const watch = new ResizeObserver(([e]) => document.documentElement.style.setProperty('--toph', `${e.target.offsetHeight}px`))
const measure = () => { const t = document.querySelector('.top'); if (t) { watch.disconnect(); watch.observe(t) } }
const h = document.querySelector('header.top'), here = location.pathname.slice(1).replace('.html', '')
if (h) { if (h.querySelector('.from')) { h.querySelector('.brand').outerHTML = brand; measure() } else { h.innerHTML = bar(here); addEventListener('pageshow', (e) => { if (e.persisted) h.innerHTML = bar(here) }) } }
// The balance or the person changed somewhere on this page: enter.js, deposit.js, and the pages that sell cards say so.
addEventListener('conta', () => { const t = document.querySelector('.top:has(.bar-nav)'); if (t && last) t.innerHTML = bar(...last) })
// Entrar, Cadastrar, and Depositar open over the page: a sheet on a phone, a window on a computer. On a phone so does Cartas while it is empty.
const phone = matchMedia('(max-width:43.74em)'), sheet = () => import('/enter.js'), bare = () => { const a = own(); return !a?.orders.length && !a?.cards.length }
if (!me() && here !== 'entrar') (window.requestIdleCallback ?? setTimeout)(sheet)
addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
  const u = new URL(a.href); if (u.origin !== location.origin) return
  if (me()) { if (u.pathname === '/depositar.html' && here !== 'depositar') { e.preventDefault(); import('/deposit.js').then((m) => m.open(), () => { location.href = a.href }) } return }
  const para = u.pathname === '/entrar.html' ? u.searchParams.get('para') : (u.pathname === '/conta.html' || phone.matches && u.pathname === '/collection.html' && bare()) ? u.pathname.slice(1, -5) : undefined
  if (para === undefined) return
  e.preventDefault(); sheet().then((m) => m.open({ fresh: u.searchParams.has('nova'), para }), () => { location.href = a.href })
})
