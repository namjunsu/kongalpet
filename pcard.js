// 여행 엽서: 다녀온 일마다 한 장. 앞면은 그때 모습의 펫이 있는 장면, 뒷면은 펫이 쓴 한 줄이다. 같은 엽서는 한 장만 남고, 따로 주는 것은 없다
import { KINDS, TALES } from './pack.js'; import { EV } from './shore.js'; import { ONLY, ONLYS } from './when.js'; import { WISH } from './wish.js'
/** 뒷면의 한 줄. 칸이 좁아 서른 자 안쪽. pack: [첫째를 골랐을 때, 그 뒤, 둘째를 골랐을 때, 그 뒤] */
const BACK = {
  beach: {
    eat: ['게는 조금만 먹어요. 저는 안 그래요', '오늘은 게가 샀어요. 계산도 옆으로 했어요', '게가 제 부스러기를 치워 줬어요. 또 흘릴래요', '단골이 됐어요. 부스러기는 공짜래요'],
    shine: ['모자가 날아갔어요. 웃음을 꾹 참았어요', '제가 선장이에요. 배는 아직 없어요', '반짝은 제가 먼저 했어요', '반짝반짝은 안녕이에요. 외워 두세요'],
    soft: ['섬에 앉아 봤어요. 엉덩이만 들어갔어요', '제 이름 길이 있어요. 세 걸음짜리예요', '개미는 손이 많아서 인사도 여섯 번이에요', '스무 명 태웠어요. 표는 제가 받았어요'],
    umb: ['우산은 작고 갈매기는 컸어요', '해가 쨍쨍했어요. 그래도 우산을 폈어요', '저는 조금 젖었어요. 조금이에요. 에취', '알이 두 개예요. 이름은 제가 지을래요'],
    dig: ['보물은 없었어요. 늦었지롱만 있었어요', '집들이에 갔어요. 문이 뚜껑이었어요', '비밀 자리예요. 이 엽서는 숨겨 두세요', '누가 봤대요. 누군지는 못 봤어요'],
    pipe: ['박수를 받았어요. 물도 같이 받았어요', '내일 또 공연해요. 맨 앞줄은 젖어요', '자장가는 위험해요. 부르다가 자요', '물개 베개는 축축해요. 제 거 쓸래요'],
  },
  forest: {
    eat: ['도토리가 이겼어요. 이가 간질간질해요', '다 까 놨어요. 저는 먹기만 했어요', '볼에 다 들어갔어요. 저는 안 돼요', '아직 안 났어요. 내일도 보러 갈래요'],
    shine: ['꼭 돌려준대요. 꼭이라고 두 번 말했어요', '리본까지 매 왔어요. 리본은 제가 할래요', '아무 말도 안 했는데 친해졌어요', '까마귀는 부자예요. 병뚜껑이 백 개예요'],
    soft: ['오늘은 제 머리가 사다리였어요', '세 번 떨어지고 날았어요. 제가 다 셌어요', '쉿. 자고 있어요. 작게 읽어 주세요', '이불이 됐어요. 제일 따뜻한 이불이에요'],
    umb: ['구멍으로 하늘을 봤어요. 동그랬어요', '우산에 꽃이 폈어요. 비가 기다려져요', '비 오는 날은 잎이 모자예요. 공짜예요', '유행은 제가 시작했어요. 꼭 적어 두세요'],
    dig: ['죄송합니다, 하고 천장을 덮었어요', '지붕에 꽃이 폈어요. 제가 밟은 데만요', '제가 창문을 만들었어요. 모르고요', '창문이 세 개예요. 안이 다 보여요'],
    pipe: ['합창은 시끄러워요. 그래서 좋아요', '삑은 제 목소리예요. 찾아보세요', '새가 저보다 잘해요. 아주 조금요', '제 이름이 노래가 됐어요. 흥얼흥얼'],
  },
}
/** 바닷가 일: [한 줄, 그림]. 이어지는 이야기는 마지막에 한 장 */
const SEA = { letter: ['모모는 작은데 말은 많아요. 또 온대요', 'momo'], turtle: ['저를 기억하고 있었어요. 저도요', 'turtle'], crab: ['게는 가위만 내요. 이건 비밀이에요', 'crabby'], castle: ['반쯤 지켰어요. 반이면 많이 지킨 거예요', 'bucket'], conch: ['귀에 대면 바다예요. 떼면 저예요', 'conch'], foot: ['발자국이 두 줄이에요. 제 것까지 세 줄', 'steps'], skip: ['돌은 납작할수록 좋아요. 저는 빼고요', 'flat'], whale: ['고래를 봤어요. 이 엽서보다 컸어요', 'hull'] }
const LAST = { letter: 3, turtle: 1 }, CARD = {}
for (const p in BACK) for (const k in KINDS) BACK[p][k].forEach((t, i) => { const c = i >> 1, f = i & 1, e = TALES[p][k]; CARD[`${p}.${k}.${c}${f ? 'f' : ''}`] = { t, n: e.n, p: f ? e.f[c][2] : e.r[c][1], place: p, sea: 0 } })
for (const k in SEA) CARD['sho.' + k] = { t: SEA[k][0], n: EV[k].n, p: SEA[k][1], place: 'beach', sea: 1 }
for (const o of ONLYS) { const [w, k] = o.split('.'), e = ONLY[w][k]; e.r.forEach((r, c) => { CARD[`${o}.${c}`] = { t: r[2], n: e.n, p: r[1], place: e.at, sea: 0, w } }) }
WISH.forEach((e, i) => { CARD['cave.' + (i + 1)] = { t: e.c, n: e.n, p: e.p, place: 'cave', sea: 0, q: 1 } })
for (const k of ['beach.umb.0', 'beach.umb.1', 'forest.umb.0', 'forest.umb.1']) CARD[k].wx = 'rain'
export const PCS = Object.keys(CARD), PCN = PCS.filter(k => !CARD[k].w && !CARD[k].q).length, pcOf = id => typeof id === 'string' && Object.hasOwn(CARD, id) ? CARD[id] : null
/** 방금 겪은 일(packend, shoend)의 엽서 이름. 아직이면 빈 글 */
export const pcId = (s, e) => e.wish ? e.id : e.k === 'packend' ? `${e.id}.${e.c}${e.fu ? 'f' : ''}` : e.k === 'shoend' && (LAST[e.id] === undefined || e.st === LAST[e.id]) ? 'sho.' + e.id : ''
/** 한 장 넣는다. face: 그때 모습(cards.js의 카드와 같은 모양). 이미 있으면 거짓 */
export function pcAdd(s, id, face, now) { if (!pcOf(id) || (s.pcs ??= []).some(c => c.id === id)) return false; s.pcs.push({ id, t: now, ...face }); s.pcn = Math.min(99, (s.pcn ?? 0) + 1); return true }
/** 엽서가 생기기 전에 다녀온 일. 지금 모습으로 채운다 */
export function pcOld(s, face) {
  s.pcs = []; const L = [], add = (id, t) => L.push([id, Number.isFinite(t) ? t : 0]); for (const [k, v] of Object.entries(s.pack?.seen ?? {})) if (v) { add(`${k}.${v.c}`, v.st === 1 ? v.at - 44 * 36e5 : v.at - 48 * 36e5); if (v.st === 2) add(`${k}.${v.c}f`, v.at) }
  for (const k in SEA) if (LAST[k] === undefined ? s.sho?.seen?.[k] : (s.sho?.th?.[k]?.st ?? 0) > LAST[k]) add('sho.' + k, s.sho.on?.[k]); for (const [id, t] of L.sort((a, b) => a[1] - b[1])) pcAdd(s, id, face, Math.max(0, t))
}
/** ok(엽서): 모습을 믿을 수 있게 다듬는다. 아니면 null */
export function cleanPcs(l, n, ok) { const seen = new Set(), L = (Array.isArray(l) ? l.slice(0, PCS.length * 2) : []).map(c => { if (!c || !pcOf(c.id) || seen.has(c.id)) return null; const f = ok(c); if (!f) return null; seen.add(c.id); return { id: c.id, t: Number.isFinite(c.t) && c.t >= 0 && c.t < 4e12 ? c.t : 0, ...f } }).filter(Boolean); return [L, Number.isInteger(n) && n > 0 ? Math.min(n, L.length) : 0] }
