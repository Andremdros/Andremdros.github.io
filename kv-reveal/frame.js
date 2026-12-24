const q = new URLSearchParams(location.search), f = q.get('f'), m = innerWidth < 700, v = m ? 'mobile' : 'desktop'
const saw = (n = 7, d = 7) => { const p = []; for (let i = 0; i <= n * 2; i++) p.push(`calc(100% - ${i % 2 ? 0 : d}px) ${i / (n * 2) * 100}%`); for (let i = n * 2; i >= 0; i--) p.push(`${i % 2 ? 0 : d}px ${i / (n * 2) * 100}%`); return `polygon(${p.join(',')})` }
document.documentElement.style.setProperty('--saw', saw())
const at = (x, y, w, html, cls = '', st = '') => `<div class="a ${cls}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}${st}">${html}</div>`
const price = (x, y, t, c, s) => at(x - 90, y, 180, t, 'd', `text-align:center;color:${c};font-size:${s}px`)
const buy = (t, w, c = '') => `<button class="buy ${c}" style="${w ? `width:${w}px` : ''}">${t}</button>`
const K = '#101314', W = '#fff'
const P = {
  home: {
    desktop: at(40, 30, 0, 'Rasgou', 'd', 'font-size:24px;font-weight:900;font-stretch:150%')
      + at(40, 66, 400, 'Cartas Pokémon de verdade. Escolha um pacote,<br>veja as 6 cartas aqui e receba todas em casa.', '', 'font-weight:600')
      + at(1130, 34, 270, '<nav style="justify-content:flex-end"><a>Coleção</a><a>Envios</a><a>Sacola</a></nav>')
      + at(222, 833, 0, 'R$ 13,99', 'd', 'font-size:26px') + at(368, 818, 0, buy('Comprar', 154))
      + price(742, 744, 'R$ 11,89', W, 20) + price(1010, 706, 'R$ 14,39', K, 20) + price(1212, 672, 'R$ 14,90', K, 20)
      + at(900, 836, 500, 'Preços de exemplo. Embalagem ilustrada pela loja.<br>Loja independente, sem vínculo com a The Pokémon Company.', '', 'font-size:12px;text-align:right;line-height:1.4'),
    mobile: at(20, 16, 0, 'Rasgou', 'd', 'font-size:20px;font-weight:900;font-stretch:150%')
      + at(300, 16, 70, '<a>Sacola</a>', '', 'text-align:right;font-weight:600;font-size:14px')
      + at(20, 48, 350, 'Cartas Pokémon de verdade. Escolha um pacote,<br>veja as 6 cartas aqui e receba todas em casa.', '', 'font-weight:600;font-size:14px;line-height:1.35')
      + price(306, 512, 'R$ 11,89', W, 15) + price(84, 382, 'R$ 14,39', K, 13) + price(212, 330, 'R$ 14,90', K, 13)
      + at(20, 756, 0, 'R$ 13,99', 'd', 'font-size:24px') + at(196, 738, 0, buy('Comprar', 174))
      + at(20, 803, 350, 'Preços de exemplo. Embalagem ilustrada pela loja.<br>Loja independente, sem vínculo com a The Pokémon Company.', '', 'font-size:11.5px;line-height:1.35'),
  },
  detail: {
    desktop: at(40, 34, 0, '<a>Voltar</a>', '', 'font-weight:600')
      + at(800, 566, 0, 'R$ 13,99', 'd', 'font-size:44px') + at(1040, 588, 300, 'Preço de exemplo', '', 'font-size:14px')
      + at(800, 628, 470, 'Você recebe as 6 cartas do pacote, em português.<br>Ele chega aberto: a loja abre e registra tudo antes da venda.', '', 'font-size:16px;line-height:1.5')
      + at(800, 700, 0, buy('Comprar 6 cartas', 260))
      + at(800, 776, 440, 'Embalagem ilustrada pela loja. A original é diferente.', '', 'font-size:14px'),
    mobile: at(20, 18, 0, '<a>Voltar</a>', '', 'font-weight:600;font-size:14px')
      + at(20, 608, 350, 'Você recebe as 6 cartas do pacote, em português.<br>Ele chega aberto: a loja abre e registra tudo<br>antes da venda.', '', 'font-size:15px;line-height:1.4;font-weight:600')
      + at(20, 696, 0, 'R$ 13,99', 'd', 'font-size:24px') + at(20, 724, 160, 'Preço de exemplo', '', 'font-size:13px;font-weight:600') + at(196, 688, 0, buy('Comprar', 174))
      + at(20, 768, 350, 'Embalagem ilustrada pela loja.<br>A original é diferente.', '', 'font-size:13px;font-weight:600;line-height:1.35'),
  },
  t1: {
    desktop: at(40, 34, 0, '3 de 6', 'd', 'font-size:20px;color:#fff')
      + at(1130, 34, 270, '<a>Ver as 6 de uma vez</a>', '', 'text-align:right;font-weight:600;color:#fff')
      + at(1160, 780, 240, buy('Próxima carta', 240)),
    mobile: at(20, 20, 0, '3 de 6', 'd', 'font-size:18px;color:#fff') + at(170, 18, 200, '<a>Ver as 6 de uma vez</a>', '', 'text-align:right;font-weight:600;font-size:14px;color:#fff')
      + at(20, 756, 0, buy('Próxima carta', 350)),
  },
  t4: {
    desktop: at(1290, 34, 110, '<a>Pular</a>', '', 'text-align:right;font-weight:600;color:#fff'),
    mobile: at(300, 18, 70, '<a>Pular</a>', '', 'text-align:right;font-weight:600;font-size:14px;color:#fff'),
  },
}
const img = new Image(); img.className = 'plate'; img.src = `public/plates/${f}-${v}.webp?${Date.now()}`; img.alt = ''
document.body.insertAdjacentHTML('beforeend', P[f][v]); document.body.prepend(img)
await img.decode(); await document.fonts.ready; await Promise.all(['700 17px Anybody', '500 15px "Instrument Sans"'].map((x) => document.fonts.load(x))); document.title = 'done'
