// 도트 풍경. 때(day·dusk·night)와 철(spring·summer·fall·winter)에 따라 한 장을 그려 그림 주소로 준다
const SKY = { day: ['#7CC4E8', '#97D3EE', '#B4E1F2', '#D0EDF3', '#EAF6EA'], dusk: ['#8E6BA8', '#C77B9C', '#EE9583', '#F9B981', '#FDDC9E'], night: ['#1B1D42', '#252A57', '#33396C', '#454B80', '#5C6093'] }
const LAND = { spring: ['#9CC9B4', '#7DB585', '#8CCB72', '#6FB05C', '#5A9850'], summer: ['#8FC4B8', '#5FA476', '#74BD5E', '#57A04C', '#458742'], fall: ['#D6B99A', '#C98F55', '#D9AE5A', '#BD8F45', '#9C7238'], winter: ['#B9D3E0', '#9DBDD0', '#F4F9FB', '#D6E6EE', '#B5CEDC'] }
const DOTS = { spring: ['#F7A8C4', '#FFF8E8'], summer: ['#FFE28A', '#FFF8E8'], fall: ['#D9483F', '#EE8434'], winter: ['#FFFFFF', '#FFFFFF'] }
const TINT = { day: null, dusk: ['#7A3F6E', .26], night: ['#141A48', .56] }, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')
const CLOUD = ['.....www......', '...wwwwwww....', '..wwwwwwwwww..', 'wwwwwwwwwwwwww', '.sssssssssss..'], CLOUD2 = ['...www....', '.wwwwwww..', 'wwwwwwwwww', '.ssssssss.']
const TREE = { round: ['..lll..', '.lllgg.', 'lllgggg', 'llggggg', '.ggggg.', '...t...', '...t...'], pine: ['...l...', '..llg..', '..lgg..', '.llggg.', '.lgggg.', 'llggggg', '...t...'] }
export const hourKind = h => h >= 20 || h < 6 ? 'night' : h >= 17 ? 'dusk' : 'day'
const GRAY = { cloud: .45, fog: .6, snow: .55, rain: .7, storm: .85 }, ASH = { day: '#A3B4C0', dusk: '#9C8A98', night: '#20233C' } // 흐린 만큼 하늘을 잿빛으로
export function sky(kind, season, w, h, ground = .2, still = 1, wx = null) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), dot = (x, y, q, a = 1, b = 1) => { g.fillStyle = q; g.fillRect(Math.round(x), Math.round(y), a, b) }
  let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, S = SKY[kind].map(q => GRAY[wx] ? mix(q, ASH[kind], GRAY[wx]) : q), T = TINT[kind], L = (wx === 'snow' ? LAND.winter : LAND[season]).map(q => T ? mix(q, T[0], T[1]) : q), G = Math.round(h * (1 - ground)), art = (A, x, y, P) => A.forEach((l, j) => [...l].forEach((q, i) => { if (P[q]) dot(x + i, y + j, P[q]) }))
  for (let y = 0; y < G; y++) for (let x = 0; x < w; x++) { const v = y / G * (S.length - 1), i = Math.floor(v); dot(x, y, S[Math.min(S.length - 1, i + ((v - i) * 3 - 1 > (B4[y % 4 * 4 + x % 4] + .5) / 16 ? 1 : 0))]) } // 띠 사이를 점으로 섞는다
  if (GRAY[wx]) { /* 구름에 가려 해도 달도 없다 */ } else if (kind === 'night') { for (let i = 0; i < w * h / 260; i++) dot(rnd() * w, rnd() * G * .7, rnd() < .3 ? '#FFF4C8' : '#A9AEDC'); const mx = Math.round(w * .8), my = Math.round(h * .16); for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) if (x * x + y * y < 52 && (x + 4) ** 2 + (y + 2) ** 2 > 40) dot(mx + x, my + y, '#FFF1B8') }
  else { const mx = Math.round(w * .8), my = Math.round(h * (kind === 'dusk' ? .5 : .17)), R = kind === 'dusk' ? 9 : 7; for (let y = -R - 2; y <= R + 2; y++) for (let x = -R - 2; x <= R + 2; x++) { const d = x * x + y * y; if (d < R * R + 2) dot(mx + x, my + y, kind === 'dusk' ? '#FFE9A8' : '#FFF3B0'); else if (d < (R + 2) ** 2 && (x + y) % 2 === 0) dot(mx + x, my + y, kind === 'dusk' ? '#FFD489' : '#E8F3D2') } }
  if (still) clouds(art, kind, w, h)
  const hill = (y0, a, f, p, q, lit) => { for (let x = 0; x < w; x++) { const y = Math.round(y0 - a * (Math.sin(x * f + p) + .45 * Math.sin(x * f * 2.3 + p * 2))); dot(x, y, q, 1, G - y); dot(x, y, lit) } }
  const lift = (q, t) => mix(q, S[4], t); hill(G - h * .13, h * .06, .055, 1.2, lift(L[0], .25), lift(L[0], .5)); hill(G - h * .04, h * .045, .08, 4, L[1], lift(L[1], .22))
  const tp = { l: lift(L[1], .12), g: mix(L[1], '#2A3A4A', .22), t: mix(L[1], '#3a2230', .6) }; if (season === 'winter') { tp.l = L[2]; tp.g = mix('#5F93A0', T ? T[0] : '#5F93A0', T ? T[1] : 0) } for (const p of [.03, .11, .57, .68, .95]) art(season === 'winter' ? TREE.pine : TREE.round, w * p, G - 6 - (p * 37 % 3), tp)
  dot(0, G, L[2], w, h - G); for (let x = 0; x < w; x++) if (rnd() < .45) dot(x, G - 1, L[2]); dot(0, h - Math.round((h - G) * .3), L[3], w, h); for (let x = 0; x < w; x++) if ((x >> 1) % 3) dot(x, h - Math.round((h - G) * .3) - 1, L[3])
  for (let i = 0; i < w * (h - G) / 42; i++) { const x = rnd() * (w - 3), y = G + 2 + rnd() * (h - G - 4), q = rnd() < .5 ? L[3] : L[4]; dot(x, y, q); dot(x + 2, y, q); dot(x + 1, y + 1, q) } // 풀잎
  for (let i = 0; i < w / 14; i++) { const x = rnd() * (w - 2), y = G + 2 + rnd() * (h - G - 5), q = DOTS[season][i % 2]; dot(x, y, T ? mix(q, T[0], T[1] * .6) : q, season === 'fall' ? 2 : 1); if (season === 'spring' || season === 'summer') dot(x, y + 1, L[4]) }
  return c.toDataURL()
}
const page = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); return [c, (A, x, y, P) => A.forEach((l, j) => [...l].forEach((q, i) => { if (P[q]) { g.fillStyle = P[q]; g.fillRect((Math.round(x) + i) % w, (Math.round(y) + j) % h, 1, 1) } }))] }
function clouds(art, kind, w, h) {
  const cp = kind === 'day' ? { w: '#FFFFFF', s: '#CFE6F0' } : kind === 'dusk' ? { w: '#FFD9B8', s: '#E89C8E' } : { w: '#4A5088', s: '#3A4076' }; art(CLOUD, w * .1, h * .14, cp); art(CLOUD2, w * .5, h * .08, cp); art(CLOUD2, w * .4, h * .34, cp)
}
/** 구름만. 옆으로 이어 붙여 흘린다 */
export const cloudy = (kind, w, h) => { const [c, art] = page(w, h); clouds(art, kind, w, h); return c.toDataURL() }
/** 떨어지는 것. 위아래로 이어 붙인다. 여름 낮에는 없다 */
export function falling(kind, season, w, h, wx = null) { const rain = wx === 'rain' || wx === 'storm', snow = wx === 'snow'; if (wx && season === 'winter' && !snow && !rain) return ''; const A = rain ? [['b', 'b', 'b'], ['b', 'b']] : { winter: [['w'], ['ww', 'ww']], spring: [['pp'], ['p.', 'pq']], fall: [['nn', '.n'], ['r.', 'rr']], summer: kind === 'night' ? [['y'], ['y']] : null }[snow ? 'winter' : season]; if (!A) return ''; const [c, art] = page(w, h), P = { w: kind === 'day' ? '#FFFFFF' : '#DCE4F5', p: '#F9B6CB', q: '#F39AB0', n: '#EE8434', r: '#C9503C', y: '#E8F58A', b: kind === 'night' ? '#7F93C8' : '#DDEEF8' }; let r = 11; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, n = rain ? 60 : snow || season === 'winter' ? 26 : 9; for (let i = 0; i < n; i++) art(A[i % 3 ? 0 : 1], rnd() * w, (i + rnd()) / n * h, P); return c.toDataURL() }
