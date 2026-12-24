// 잇기 주소를 QR로 그린다. 크기는 하나만 쓴다: 4판(33칸), 오류 고침 M, 글자 62개까지.
const N = 33, DATA = 64, ECC = 18, MAX = 62
const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d }
const mul = (a, b) => a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0
let G = [1]; for (let i = 0; i < ECC; i++) { const g = [...G, 0]; G.forEach((v, j) => { g[j + 1] ^= mul(v, EXP[i]) }); G = g }
/** 나머지를 구해 오류 고침 글자를 만든다 */
function ecc(d) { const r = [...d, ...Array(ECC).fill(0)]; for (let i = 0; i < d.length; i++) { const k = r[i]; if (k) G.forEach((g, j) => { r[i + j] ^= mul(g, k) }) } return r.slice(d.length) }
/** 글을 33x33 칸(1은 검은 칸)으로. 너무 길면 null */
export function qr(text) {
  const b = new TextEncoder().encode(text); if (b.length > MAX) return null
  let bits = '0100' + b.length.toString(2).padStart(8, '0') + Array.from(b, x => x.toString(2).padStart(8, '0')).join('') + '0000'; bits = bits.slice(0, DATA * 8); bits += '0'.repeat(-bits.length & 7)
  const d = bits.match(/.{8}/g).map(x => parseInt(x, 2)); for (let i = 0; d.length < DATA; i++) d.push(i & 1 ? 17 : 236)
  const A = d.slice(0, 32), B = d.slice(32), a = ecc(A), c = ecc(B), out = []; for (let i = 0; i < 32; i++) out.push(A[i], B[i]); for (let i = 0; i < ECC; i++) out.push(a[i], c[i])
  const M = Array.from({ length: N }, () => Array(N).fill(null)), set = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) M[y][x] = v ? 1 : 0 }
  for (const [X, Y] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let y = -4; y < 5; y++) for (let x = -4; x < 5; x++) { const r = Math.max(Math.abs(x), Math.abs(y)); set(X + x, Y + y, r !== 2 && r !== 4) }
  for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) set(26 + x, 26 + y, Math.max(Math.abs(x), Math.abs(y)) !== 1)
  for (let i = 8; i < N - 8; i++) { set(i, 6, !(i & 1)); set(6, i, !(i & 1)) }
  // 형식 칸: 오류 고침 M, 무늬 0
  let f = 0; for (let i = 0; i < 10; i++) f = f << 1 ^ (f >> 9) * 0x537; const F = f ^ 0x5412, at = i => F >> i & 1
  for (let i = 0; i < 6; i++) set(8, i, at(i)); set(8, 7, at(6)); set(8, 8, at(7)); set(7, 8, at(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, at(i))
  for (let i = 0; i < 8; i++) set(N - 1 - i, 8, at(i)); for (let i = 8; i < 15; i++) set(8, N - 15 + i, at(i)); set(8, N - 8, 1)
  let k = 0; for (let R = N - 1; R > 0; R -= 2) { if (R === 6) R = 5; const up = (R + 1 & 2) === 0; for (let v = 0; v < N; v++) for (let j = 0; j < 2; j++) { const x = R - j, y = up ? N - 1 - v : v; if (M[y][x] !== null) continue; const bit = k < out.length * 8 ? out[k >> 3] >> 7 - (k & 7) & 1 : 0; k++; M[y][x] = bit ^ ((x + y) % 2 === 0 ? 1 : 0) } }
  return M
}
/** 화면에 그린다. 둘레의 흰 자리도 있어야 카메라가 읽는다 */
export function qrPic(text, z = 5) { const M = qr(text); if (!M) return null; const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = (N + 8) * z; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#2b1c2c'; M.forEach((r, y) => r.forEach((v, x) => { if (v) g.fillRect((x + 4) * z, (y + 4) * z, z, z) })); return c }
