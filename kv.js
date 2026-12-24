const n = 7, d = 7, p = []
for (let i = 0; i <= n * 2; i++) p.push(`calc(100% - ${i % 2 ? 0 : d}px) ${i / (n * 2) * 100}%`)
for (let i = n * 2; i >= 0; i--) p.push(`${i % 2 ? 0 : d}px ${i / (n * 2) * 100}%`)
document.documentElement.style.setProperty('--saw', `polygon(${p.join(',')})`)
import { me, own } from '/account.js'
import { bar } from '/header.js'
export const q = new URLSearchParams(location.search), $ = (s, r = document) => r.querySelector(s)
export const wide = matchMedia('(min-width:43.75em) and (min-height:31.3em)').matches, land = !wide && innerWidth > innerHeight, v = wide || land ? 'desktop' : 'mobile'
export const plate = (name, desktop, mobile) => {
  const [w, h, hz] = v === 'desktop' ? [1440, 900, desktop] : [390, 844, mobile], g = document.createElement('div'), r = document.documentElement.style
  r.setProperty('--f', hz / w); r.setProperty('--g', (h - hz) / w); g.className = 'ground'; g.innerHTML = `<img class="plate" alt="" src="/public/quiet/${name}-${v}.webp">`; return g
}
export const stand = (src, alt) => `<img src="${src}" alt="${alt}"><span class="mirror" aria-hidden="true"><img src="${src}" alt=""></span>`
export const card = (id) => `/public/cards/${id}.webp`
export const ORDER = [['me06-004', 'Cacnea', 'Comum'], ['me06-058', 'Spinarak', 'Comum'], ['me06-086', 'Fletchling', 'Comum'], ['me06-042', 'Miraidon', 'Incomum'], ['me06-052', 'Steelix', 'Rara'], ['me06-138', 'Mega Rayquaza ex', 'Ilustração Rara Especial']]
// Empty on purpose: only summary.html still asks for it.
export const DEMO = ''
export const mine = own()
export const many = (n, one, more = `${one}s`) => `${n.toLocaleString('pt-BR')}\u00a0${n === 1 ? one : more}`
// Without anything to show, a page sends a person with an account to the empty shelf and anyone else to the sign-in.
export const gate = async (has, page) => { if (has) return; location.replace(me() ? '/empty.html' : `/entrar.html?para=${page}`); await new Promise(() => {}) }
export const nav = (current) => `<a class="skip" href="#main">Ir para o conteúdo</a><nav class="top" aria-label="Principal">${bar({ 1: 'collection', 2: 'conta' }[current] ?? location.pathname.slice(1).replace('.html', ''))}</nav>`
// A pack alone, without the reflection that its picture has under it.
export const pack = (k, alt = '') => `<span class="pack"><img src="/public/shop/packM-${k}.avif" alt="${alt}"></span>`
addEventListener('error', (e) => { const i = e.target; if (i.src?.includes('/public/cards/')) i.src = i.src.replace('/public/cards/', '/public/lib/') }, true)
export const ready = async () => { await Promise.all(['700 17px Anybody', '500 15px "Instrument Sans"'].map((f) => document.fonts.load(f))); await document.fonts.ready; await Promise.all([...document.images].filter((i) => { const r = i.getBoundingClientRect(); return i.src && r.width && r.top < innerHeight * 1.2 }).map((i) => i.decode().catch(() => console.error('image', i.src)))); document.documentElement.dataset.ready = '' }
