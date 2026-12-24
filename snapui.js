// 사진으로 데려오기: 고르기 → 동그라미로 두르기 → 펫이 조각을 물어다 쌓기 → 이름 짓기. 사진은 이 화면을 닫으면 사라진다
import { fur, guess, snap } from './snap.js'; import { snapPic } from './snappic.js'; import { dotPane } from './dotui.js'; import { snapCard } from './snapcard.js'
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = x; return e }, but = (x, f, c = '') => { const b = el('button', c, x); b.onclick = f; return b }, wait = ms => new Promise(r => setTimeout(r, ms)), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
let box = null, full = null; export const snapping = () => !!box
export function snapShut() { if (box) full?.(0); box?.remove(); box = null }
const newId = () => [...crypto.getRandomValues(new Uint8Array(8))].map(v => (v % 36).toString(36)).join('')
/** 화면을 다 덮는 창을 연다. put(...): 내용 바꾸기, put.guard(f): 닫기 전에 물어볼 일 */
function open(o, label) {
  snapShut(); full = o.full; full?.(1); box = el('div', 'snapbox'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.ariaLabel = label; document.body.append(box); const me = box; let guard = null
  const shut = () => { if (!guard?.()) snapShut() }, put = (...a) => { guard = null; me.replaceChildren(but('×', shut, 'x'), ...a); me.querySelector('.x').ariaLabel = '닫기'; me.scrollTop = 0 }; put.guard = f => { guard = f }; me.onkeydown = e => { if (e.key === 'Escape') { e.stopPropagation(); shut() } }
  return { me, put }
}
/** 도트를 직접 그리거나(item 없음) 고친다. done({ id, w, p, c, n }, 새것인지) */
export function dotOpen(o) {
  const { put } = open(o, o.item ? '도트 다듬기' : '직접 그리기'), P = dotPane(o.item, { title: o.item ? '도트 다듬기' : '직접 그리기', name: o.item?.n ?? '', okText: o.item ? '다 됐어요' : o.phone ? '데려오기' : '바탕화면에 놓기', say: o.say, back: snapShut, ok: r => { snapShut(); o.done({ ...r, id: o.item?.id ?? newId(), n: r.n || o.item?.n || '내 그림' }, !o.item) } })
  put(...P.els); put.guard(P.guard)
}
/** kind: 'thing' 물건, 'fur' 털색 · phone · who: 펫 이름 · walk(n): 펫 그림(걷는 발) · see(fur, mark): 털을 입힌 펫 그림 · marks: 무늬 이름 · say: 소리 · send(사진, 알림): 보내는 단추들 · done(답) */
export function snapOpen(o) {
  const { me, put } = open(o, o.kind === 'fur' ? '사진으로 털색 입히기' : '사진으로 물건 데려오기')
  let I = null, W = 0, H = 0, at = { x: .5, y: .5, rx: .34, ry: .38 }, got = null, size = 24, nm = ''
  /** 자랑 카드: 사진과 도트를 나란히. 만들고 보여 주기만 한다 */
  async function card(pic, name, back) { put(el('h2', '', '자랑 카드'), el('p', 'sub', '만드는 중이에요')); let s; try { const t = o.kind === 'fur'; s = await snapCard({ I, at, pic, name, title: t ? '우리 아이를 닮았어요' : '사진이 도트가 됐어요', sub: t ? `${o.who}에게 털색을 물려줬어요` : `${o.who} 곁에 놓을 보물이에요` }) } catch (e) { console.error('카드', e) } if (me !== box) return; if (!s) return put(el('h2', '', '자랑 카드'), el('p', 'err', '카드를 만들지 못했어요'), but('돌아가기', back, 'main'))
    s.f = new File([s.b], '콩알펫 자랑 카드.png', { type: 'image/png' }); const im = el('img', 'photo'), msg = el('p', 'sub', '카드는 따로 저장되지 않아요. 지금 보내거나 저장해 주세요'); im.src = s.u; im.alt = '자랑 카드'; put(el('h2', '', '자랑 카드'), im, msg, ...(o.send?.(s, t => { msg.textContent = t }) ?? []), but('돌아가기', back)) }
  const load = async f => { if (!f) return; try { const b = await createImageBitmap(f), s = Math.min(1, 480 / Math.max(b.width, b.height)); W = Math.max(8, Math.round(b.width * s)); H = Math.max(8, Math.round(b.height * s)); const c = el('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.drawImage(b, 0, 0, W, H); b.close?.(); I = g.getImageData(0, 0, W, H); at = guess(I.data, W, H); if (me.isConnected) pick() } catch { if (me.isConnected) first('이 사진은 열 수 없어요. 다른 사진을 골라 주세요') } }
  const file = cam => { const i = el('input'); i.type = 'file'; i.accept = 'image/*'; if (cam) i.capture = 'environment'; i.onchange = () => load(i.files[0]); i.click() }
  function first(err = '') { const t = o.kind === 'fur'; put(el('h2', '', t ? '우리 아이 털색 입히기' : '내 물건 데려오기'), el('p', '', t ? `키우는 아이 사진을 고르면 털색과 무늬를 ${o.who}에게 입혀요` : `아끼는 컵이나 인형을 찍으면 도트가 돼서 ${o.who} 곁에 놓여요`), ...(err ? [el('p', 'err', err)] : []), el('ul', 'tips', t ? '<li>몸이 잘 보이는 밝은 사진이 좋아요</li><li>한 마리만 나온 사진이 좋아요</li>' : '<li>배경이 단순하면 예쁘게 나와요</li><li>물건 하나만 크게 찍어 주세요</li><li>사람 얼굴과 만화 캐릭터는 찍지 말아 주세요</li>'), ...(o.phone ? [but('사진 찍기', () => file(1), 'main'), but('앨범에서 고르기', () => file(0))] : [but('사진 고르기', () => file(0), 'main')]), el('p', 'sub', '사진은 이 기기 밖으로 나가지 않고, 저장하지도 않아요')); me.querySelector('.main').focus() }
  function pick() {
    const c = el('canvas', 'shot'), g = c.getContext('2d'), v = el('div', 'peek'), im = el('img'), tip = el('span', '', ''); c.width = W; c.height = H; c.tabIndex = 0; c.ariaLabel = '두른 동그라미. 화살표로 옮기고 더하기와 빼기로 크기를 바꿔요'; v.append(im, tip); const src = el('canvas'); src.width = W; src.height = H; src.getContext('2d').putImageData(I, 0, 0)
    const ring = () => { g.drawImage(src, 0, 0); g.save(); g.fillStyle = '#1a101cb0'; g.beginPath(); g.rect(0, 0, W, H); g.ellipse(at.x * W, at.y * H, at.rx * W, at.ry * H, 0, 0, 7); g.fill('evenodd'); g.lineWidth = Math.max(2, W / 130); g.strokeStyle = '#FFC93C'; g.setLineDash([W / 40, W / 60]); g.beginPath(); g.ellipse(at.x * W, at.y * H, at.rx * W, at.ry * H, 0, 0, 7); g.stroke(); g.setLineDash([]); const s = W / 26; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.fillStyle = '#3a2230'; g.fillRect((at.x + a * at.rx) * W - s / 2 - 2, (at.y + b * at.ry) * H - s / 2 - 2, s + 4, s + 4); g.fillStyle = '#FFC93C'; g.fillRect((at.x + a * at.rx) * W - s / 2, (at.y + b * at.ry) * H - s / 2, s, s) } g.restore() }
    const go = but(o.kind === 'fur' ? '입혀 보기' : '이대로 만들기', () => o.kind === 'fur' ? coat() : make(), 'main'), look = () => { got = o.kind === 'fur' ? fur(I.data, W, H, at) : snap(I.data, W, H, at, size); im.hidden = !got; if (got) im.src = o.kind === 'fur' ? o.see(got, got.mark) : snapPic(got); go.disabled = !got; tip.textContent = got ? '이렇게 나와요' : '여기서는 못 찾았어요. 동그라미를 옮겨 보세요' }
    let mode = null; const P = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height] }, fit = () => { at.rx = Math.max(.07, Math.min(.5, at.rx)); at.ry = Math.max(.07, Math.min(.5, at.ry)); at.x = Math.max(.04, Math.min(.96, at.x)); at.y = Math.max(.04, Math.min(.96, at.y)) }
    c.onpointerdown = e => { e.preventDefault(); c.focus(); c.setPointerCapture(e.pointerId); const [x, y] = P(e), r = c.getBoundingClientRect(), hit = [['r', 1, 0], ['l', -1, 0], ['b', 0, 1], ['t', 0, -1]].map(([k, a, b]) => [k, Math.hypot((x - at.x - a * at.rx) * r.width, (y - at.y - b * at.ry) * r.height)]).sort((a, b) => a[1] - b[1])[0]; const inside = Math.hypot((x - at.x) / at.rx, (y - at.y) / at.ry) < 1; mode = hit[1] < 30 ? { k: hit[0] } : inside ? { k: 'm', x: x - at.x, y: y - at.y } : { k: 'n', x, y } }
    c.onpointermove = e => { if (!mode) return; const [x, y] = P(e); if (mode.k === 'm') { at.x = x - mode.x; at.y = y - mode.y } else if (mode.k === 'n') { if (Math.hypot(x - mode.x, y - mode.y) < .06) return; at = { x: (x + mode.x) / 2, y: (y + mode.y) / 2, rx: Math.abs(x - mode.x) / 2, ry: Math.abs(y - mode.y) / 2 } } else { const h = mode.k === 'l' || mode.k === 'r', a = h ? 'x' : 'y', q = h ? 'rx' : 'ry', s = mode.k === 'r' || mode.k === 'b' ? 1 : -1, far = at[a] - s * at[q], v = h ? x : y; at[q] = Math.max(.07, s * (v - far) / 2); at[a] = far + s * at[q] } fit(); ring() }
    c.onpointerup = c.onpointercancel = () => { if (mode) { mode = null; look() } }; c.onkeydown = e => { const d = { ArrowLeft: ['x', -.02], ArrowRight: ['x', .02], ArrowUp: ['y', -.02], ArrowDown: ['y', .02] }[e.key]; if (d) at[d[0]] += d[1]; else if (e.key === '+' || e.key === '=') { at.rx *= 1.08; at.ry *= 1.08 } else if (e.key === '-') { at.rx /= 1.08; at.ry /= 1.08 } else return; e.preventDefault(); fit(); ring(); look() }
    const sz = el('div', 'seg'); if (o.kind !== 'fur') for (const [n, s] of [['작게', 18], ['보통', 24], ['크게', 30]]) { const b = but(n, () => { size = s; for (const q of sz.children) q.className = q === b ? 'on' : ''; look() }, s === size ? 'on' : ''); sz.append(b) }
    put(el('h2', '', o.kind === 'fur' ? '우리 아이를 둘러 주세요' : '물건을 둘러 주세요'), el('p', 'sub', '동그라미를 끌어 옮기고, 네모 손잡이로 크기를 맞춰요'), c, v, ...(o.kind !== 'fur' ? [sz] : []), go, but('다른 사진 고르기', () => first())); ring(); look()
  }
  /** 만드는 장면. 조각이 와르르 흩어지고, 펫이 물어다 아래 줄부터 쌓는다. 누르면 건너뛴다 */
  async function make() {
    const r = got, h = r.p.length / r.w, cw = 60, ch = 56, c = el('canvas', 'build'), g = c.getContext('2d'), t = el('p', '', `${o.who} 조각을 쌓고 있어요`), bar = el('div', 'bar', '<i></i>'), skip = but('건너뛰기', () => { off = 1 }); let off = calm() ? 1 : 0; c.width = cw; c.height = ch; put(el('h2', '', '만드는 중'), c, bar, t, skip); c.onclick = () => { off = 1 }
    const X = (cw - r.w) / 2 + 6 | 0, Y = ch - 5 - h, B = [...r.p].map((q, i) => q === '.' ? null : { c: r.c[parseInt(q, 36)], x: X + i % r.w, y: Y + (i / r.w | 0), a: X + i % r.w + (Math.random() - .5) * 46, b: ch - 5 - Math.random() * 3, u: 6 + Math.random() * 26, d: Math.random() }).filter(Boolean).sort((a, b) => b.y - a.y || a.d - b.d), imgs = await Promise.all([0, 1, 2, 'happy'].map(n => new Promise(z => { const i = new Image; i.onload = i.onerror = () => z(i); i.src = o.walk(n) })))
    const T0 = performance.now(), FALL = 700, STACK = 3800; let beep = 0
    for (;;) { const e = performance.now() - T0, k = off ? 1 : Math.max(0, Math.min(1, (e - FALL) / STACK)); if (!me.isConnected || me !== box) return
      g.clearRect(0, 0, cw, ch); g.fillStyle = '#ffe9a0'; g.fillRect(X - 5, ch - 5, r.w + 10, 1); g.fillStyle = '#8a6a4a'; g.fillRect(X - 6, ch - 4, r.w + 12, 3); g.fillStyle = '#3a2230'; g.fillRect(X - 6, ch - 1, r.w + 12, 1)
      const n = k * B.length; B.forEach((p, i) => { const s = Math.max(0, Math.min(1, (n - i) / 14)); let x, y; if (e < FALL && !off) { const q = e / FALL; x = p.x + (p.a - p.x) * q; y = p.y + (p.b - p.y) * q * q - Math.sin(q * 3.14) * p.u } else { x = p.a + (p.x - p.a) * s; y = p.b + (p.y - p.b) * s - Math.sin(s * 3.14) * 7 } if (off) { x = p.x; y = p.y } g.fillStyle = p.c; g.fillRect(Math.round(x), Math.round(y), 1, 1) })
      const row = B[Math.min(B.length - 1, n | 0)], lap = Math.sin(e / 330), px = k < 1 ? Math.round(X - 20 + lap * 5) : X - 20, im = imgs[k >= 1 ? 3 : (e / 130 | 0) % 2 + 1]; if (im.width) { const y = ch - 5 - im.height + 1 - (k < 1 && lap > .8 ? 2 : 0); g.save(); if (lap < 0 && k < 1) { g.translate(px * 2 + im.width, 0); g.scale(-1, 1) } g.drawImage(im, px, y); g.restore() } if (k < 1 && lap > 0) { g.fillStyle = row.c; g.fillRect(px + 19, ch - 14, 3, 3) }
      bar.firstChild.style.width = k * 100 + '%'; if ((k * 12 | 0) > beep) { beep = k * 12 | 0; o.say('tick') } if (k >= 1) break; await new Promise(q => requestAnimationFrame(q)) }
    o.say('win'); c.classList.add('done'); await wait(calm() ? 0 : 500); if (me === box) named()
  }
  function named(again) {
    const i = el('input'); i.maxLength = 10; i.value = nm; i.placeholder = '이름 (예: 내 머그컵)'; i.ariaLabel = '물건 이름'; i.oninput = () => { nm = i.value }; const im = el('img', 'big'); im.src = snapPic(got); const ok = but(o.phone ? '데려오기' : '바탕화면에 놓기', () => { snapShut(); o.done({ ...got, id: newId(), n: i.value.trim() || '내 물건' }) }, 'main'); i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) ok.click() }
    const two = el('div', 'duo'); two.append(but('도트 다듬기', tidy), but('자랑 카드', () => card(snapPic(got), i.value.trim() || '내 물건', () => named(1))))
    put(el('h2', '', again ? '이렇게 됐어요' : '짜잔! 완성이에요'), im, i, ok, two, but('다시 두르기', pick)); if (!o.phone && !again) i.focus()
  }
  /** 지저분한 곳을 지우고 모자란 곳을 채운다 */
  function tidy() { const P = dotPane(got, { title: '도트 다듬기', tip: '지저분한 곳은 지우개로 지우고, 모자란 곳은 붓으로 채워요', say: o.say, back: () => named(1), ok: r => { got = r; named(1) } }); put(...P.els); put.guard(P.guard) }
  function coat() {
    const f = { ...got }, im = el('img', 'big'); let m = got.mark; const see = () => { im.src = o.see(f, m); for (const b of seg.children) b.className = +b.dataset.m === m ? 'on' : '' }, seg = el('div', 'seg wrap'); for (const n of [0, 7, 8, 5, 1, 2, 3, 4]) { const b = but(o.marks[n], () => { m = n; see() }); b.dataset.m = n; seg.append(b) }
    put(el('h2', '', '이런 모습이에요'), im, el('p', 'sub', '무늬가 다르면 가장 비슷한 것을 골라 주세요. 색은 나중에 하나씩 고칠 수 있어요'), seg, but('이 모습으로 할래요', () => { snapShut(); o.done(f, m) }, 'main'), but('자랑 카드 만들기', () => { got = { ...got, mark: m }; card(o.see(f, m), o.who, coat) }), but('다시 두르기', pick)); see()
  }
  first(); return me
}
/** 털색 자세히 고르기에서 보여 주는 색. 진짜 털에 흔한 색 */
export const TONES = ['#f6f3ee', '#f3dfbc', '#e8c48c', '#d9a05a', '#c47a35', '#8f5530', '#5f4030', '#b9bcc6', '#83889a', '#4c484c', '#2f2b33', '#efb7c0'], IRIS = ['#2b1c2c', '#6b4526', '#b87b1e', '#e0b32e', '#5f9a4a', '#4a90c4', '#8fd0e8', '#ffe48a']
