// 폰의 「PC로 던지기」 화면. 고른 것을 손가락으로 위로 휙 던진다. 공은 펫이 받아쳐서 돌아온다
import * as E from './engine.js'; import { finds, minis, props } from './art.js'
const el = (t, c = '', x = '') => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = x; return e }, esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)
const QUICK = ['오늘도 힘내!', '물 한 잔 마셔', '곧 갈게']
let kind = '', food = '', root = null, U = null, S = null, api = null, snd = () => {}, drag = null, sent = 0, fly = 0, flyT = 0, rally = 0, msg = '', msgT = 0
const now = () => performance.now(), foods = () => E.FOOD.filter(k => S.finds[k] > 1).sort((a, b) => (b === S.fav && S.favOn) - (a === S.fav && S.favOn) || S.finds[b] - S.finds[a]).slice(0, 6), left = () => E.FULL(S) - S.today.fed
/** 던지거나 쓰는 동안에는 화면을 다시 그리지 않는다(글자판이 닫히고 손에서 놓친다) */
export const tossBusy = () => !!root?.isConnected && (!!drag || !!fly || document.activeElement === U?.inp)
const why = () => S.pold ? 'PC의 콩알펫을 업데이트하면 던질 수 있어요' : S.visit?.st === 'on' ? '친구 집에 놀러 가 있어요. 돌아오면 던질 수 있어요' : S.hide ? '지금은 쉬고 있어요' : S.focus && kind !== 'note' ? '집중하는 중이에요. 쪽지는 조용히 놓고 올 수 있어요' : kind === 'ball' ? S.pcon ? '' : '공은 PC가 켜져 있을 때 던질 수 있어요' : kind === 'snack' ? left() <= 0 ? '오늘은 배불러요. 내일 또 던져 주세요' : !foods().length ? '던질 간식이 없어요. 두 개째 찾으면 하나를 줄 수 있어요' : '' : E.tosNew(S).length >= E.TOSS.wait ? `아직 안 읽은 쪽지가 ${E.TOSS.wait}장이에요. 읽으면 또 던질 수 있어요` : ''
const ready = () => !why() && !fly && (kind !== 'note' || !!E.tossText(U.inp.value)), tell = (t, ms = 2600) => { msg = t; msgT = now() + ms; line(); setTimeout(line, ms + 30) }
function line() { if (!U) return; const n = E.tosNew(S), w = why(); U.say.textContent = w || (now() < msgT ? msg : kind === 'note' && !E.tossText(U.inp.value) && !fly ? '할 말을 고르거나 적어 주세요' : fly ? '' : '위로 휙 던져요'); U.hand.classList.toggle('off', !ready() && !fly); U.up.style.visibility = ready() && !drag ? '' : 'hidden'; U.obj.style.visibility = fly === 2 || !fly && !ready() ? 'hidden' : ''; U.st.textContent = S.tq && kind !== 'ball' ? S.pcon && !S.pcno ? '날아가는 중이에요' : 'PC가 꺼져 있나 봐요. PC를 켜면 떨어져요' : kind !== 'ball' && now() < sent ? 'PC에 도착했어요!' : kind === 'note' && n.length ? `아직 안 읽은 쪽지 ${n.length}장` : kind === 'note' && S.tos?.at(-1)?.r ? `「${S.tos.at(-1).t}」 읽었어요` : kind === 'ball' && rally ? `${rally}번 주고받았어요` : kind === 'snack' && left() > 0 ? `오늘 ${left()}번 남았어요` : '' }
function put(x = 0, y = 0, r = 0, ms = 0) { const s = U.obj.style; s.transition = ms ? `transform ${ms}ms steps(${Math.max(4, ms / 40 | 0)})` : 'none'; s.transform = `translate(${x}px,${y}px) rotate(${Math.round(r / 45) * 45}deg)` }
function home() { fly = 0; clearTimeout(flyT); put(); line() }
function go(x, p, dx) {
  const v = kind === 'snack' ? food : kind === 'note' ? E.tossText(U.inp.value) : '', h = U.hand.getBoundingClientRect().top + 90, k = kind; fly = 1; put(dx, -h, 360, 240); snd('pok'); U.up.style.visibility = 'hidden'
  setTimeout(() => { fly = 2; line(); api.cmd('toss', k, v, x, p, Math.random()); if (k === 'note') U.inp.value = ''; clearTimeout(flyT); flyT = setTimeout(() => { if (k === 'ball') tell('공이 굴러가 버렸어요. 새 공이에요'); home(); fill() }, k === 'ball' ? 14e3 : 1100); }, 230)
}
/** 던지거나 쓰는 동안에도 PC에 닿았는지는 바로 보여 준다 */
export function tossSee(s) { if (!root?.isConnected || !s) return; if (S?.tq && !s.tq) { sent = now() + 4000; setTimeout(line, 4050) } S = s; line() }
/** 펫이 공을 받아쳤다 */
export function tossBack() { if (fly !== 2 || kind !== 'ball' || !root?.isConnected) return; clearTimeout(flyT); rally++; fly = 1; put(0, -U.hand.getBoundingClientRect().top - 20, 0); line(); U.obj.style.visibility = ''; void U.obj.offsetWidth; put(0, 0, 360, 320); setTimeout(() => { snd('pok'); home(); tell(rally % 5 ? '다시 휙!' : `와, ${rally}번째예요!`, 1800) }, 330) }
function hold(e) {
  e.addEventListener('pointerdown', q => { if (q.button || !ready() || drag) return; e.setPointerCapture(q.pointerId); document.activeElement?.blur?.(); drag = { x: q.clientX, y: q.clientY, L: [[q.clientX, q.clientY, now()]], d: 0 }; line() })
  e.addEventListener('pointermove', q => { if (!drag) return; const dx = q.clientX - drag.x, dy = q.clientY - drag.y; drag.d = Math.max(drag.d, Math.hypot(dx, dy)); drag.L.push([q.clientX, q.clientY, now()]); drag.L = drag.L.filter(l => now() - l[2] < 110); put(dx, Math.min(dy, 30)) })
  const up = q => { if (!drag) return; const g = drag, a = g.L[0], dt = Math.max(16, now() - a[2]), vx = (q.clientX - a[0]) / dt, vy = (q.clientY - a[1]) / dt, dx = q.clientX - g.x; drag = null; if (q.type === 'pointercancel') return home(); if (g.d < 8) return go(.5, .5, 0); if (vy > -.35) { put(0, 0, 0, 160); line(); return tell('조금 더 세게 휙!') } go(Math.max(0, Math.min(1, .5 + vx / -vy * .6)), Math.max(.05, Math.min(1, (-vy - .3) / 2.6)), dx + vx * 90) }
  e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up)
  e.addEventListener('keydown', q => { if ((q.key === 'Enter' || q.key === ' ') && ready()) { q.preventDefault(); go(.5, .5, 0) } })
}
/** 고른 것에 맞춰 채운다 */
function fill() {
  if (!U) return; const F = foods(); if (!F.includes(food)) food = F[0] ?? ''
  U.kinds.replaceChildren(...[['ball', props.ball, '공'], ['snack', finds[food || 'rice'], '간식'], ['note', minis.letter, '쪽지']].map(([k, p, t]) => { const b = el('button', kind === k ? 'on' : '', `<img src="${p}" alt="">${t}`); b.onclick = () => { if (fly || kind === k) return; kind = k; msgT = 0; fill() }; return b }))
  U.pick.replaceChildren(...(kind === 'snack' ? F.map(k => { const b = el('button', food === k ? 'on' : '', `<img src="${finds[k]}" alt="${esc(E.FINDS[k][0])}"><em>${S.finds[k] - 1}</em>`); b.onclick = () => { if (fly) return; food = k; fill() }; return b }) : kind === 'note' ? QUICK.map(t => { const b = el('button', 'tword', esc(t)); b.onclick = () => { if (fly) return; U.inp.value = t; msgT = 0; line() }; return b }) : [])); U.pick.hidden = !U.pick.children.length
  U.inp.hidden = kind !== 'note'; U.obj.src = kind === 'ball' ? props.ball : kind === 'note' ? minis.letter : finds[food || 'rice']; line()
}
export function tossUI(s, a, sound) {
  if (S && root?.isConnected) tossSee(s); S = s; api = a; snd = sound; if (!kind || kind === 'ball' && !S.pcon && !fly) kind = S.pcon ? 'ball' : 'note'
  if (!root) {
    root = el('div', 'toss'); U = { kinds: el('div', 'tkind'), inp: el('input'), pick: el('div', 'tpick'), hand: el('div', 'thand'), say: el('p', 'tsay'), up: el('i', 'tup'), obj: el('img', 'tobj'), st: el('p', 'tst') }; Object.assign(U.inp, { maxLength: E.TOSS.len, placeholder: 'PC 앞에 있을 나에게', enterKeyHint: 'done', autocomplete: 'off' }); U.inp.setAttribute('aria-label', '쪽지에 적을 말'); U.inp.oninput = () => { msgT = 0; line() }; U.inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) U.inp.blur() }
    U.obj.alt = ''; U.obj.draggable = false; U.hand.tabIndex = 0; U.hand.setAttribute('role', 'button'); U.hand.setAttribute('aria-label', '던지기'); U.hand.append(U.say, U.up, U.obj); hold(U.hand); root.append(U.kinds, U.inp, U.pick, U.hand, U.st)
  }
  if (!fly && !drag) { rally = root.isConnected ? rally : 0; put() } fill(); return root
}
