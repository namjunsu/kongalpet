// 챙겨 보내기. 폰을 닫기 전에 짐 하나를 들려 보내면 펫이 그것 때문에 생긴 일을 겪고 온다. 어디로 갈지는 펫 마음이고, 고른 것은 그 자리에 남아 며칠 뒤 이어진다. 벌은 없다
import { roll, SHO } from './shore.js'; import { ONLY, onlyOpen, ONLYS, WHEN } from './when.js'; import { WISH, wishDone, wishNow } from './wish.js'
const H = 36e5, DAY = 24 * H
/** out 이만큼 닫아 두면 다녀온다(초), later 이어지는 일이 생기는 때, wait 이만큼 더 밀리면 짐보다 먼저, rest 같은 이야기를 다시 할 때까지 */
export const PK = { out: 2400, later: 44 * H, wait: 20 * H, rest: 14 * DAY }
/** 짐. bag이면 가방에서 하나 꺼내 간다. go: 받았을 때 하는 말. {f} 물건 이름 */
export const KINDS = {
  eat: { n: '먹을 것', bag: 1, go: '{f}! 가는 길에 안 먹고 참아 볼게요' }, shine: { n: '반짝이는 것', bag: 1, go: '{f}! 주머니에 꼭 넣었어요' }, soft: { n: '가벼운 것', bag: 1, go: '{f}! 날아가지 않게 꼭 쥘게요' },
  umb: { n: '우산', go: '우산이요? 비가 오려나 봐요' }, dig: { n: '작은 삽', go: '삽이다! 어디를 파 볼까요?' }, pipe: { n: '피리', go: '한 곡 연습해 올게요. 도, 레, 삑' },
}
/** p 그림, hi 첫 화면의 한마디, t 펫의 말, a 고를 것, r 고른 것마다 [말, 그 자리에 남는 그림], f 며칠 뒤 [한마디, 말, 남는 그림, 단추]. {f} 가져간 것, {n} 펫 이름 */
export const TALES = {
  beach: {
    eat: { n: '빤히 보는 게', p: 'crab', hi: '게가 자꾸 쳐다봐요', t: '{f을} 먹으려는데 게가 빤히 봐요. 어떡하죠?', a: ['반 나눠 주기', '먹고 나서 놀아 주기'],
      r: [['게가 집게로 잘라서 반의반만 먹었어요. 예의가 발라요', 'crab'], ['다 먹고 놀아 줬어요. 게가 제 부스러기를 청소해 줬고요', 'crab']],
      f: [['게가 뭘 들고 기다려요', '게가 조개 접시에 간식을 담아 왔어요. 이번엔 자기가 낸대요', 'plate', '잘 먹겠습니다'], ['바닷가에 가게가 생겼어요!', '그 게가 식당을 차렸어요! 부스러기 요리 전문이래요', 'stall', '단골 하자']] },
    shine: { n: '멀리서 온 배', p: 'boat', hi: '멀리 있던 배가 다가와요', t: '{f이} 햇빛에 반짝였더니 배가 가까이 왔어요!', a: ['손 흔들기', '반짝반짝 신호 보내기'],
      r: [['선장님도 손을 흔들었어요. 그러다 모자가 날아갔어요', 'boat'], ['배도 반짝반짝 대답했어요. 무슨 뜻인지는 둘 다 몰라요', 'boat']],
      f: [['뭐가 떠밀려 왔어요', '선장님 모자예요! 돌려줄 때까지는 제가 선장이에요', 'hat', '네, 선장님'], ['그 배가 또 왔어요', '배가 지나가면서 두 번 반짝였어요. 이제 「안녕」은 알아들어요', 'boat2', '안녕!']] },
    soft: { n: '개미 한 마리', p: 'raft', hi: '물에 뜬 게 움직여요', t: '{f을} 물에 띄웠더니 개미가 올라탔어요. 떠내려가요!', a: ['끝까지 따라가기', '돛 달아 주기'],
      r: [['섬까지 따라갔어요. 섬이 제 방석만 했어요', 'isle'], ['돛을 다니까 쌩 갔어요. 개미가 손을 여섯 개나 흔들었어요', 'sail']],
      f: [['섬에 불이 켜졌어요', '방석만 한 섬에 개미 마을이 생겼어요. 제 이름을 딴 길도 있대요', 'town', '놀러 가자'], ['돛단배가 돌아왔어요', '이번엔 개미가 스무 마리예요. 소문이 났나 봐요', 'sail2', '표 받아야겠다']] },
    umb: { n: '젖은 갈매기', p: 'gull', hi: '갈매기가 비를 맞고 있어요', t: '갈매기가 비를 맞고 서 있어요. 우산은 하나뿐이에요', a: ['같이 쓰기', '우산 주고 오기'],
      r: [['둘이 쓰니까 엉덩이가 젖었어요. 그래도 좋았어요', 'gull'], ['모래에 꽂아 주고 저는 뛰어왔어요. 조금 젖었어요', 'umb']],
      f: [['그 갈매기가 기다려요', '비도 안 오는데 우산을 펴래요. 둘이 한참 서 있었어요', 'gull2', '사이좋네'], ['꽂아 둔 우산이 이상해요', '우산이 갈매기네 집이 됐어요! 안에 알이 두 개 있어요', 'umb2', '우산은 선물이야']] },
    dig: { n: '모래 속 상자', p: 'box', hi: '모래에서 딱딱한 게 나왔어요', t: '파다가 상자를 찾았어요! 보물일까요?', a: ['열어 보기', '다시 묻어 두기'],
      r: [['쪽지만 있었어요. 「늦었지롱」이래요', 'box2'], ['묻고 깃발을 꽂았어요. 우리만 아는 자리예요', 'flag']],
      f: [['빈 상자에 누가 있어요', '두고 온 상자에 게가 이사 왔어요. 문패도 달았어요', 'box3', '집들이 가자'], ['깃발이 두 개가 됐어요', '누가 깃발을 하나 더 꽂았어요. 「나도 봤음」이래요', 'flag2', '비밀 친구네']] },
    pipe: { n: '고개 내민 물개', p: 'seal', hi: '피리 소리에 누가 왔어요', t: '피리를 불었더니 물개가 고개를 내밀었어요. 한 곡 더 할까요?', a: ['신나는 곡', '자장가'],
      r: [['물개가 배로 박수를 쳤어요. 물은 제가 다 맞았어요', 'seal'], ['물개가 잠들었어요. 부르던 저도 조금 잤어요', 'seal2']],
      f: [['물개가 여럿이에요', '친구를 데려왔어요. 다음 공연이 언제냐고 물어봐요', 'seal3', '매일이지!'], ['물개가 베개를 들고 왔어요', '또 재워 달래요. 베개까지 챙겨 왔어요', 'seal4', '자장자장']] },
  },
  forest: {
    eat: { n: '바꿔 먹자는 다람쥐', p: 'squir', hi: '냄새를 맡고 누가 왔어요', t: '다람쥐가 {f} 냄새를 맡고 왔어요. 바꿔 먹재요', a: ['바꿔 먹기', '그냥 나눠 주기'],
      r: [['도토리를 받았는데 엄청 딱딱해요. 이가 간질간질해요', 'nuts'], ['볼에 넣고 갔어요. 볼이 얼굴보다 커졌어요', 'squir2']],
      f: [['다람쥐가 뭘 까 놨어요', '제가 못 깐 걸 기억하고 도토리를 다 까 놨어요', 'nuts2', '고마워!'], ['다람쥐가 땅만 봐요', '제가 준 걸 땅에 심었대요. 안 날 것 같지만 같이 기다려 줬어요', 'sprout', '나면 알려 줘']] },
    shine: { n: '눈을 못 떼는 까마귀', p: 'crow', hi: '까마귀가 따라와요', t: '까마귀가 {f}에서 눈을 못 떼요', a: ['빌려주기', '같이 구경하기'],
      r: [['「꼭 돌려줄게」 하고 날아갔어요. 믿어 보려고요', 'perch'], ['해가 질 때까지 둘이 봤어요. 말은 한마디도 안 했어요', 'crow']],
      f: [['까마귀가 돌아왔어요!', '진짜 돌려주러 왔어요! 깨끗이 닦아서 리본까지 매서요', 'crow2', '믿길 잘했다'], ['까마귀가 따라오래요', '자기 보물을 보여 줬어요. 병뚜껑이 백 개쯤 있었어요', 'hoard', '우와, 부자다']] },
    soft: { n: '떨어진 아기 새', p: 'chick', hi: '옆에 뭐가 톡 떨어졌어요', t: '{f을} 깔고 쉬는데 아기 새가 떨어졌어요. 안 다쳤대요', a: ['둥지에 올려 주기', '포근하게 덮어 주기'],
      r: [['목말을 태워 올려 줬어요. 어미 새가 꾸벅 인사했어요', 'nest'], ['덮어 줬더니 금방 잠들었어요. 저녁에 어미 새가 왔어요', 'chick2']],
      f: [['아기 새가 날개를 펴요', '나는 걸 봤어요! 세 번 떨어지고 네 번째에요', 'fly', '잘했다!'], ['둥지에 낯익은 게 있어요', '그걸 아직도 덮고 잔대요. 둥지 밖으로 조금 나와 있었어요', 'nest2', '따뜻하겠다']] },
    umb: { n: '웅크린 고슴도치', p: 'hog', hi: '고슴도치가 비를 피해요', t: '갑자기 비가 와서 고슴도치가 웅크리고 있어요', a: ['우산 씌워 주기', '큰 잎 찾아 주기'],
      r: [['가시가 우산을 콕 찔렀어요. 구멍으로 하늘이 보여요', 'hole'], ['잎을 모자처럼 썼어요. 아주 잘 어울려요', 'hog2']],
      f: [['우산이 달라졌어요', '고슴도치가 구멍을 꽃잎으로 기워 놨어요. 새것보다 예뻐요', 'patch', '솜씨 좋네'], ['숲에 모자가 유행이에요', '다들 잎 모자를 쓰고 있어요. 제가 시작한 거예요', 'hog3', '유행을 만들었네']] },
    dig: { n: '두더지네 천장', p: 'mole', hi: '땅속에서 누가 나왔어요', t: '땅을 팠더니 두더지가 나왔어요. 「거기 우리 집 천장인데요」', a: ['얼른 덮어 주기', '창문으로 쓰라고 하기'],
      r: [['덮고 꾹꾹 밟았더니 안에서 「고마워요」 소리가 났어요', 'mound'], ['두더지가 한참 생각하더니 커튼을 달았어요', 'window']],
      f: [['덮은 자리에 뭐가 났어요', '꽃이 폈어요! 두더지 말로는 지붕 정원이래요', 'garden', '예쁘다'], ['창문이 늘었어요', '두더지네 창문이 세 개가 됐어요. 햇볕이 좋아졌대요', 'window2', '집이 환하네']] },
    pipe: { n: '줄 맞춰 앉은 새들', p: 'birds', hi: '새들이 한 줄로 앉았어요', t: '피리를 불었더니 새들이 모였어요. 누가 연주할까요?', a: ['다 같이 하기', '새한테 맡기기'],
      r: [['합창은 엉망이었어요. 그런데 다들 또 하재요', 'birds'], ['새가 저보다 잘 불었어요. 조금 분했어요', 'solo']],
      f: [['새들이 연습을 했대요', '이번엔 진짜 노래 같았어요. 삑 소리는 저만 냈어요', 'birds2', '앙코르!'], ['새가 새 곡을 지었대요', '들어 보니 좋았어요. 제목이 「{n}」이래요', 'solo2', '명곡이다']] },
  },
}
const has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), time = v => Number.isFinite(v) && v >= 0 && v <= 4e12 ? v : 0, keys = Object.keys(TALES).flatMap(p => Object.keys(KINDS).map(k => p + '.' + k))
export const pack0 = () => ({ k: '', f: '', at: 0, day: '', n: 0, now: null, fu: 0, w: '', seen: {}, only: {} })
/** 저장에서 읽은 것을 믿을 수 있는 모양으로. st: 1 이어질 일이 남음, 2 끝남 */
export function cleanPack(q, items) {
  if (!q || typeof q !== 'object' || Array.isArray(q)) return null; const b = pack0(), f = v => has(items, v) ? v : ''
  if (has(KINDS, q.k) && (!KINDS[q.k].bag || f(q.f))) Object.assign(b, { k: q.k, f: KINDS[q.k].bag ? q.f : '', at: time(q.at), w: has(WHEN, q.w) ? q.w : '', ...(WISH[q.q - 1]?.k === q.k && { q: q.q }) }); if (typeof q.day === 'string' && /^\d{4}-\d{1,2}-\d{1,2}$/.test(q.day)) { b.day = q.day; b.n = [1, 2].includes(q.n) ? q.n : 0 }
  for (const k of keys) { const v = q.seen?.[k]; if (v && typeof v === 'object' && [1, 2].includes(v.st)) b.seen[k] = { st: v.st, c: v.c === 1 ? 1 : 0, at: time(v.at), n: Number.isInteger(v.n) && v.n > 0 ? Math.min(v.n, 999) : 1 } }
  for (const k of ONLYS) { const v = q.only?.[k]; if (v && typeof v === 'object' && time(v.at)) b.only[k] = { c: v.c === 1 ? 1 : 0, at: v.at, n: Number.isInteger(v.n) && v.n > 0 ? Math.min(v.n, 999) : 1 } }
  b.fu = q.fu ? 1 : 0; const w = q.now; if (w && typeof w === 'object' && w.p === 'cave' && WISH[w.q - 1]?.k === w.k) b.now = { p: 'cave', k: w.k, f: f(w.f), fu: 0, q: w.q }; else if (w && typeof w === 'object' && has(TALES, w.p) && has(KINDS, w.k) && (!w.fu || b.seen[w.p + '.' + w.k]?.st === 1)) b.now = { p: w.p, k: w.k, f: f(w.f), fu: w.fu ? 1 : 0, ...(has(WHEN, w.w) && { w: w.w, ...(w.s && !w.fu && ONLY[w.w][w.k]?.at === w.p && { s: 1 }) }) }
  return b
}
/** 이 짐으로 새 이야기가 생길 수 있는 곳. 안 가 본 곳이 있으면 거기부터 */
function open(q, k, now) { const P = Object.keys(TALES), un = P.filter(p => !q.seen[p + '.' + k]); return un.length ? un : P.filter(p => { const v = q.seen[p + '.' + k]; return v.st === 2 && now - v.at >= PK.rest }) }
const met = q => Object.keys(q.seen).length
/** 하루에 챙겨 줄 수 있는 수. 처음 여섯 가지는 하루 둘, 그 뒤에는 하나라 이야기가 금방 바닥나지 않는다 */
const most = q => met(q) < 6 ? 2 : 1
/** 지금 챙겨 줄 수 있는 짐. bag: { eat: 물건, shine: 물건, soft: 물건 }. 하나도 없으면 빈 목록 */
export function packList(s, now, day, bag, w = '') { const q = s.pack ?? pack0(); if (q.k || q.now || q.day === day && q.n >= most(q)) return []; const n = wishNow(s, now), ask = k => n && WISH[n - 1].k === k && !(w && w !== 'night' && onlyOpen(q.only, w, k, now)) ? n : 0 /* 비와 눈은 드물어서 부탁보다 먼저다 */
  return Object.keys(KINDS).filter(k => (!KINDS[k].bag || bag[k]) && (ask(k) || onlyOpen(q.only, w, k, now) || open(q, k, now).length)).map(k => ({ k, f: KINDS[k].bag ? bag[k] : '', ask: ask(k), w: !ask(k) && onlyOpen(q.only, w, k, now) ? w : '', been: Object.keys(TALES).filter(p => q.seen[p + '.' + k]) })) }
