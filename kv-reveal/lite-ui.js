import './touch.js'
const { away } = await import('./order.js'); if (away) location.replace(away); else await import('./build/lite.js')
