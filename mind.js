// 펫의 기억과 생각. 콩알펫 안에서 겪은 일만 기억하고, 기억에 있는 일만 말한다. 무엇을 쓰고 보는지는 모른다
const KINDS = ['pet', 'feed', 'foc'], SAID = [...KINDS, 'late', 'yfoc', 'dish', 'sky', 'pick', 'clear', 'pal', 'lots', 'hoard', 'bag', 'lunch', 'wide', 'palask', 'night'], WET = ['rain', 'storm', 'snow'], H1 = 36e5, D1 = 24 * H1, KEEP = .93, SURE = 2.6 // 같은 때 나흘쯤 이어지면 버릇으로 안다
const p2 = n => String(n).padStart(2, '0'), dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` }, gap = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / D1)
/** 있는 것만 적는다. 펫이 예순 마리여도 저장이 커지지 않게. h[무엇][시각] = 며칠이나 */
export const newMind = () => ({ h: {}, on: {}, ate: {}, said: {} }), hours = (m, k) => m.h[k] ?? {}
/** 날이 바뀌면 옛 버릇은 조금씩 흐려진다 */
function turn(m, now) { const d = dayOf(now); if (m.d === d) return; if (m.d) { m.yd = m.d; m.yf = m.foc ?? 0; for (const k in m.h) m.h[k] = Object.fromEntries(Object.entries(m.h[k]).map(([i, v]) => [i, Math.round(v * KEEP * 100) / 100]).filter(q => q[1] >= .3)) } m.d = d; m.foc = 0 }
/** 사용자가 해 준 일을 기억한다 */
export function learn(s, n, a, now, ev) {
  const k = n === 'stroke' ? 'pet' : n === 'feed' && ev.some(e => e.k === 'eat') ? 'feed' : n === 'focus' && a[0] > 0 && s.focus > now ? 'foc' : null; if (!k) return; const m = s.mind, h = new Date(now).getHours(), key = dayOf(now) + '-' + h; turn(m, now)
  if (m.on[k] !== key) { m.on[k] = key; (m.h[k] ??= {})[h] = Math.min(99, Math.round((hours(m, k)[h] ?? 0) * 100 + 100) / 100) } if (k === 'foc') m.foc = (m.foc ?? 0) + 1; if (k === 'feed') { m.ate[a[0]] = Math.min(9999, (m.ate[a[0]] ?? 0) + 1); const l = Object.entries(m.ate); if (l.length > 24) delete m.ate[l.filter(q => q[0] !== a[0]).sort((x, y) => x[1] - y[1])[0][0]] }
  if (h >= 23 || h < 4) { const d = dayOf(now - 5 * H1); m.late = d }
}
/** 사는 땅: 화면의 크기와 개수만 안다. w·h 크기, n 개수, st 끝에서 끝까지 몇 걸음, go 옆 화면에도 가나. 화면에 무엇이 있는지는 보지 않는다 */
const vast = l => l.w >= 2400 || l.w / l.h >= 2.2, snug = l => l.w < 1500
export function land(s, q, now) {
  const m = s.mind, o = m.land; if (!q) return null; if (!o) return { free: true, t: q.n > 1 ? q.go ? `화면이 ${q.n}개나 있네요! 옆 동네까지 산책할 수 있어서 좋아요` : '옆에 화면이 하나 더 있는 것 같아요. 거기는 어떤 곳이에요?' : vast(q) ? q.st ? `끝에서 끝까지 세어 보니 ${q.st}걸음이에요. 여기 정말 넓어요!` : '여기 정말 넓어요! 산책할 맛이 나요' : snug(q) ? '여기는 아담해서 좋아요. 어디 있어도 금방 갈 수 있어요' : '' }
  const free = now - (m.said.wide ?? 0) > 4 * D1; if (q.n > o.n) return { free, t: `지난번에는 화면이 ${o.n}개였는데 여기는 ${q.n}개네요! ${q.go ? '산책길이 늘었어요' : '구경할 게 많겠어요'}` }; if (q.n < o.n) return { free, t: `지난번에는 화면이 ${o.n}개였는데 여기는 ${q.n}개네요. 여기도 좋아요` }
  return q.w >= o.w * 1.25 ? { free, t: '지난번보다 넓은 데네요! 다리가 바빠지겠어요' } : q.w <= o.w * .8 ? { free, t: '지난번보다 아담한 데네요. 더 가까이 있을 수 있어요' } : null
}
const plot = v => { const n = (x, a, b) => Number.isInteger(x) && x >= a && x <= b; return v && n(v.w, 200, 20000) && n(v.h, 200, 20000) && n(v.n, 1, 12) ? { w: v.w, h: v.h, n: v.n } : null }
export { dayOf }
/** 화면에서 생각을 말했거나 비·눈을 봤다 */
export function thought(s, k, v, now) { const m = s.mind; if (k === 'wet') { const d = dayOf(now); if (WET.includes(v) && m.wet?.d !== d) { if (m.wet) m.wet1 = m.wet; m.wet = { d, k: v } } } else if (k === 'land') { const q = plot(v); if (q) m.land = q } else if (SAID.includes(k)) m.said[k] = now; return [] }
export const clock = h => h === 0 ? '밤 12시' : h < 6 ? `새벽 ${h}시` : h < 12 ? `아침 ${h}시` : h === 12 ? '낮 12시' : h < 18 ? `오후 ${h - 12}시` : h < 21 ? `저녁 ${h - 12}시` : `밤 ${h - 12}시`
const top = m => { const l = Object.entries(m.ate).sort((a, b) => b[1] - a[1]); return l[0] && l[0][1] >= 5 && l[0][1] >= (l[1]?.[1] ?? 0) + 2 ? l[0] : null }, sky = k => k === 'snow' ? '눈이' : '비가'
/** 지금 떠오르는 생각 하나. k: 까닭, act: 하려는 일, t: 말. 떠오르는 것이 없으면 null. name(id): 음식 이름 */
/** 어젯밤 수비대 「오늘 밤」 이야기. 기록(m.tdn)에 있는 일만 말한다: 이겼는지, 몇 물결, 가장 열심히 막은 친구, 들고 간 물건. 이긴 날과 진 날의 말이 다르고, 날마다 그 가운데 하나다 */
export function nightTalk(q, d, pal = () => '', thing = () => '') {
  if (!q || gap(q.d, d) !== 1) return ''; const p = q.top ? pal(q.top) : '', it = q.it ? thing(q.it) : '', by = q.it ? thing(q.it, '으로', '로') : '', L = q.won
    ? ['어젯밤엔 열두 물결을 다 막았어요. 아직도 어깨가 으쓱해요', '어젯밤 집은 무사해요. 오늘 밤도 같이 지켜요', p && `어젯밤엔 ${p} 제일 열심히 막아 줬어요. 덕분에 이겼어요`, it && `어제 들고 간 ${it} 기억해요? 그 덕에 이긴 것 같아요`, p && it && `어젯밤엔 ${p} 잘 막고, 제가 주워 온 ${it} 잘 썼어요. 좋은 밤이었어요`]
    : [`어젯밤엔 ${q.w}물결까지 막았어요. 졌어도 잃은 건 없어요`, q.w > 10 ? '어젯밤엔 마지막 물결에서 아깝게 졌어요. 한 뼘 남았었는데' : '어젯밤 손님들 참 끈질겼어요. 오늘 밤에 다시 해 봐요', p && `어젯밤엔 ${p} 끝까지 버텨 줬어요. 오늘은 제가 더 힘낼게요`, by && `어제 들고 간 ${by}는 조금 모자랐나 봐요. 오늘은 다른 걸 주워 올게요`, p && `어젯밤엔 ${q.w}물결까지 갔어요. ${p} 제일 애썼어요`]
  const T = L.filter(Boolean); let h = 7; for (const c of d) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return T[h % T.length]
}
export function think(s, now, { wx = null, name = k => k, rest = 24e5, hoard = null, bag = null, here = null, pal, thing } = {}) {
  const m = s.mind, h = new Date(now).getHours(), d = dayOf(now), ago = k => now - (m.said[k] ?? 0), last = Math.max(0, ...Object.values(m.said)); if (now - last < rest && now >= last) return null
  const free = (k, t = 20 * H1) => ago(k) > t, sure = k => hours(m, k)[h] >= SURE && m.on[k] !== `${d}-${h}` && free(k), L = []
  const nt = free('night') ? nightTalk(m.tdn, d, pal, thing) : ''; if (nt) L.push({ k: 'night', act: 'look', t: nt })
  if (sure('pet')) L.push({ k: 'pet', act: 'wait', t: `${clock(h)}쯤이면 쓰다듬어 주곤 했잖아요. 그래서 먼저 와 있었어요` })
  if (sure('feed')) L.push({ k: 'feed', act: 'wait', t: `요즘 ${clock(h)}쯤 간식을 줬어요. 제 배가 시간을 외웠나 봐요` })
  if (sure('foc') && !s.focus) L.push({ k: 'foc', act: 'sit', t: '이맘때 자주 집중했죠? 방해 안 되게 옆에 앉아 있을게요' })
  if (WET.includes(wx) && m.wet?.d === d && m.wet1 && free('sky')) { const n = gap(m.wet1.d, d); if (n > 0 && n <= 14) L.push({ k: 'sky', act: 'look', t: `${n === 1 ? '어제' : n + '일 전에'}도 ${sky(m.wet1.k)} 왔죠. 기억나서 우산을 챙겨 뒀어요` }) }
  if ((h >= 23 || h < 4) && m.late && gap(m.late, dayOf(now - 5 * H1)) === 1 && free('late')) L.push({ k: 'late', act: 'sit', t: '어제도 늦게까지 같이 있었죠. 오늘은 조금만 일찍 쉬어요' })
  const y = m.d === d ? [m.yd, m.yf, m.foc] : [m.d, m.foc, 0]; if (h >= 9 && h < 18 && y[0] && gap(y[0], d) === 1 && y[1] > 0 && !y[2] && free('yfoc')) L.push({ k: 'yfoc', act: 'sit', t: `어제는 ${y[1]}번 같이 집중했어요. 오늘도 필요하면 불러 주세요` })
  const g = land(s, here, now); if (g?.t && g.free) L.push({ k: 'wide', act: 'look', t: g.t })
  const f = top(m); if (f && free('dish', 7 * D1)) L.push({ k: 'dish', act: 'look', t: `세어 봤는데요, ${name(f[0])} ${f[1]}번 먹었어요. 이제 냄새만 맡아도 알아요` })
  if (wx === 'sun' && m.wet && gap(m.wet.d, d) === 1 && h >= 7 && h < 18 && free('clear')) L.push({ k: 'clear', act: 'look', t: `어제는 ${sky(m.wet.k)} 왔는데 오늘은 맑아요. 창문 열기 좋은 날이에요` })
  if (s.today.pet >= 20 && dayOf(s.petAt) === d && free('lots')) L.push({ k: 'lots', act: 'wait', t: `오늘 벌써 ${s.today.pet}번이나 쓰다듬어 줬어요. 세고 있었거든요` })
  const p = s.pals.filter(q => q.who && q.seen > 0 && now - q.seen > 3 * D1 && now - q.seen < 60 * D1).sort((a, b) => b.seen - a.seen)[0]; if (p && free('pal', 3 * D1)) L.push({ k: 'pal', act: 'look', t: `${p.name}네 소식을 들은 지 ${Math.floor((now - p.seen) / D1)}일 됐어요. 잘 지내고 있겠죠?` })
  if (bag && !s.today.fed && h >= 15 && h < 20 && free('bag', 2 * D1)) L.push({ k: 'bag', act: 'look', t: `가방에 ${bag[0]} ${bag[1]}개 있는 거 알아요. 그냥 안다고요` })
  if (hoard && free('hoard', 7 * D1)) L.push({ k: 'hoard', act: 'sit', t: `${hoard[0]} 벌써 ${hoard[1]}개나 모았어요. 어디에 쓸지 생각하는 중이에요` })
  return L[0] ?? null
}
/** 오늘 점심. 까닭이 있으면 그걸로, 사흘 안에 먹은 것은 피한다. 먹을 때가 아니거나 이미 먹었으면 null */
export function lunch(s, now, { wx = null, season = '', all = [] } = {}) {
  const m = s.mind, t = new Date(now), d = dayOf(now), old = m.lun ?? [], ate = old.filter(q => gap(q.d, d) <= 3).map(q => q.id); if (t.getHours() !== 12 || old.some(q => q.d === d)) return null
  const W = [WET.includes(wx) && (wx === 'snow' ? ['mushsoup', '눈이 와서'] : ['jeon', '비가 와서']), m.late && gap(m.late, d) === 1 && ['porridge', '어제 늦게까지 있었으니까'], t.getDay() === 5 && ['chickrice', '금요일이라서'], season === 'winter' && ['hotpot', '날이 추워서'], season === 'summer' && ['punch', '날이 더워서']].find(q => q && !ate.includes(q[0]) && all.includes(q[0])); if (W) return { id: W[0], why: W[1] }
  const l = all.filter(k => !ate.includes(k)), y = old.find(q => gap(q.d, d) === 1); return l.length ? { id: l[(t.getDate() * 7 + t.getMonth() * 3) % l.length], why: y ? '' : '왠지 당겨서', was: y?.id } : null
}
export function hadLunch(s, id, now) { const d = dayOf(now), l = s.mind.lun ?? []; if (l.some(q => q.d === d)) return false; s.mind.lun = [{ d, id }, ...l].slice(0, 4); s.mind.said.lunch = now; return true }
/** 「기억하는 것」에 보여 줄 줄 */
export function recall(s, name = k => k) {
  const m = s.mind, lu = m.lun?.[0], best = k => { const q = Object.entries(hours(m, k)).sort((a, b) => b[1] - a[1])[0]; return q?.[1] >= SURE ? +q[0] : -1 }, L = [], p = best('pet'), f = best('feed'), c = best('foc'), o = top(m)
  if (p >= 0) L.push(`${clock(p)}쯤 자주 쓰다듬어 줘요`); if (f >= 0) L.push(`${clock(f)}쯤 간식을 챙겨 줘요`); if (c >= 0) L.push(`${clock(c)}쯤 집중을 자주 해요`); if (o) L.push(`${name(o[0])} 제일 많이 먹었어요. ${o[1]}번요`); if (m.wet) { const d = new Date(m.wet.d + 'T12:00'); L.push(`${d.getMonth() + 1}월 ${d.getDate()}일에 ${sky(m.wet.k)} 왔어요`) } if (lu) { const d = new Date(lu.d + 'T12:00'); L.push(`${d.getMonth() + 1}월 ${d.getDate()}일 점심에 ${name(lu.id)} 먹었어요`) } if (m.land) { if (m.land.n > 1) L.push(`화면이 ${m.land.n}개 있는 곳에서 지내요`); else if (vast(m.land)) L.push('아주 넓은 화면에서 지내요'); else if (snug(m.land)) L.push('아담한 화면에서 지내요') } return L
}
/** 쉬고 있는 펫은 또렷한 기억만 가지고 있는다 */
export function restMind(m) { const q = { ...newMind(), ate: Object.fromEntries(Object.entries(m.ate).sort((a, b) => b[1] - a[1]).slice(0, 3)) }; for (const k in m.h) { const l = Object.entries(m.h[k]).sort((a, b) => b[1] - a[1]).slice(0, 3); if (l.length) q.h[k] = Object.fromEntries(l) } for (const k of ['d', 'wet']) if (m[k]) q[k] = m[k]; return q }
export function cleanMind(x, food) {
  const m = newMind(); if (!x || typeof x !== 'object') return m; const day = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? v : '', n = (v, hi) => Number.isFinite(v) && v >= 0 ? Math.min(v, hi) : 0, wet = w => day(w?.d) && WET.includes(w.k) ? { d: w.d, k: w.k } : null
  for (const k of KINDS) { if (x.h?.[k] && typeof x.h[k] === 'object') { const q = Object.fromEntries(Object.entries(x.h[k]).slice(0, 24).filter(([i, v]) => /^(1?\d|2[0-3])$/.test(i) && n(v, 99)).map(([i, v]) => [i, n(v, 99)])); if (Object.keys(q).length) m.h[k] = q } if (typeof x.on?.[k] === 'string' && /^\d{4}-\d\d-\d\d-\d{1,2}$/.test(x.on[k])) m.on[k] = x.on[k] }
  for (const [k, v] of Object.entries(x.ate ?? {}).slice(0, 24)) if (food(k) && n(v, 9999) >= 1) m.ate[k] = Math.floor(n(v, 9999)); for (const k of SAID) if (n(x.said?.[k], 4e12)) m.said[k] = x.said[k]
  const put = (k, v) => { if (v) m[k] = v }; for (const k of ['d', 'yd', 'late']) put(k, day(x[k])); for (const k of ['foc', 'yf']) put(k, Math.floor(n(x[k], 999))); for (const k of ['wet', 'wet1']) put(k, wet(x[k])); const lun = (Array.isArray(x.lun) ? x.lun : []).slice(0, 4).filter(q => day(q?.d) && typeof q.id === 'string' && food(q.id)).map(q => ({ d: q.d, id: q.id })); if (lun.length) m.lun = lun; put('land', plot(x.land)); const t = x.tdn, id = v => typeof v === 'string' && /^[a-z]{1,12}$/.test(v) ? v : ''; if (t && day(t.d)) m.tdn = { d: t.d, won: t.won ? 1 : 0, w: Math.floor(n(t.w, 12)), top: id(t.top), it: id(t.it) }; return m
}