export function packSet(s, k, now, day, bag, w = '') { const o = packList(s, now, day, bag, w).find(x => x.k === k); if (!o) return null; const q = s.pack ??= pack0(); if (q.day !== day) { q.day = day; q.n = 0 } q.n++; Object.assign(q, { k, f: o.f, at: now, w }); delete q.q; if (o.ask) q.q = o.ask; return o }
/** 닫아 둔 동안: 챙겨 보낸 짐이 먼저, 그다음이 때가 된 뒷이야기. 생기면 참 */
export function packGo(s, now, sec, day, rnd = Math.random) {
  const q = s.pack; if (!q) return false; if (q.now) return true; if (!(sec >= PK.out)) return false
  const d = keys.filter(k => q.seen[k]?.st === 1 && now >= q.seen[k].at).sort((a, b) => q.seen[a].at - q.seen[b].at)[0], late = d && !q.fu && now - q.seen[d].at >= PK.wait && roll(s, day).n < SHO.day /* 하루 한 번만 여는 사람도 뒷이야기를 만난다. 챙긴 짐은 다음에 쓴다 */
  if (q.k && !late && q.q) { const { k, f, q: n } = q; q.k = q.f = q.w = ''; delete q.q; if (!KINDS[k].bag || s.finds[f] > 0) { if (KINDS[k].bag) s.finds[f]--; q.fu = 0; q.now = { p: 'cave', k, f, fu: 0, q: n }; return true } }
  if (q.k && !late) { const k = q.k, f = q.f, w = q.w, s1 = onlyOpen(q.only, w, k, now), P = s1 ? [ONLY[w][k].at] : open(q, k, now); q.k = q.f = q.w = ''; if (P.length && (!KINDS[k].bag || s.finds[f] > 0)) { if (KINDS[k].bag) s.finds[f]--; q.fu = 0; q.now = { p: P[Math.min(P.length - 1, rnd() * P.length | 0)], k, f, fu: 0, ...(w && { w }), ...(s1 && { s: 1 }) }; return true } }
  const h = d && roll(s, day); if (!d || h.n >= SHO.day) return false; h.n++; q.fu = 1; const [p, k] = d.split('.'); q.now = { p, k, f: '', fu: 1 }; return true
}
/** 지금 보여 줄 장면. word(글, 물건): 이름을 채운다 */
const WET1 = ['umb'] // 우산 이야기는 둘 다 비를 만난 이야기다
export function packCard(s, word) { const w = s.pack?.now; if (!w) return null; if (w.q) { const e = WISH[w.q - 1]; return { place: 'cave', k: w.k, fu: 0, w: '', wish: w.q, n: e.n, p: e.p, hi: e.hi, t: word(e.t, w.f), a: e.a } } if (w.s) { const e = ONLY[w.w][w.k]; return { place: w.p, k: w.k, fu: 0, w: w.w, n: e.n, p: e.p, hi: e.hi, t: word(e.t, w.f), a: e.a } } const e = TALES[w.p][w.k], c = s.pack.seen[w.p + '.' + w.k]?.c ?? 0, F = e.f[c]; return w.fu ? { place: w.p, k: w.k, fu: 1, n: '그 뒤의 이야기', p: F[2], hi: F[0], t: word(F[1], w.f), a: [F[3]] } : { place: w.p, k: w.k, fu: 0, w: WET1.includes(w.k) && w.w !== 'snow' ? 'rain' : w.w ?? '', n: e.n, p: e.p, hi: e.hi, t: word(e.t, w.f), a: e.a } }
export function packEnd(s, i, now, day, word) {
  const q = s.pack, w = q?.now, c = packCard(s, word); if (!c || !(Number.isInteger(i) && i >= 0 && i < c.a.length)) return null; const id = w.p + '.' + w.k, v = q.seen[id], h = roll(s, day), a = Math.min(SHO.cap - h.a, 2); h.a += a; s.acorn += a; q.now = null; if (w.q) { wishDone(s, w.q, i, now); return { k: 'packend', id: 'cave.' + w.q, wish: w.q, c: i, fu: 0, t: word(WISH[w.q - 1].r[i], w.f), pic: c.p, a, place: 'cave' } } if (w.s) { const o = w.w + '.' + w.k, r = ONLY[w.w][w.k].r[i]; q.only ??= {}; q.only[o] = { c: i, at: now, n: (q.only[o]?.n ?? 0) + 1 }; return { k: 'packend', id: o, only: 1, c: i, fu: 0, t: word(r[0], w.f), pic: r[1], a, place: w.p } }
  if (w.fu) { v.st = 2; v.at = now } else q.seen[id] = { st: 1, c: i, at: now + PK.later, n: (v?.n ?? 0) + 1 }; return { k: 'packend', id, fu: w.fu, c: q.seen[id].c, t: w.fu ? c.t : word(TALES[w.p][w.k].r[i][0], w.f), pic: w.fu ? c.p : TALES[w.p][w.k].r[i][1], a, place: w.p }
}
/** 그곳에 남아 있는 것들. 지금 이야기의 것은 뺀다 */
export const packMarks = (s, p, not = '') => Object.keys(KINDS).filter(k => k !== not && s.pack?.seen[p + '.' + k]).map(k => { const v = s.pack.seen[p + '.' + k], e = TALES[p][k]; return { k, pic: v.st === 2 ? e.f[v.c][2] : e.r[v.c][1] } })
export const packMet = s => [met(s.pack ?? pack0()), keys.length]
