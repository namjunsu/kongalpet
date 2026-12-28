// 가방 고르기: 놀이를 시작하기 전에 펫이 주워 온 물건 셋까지 고른다. 마당(yardui.js)과 장사(stallui.js)가 함께 쓴다
import { inGame, pack, SLOTS, tell } from './carry.js'
/** bag: home.js의 bagFor가 준 물건들 [{ k, n, name, src, lv, next, from }] */
export function bagOf(game, bag, { card, shut, snd, home }) {
  const KEY = 'kongal:bag:' + game, B = Object.fromEntries((bag ?? []).map(q => [q.k, q])), lv = k => B[k]?.lv ?? 0, has = inGame(game).filter(k => lv(k)), no = inGame(game).filter(k => B[k] && !lv(k))
  let L = []; try { L = JSON.parse(localStorage.getItem(KEY)) ?? [] } catch {} const now = () => pack(game, L, lv), keep = () => { L = Object.keys(now()); try { localStorage.setItem(KEY, JSON.stringify(L)) } catch {} }
  const pic = (k, h = 30) => `<img src="${B[k].src}" height="${h}" alt="">`, dots = n => `<u>${'●'.repeat(n)}${'○'.repeat(3 - n)}</u>`
  /** 시작 화면의 단추. 빈 칸이 보여서 넣고 싶어지게 */
  const button = () => { const P = Object.keys(now()), b = document.createElement('button'); b.className = 'bagb'; b.innerHTML = `<span>${P.length ? '가방' : has.length ? '가방에 넣기' : '빈 가방'}</span>${Array.from({ length: SLOTS }, (_, i) => `<i>${P[i] ? pic(P[i], 28) : ''}</i>`).join('')}`; b.onclick = () => { snd('pok'); choose() }; return b }
  function choose(top = 0) {
    const P = Object.keys(now()); card(`<h2>가방에 ${P.length} / ${SLOTS}</h2><p>${has.length ? '펫이 주워 온 물건이에요. 써도 없어지지 않고, 많이 모으면 세져요' : '펫이 물건을 주워 오면 여기에 넣을 수 있어요'}</p>`, []); const c = document.querySelector('#card'), add = (k, on) => { const q = B[k], b = document.createElement('button'); b.className = 'it bg' + (on ? ' on' : ''); b.dataset.g = k; b.innerHTML = `<span class="ic">${pic(k, 40)}</span><div>${q.name} ${q.lv ? dots(q.lv) : ''}<small>${tell(k, game, q.lv)}</small><small class="nx2">${q.lv ? q.next ? `${q.n}개 · ${q.next - q.n}개 더 모으면 세져요` : `${q.n}개 · 다 컸어요` : q.from}</small></div>`; if (!q.lv) { b.disabled = true; b.classList.add('no') } else b.onclick = () => { const y = c.scrollTop; if (on) L = P.filter(x => x !== k); else { L = [...P, k]; if (L.length > SLOTS) L.shift() } keep(); snd(on ? 'tok' : 'coin'); choose(y) }; c.append(b) }
    for (const k of has) add(k, P.includes(k)); if (no.length) { const t = document.createElement('p'); t.className = 'cut'; t.textContent = '아직 없는 것'; c.append(t); for (const k of no) add(k) }
    const d = document.createElement('button'); d.id = 'bagok'; d.className = 'main'; d.textContent = P.length ? '다 챙겼어요' : '그냥 갈래요'; d.onclick = () => { snd('win'); shut(); home() }; c.append(d); c.scrollTop = top
  }
  /** 끝 카드에 붙이는 새 물건 */
  const won = L => L.map(k => B[k]).filter(Boolean).map(q => { const up = q.next === q.n + 1 || !q.n; q.n++; if (up) q.lv++; return `<div class="nws got"><img src="${q.src}" height="40" alt=""><div><b>${q.name}${up ? q.lv > 1 ? ` ${q.lv}단계!` : '을(를) 얻었어요'.replace('을(를)', q.eul) : ' 하나 더'}</b>${q.use}</div></div>` }).join('')
  return { get now() { return now() }, button, won, names: () => Object.keys(now()).map(k => B[k].name) }
}
