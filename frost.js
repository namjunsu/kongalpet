// 겨울에 바깥 소품 위에 얹히는 눈. 그림의 맨 윗선을 따라 한두 칸 얹는다. 화면과 상관없는 셈이라 따로 시험한다
/** 눈이 그림 위로 올라오는 줄 수 */
export const PAD = 3
/** 눈이 얹히는 소품. 집 안 물건과 불, 철마다 그림이 바뀌는 나무는 뺀다 */
export const FROSTY = new Set(['house', 'tent', 'post', 'bench', 'lamp', 'lantern', 'mlamp', 'cactus', 'swing', 'telescope', 'mine', 'garden'])
/** 눈이 얹히는 날: 눈이 오거나, 겨울인데 비가 오지 않을 때 */
export const frosty = (season, wx) => wx === 'snow' || season === 'winter' && wx !== 'rain' && wx !== 'storm'
/**
 * a: 칸마다 그림이 있는지(w*h). 돌려주는 것은 (h+PAD)줄의 글자 줄. '.' 빈칸, 'w' 눈, 's' 눈 그늘, 'o' 테두리
 * 평평하거나 완만한 윗선에만 얹는다. 뾰족한 끝(옆 칸과 두 칸 넘게 차이)에는 얹지 않는다
 */
export function capRows(a, w, h) {
  const top = Array.from({ length: w }, (_, x) => { for (let y = 0; y < h; y++) if (a[y * w + x]) return y; return -1 })
  const flat = (x, d) => top[x + d] >= 0 && Math.abs(top[x + d] - top[x]) <= 1
  const t = top.map((y, x) => y < 0 ? 0 : flat(x, -1) && flat(x, 1) ? 2 : flat(x, -1) || flat(x, 1) ? 1 : 0)
  const g = Array.from({ length: h + PAD }, () => Array(w).fill('.')), has = (x, r) => r >= PAD && x >= 0 && x < w && !!a[(r - PAD) * w + x]
  top.forEach((y, x) => { for (let i = 0; i < t[x]; i++) g[y + PAD - 1 - i][x] = i || t[x] === 1 ? 'w' : 's' })
  top.forEach((y, x) => { if (!t[x]) return; const r0 = y + PAD - t[x]; if (g[r0 - 1][x] === '.') g[r0 - 1][x] = 'o'; for (const d of [-1, 1]) for (let r = r0; r < y + PAD; r++) if (x + d >= 0 && x + d < w && g[r][x + d] === '.' && !has(x + d, r)) g[r][x + d] = 'o' })
  return g.map(r => r.join(''))
}
export const TONE = { w: '#FFFFFF', s: '#DCE8F5', o: '#8496B8' }
/** 펫이 굴리는 눈덩이(작은 것, 큰 것)와 다 세운 작은 눈사람. 글자는 art.js의 색 이름(o 테두리, w 흰색, S 그늘, k 눈, n 당근 코, r 목도리) */
export const BALL = [['.oo.', 'owwo', 'owSo', '.oo.'], ['.oooo.', 'owwwwo', 'owwwwo', 'owwwSo', 'owwSSo', '.oooo.']]
export const MINI = ['....ooo....', '...owwwo...', '..owwwwwo..', '..owkwkwo..', '..owwwnnno.', '...owwwo...', '..rrrrrrr..', '.owwwwrrwo.', 'owwwwkwrwwo', 'owwwwwwwwSo', 'owwwwkwwSSo', '.owwwwwSSo.', '..ooooooo..']
/** 눈사람이 서 있는 시간(ms). 저장하지 않는다 */
export const STAND = 15 * 60e3
