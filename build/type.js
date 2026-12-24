// kv-shop/src/lettering.js
var steps = [50, 62.5, 75, 87.5, 100, 112.5, 125, 150];
var names = ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "ultra-expanded"];
var stretch = (g, pct, weight, size) => {
  let b = 0;
  for (let i = 0; i < steps.length; i++) if (steps[i] <= pct + 0.01) b = i;
  if (pct > 140) b = 7;
  g.fontStretch = names[b];
  g.font = `${weight} ${size}px Anybody`;
};
var fitWord = (g, word, x, base, width, size) => {
  let lo = 50, hi = 150;
  for (let i = 0; i < 12; i++) {
    const m = (lo + hi) / 2;
    stretch(g, m, 900, size);
    if (g.measureText(word).width < width) lo = m;
    else hi = m;
  }
  stretch(g, lo, 900, size);
  g.save();
  g.translate(x, base);
  g.scale(width / g.measureText(word).width, 1);
  g.fillText(word, 0, 0);
  g.restore();
};
var loadFonts = () => Promise.all(["900 100px Anybody", "ultra-expanded 900 100px Anybody", "ultra-condensed 900 100px Anybody", "expanded 600 40px Anybody"].map((f) => document.fonts.load(f, "\xC3\xCD\xC7")));
var drawName = (g, spec, W2, H2) => {
  g.textBaseline = "alphabetic";
  const m = W2 * 0.07, tw = W2 - 2 * m;
  if (spec.name.length === 1) {
    const word = spec.name[0].toUpperCase(), full = H2 * 0.216;
    g.font = `750 ${full}px Anybody`;
    g.fontStretch = "ultra-condensed";
    g.letterSpacing = `${full * 0.03}px`;
    const narrow = g.measureText(word).width;
    if (narrow <= tw) {
      g.letterSpacing = "0px";
      fitWord(g, word, m, H2 * 0.843, tw, full);
      return;
    }
    const size = full * tw / narrow;
    g.font = `750 ${size}px Anybody`;
    g.fontStretch = "ultra-condensed";
    g.letterSpacing = `${size * 0.03}px`;
    g.fillText(word, m + size * 0.03 / 2, H2 * 0.843 - (full - size) * 0.36);
    g.letterSpacing = "0px";
    return;
  }
  fitWord(g, spec.name[0].toUpperCase(), m, H2 * 0.735, tw, H2 * 0.108);
  fitWord(g, spec.name[1].toUpperCase(), m, H2 * 0.843, tw, H2 * 0.108);
};
var drawFoot = (g, W2, H2) => {
  const m = W2 * 0.07;
  g.fontStretch = "expanded";
  g.font = `600 ${H2 * 0.0165}px Anybody`;
  g.fillText("6 cartas", m, H2 * 0.893);
  g.textAlign = "right";
  g.fillText("Portugu\xEAs", W2 - m, H2 * 0.893);
  g.textAlign = "left";
};

// kv-shop/src/noise.js
var random = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = s + 1831565813 >>> 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};

// kv-shop/src/pack.js
var PACK_W = 0.7;
var PACK_H = 1.3;
var RAG = [1, -1].map((s) => {
  const r = random(s > 0 ? 41 : 73), p = [[0, 0.4]];
  let x = 0;
  while (x < 1) {
    x += 0.012 + 0.03 * r() * r() + 8e-3 * r();
    p.push([x, p.length % 2 ? 0.55 + 0.45 * r() : 0.4 * r()]);
  }
  return p;
});
var W = 1536;
var H = Math.round(W * PACK_H / PACK_W);
var canvas = () => {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  return c;
};
var tinted = (mask, channel, fill) => {
  const c = document.createElement("canvas");
  c.width = mask.width;
  c.height = mask.height;
  const g = c.getContext("2d");
  g.drawImage(mask, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    a[i + 3] = a[i + channel];
    a[i] = fill[0];
    a[i + 1] = fill[1];
    a[i + 2] = fill[2];
  }
  g.putImageData(d, 0, 0);
  return c;
};
var hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
var paint = (spec, c, mask) => {
  const cv = canvas(), g = cv.getContext("2d");
  g.fillStyle = `rgb(${c.ink})`;
  g.fillRect(0, 0, W, H);
  if (c.deep) g.drawImage(tinted(mask, 2, c.deep), 0, 0, W, H);
  g.drawImage(tinted(mask, 0, c.foil), 0, 0, W, H);
  if (spec.blank) return cv;
  g.fillStyle = `rgb(${c.type})`;
  drawName(g, spec, W, H);
  if (!spec.far) drawFoot(g, W, H);
  return cv;
};
var packPaint = async (spec, id) => {
  await loadFonts();
  const mask = new Image();
  mask.src = `/public/emboss/${id}-mask.png`;
  await mask.decode();
  return [paint(spec, { ink: hex(spec.ink), deep: hex(spec.deep), foil: hex("#eceff0"), type: hex(spec.type) }, mask), paint(spec, { ink: [0, spec.rough ?? 72, spec.metal ?? 215], foil: [0, 40, 255], type: [0, 110, 0] }, mask)];
};

// kv-shop/src/type.js
window.typeMask = async (spec, W2, H2) => {
  await loadFonts();
  const c = document.createElement("canvas");
  c.width = W2;
  c.height = H2;
  const g = c.getContext("2d");
  g.fillStyle = "#000";
  g.fillRect(0, 0, W2, H2);
  g.fillStyle = "#fff";
  drawName(g, spec, W2, H2);
  return c.toDataURL("image/png");
};
window.packMaps = async (id) => {
  const spec = await (await fetch(`/public/emboss/${id}.json`)).json(), [color, orm] = await packPaint(spec, id), [bare] = await packPaint({ ...spec, blank: true }, id), t = document.createElement("canvas");
  t.width = color.width;
  t.height = color.height;
  const g = t.getContext("2d");
  g.fillStyle = spec.type;
  drawName(g, spec, t.width, t.height);
  drawFoot(g, t.width, t.height);
  return { color: color.toDataURL(), "color-blank": bare.toDataURL(), "metal-rough": orm.toDataURL(), lettering: t.toDataURL(), size: [PACK_W, PACK_H] };
};
