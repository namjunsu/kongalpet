// 「내 펫」: 흩어져 있던 것을 한 창에 모은다. 가운데 펫, 양옆에 입은 것, 아래에 상태와 배운 것과 가방. 누르면 그 묶음 아래에 설명이 나온다. 새 능력치는 만들지 않는다
import * as E from './engine.js'; import { hourKind, sky } from './sky.js'
const el = (t, c, x = '') => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = x; return e }, esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src }), items = new Map(), size = new Map()
/** 입은 모습에서 안 입은 모습을 빼, 물건만 남긴 그림. 물건 그림을 따로 두지 않아 새 옷이 생겨도 저절로 나온다 */
export function itemPic(on, off) {
  if (items.size > 200) items.clear(); const key = on.length + on.slice(-90) + off.slice(-60); if (!items.has(key)) items.set(key, (async () => {
    const [a, b] = await Promise.all([load(on), load(off)]), w = a.naturalWidth, h = a.naturalHeight, read = i => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, Math.round((w - i.naturalWidth) / 2), h - i.naturalHeight); return g.getImageData(0, 0, w, h) }
    const A = read(a), B = read(b); const W = read(a); let x0 = w, y0 = h, x1 = -1, y1 = -1, n = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (A.data[i + 3] && (A.data[i] !== B.data[i] || A.data[i + 1] !== B.data[i + 1] || A.data[i + 2] !== B.data[i + 2] || !B.data[i + 3])) { n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } else A.data[i + 3] = 0 }
    if (x1 < 0) return null; const part = n < (x1 - x0 + 1) * (y1 - y0 + 1) * .55; if (part) { x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(w - 1, x1 + 1); y1 = Math.min(h - 1, y1 + 1) } // 조각만 남는 것(줄무늬, 볼)은 입은 자리를 통째로 보여 준다
    const c = document.createElement('canvas'); c.width = x1 - x0 + 1; c.height = y1 - y0 + 1; c.getContext('2d').putImageData(part ? W : A, -x0, -y0); return { src: c.toDataURL(), w: c.width, h: c.height }
  })()); return items.get(key)
}
/** 그림을 칸에 맞춰 정수 배로만 키운다. 도트가 뭉개지지 않는다 */
const fit = (img, w, h, W, H) => { const k = Math.max(1, Math.floor(Math.min(W / w, H / h))); img.style.width = w * k + 'px'; img.style.height = h * k + 'px' }
let pick = null
/** o: { S, looks, bare, finds, icons, whence, feel, season, go(칸, 속칸) } */
export function info(o) {
  const { S } = o, L = { ...E.LOOK0, ...S.look }, me = el('section', 'me'), tip = el('div', 'metip'), all = {}, plain = S.opt.theme > 3
  const show = k => { const d = all[k] ?? all.bond; tip.innerHTML = `<div><b>${d.t}</b><small>${d.d}</small></div>`; if (d.go) { const b = el('button', '', d.gl); b.onclick = d.go; tip.append(b) } }
  /** 설명은 누른 묶음 바로 아래로 옮긴다. 옮겨도 누른 칸은 제자리에 보이게 스크롤을 맞춘다 */
  const put = b => { const g = b.closest('.metop, .mestat, .mesk, .mebag'), m = me.closest('main'), y = b.getBoundingClientRect().top; if (tip.previousElementSibling !== g) { g.after(tip); if (m) m.scrollTop += b.getBoundingClientRect().top - y } tip.scrollIntoView({ block: 'nearest' }) }, near = b => tip.previousElementSibling === b.closest('.metop, .mestat, .mesk, .mebag')
  /** 설명이 있는 칸 하나 */
  const cell = (k, c, x, d) => { const b = el('button', c, x); all[k] = d; b.ariaLabel = d.t.replace(/<[^>]*>/g, ''); b.onclick = () => { pick = k; for (const q of me.querySelectorAll('.pick')) q.classList.remove('pick'); b.classList.add('pick'); show(k); put(b) }; b.onpointerenter = e => e.pointerType === 'mouse' && near(b) && show(k); b.onpointerleave = e => e.pointerType === 'mouse' && near(b) && show(pick); if (pick === k) b.classList.add('pick'); return b }
  const top = el('div', 'metop'), side = [el('div', 'slots'), el('div', 'slots')], face = el('div', 'mepic')
  Object.entries(E.SLOTS).forEach(([k, n], i) => { const id = k === 'suit' && L.top !== 'none' ? 'none' : L[k] ?? 'none', job = id === 'job', none = id === 'none' || job && !(k === 'suit' ? S.combo || Object.keys(S.jobs).length : Object.keys(S.jobs).length), name = none ? '' : job ? (k === 'hat' ? '재주 모자' : '재주 옷') : E.WEAR[id]?.name ?? '재주 옷'
    const b = cell('w' + k, 'slot' + (none ? ' none' : ''), none ? `<span>${n}</span>` : '', { t: none ? `${n} 자리` : esc(name), d: none ? '아직 비어 있어요' : `${n} 자리에 하고 있어요`, go: () => o.go('deco', k), gl: none ? '고르러 가기' : '바꾸기' }); side[i >> 2].append(b)
    if (!none) itemPic(...o.worn(k, id)).then(p => { if (!p) return; const im = el('img'); im.alt = ''; im.src = p.src; fit(im, p.w, p.h, 46, 36); b.prepend(im) }, () => {}) })
  const im = el('img'); im.alt = ''; im.src = o.looks; const big = z => fit(im, ...z, 190, 112); if (size.has(o.looks)) big(size.get(o.looks)); else load(o.looks).then(i => { const z = [i.naturalWidth, i.naturalHeight]; if (size.size > 40) size.clear(); size.set(o.looks, z); big(z) }, () => {}); if (!plain) face.style.backgroundImage = `url(${sky(hourKind(new Date().getHours()), o.season, 78, 64, .3)})`
  const q = E.nextMile(S); face.append(el('div', 'mename', `<b>${esc(S.name)}</b><small>${S.rare && S.stage > 1 ? `<span class="rare r${S.rare}">${E.TIER[S.rare].coat}</span> ` : ''}${S.title}</small>`), im, el('div', 'bar', `<i style="width:${q ? Math.max(4, S.days / q[0] * 100) : 100}%"></i><b>함께 ${S.days}일${q ? ` / ${q[0]}일` : ''}</b>`)); top.append(side[0], face, side[1])
  const B = E.bondLv(S), b0 = E.BOND[B], b1 = E.BOND[B + 1], N = E.NATURES[S.nature], known = S.open || S.days > 1, F = o.feel, st = el('div', 'mestat'), bar = v => `<span class="bar"><i style="width:${v}%"></i></span>`
  st.append(cell('bond', 'ms', `<span>친밀도</span>${bar(b1 ? Math.max(4, (S.bond - b0[0]) / (b1[0] - b0[0]) * 100) : 100)}<b>${b0[1]}</b>`, { t: b0[1], d: b0[2] + (b1 ? ' · 쓰다듬고 간식을 주면 더 친해져요' : '') }), cell('mood', 'ms', `<span>기분</span>${bar(S.mood)}<b>${F[0]}</b>`, { t: F[0], d: F[1] }),
    cell('nat', 'ms', `<span>성격</span><b>${known ? N.name : '???'}</b>`, { t: known ? N.name : '아직 몰라요', d: known ? N.d : '며칠 함께 지내면 알게 돼요' }), cell('fav', 'ms', `<span>최애 간식</span><b>${S.favOn ? `<img src="${o.finds[S.fav]}" alt="">${E.FINDS[S.fav][0]}` : '???'}</b>`, { t: S.favOn ? `제일 좋아하는 간식은 ${E.FINDS[S.fav][0]}` : '제일 좋아하는 간식을 아직 몰라요', d: S.favOn ? '주면 훨씬 더 친해져요' : '이것저것 줘 보면 알 수 있어요' }),
    cell('body', 'ms', `<span>몸매</span>${bar(Math.max(4, ((S.body ?? 0) + 100) / 2))}<b>${E.BODY[S.bsh | 0][0]}</b>`, { t: E.BODY[S.bsh | 0][0], d: `${E.BODY[S.bsh | 0][1]} · 오늘 간식 ${S.today.fed}번` }), cell('hab', 'ms', `<span>버릇</span><b>${E.HABIT[S.hab?.top ?? ''][0]}</b>`, { t: S.hab?.top ? `버릇: ${E.HABIT[S.hab.top][0]}` : '버릇이 아직 없어요', d: E.HABIT[S.hab?.top ?? ''][1] + (S.hab?.top ? ' · 다르게 지내면 버릇도 바뀌어요' : '') }))
  const sk = el('div', 'mesk'), J = Object.entries(S.jobs), T = Object.entries(S.traits), star = r => `<em>${'★'.repeat(r)}</em>`
  if (S.combo) sk.append(cell('combo', 'sk', `<img src="${o.looks}" alt="">`, { t: S.combo.name, d: S.combo.d }))
  for (const [A, l, t] of [[E.JOBS, J, 'j'], [E.TRAITS, T, 't']]) for (const [k, r] of l) sk.append(cell(t + k, 'sk', `<img src="${o.icons[k]}" alt="">${star(r)}`, { t: `${A[k].name} ${'★'.repeat(r)}`, d: A[k].d[r - 1] }))
  if (J.length < 2 && !S.combo) sk.append(cell('jnew', 'sk none', '<i>?</i>', { t: '빈 재주 자리', d: J.length ? '재주는 둘까지 배워요. 둘 다 배우고 함께 21일이 되면 변신해요' : '어린이가 되면 하나씩 배워요. 만난 날만큼 자라요' })); if (!T.length) sk.append(cell('tnew', 'sk none', '<i>?</i>', { t: '빈 버릇 자리', d: '함께 지내다 보면 버릇도 하나씩 생겨요' }))
  const have = Object.keys(E.FINDS).filter(k => S.finds[k]).sort((a, b) => E.FINDS[b][2] - E.FINDS[a][2] || S.finds[b] - S.finds[a]), bag = el('div', 'mebag'), n = have.length > 16 ? 15 : have.length
  for (const k of have.slice(0, n)) bag.append(cell('f' + k, `it r${E.FINDS[k][2]}`, `<img src="${o.finds[k]}" alt="">${S.finds[k] > 1 ? `<em>${S.finds[k]}</em>` : ''}`, { t: `${E.FINDS[k][0]} ${S.finds[k]}개`, d: `${E.RARE[E.FINDS[k][2]]} · ${o.whence(k)}` })); if (have.length > n) { const b = el('button', 'it more', `+${have.length - n}`); b.ariaLabel = '도감에서 모두 보기'; b.onclick = () => o.go('book'); bag.append(b) } for (let i = have.length; i < 8; i++) bag.append(el('i', 'it'))
  if (!all[pick]) pick = null; me.append(top, st, tip, el('h2', '', '배운 것'), sk, el('h2', '', `가방 <small>${have.length}가지</small>`), bag); me.querySelector('.pick')?.closest('.metop, .mesk, .mebag')?.after(tip); show(pick); return me
}
