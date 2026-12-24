// Finds which library card is in a picture. Runs on the device; no picture leaves it.
export const GW = 16, GH = 22, CW = 8, CH = 11, CARD = 63 / 88
const FULL = GW * GH * 3, SMALL = CW * CH * 3
export const SURE = 0.7, LEAD = 0.11

const unit = (v, o, n) => { for (let c = 0; c < 3; c++) { let m = 0; for (let i = c; i < n; i += 3) m += v[o + i]; m /= n / 3; let d = 0; for (let i = c; i < n; i += 3) { v[o + i] -= m; d += v[o + i] ** 2 } d = Math.sqrt(d / (n / 3)) + 4; for (let i = c; i < n; i += 3) v[o + i] /= d } }
const len = (v, o, n) => { let d = 0; for (let i = 0; i < n; i++) d += v[o + i] ** 2; d = Math.sqrt(d) || 1; for (let i = 0; i < n; i++) v[o + i] /= d }
const halve = (v, o, out, p) => { for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) for (let c = 0; c < 3; c++) { const a = o + ((y * 2) * GW + x * 2) * 3 + c; out[p + (y * CW + x) * 3 + c] = (v[a] + v[a + 3] + v[a + GW * 3] + v[a + GW * 3 + 3]) / 4 } }

export const index = (bytes, ids) => {
  const n = ids.length, full = new Float32Array(n * FULL), small = new Float32Array(n * SMALL), meanF = new Float32Array(FULL), meanS = new Float32Array(SMALL)
  for (let i = 0; i < n * FULL; i++) full[i] = bytes[i]
  for (let i = 0; i < n; i++) { halve(full, i * FULL, small, i * SMALL); unit(full, i * FULL, FULL); unit(small, i * SMALL, SMALL) }
  for (const [v, m, k] of [[full, meanF, FULL], [small, meanS, SMALL]]) { for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) m[j] += v[i * k + j] / n; for (let i = 0; i < n; i++) { for (let j = 0; j < k; j++) v[i * k + j] -= m[j]; len(v, i * k, k) } }
  return { n, ids, full, small, meanF, meanS }
}

const pick = (im, w, box, gw, gh, out) => { const { cx, cy, h, r } = box, cw = h * CARD, s = Math.sin(r), k = Math.cos(r), { data, width: W, height: H } = im
  for (let y = 0, o = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const u = ((x + .5) / gw - .5) * cw, v = ((y + .5) / gh - .5) * h, px = Math.min(W - 1.001, Math.max(0, cx + u * k - v * s - .5)), py = Math.min(H - 1.001, Math.max(0, cy + u * s + v * k - .5)), x0 = px | 0, y0 = py | 0, fx = px - x0, fy = py - y0, a = (y0 * W + x0) * 4, b = a + W * 4
    for (let c = 0; c < 3; c++) out[o++] = (data[a + c] * (1 - fx) + data[a + 4 + c] * fx) * (1 - fy) + (data[b + c] * (1 - fx) + data[b + 4 + c] * fx) * fy } }
const dot = (a, v, o, n) => { let s = 0; for (let i = 0; i < n; i++) s += a[i] * v[o + i]; return s }

// levels: the same picture at several heights, tallest first, as { data, width, height }.
const level = (levels, h, H, gh) => { let best = levels[0]; for (const l of levels) if (h * l.height / H >= gh * 1.4) best = l; return best }
const look = (levels, H, box, small) => { const gw = small ? CW : GW, gh = small ? CH : GH, l = level(levels, box.h, H, gh), k = l.height / H, out = new Float32Array(small ? SMALL : FULL); pick(l, 0, { cx: box.cx * k, cy: box.cy * k, h: box.h * k, r: box.r }, gw, gh, out); return out }
const ready = (v, mean, n) => { unit(v, 0, n); for (let i = 0; i < n; i++) v[i] -= mean[i]; len(v, 0, n); return v }

// guide: { cx, cy, h } when the person framed the card; without it the whole picture is searched.
export const read = (levels, lib, guide) => {
  const { width: W, height: H } = levels[0], boxes = [], turns = guide ? [-.07, 0, .07] : [-.1, 0, .1]
  const sizes = guide ? [.86, .93, 1, 1.07].map((k) => guide.h * k) : (() => { const top = Math.min(H, W / CARD), l = []; for (let h = top * 1.02; h > top * .34; h *= .91) l.push(h); return l })()
  for (const h of sizes) { const step = h * .055; if (guide) { for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) for (const r of turns) boxes.push({ cx: guide.cx + x * step, cy: guide.cy + y * step, h, r }) } else { const mx = Math.max(0, W - h * CARD) / 2, my = Math.max(0, H - h) / 2, nx = Math.ceil(mx / step), ny = Math.ceil(my / step); for (let y = -ny; y <= ny; y++) for (let x = -nx; x <= nx; x++) for (const r of turns) boxes.push({ cx: W / 2 + (nx ? x / nx * mx : 0), cy: H / 2 + (ny ? y / ny * my : 0), h, r }) } }
  const top = []; let least = -1
  for (const box of boxes) { const v = ready(look(levels, H, box, true), lib.meanS, SMALL); for (let i = 0; i < lib.n; i++) { const s = dot(v, lib.small, i * SMALL, SMALL); if (s > least || top.length < 40) { const at = top.findIndex((t) => t.i === i); if (at >= 0) { if (top[at].s >= s) continue; top.splice(at, 1) } top.push({ i, s, box }); top.sort((a, b) => b.s - a.s); top.length = Math.min(40, top.length); least = top.at(-1).s } } }
  const out = top.map(({ i, box }) => { let b = box, s = -1; const rate = (x) => dot(ready(look(levels, H, x, false), lib.meanF, FULL), lib.full, i * FULL, FULL); s = rate(b)
    for (let step = .03; step > .006; step /= 2) for (let go = 0; go < 6; go++) { let win = null; for (const d of [{ cx: step }, { cx: -step }, { cy: step }, { cy: -step }, { h: step }, { h: -step }, { r: step }, { r: -step }]) { const x = { cx: b.cx + (d.cx ?? 0) * b.h, cy: b.cy + (d.cy ?? 0) * b.h, h: b.h * (1 + (d.h ?? 0)), r: b.r + (d.r ?? 0) }, t = rate(x); if (t > s) { s = t; win = x } } if (!win) break; b = win }
    return { id: lib.ids[i], score: s, box: b } }).sort((a, b) => b.score - a.score)
  return { sure: out[0].score >= SURE && out[0].score - out[1].score >= LEAD, found: out.slice(0, 4), known: out[0].score >= SURE }
}
