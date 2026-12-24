// 사진 한 장을 도트 물건으로 바꾼다. 모두 이 기기 안에서 한다. 사진은 남기지 않는다
const lab = (r, g, b) => { const f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92 }, R = f(r), G = f(g), B = f(b), q = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116, x = q((.4124 * R + .3576 * G + .1805 * B) / .95047), y = q(.2126 * R + .7152 * G + .0722 * B), z = q((.0193 * R + .1192 * G + .9505 * B) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)] }
const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2
/** 색 무리 나누기. 처음 자리는 가장 먼 색부터 골라 늘 같은 답이 나온다 */
function kmeans(P, k, n = 12) {
  if (!P.length) return []; const m = [0, 1, 2].map(i => P.reduce((s, p) => s + p[i], 0) / P.length); let C = [m]; while (C.length < k) { let b = 0, bi = 0; for (let i = 0; i < P.length; i += 3) { const d = Math.min(...C.map(c => d2(c, P[i]))); if (d > b) { b = d; bi = i } } if (b < 9) break; C.push([...P[bi]]) }
  for (let t = 0; t < n; t++) { const S = C.map(() => [0, 0, 0, 0]); for (const p of P) { let b = 1e9, j = 0; C.forEach((c, i) => { const d = d2(c, p); if (d < b) { b = d; j = i } }); S[j][0] += p[0]; S[j][1] += p[1]; S[j][2] += p[2]; S[j][3]++ } C = C.map((c, i) => S[i][3] ? [S[i][0] / S[i][3], S[i][1] / S[i][3], S[i][2] / S[i][3]] : c) } return C
}
/** 작게 줄이기(칸마다 평균) */
const shrink = (I, W, H, w, h) => { const o = new Float32Array(w * h * 3); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const x0 = x * W / w | 0, x1 = Math.max(x0 + 1, (x + 1) * W / w | 0), y0 = y * H / h | 0, y1 = Math.max(y0 + 1, (y + 1) * H / h | 0); let r = 0, g = 0, b = 0, n = 0; for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) { const q = (j * W + i) * 4; r += I[q]; g += I[q + 1]; b += I[q + 2]; n++ } o.set([r / n, g / n, b / n], (y * w + x) * 3) } return o }
/** 최대 흐름(Dinic). 이웃 네 칸짜리 그림을 물건과 배경으로 가른다. s·t: 칸마다 물건·배경 쪽 힘, r·d: 오른쪽·아래 칸과 붙어 있으려는 힘 */
function mincut(w, h, s, t, r, d) {
  const n = w * h, S = n, T = n + 1, head = new Int32Array(n + 2).fill(-1), to = [], cap = [], nx = [], add = (a, b, c, e = 0) => { to.push(b); cap.push(c); nx.push(head[a]); head[a] = to.length - 1; to.push(a); cap.push(e); nx.push(head[b]); head[b] = to.length - 1 }
  for (let i = 0; i < n; i++) { const m = Math.min(s[i], t[i]); if (s[i] > m) add(S, i, s[i] - m); if (t[i] > m) add(i, T, t[i] - m); if (i % w < w - 1) add(i, i + 1, r[i], r[i]); if (i + w < n) add(i, i + w, d[i], d[i]) }
  const lv = new Int32Array(n + 2), it = new Int32Array(n + 2), q = new Int32Array(n + 2), bfs = () => { lv.fill(-1); lv[S] = 0; q[0] = S; let a = 0, b = 1; while (a < b) { const u = q[a++]; for (let e = head[u]; e >= 0; e = nx[e]) if (cap[e] > 1e-6 && lv[to[e]] < 0) { lv[to[e]] = lv[u] + 1; q[b++] = to[e] } } return lv[T] >= 0 }
  const path = []; while (bfs()) { it.set(head); let u = S; path.length = 0; for (;;) { if (u === T) { let f = 1e9, k = 0; path.forEach((e, i) => { if (cap[e] < f) { f = cap[e]; k = i } }); for (const e of path) { cap[e] -= f; cap[e ^ 1] += f } path.length = k; u = k ? to[path[k - 1]] : S; continue } let e = it[u]; while (e >= 0 && !(cap[e] > 1e-6 && lv[to[e]] === lv[u] + 1)) e = nx[e]; it[u] = e; if (e >= 0) { path.push(e); u = to[e] } else { if (u === S) break; lv[u] = -1; path.pop(); u = path.length ? to[path.at(-1)] : S } } }
  return Array.from({ length: n }, (_, i) => +(lv[i] >= 0))
}
/** 물건만 남기기. at: 사용자가 두른 동그라미 { x, y, rx, ry }(0~1). 바깥은 배경, 한가운데는 물건으로 보고 색과 테두리로 가른다 */
export function cut(I, W, H, at, S = 88) {
  const w = W >= H ? S : Math.round(S * W / H), h = W >= H ? Math.round(S * H / W) : S, s = shrink(I, W, H, w, h), L = Array.from({ length: w * h }, (_, i) => lab(s[i * 3], s[i * 3 + 1], s[i * 3 + 2])), E = L.map((_, i) => Math.hypot(((i % w + .5) / w - at.x) / at.rx, (((i / w | 0) + .5) / h - at.y) / at.ry))
  const model = P => { const C = kmeans(P, 6), v = C.map(() => 30), n = C.map(() => 1); for (const p of P) { let b = 1e9, j = 0; C.forEach((c, i) => { const d = d2(c, p); if (d < b) { b = d; j = i } }); v[j] += b; n[j]++ } return p => { let m = 1e9; C.forEach((c, i) => { const s = v[i] / n[i] / 3 + 12; m = Math.min(m, d2(c, p) / 2 / s + 1.5 * Math.log(s) - Math.log(n[i] / P.length)) }); return m } }
  let sum = 0, cnt = 0; for (let i = 0; i < w * h - w; i++) if (i % w < w - 1) { sum += d2(L[i], L[i + 1]) + d2(L[i], L[i + w]); cnt += 2 } const beta = 1 / (2 * sum / cnt + 1), edge = (a, b) => 1 + 14 * Math.exp(-beta * d2(a, b)), r = L.map((p, i) => i % w < w - 1 ? edge(p, L[i + 1]) : 0), d = L.map((p, i) => i + w < w * h ? edge(p, L[i + w]) : 0)
  let M = E.map(v => +(v < .85)); const bg = model(L.filter((_, i) => E[i] > 1 && E[i] < 2))
  for (let t = 0; t < 4; t++) { const F = L.filter((_, i) => M[i] && E[i] < (t ? 1 : .6)); if (F.length < 8) break; const fg = model(F); M = mincut(w, h, L.map((p, i) => E[i] >= 1 ? 0 : E[i] < .3 ? 1e4 : Math.min(40, Math.max(0, bg(p))) + 1.2 * (1 - E[i])), L.map((p, i) => E[i] >= 1 ? 1e4 : E[i] < .3 ? 0 : Math.min(40, Math.max(0, fg(p)))), r, d) }
  const lbl = (v, edge) => { const seen = new Uint8Array(w * h); let best = []; for (let i = 0; i < w * h; i++) { if (seen[i] || M[i] !== v) continue; const q = [i]; seen[i] = 1; let out = 0; for (let k = 0; k < q.length; k++) { const x = q[k] % w, y = q[k] / w | 0; if (!x || !y || x === w - 1 || y === h - 1) out = 1; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, j = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && !seen[j] && M[j] === v) { seen[j] = 1; q.push(j) } } } if (edge) { if (!out && q.length < w * h / 150) for (const j of q) M[j] = 1 } else if (q.length > best.length) best = q } return best }
  let b = new Set(lbl(1)); M = M.map((_, i) => +b.has(i)); lbl(0, 1)
  // 테두리 다듬기: 가늘게 삐져나온 것은 떼고, 움푹 파인 틈은 메운다. 그러고도 가장 큰 덩어리만
  const near8 = i => { const x = i % w, y = i / w | 0; let n = 0; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) if ((p || q) && x + p >= 0 && y + q >= 0 && x + p < w && y + q < h && M[(y + q) * w + x + p]) n++; return n }
  for (let t = 0; t < 2; t++) { M = M.map((v, i) => v && near8(i) >= 4 ? 1 : 0); M = M.map((v, i) => v || near8(i) >= 6 ? 1 : 0) } b = new Set(lbl(1)); M = M.map((_, i) => +b.has(i)); lbl(0, 1); return { M, w, h, L, s }
}
/** 물건이 있을 만한 곳을 어림한다. 사진 가장자리의 색과 다른, 가운데에 가까운 큰 덩어리를 찾아 동그라미로 돌려준다. 못 찾으면 가운데 */
export function guess(I, W, H, S = 64) {
  const def = { x: .5, y: .5, rx: .34, ry: .38 }, w = W >= H ? S : Math.round(S * W / H), h = W >= H ? Math.round(S * H / W) : S; if (w < 8 || h < 8) return def
  const s = shrink(I, W, H, w, h), L = Array.from({ length: w * h }, (_, i) => lab(s[i * 3], s[i * 3 + 1], s[i * 3 + 2])), rim = i => { const x = i % w, y = i / w | 0; return x < 2 || y < 2 || x >= w - 2 || y >= h - 2 }, C = kmeans(L.filter((_, i) => rim(i)), 5), D = L.map(p => Math.sqrt(Math.min(...C.map(c => d2(c, p)))))
  // 둘로 가르는 값(오츠)
  const top = Math.max(...D, 1), hist = new Array(48).fill(0); for (const v of D) hist[Math.min(47, v / top * 48 | 0)]++; let sum = 0, sb = 0, wb = 0, best = 0, cut0 = 0; hist.forEach((n, i) => { sum += i * n }); hist.forEach((n, i) => { wb += n; if (!wb || wb === D.length) return; sb += i * n; const mb = sb / wb, mf = (sum - sb) / (D.length - wb), v = wb * (D.length - wb) * (mb - mf) ** 2; if (v > best) { best = v; cut0 = i } }); const thr = Math.max(9, (cut0 + 1) / 48 * top)
  const M = D.map(v => +(v > thr)), seen = new Uint8Array(w * h); let pick = null
  for (let i = 0; i < w * h; i++) { if (seen[i] || !M[i]) continue; const q = [i]; seen[i] = 1; let x0 = w, x1 = 0, y0 = h, y1 = 0, sx = 0, sy = 0, sd = 0; for (let k = 0; k < q.length; k++) { const x = q[k] % w, y = q[k] / w | 0; sd += D[q[k]]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); sx += x; sy += y; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, j = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && !seen[j] && M[j]) { seen[j] = 1; q.push(j) } } }
    const n = q.length, cx = sx / n / w, cy = sy / n / h, score = n * (1.15 - Math.hypot(cx - .5, cy - .5) * 1.6); if (n >= w * h * .012 && (!pick || score > pick.score)) pick = { score, n, x0, x1, y0, y1, sd } }
  // 가장자리에 닿았거나 배경과 색이 덜 다르면 믿지 않는다(엉뚱한 곳을 두르느니 가운데가 낫다)
  if (!pick || pick.n > w * h * .7 || pick.sd / pick.n < 14 || pick.x0 < 1 || pick.y0 < 1 || pick.x1 >= w - 1 || pick.y1 >= h - 1) return def; const cl = (v, a, b) => Math.max(a, Math.min(b, v)), rx = cl((pick.x1 - pick.x0 + 1) / w / 2 * 1.42 + .05, .1, .48), ry = cl((pick.y1 - pick.y0 + 1) / h / 2 * 1.42 + .05, .1, .48) // 네모를 다 덮는 동그라미보다 조금 넉넉하게. 손잡이처럼 가는 것이 잘리지 않게
  return { x: cl((pick.x0 + pick.x1 + 1) / 2 / w, rx * .6, 1 - rx * .6), y: cl((pick.y0 + pick.y1 + 1) / 2 / h, ry * .6, 1 - ry * .6), rx, ry }
}
const rgb = ([l, a, b]) => { const y = (l + 16) / 116, x = a / 500 + y, z = y - b / 200, f = t => t ** 3 > .008856 ? t ** 3 : (t - 16 / 116) / 7.787, X = .95047 * f(x), Y = f(y), Z = 1.08883 * f(z), g = v => Math.round(255 * Math.max(0, Math.min(1, v > .0031308 ? 1.055 * v ** (1 / 2.4) - .055 : 12.92 * v))); return '#' + [g(3.2406 * X - 1.5372 * Y - .4986 * Z), g(-.9689 * X + 1.8758 * Y + .0415 * Z), g(.0557 * X - .204 * Y + 1.057 * Z)].map(v => v.toString(16).padStart(2, '0')).join('') }
/** 털색 뽑기. 몸 색(b)과 그늘(d), 무늬 색(m, 있으면), 셋째 색(m2, 삼색이) */
export function fur(I, W, H, at) {
  const { M, L } = cut(I, W, H, at), P = L.filter((_, i) => M[i]); if (P.length < 30) return null
  const C = kmeans(P, 7).map(c => ({ c, n: 0 })); for (const p of P) C.reduce((a, q) => d2(q.c, p) < d2(a.c, p) ? q : a).n++
  // 색깔이 같고 밝기만 다른 것은 같은 털로 묶는다(빛과 그늘)
  const kind = c => { const q = Math.hypot(c[1], c[2]); return c[0] < 26 ? 'k' : q < 11 ? c[0] > 58 ? 'w' : c[0] < 38 ? 'k' : 'g' : 'c' }, G = {}; for (const q of C) (G[kind(q.c)] ??= []).push(q)
  const sum = Object.entries(G).map(([k, a]) => { const n = a.reduce((s, q) => s + q.n, 0); a.sort((x, y) => x.c[0] - y.c[0]); let u = 0, top = a.at(-1).c; for (const q of a) { u += q.n; if (u >= n * .6) { top = q.c; break } } return { k, r: n / P.length, c: top } }).sort((a, b) => b.r - a.r)
  // 흔한 털 색은 사진보다 조금 밝고 또렷해야 도트에서 그 색으로 보인다
  const tidy = ({ k, c }) => { const q = Math.hypot(c[1], c[2]) || 1; if (k === 'w') return [96, 0, 3]; if (k === 'k') return [31, 3, -2]; if (k === 'g') return [Math.max(56, c[0] + 8), c[1] * .7, c[2] * .7]; const z = Math.min(1.7, Math.max(1.15, 48 / q)); return [Math.min(84, Math.max(46, c[0] + 7)), c[1] * z, c[2] * z] }
  let S = sum.filter(q => q.r > .1); const has = k => S.find(q => q.k === k); if (has('w') && has('c')) S = S.filter(q => q.k !== 'g') // 흰 털의 그늘
  const w = has('w'), c = has('c'), k = has('k') ?? has('g'); let A = S[0], m = null, m2 = null, mark = 0
  if (w && c && k) { A = w; m = c; m2 = k; mark = 8 } else if (w && S.length > 1) { A = S.find(q => q !== w); mark = 7 } else if (S.length > 1) { m = S[1]; mark = 5 }
  const b = tidy(A), hi = b[0] > 90; return { b: rgb(b), d: rgb([b[0] - (hi ? 11 : 13), b[1] * 1.08 + (hi ? 1 : 3), b[2] + (hi ? 4 : 0)]), m: m ? rgb(tidy(m)) : '', M: m2 ? rgb(tidy(m2)) : '', dark: +(b[0] < 40), mark }
}
/** 도트로 찍기. size: 긴 쪽 칸 수, k: 색 수 */
export function snap(I, W, H, at, size = 28, k = 6) {
  const { M, w, h } = cut(I, W, H, at); let x0 = w, x1 = -1, y0 = h, y1 = -1; M.forEach((v, i) => { if (v) { const x = i % w, y = i / w | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } }); if (x1 < 0) return null
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1, z = Math.max(bw, bh) / size, gw = Math.max(1, Math.round(bw / z)), gh = Math.max(1, Math.round(bh / z)), px = [], N = 6
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const c = []; let n = 0; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = x0 + (x + (i + .5) / N) * bw / gw, v = y0 + (y + (j + .5) / N) * bh / gh; if (!M[(v | 0) * w + (u | 0)]) continue; n++; const q = (Math.min(H - 1, v / h * H | 0) * W + Math.min(W - 1, u / w * W | 0)) * 4; c.push([I[q], I[q + 1], I[q + 2]]) } px.push(n > N * N / 2 ? c : null) }
  for (let t = 0; t < 2; t++) px.forEach((c, i) => { if (!c) return; const x = i % gw, y = i / gw | 0; let n = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (x + a >= 0 && y + b >= 0 && x + a < gw && y + b < gh && px[(y + b) * gw + x + a]) n++; if (n < 2 && gw > 3 && gh > 3) px[i] = null }) // 혼자 삐져나온 칸은 뗀다
  // 칸 색: 평균이 아니라 가운데값. 흐릿해지지 않는다. 그다음 밝기를 펴고 색을 조금 진하게
  const med = a => a.sort((p, q) => p - q)[a.length >> 1], lum = p => .3 * p[0] + .59 * p[1] + .11 * p[2], key = [], col = px.map((c, n) => { if (!c) return null; const m = [0, 1, 2].map(i => med(c.map(p => p[i]))), d = c.filter(p => lum(p) < lum(m) - 42); if (d.length >= c.length * .28 && d.length < c.length * .9 && lum(m) > 70) { key[n] = 1; return [0, 1, 2].map(i => med(d.map(p => p[i]))) } return m }), // 눈, 코처럼 작고 어두운 것은 평균에 묻히지 않게 따로 살린다
  Y = col.filter(Boolean).map(c => .3 * c[0] + .59 * c[1] + .11 * c[2]).sort((a, b) => a - b), lo = Y[Y.length * .03 | 0], hi = Y[Y.length * .97 | 0], g = Math.min(1.7, 185 / Math.max(40, hi - lo))
  const fix = c => { const y = .3 * c[0] + .59 * c[1] + .11 * c[2], n = 48 + (y - lo) * g; return c.map(v => Math.max(0, Math.min(255, n + (v - y) * 1.25 * Math.min(1.3, g)))) }, C = col.map(c => c && fix(c)), LL = C.map(c => c && lab(...c)), K = kmeans(LL.filter(Boolean), k), near = p => { let b = 1e9, j = 0; K.forEach((c, i) => { const d = d2(c, p); if (d < b) { b = d; j = i } }); return j }
  let G = LL.map(p => p ? near(p) : -1); for (let t = 0; t < 2; t++) G = G.map((v, i) => { if (v < 0 || key[i]) return v; const x = i % gw, y = i / gw | 0, n = {}; let same = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const X = x + a, Z = y + b; if (!a && !b || X < 0 || Z < 0 || X >= gw || Z >= gh) continue; const q = G[Z * gw + X]; if (q === v) same++; else if (q >= 0) n[q] = (n[q] ?? 0) + 1 } const m = Object.entries(n).sort((a, b) => b[1] - a[1])[0]; return same < 2 && m?.[1] >= 4 ? +m[0] : v }) // 얼룩덜룩한 점을 지워 면이 깨끗하게
  const pal = K.map((_, j) => { const s = C.filter((c, i) => c && G[i] === j); return s.length ? [0, 1, 2].map(i => Math.round(s.reduce((a, c) => a + c[i], 0) / s.length)) : [0, 0, 0] })
  // 우리 그림처럼 바깥에 어두운 테두리 한 칸
  const ow = gw + 2, oh = gh + 2, at1 = (x, y) => x < 1 || y < 1 || x > gw || y > gh ? -1 : G[(y - 1) * gw + x - 1], out = []; for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) { const v = at1(x, y); out.push(v >= 0 ? v : [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => at1(x + a, y + b) >= 0) ? k : -1) }
  const used = [...new Set(out.filter(v => v >= 0))], hx = c => '#' + c.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('')
  return { w: ow, p: out.map(v => v < 0 ? '.' : used.indexOf(v).toString(36)).join(''), c: used.map(v => hx(v === k ? [58, 34, 48] : pal[v])) }
}
