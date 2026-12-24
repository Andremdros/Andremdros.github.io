const n = 7, d = 7, p = []
for (let i = 0; i <= n * 2; i++) p.push(`calc(100% - ${i % 2 ? 0 : d}px) ${i / (n * 2) * 100}%`)
for (let i = n * 2; i >= 0; i--) p.push(`${i % 2 ? 0 : d}px ${i / (n * 2) * 100}%`)
document.documentElement.style.setProperty('--saw', `polygon(${p.join(',')})`)
export const q = new URLSearchParams(location.search), mobile = innerWidth < 700, v = mobile ? 'mobile' : 'desktop'
export const plate = (name) => { const i = new Image(); i.className = 'plate'; i.alt = ''; i.src = `/public/quiet/${name}-${v}.webp`; document.body.prepend(i); return i }
export const stand = (src, alt) => `<img src="${src}" alt="${alt}"><img class="mirror" src="${src}" alt="">`
export const ready = async () => { await Promise.all([...document.images].filter((i) => i.offsetParent !== null && i.getBoundingClientRect().top < innerHeight).map((i) => i.decode().catch(() => console.error('image', i.src)))); await Promise.all(['700 17px Anybody', '500 15px "Instrument Sans"'].map((f) => document.fonts.load(f))); await document.fonts.ready; document.title = 'done' }
