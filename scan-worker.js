import { index, read } from '/scan.js'
const lib = Promise.all([fetch('/public/scan.bin').then((r) => r.arrayBuffer()), fetch('/public/scan.json').then((r) => r.json())]).then(([b, ids]) => index(new Uint8Array(b), ids))
lib.catch(() => postMessage({ fail: true }))
onmessage = async ({ data: { turn, levels, guide } }) => { const l = await lib; postMessage({ turn, ...read(levels, l, guide) }) }
