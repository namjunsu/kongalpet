// 도트 직접 다듬기와 그리기. 칸을 눌러 칠하고, 지우고, 채운다. 되돌리기와 처음으로가 늘 곁에 있다
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = x; return e }, but = (x, f, c = '') => { const b = el('button', c, x); b.onclick = f; return b }
/** 빈 종이에서 그릴 때 주는 색 */
export const INK = ['#3a2230', '#fff7e6', '#e0524a', '#f0a030', '#ffd75a', '#5fa85a', '#4a90c4', '#8f5530', '#efa0b4', '#9aa0ae'], PAPER = 16, MAXW = 34, MAXC = 12
/** 그림을 칸 목록으로 펼친다. 둘레에 두 칸씩 여유를 둔다 */
export function unpack(o) {
  if (!o) return { w: PAPER, h: PAPER, g: new Int8Array(PAPER * PAPER).fill(-1), c: [...INK] }
  const h0 = o.p.length / o.w, w = Math.min(MAXW, o.w + 4), h = Math.min(MAXW, h0 + 4), ox = (w - o.w) >> 1, oy = (h - h0) >> 1, g = new Int8Array(w * h).fill(-1); [...o.p].forEach((q, i) => { if (q !== '.') g[(oy + (i / o.w | 0)) * w + ox + i % o.w] = parseInt(q, 36) }); return { w, h, g, c: [...o.c] }
}
/** 칸 목록을 저장하는 모양으로. 빈 둘레는 잘라 내고 안 쓴 색은 뺀다. 아무것도 없으면 null */
export function pack({ w, h, g, c }) {
  let a = w, b = h, A = -1, B = -1; for (let i = 0; i < g.length; i++) if (g[i] >= 0) { const x = i % w, y = i / w | 0; if (x < a) a = x; if (x > A) A = x; if (y < b) b = y; if (y > B) B = y } if (A < 0) return null
  while (A - a < 2) { if (A < w - 1) A++; else a-- } // 가로는 적어도 세 칸
  const use = [], p = []; for (let y = b; y <= B; y++) for (let x = a; x <= A; x++) { const v = g[y * w + x]; if (v < 0) { p.push('.'); continue } let n = use.indexOf(v); if (n < 0) n = use.push(v) - 1; p.push(n.toString(36)) } return { w: A - a + 1, p: p.join(''), c: use.map(v => c[v]) }
}
/** 같은 색으로 이어진 칸을 한 번에 채운다 */
export function flood(g, w, h, x, y, v) { const from = g[y * w + x]; if (from === v) return 0; const q = [[x, y]]; let n = 0; while (q.length) { const [a, b] = q.pop(); if (a < 0 || b < 0 || a >= w || b >= h || g[b * w + a] !== from) continue; g[b * w + a] = v; n++; q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]) } return n }
/** 다듬는 화면. o: 고칠 그림(없으면 빈 종이). 돌려주는 것: els 화면에 넣을 것들, guard 닫기 전에 물어볼 일 */
export function dotPane(o, { title, tip, name = null, okText = '다 됐어요', backText = '그만두기', ok, back, say = () => {} }) {
  const D = unpack(o), W = D.w, H = D.h, Z = 14, first = { g: D.g.slice(), c: [...D.c] }, undo = []; let g = D.g, C = D.c, cur = 0, tool = 'pen', dirty = 0, warn = 0, cx = W >> 1, cy = H >> 1, keys = 0
  const c = el('canvas', 'dot'), x = c.getContext('2d'); c.width = W * Z; c.height = H * Z; c.style.aspectRatio = `${W} / ${H}`; c.tabIndex = 0; c.ariaLabel = '도트 종이. 화살표로 옮기고 스페이스로 칠해요'
  const paint = () => { for (let i = 0; i < g.length; i++) { const a = i % W, b = i / W | 0; x.fillStyle = g[i] >= 0 ? C[g[i]] : (a + b) % 2 ? '#f8ecd6' : '#fff8ea'; x.fillRect(a * Z, b * Z, Z, Z) } x.fillStyle = '#3a223018'; for (let a = 1; a < W; a++) x.fillRect(a * Z, 0, 1, H * Z); for (let b = 1; b < H; b++) x.fillRect(0, b * Z, W * Z, 1); if (keys) { x.strokeStyle = '#C0332B'; x.lineWidth = 2; x.strokeRect(cx * Z + 1, cy * Z + 1, Z - 2, Z - 2) } }
  const keep = () => { undo.push({ g: g.slice(), c: [...C] }); if (undo.length > 60) undo.shift(); dirty = 1; warn = 0; msg.textContent = '' }, sync = () => { paint(); un.disabled = !undo.length; re.disabled = !dirty; go.disabled = !g.some(v => v >= 0); for (const b of pal.children) b.classList.toggle('on', +b.dataset.i === cur && tool !== 'erase'); for (const b of tools.children) b.classList.toggle('on', b.dataset.t === tool) }
  const put1 = (a, b) => { if (a < 0 || b < 0 || a >= W || b >= H) return; if (tool === 'fill') flood(g, W, H, a, b, cur); else g[b * W + a] = tool === 'erase' ? -1 : cur }
  const cell = e => { const r = c.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * W), Math.floor((e.clientY - r.top) / r.height * H)] }
  let last = null; c.onpointerdown = e => { e.preventDefault(); try { c.setPointerCapture(e.pointerId) } catch {} keys = 0; keep(); last = cell(e); put1(...last); if (tool === 'fill') last = null; sync() }
  c.onpointermove = e => { if (!last) return; const [a, b] = cell(e); let [p, q] = last; const n = Math.max(Math.abs(a - p), Math.abs(b - q)); for (let i = 1; i <= n; i++) put1(Math.round(p + (a - p) * i / n), Math.round(q + (b - q) * i / n)); last = [a, b]; if (n) paint() }
  c.onpointerup = c.onpointercancel = () => { last = null; sync() }
  c.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { cx = Math.max(0, Math.min(W - 1, cx + d[0])); cy = Math.max(0, Math.min(H - 1, cy + d[1])); keys = 1 } else if (e.key === ' ' || e.key === 'Enter') { keys = 1; keep(); put1(cx, cy) } else if (e.key === 'z' && (e.ctrlKey || e.metaKey)) back1(); else return; e.preventDefault(); sync() }
  // 색
  const pal = el('div', 'tones'), pickC = el('input'); pickC.type = 'color'; pickC.hidden = true; pickC.ariaLabel = '새 색 고르기'; pickC.onchange = () => { const v = pickC.value.toLowerCase(); let n = C.indexOf(v); if (n < 0 && C.length < MAXC) { keep(); C = [...C, v]; n = C.length - 1 } if (n >= 0) { cur = n; tool = tool === 'erase' ? 'pen' : tool } colors(); sync() }
  const colors = () => { pal.replaceChildren(...C.map((v, i) => { const b = but('', () => { cur = i; if (tool === 'erase') tool = 'pen'; sync() }); b.style.background = v; b.dataset.i = i; b.ariaLabel = '색 ' + v; return b }), ...(C.length < MAXC ? [(b => { b.ariaLabel = '새 색 더하기'; return b })(but('+', () => pickC.click(), 'plus'))] : [])) }
  // 도구
  const tools = el('div', 'seg five'); for (const [k, n] of [['pen', '붓'], ['erase', '지우개'], ['fill', '채우기']]) { const b = but(n, () => { tool = k; sync() }); b.dataset.t = k; tools.append(b) }
  const back1 = () => { const u = undo.pop(); if (!u) return; g = u.g; C = u.c; if (cur >= C.length) cur = 0; colors(); sync() }, un = but('되돌리기', back1), re = but('처음으로', () => { keep(); g = first.g.slice(); C = [...first.c]; if (cur >= C.length) cur = 0; colors(); sync(); dirty = 0; re.disabled = true })
  tools.append(un, re)
  const nm = name === null ? null : el('input'); if (nm) { nm.maxLength = 10; nm.value = name; nm.placeholder = '이름 (예: 내 머그컵)'; nm.ariaLabel = '물건 이름'; nm.oninput = () => { dirty = 1 } }
  const msg = el('p', 'err'), go = but(okText, () => { const r = pack({ w: W, h: H, g, c: C }); if (!r) return; say('win'); ok({ ...r, ...(nm ? { n: nm.value.trim() } : {}) }) }, 'main')
  colors(); sync()
  return { els: [el('h2', '', title), el('p', 'sub', tip ?? '칸을 눌러 칠해요. 끌면 이어서 칠해져요'), ...(nm ? [nm] : []), c, pal, pickC, tools, msg, go, but(backText, () => { if (guard()) return; back() })], guard }
  /** 그린 것이 있으면 닫기 전에 한 번 알려 준다. 막았으면 true */
  function guard() { if (!dirty || !undo.length || warn) return false; warn = 1; msg.textContent = '그린 것이 사라져요. 정말이면 한 번 더 눌러 주세요'; msg.scrollIntoView?.({ block: 'nearest' }); return true }
}
