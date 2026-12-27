// 펫의 부탁. 짐을 챙겨 줄 때 펫이 먼저 하나를 부탁하고, 들어주면 숨은 이야기가 한 걸음 이어진다. 안 들어줘도 그대로 기다린다. 한 번뿐인 이야기다
const H = 36e5
/** met 이야기를 이만큼 겪은 뒤부터, next 다음 부탁까지 */
export const WS = { met: 3, next: 20 * H }
/** k 부탁하는 짐, ask [앞말, 물건], 나머지는 pack.js의 이야기와 같다. r 고른 것마다 하는 말, c 엽서 뒷면 */
export const WISH = [
  { k: 'dig', ask: ['동굴 벽이 똑똑 했어요', '삽'], n: '똑똑, 누구세요', p: 'crack', hi: '벽 너머에 누가 있어요', t: '벽을 살살 팠더니 구멍이 났어요. 구멍에서 눈이 깜빡여요!', a: ['나도 깜빡이기', '안녕, 하고 말하기'], r: ['제가 깜빡하면 저쪽도 깜빡해요. 한참 그러다 왔어요', '안녕! 했더니 조용해졌어요. 부끄럼이 많은가 봐요'], c: '벽에도 눈이 있어요. 저랑 눈이 마주쳤어요' },
  { k: 'eat', ask: ['벽 너머에서 꼬르륵 소리가 났어요', '먹을 것'], n: '꼬르륵의 정체', p: 'hand', hi: '구멍에서 손이 나왔어요', t: '구멍 앞에 {f을} 놓았더니 작은 손이 쏙 나왔어요', a: ['손에 쥐여 주기', '모르는 척해 주기'], r: ['손이 제 손보다 작아요. 고맙다고 두 번 흔들었어요', '뒤돌아 있었더니 없어졌어요. 부스러기도 없어요'], c: '손이 꾸벅 인사했어요. 손도 인사를 해요' },
  { k: 'pipe', ask: ['벽 너머가 심심하대요', '피리'], n: '따라 부르는 벽', p: 'hum', hi: '벽이 흥얼거려요', t: '피리를 불었더니 벽 너머에서 흥얼흥얼 따라 해요', a: ['한 소절씩 주고받기', '끝까지 들어 주기'], r: ['제가 삑 하면 저쪽도 삑 해요. 틀린 것까지 따라 해요', '끝까지 들었더니 박수 소리가 났어요. 자기가 자기한테요'], c: '벽이 노래를 해요. 저보다 박자가 맞아요' },
  { k: 'shine', ask: ['저 안은 깜깜하대요', '반짝이는 것'], n: '뿔이 하나', p: 'horn', hi: '벽에 그림자가 생겼어요', t: '{f을} 비췄더니 벽에 그림자가 생겼어요. 뿔이 하나 있어요!', a: ['멋지다고 해 주기', '내 그림자도 보여 주기'], r: ['그림자가 뿔을 쓰다듬었어요. 기분이 좋은가 봐요', '그림자로 키를 쟀어요. 뿔까지 재면 제가 졌어요'], c: '뿔은 반칙이에요. 다음엔 모자 쓰고 잴래요' },
  { k: 'soft', ask: ['벽 너머 친구가 손이 차대요', '포근한 것'], n: '간지러운 선물', p: 'sneeze', hi: '구멍이 커졌어요!', t: '{f을} 넣어 줬더니 「에취!」 하고 구멍이 더 커졌어요', a: ['괜찮냐고 묻기', '같이 에취 하기'], r: ['「나갈까 말까」 하고 작은 소리가 났어요. 처음 들은 말이에요', '같이 에취 했더니 웃음소리가 났어요. 벽이 흔들렸어요'], c: '재채기로 문을 열었어요. 저는 구경했어요' },
  { k: 'umb', ask: ['벽 너머 친구가 나와 본대요! 눈부실까 봐요', '우산'], n: '벽에서 나온 친구', p: 'dok', hi: '누가 벽에서 나왔어요!', t: '꼬마 도깨비였어요! 우산을 보고 눈이 동그래졌어요', a: ['같이 쓰고 걷기', '우산 선물하기'], r: ['발이 자꾸 엉켰어요. 그래도 동굴 밖까지 같이 걸었어요', '우산을 꼭 안고 잔대요. 펴는 법은 나중에 알려 줄래요'], c: '똑똑은 친구하자는 뜻이었어요' },
]
const int = (v, a, b, d = 0) => Number.isInteger(v) && v >= a && v <= b ? v : d, time = v => Number.isFinite(v) && v > 0 && v <= 4e12 ? v : 0
export const wish0 = () => ({ st: 0, at: 0, c: 0, said: 0 })
export const cleanWish = q => q && typeof q === 'object' && !Array.isArray(q) ? { st: int(q.st, 0, WISH.length), at: time(q.at), c: q.c === 1 ? 1 : 0, said: int(q.said, 0, WISH.length) } : null
/** 지금 하고 싶은 부탁이 몇째인가(1부터). 없으면 0 */
export function wishNow(s, now) { const q = s.wsh ?? wish0(); return Object.keys(s.pack?.seen ?? {}).length >= WS.met && q.st < WISH.length && (now >= q.at || q.at - now > WS.next) ? q.st + 1 : 0 }
/** 부탁하는 말. when: 사이에 넣을 말(「폰에 갈 때 」) */
export const wishText = (n, when = '') => { const a = WISH[n - 1]?.ask; return a ? `${a[0]}. ${when}${a[1]} 챙겨 주면 안\u00a0돼요?` : '' }
/** 들어준 뒤 */
export function wishDone(s, n, c, now) { const q = s.wsh ??= wish0(); if (n > q.st) Object.assign(q, { st: n, at: now + WS.next, c }) }
/** 아직 말하지 않은 부탁. 부탁마다 한 번만 말한다 */
export const wishSay = (s, now) => { const n = wishNow(s, now); return n && !s.pack?.k && !s.pack?.now && (s.wsh?.said ?? 0) < n ? n : 0 }
export function wishSaid(s, now) { const n = wishNow(s, now); if (n) (s.wsh ??= wish0()).said = n }
