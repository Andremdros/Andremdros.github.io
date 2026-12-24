// .local-data/kv-prototype/src/live.js
var q = new URLSearchParams(location.search);
var n = +q.get("n") || 600;
var v = innerWidth < 700 ? "mobile" : "desktop";
var c = document.querySelector("canvas");
var dpr = Math.min(+q.get("dpr") || devicePixelRatio, 3);
c.width = innerWidth * dpr;
c.height = innerHeight * dpr;
var g = c.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
var sh = (t, s) => {
  const o = g.createShader(t);
  g.shaderSource(o, s);
  g.compileShader(o);
  return o;
};
var p = g.createProgram();
g.attachShader(p, sh(g.VERTEX_SHADER, "attribute vec2 a;varying vec2 u;void main(){u=a*vec2(.5,-.5)+.5;gl_Position=vec4(a,0,1);}"));
g.attachShader(p, sh(g.FRAGMENT_SHADER, "precision mediump float;varying vec2 u;uniform sampler2D l,m,r;uniform float k;void main(){vec3 b=texture2D(m,u).rgb;vec3 s=k<0.?texture2D(l,u).rgb:texture2D(r,u).rgb;gl_FragColor=vec4(sqrt(mix(b*b,s*s,abs(k))),1.);}"));
g.linkProgram(p);
g.useProgram(p);
g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
g.enableVertexAttribArray(0);
g.bindAttribLocation(p, 0, "a");
g.vertexAttribPointer(g.getAttribLocation(p, "a"), 2, g.FLOAT, false, 0, 0);
var load = async (s, i2, name) => {
  const im = new Image();
  im.src = `/public/plates/home${s}-${v}.webp`;
  await im.decode();
  g.activeTexture(g.TEXTURE0 + i2);
  g.bindTexture(g.TEXTURE_2D, g.createTexture());
  g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im);
  for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
  g.uniform1i(g.getUniformLocation(p, name), i2);
};
await Promise.all([load("-left", 0, "l"), load("", 1, "m"), load("-right", 2, "r")]);
g.viewport(0, 0, c.width, c.height);
var uk = g.getUniformLocation(p, "k");
var px = new Uint8Array(4);
var k = 0;
var aim = null;
var i = 0;
var last = 0;
var dt = [];
var work = [];
addEventListener("pointermove", (e) => {
  aim = e.clientX / innerWidth * 2 - 1;
});
var loop = (t) => {
  const s = performance.now();
  k += ((aim ?? Math.sin(t / 1400)) - k) * 0.08;
  g.uniform1f(uk, k);
  g.drawArrays(g.TRIANGLES, 0, 3);
  if (q.get("sync")) g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px);
  work.push(performance.now() - s);
  if (last) dt.push(t - last);
  last = t;
  if (++i < n || !q.get("n")) requestAnimationFrame(loop);
  else {
    const S = (a) => [...a].sort((x, y) => x - y), d = S(dt), w = S(work), f = (a, z) => +a[Math.floor(a.length * z)].toFixed(2);
    window.stats = { frames: i, meanFps: +(1e3 / (dt.reduce((a, b) => a + b) / dt.length)).toFixed(1), p95ms: f(d, 0.95), p99ms: f(d, 0.99), workP50: f(w, 0.5), workP95: f(w, 0.95), size: [c.width, c.height] };
    document.title = "done";
  }
};
requestAnimationFrame(loop);
