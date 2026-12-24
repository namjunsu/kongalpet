// PC 화면 꾸미기: 화면 맨 아래에 까는 바닥 띠와 그 위의 장식 줄, 그리고 펫이 나오는 바탕화면 그림
import { sky } from './sky.js'
const o = '#3a2230', cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); return [c, (q, a, b, w = 1, h = 1) => { x.fillStyle = q; x.fillRect(a, b, w, h) }, x] }
const art = (g, rows, x, y, P) => rows.forEach((r, j) => [...r].forEach((q, i) => { if (P[q]) g(P[q], x + i, y + j) }))
const EW = 64, EH = 6, RW = 96, RH = 20
/** 들쭉날쭉한 윗선. 이어 붙여도 끝이 맞는다 */
const TOPS = [1, 1, 2, 2, 2, 1, 1, 1, 0, 0, 1, 1, 1, 2, 2, 1, 1, 0, 0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 1, 0, 0, 1, 1, 2, 2, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 2, 2, 2, 1, 1, 0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 0, 0, 1, 1]
const base = (g, hi, mid, lo) => { for (let x = 0; x < EW; x++) { const t = TOPS[x]; g(o, x, t); g(hi, x, t + 1); g(mid, x, t + 2, 1, EH - t - 2) } for (const [x, w] of [[3, 4], [13, 3], [22, 5], [34, 3], [44, 4], [56, 4]]) g(lo, x, 5, w) }
const spots = (g, l, w = 2) => { for (const [x, y, c] of l) g(c, x, y, w) }
const EDGE = {
  grass: g => { base(g, '#8CCB72', '#5FA05A', '#3f7a45'); for (const x of [8, 18, 29, 40, 51, 61]) { g(o, x - 1, 0); g(o, x + 1, 0); g('#8CCB72', x, 0, 1, 3) } spots(g, [[5, 4, '#FFF8E8'], [25, 4, '#F6C945'], [47, 4, '#F39AB0']]) },
  snow: g => { base(g, '#FFFFFF', '#E4F0F7', '#BCD5E4'); spots(g, [[9, 4, '#FFFFFF'], [28, 4, '#FFFFFF'], [50, 4, '#FFFFFF']], 3) },
  petal: g => { base(g, '#FBD0DE', '#F39AB0', '#D97793'); spots(g, [[4, 3, '#FFF1F5'], [16, 4, '#FFF1F5'], [31, 4, '#FFF1F5'], [42, 3, '#FFF1F5'], [54, 4, '#FFF1F5']]) },
  sand: g => { base(g, '#FBE8B8', '#EFCF8C', '#D3AA62'); art(g, ['.pp.', 'pwpp'], 11, 3, { p: '#F39AB0', w: '#FFF8E8' }); art(g, ['.ww.', 'wSww'], 43, 3, { w: '#FFF8E8', S: '#D9C7A0' }) },
  leaf: g => { base(g, '#EE9A4A', '#C9702F', '#96491F'); spots(g, [[3, 3, '#D9483F'], [15, 4, '#F6C945'], [26, 4, '#D9483F'], [37, 4, '#F6C945'], [52, 3, '#D9483F']], 3) },
  cloud: g => { base(g, '#FFFFFF', '#EAF3FA', '#C6DCEB'); spots(g, [[7, 4, '#FBD9E4'], [30, 4, '#D8E8FA'], [48, 4, '#FBD9E4']], 4) },
  star: g => { base(g, '#6d5aa8', '#4a3b80', '#2f2557'); for (const [x, y, c] of [[6, 3, '#FFE9A0'], [20, 4, '#FFFFFF'], [33, 3, '#FFE9A0'], [45, 4, '#F39AB0'], [57, 4, '#FFFFFF']]) g(c, x, y, 2, 2) },
}
const TULIP = ['.o.o.o.', 'oaoaoao', 'oaaaaao', 'oaAaAao', '.oaaao.', '..ogo..', 'oo.g.oo', 'ogogogo', '.ogggo.', '..ogo..'], MUSH = ['...oooooo...', '..oaawwaao..', '.oawaaaaawo.', 'oaaaaawwaaao', 'oawwaaaaaaao', '.oooooooooo.', '...owwwwo...', '...owswwo...', '...owwswo...', '...oooooo...'], SMUSH = ['..oooo..', '.oawaao.', 'oaaaawao', 'oooooooo', '..owwo..', '..oooo..'], PINE = ['......oo......', '.....oyyo.....', '......oo......', '.....oggo.....', '....oggGgo....', '...ogrgGGgo...', '....oggGGo....', '...oggggGGo...', '..oggyggGrGo..', '.ogggggGGGGGo.', '...ogrggGGo...', '..ogggggGyGo..', '.oggyggggGGGo.', 'oggggggrGGGGGo', 'oooooooooooooo', '.....ottTo....', '.....ottTo....', '.....ooooo....'], GIFT = ['..oo.oo..', '.oyyoyyo.', 'oooyyyooo', 'orroyorro', 'orroyorro', 'orroyorro', 'ooooooooo'], LAMP = ['...o...', '.ooooo.', 'oaaaaao', 'oaYYYao', 'obYYYbo', 'obbbbbo', '.ooooo.', '...y...', '...y...']
const G = { o, g: '#5FA05A', G: '#3f7a45', w: '#FFF8E8', s: '#D9C7B0', y: '#F6C945', Y: '#FFE9A0', r: '#D9483F', t: '#A9774A', T: '#7A4A24' }
/** 두 기둥 사이에 늘어진 줄. 기둥은 16칸, 가운데로 갈수록 처진다 */
const wire = (g, each) => { for (const x of [0, 48]) { g(o, x, 1, 4, RH - 1); g('#A9774A', x + 1, 2, 1, RH - 2); g('#7A4A24', x + 2, 2, 1, RH - 2); for (let i = 0; i < 44; i++) { const y = 3 + Math.round(4 * Math.sin(i / 43 * Math.PI)); g(o, x + 4 + i, y); if (i % 9 === 5) each(x + 4 + i, y + 1, (i / 9 | 0) + (x ? 5 : 0)) } } }
const BULB = ['#F6C945', '#F39AB0', '#8CC4E8', '#8CCB72', '#EE8434'], bulb = (g, x, y, n, on) => { g(o, x - 1, y, 3); g(o, x - 2, y + 1, 5, 3); g(o, x - 1, y + 4, 3); g(BULB[n % 5], x - 1, y + 1, 3, 3); g(on ? '#FFFFFF' : BULB[n % 5], x - 1, y + 1) }
const ROW = {
  fence: g => { for (let x = 0; x < RW; x += 12) { g(o, x + 2, 9, 5, 11); g(o, x + 3, 8, 3); g('#FFF8E8', x + 3, 9, 3, 11); g('#D9C7B0', x + 5, 10, 1, 10); for (const y of [12, 16]) { g(o, x + 7, y - 1, 7, 4); g('#FFF8E8', x + 6, y, 9, 2) } } for (const y of [12, 16]) { g(o, 0, y - 1, 2, 4); g('#FFF8E8', 0, y, 3, 2) } },
  tulip: g => { const C = [['#D9483F', '#A8322C'], ['#F6C945', '#D9A520'], ['#F39AB0', '#D97793'], ['#FFF8E8', '#E2CFB4'], ['#A98BD6', '#7F63B0']];[2, 13, 23, 36, 46, 58, 68, 80].forEach((x, i) => art(g, TULIP, x, 10 + (i * 3 % 4 === 1 ? 1 : 0), { ...G, a: C[i % 5][0], A: C[i % 5][1] })) },
  mush: g => { art(g, MUSH, 4, 10, { ...G, a: '#D9483F' }); art(g, SMUSH, 20, 14, { ...G, a: '#EE8434' }); art(g, SMUSH, 41, 14, { ...G, a: '#D9483F' }); art(g, MUSH, 53, 10, { ...G, a: '#8E6BA8' }); art(g, SMUSH, 78, 14, { ...G, a: '#F39AB0' }) },
  bulb: (g, on) => wire(g, (x, y, n) => bulb(g, x, y, n, on)),
  tree: g => { art(g, PINE, 6, 2, G); art(g, GIFT, 24, 13, G); art(g, PINE, 58, 2, G); art(g, GIFT, 78, 13, { ...G, r: '#3E7CB1' }) },
  lamp: g => wire(g, (x, y, n) => { if (n % 5 !== 2 && n % 5 !== 4) art(g, LAMP, x - 3, y - 1, { ...G, a: '#D9483F', b: '#3E7CB1' }) }),
}
const memo = {}
export const edgePic = k => { if (!EDGE[k]) return ''; if (memo['e' + k]) return memo['e' + k]; const [c, g] = cv(EW, EH); EDGE[k](g); return memo['e' + k] = c.toDataURL() }
export const rowPic = (k, on = 0) => { if (!ROW[k]) return ''; const q = 'r' + k + on; if (memo[q]) return memo[q]; const [c, g] = cv(RW, RH); ROW[k](g, on); return memo[q] = c.toDataURL() }
export const SIZE = { EW, EH, RW, RH }
const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u })
/** 바탕화면 그림. W×H는 진짜 화면 점 수, pets는 펫 그림 주소들 */
export async function wallpaper({ W, H, kind, season, edge, row, pets }) {
  const Z = Math.max(2, Math.round(W / 320)), w = Math.ceil(W / Z), h = Math.ceil(H / Z), [c, g, x] = cv(w, h), y0 = h - 20; x.drawImage(await load(sky(kind, season, w, h, .24)), 0, 0)
  const line = async (u, tw, y) => { if (!u) return; const i = await load(u); for (let a = 0; a < w; a += tw) x.drawImage(i, a, y) }; await line(rowPic(row, 1), RW, y0 - RH - 1); if (EDGE[edge]) { await line(edgePic(edge), EW, y0 - 3); const [e, d] = cv(1, 1); EDGE[edge]((q, a, b) => { if (a === 0 && b === 3) d(q, 0, 0) }); x.drawImage(await load(edgePic(edge)), 0, EH - 1, 1, 1, 0, y0 + 3, w, h) }
  const L = await Promise.all(pets.slice(0, 9).map(load)), gap = Math.min(30, (w - 40) / L.length), x0 = w * .56 - gap * L.length / 2; L.forEach((i, n) => { const a = Math.round(x0 + n * gap), b = y0 + 1 + n % 2 * 3; g('#1f1a3440', a + 3, b - 1, i.width - 6, 2); x.drawImage(i, a, b - i.height) })
  const [big, , X] = cv(W, H); X.imageSmoothingEnabled = false; X.drawImage(c, 0, 0, w * Z, h * Z); return { u: big.toDataURL('image/png'), b: await new Promise(ok => big.toBlob(ok, 'image/png')) }
}
