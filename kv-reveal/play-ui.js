import './touch.js'
const { away, pack } = await import('./order.js'); if (away) { location.replace(away); await new Promise(() => {}) }
const { setup, set, ui } = await import('./shelf.js'), q = new URLSearchParams(location.search); setup()
// A pack that nobody tore yet stays closed in the scene without 3D.
export const fall = (i = window.asked ? 0 : undefined) => { const u = new URLSearchParams(q); if (i === undefined) u.delete('from'); else u.set('from', i); location.replace(`lite.html?${u}`) }
window.fall = fall
const gl = () => { try { const g = document.createElement('canvas').getContext('webgl2'), x = g?.getExtension('WEBGL_debug_renderer_info'), name = g ? g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) : ''; g?.getExtension('WEBGL_lose_context')?.loseContext(); return Boolean(g) && !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name) } catch { return false } }
if (!gl()) fall(); else {
  // A picture of the sealed pack stands here until the scene is ready. A tap on the button in the meantime counts.
  const still = Object.assign(new Image(), { className: 'plate', alt: '', src: `public/plates/pack${pack === 'delta' ? '' : '-' + pack}-${innerWidth / innerHeight < 0.8 ? 'mobile' : 'desktop'}.webp` }), timer = setTimeout(fall, 12000)
  document.querySelector('main').before(still); for (const e of [ui.open, ui.leave, ui.sound]) set(e, true); ui.open.onclick = () => { window.asked = true; ui.open.setAttribute('aria-busy', 'true'); ui.open.textContent = 'Abrindo' }
  await import('./build/main.js').then(() => { clearTimeout(timer); still.classList.add('off'); setTimeout(() => still.remove(), 350) }, (e) => { console.error(e); fall() })
}
