// 친구네 놀러 가서 하는 일. 어떻게 됐는지는 방문 번호에서 정해지므로, 말을 더 주고받지 않아도 두 집이 같은 이야기를 본다.
// {n}은 놀러 간 펫, {p}는 집주인. 내기에서는 {n}이 이긴 쪽, {p}가 진 쪽이다. L은 노는 동안 작은 창에 뜨는 말
export const PLAY = {
  film: { n: '한 화만 보기', d: '한 화만 보기로 했어요. 둘 다 안 믿어요', L: ['뭐 볼지 고르는 중. 이십 분째', '「이 사람 다른 데 나왔는데」', '팝콘은 예고편에서 다 먹었어요', '한 화 끝. 다음 화가 저절로 시작됐어요'], S: ['한 화만 보기로 하고 새벽 두 시가 됐어요. 범인은 아직 몰라요', '고르는 데 사십 분을 쓰고, 결국 작년에 본 걸 또 봤어요', '{n이} 먼저 잠들었어요. 결말은 {p이} 비밀로 해 주기로 했어요', '슬픈 장면도 아닌데 {p이} 울었어요. 요즘 좀 그랬대요', '다음 화가 저절로 시작되는 걸 아무도 막지 않았어요'] },
  order: { n: '배달 시키기', d: '최소 주문까지 이천 원 남았어요', L: ['메뉴 고르는 중. 「아무거나」는 금지', '배달비가 메뉴 하나 값이에요', '「조리 중」만 삼십 분째', '도착! 젓가락부터 찾아요'], S: ['배달비가 아까워서 직접 받으러 갔다가 붕어빵까지 사 왔어요', '메뉴를 고르다 가게가 닫혀서 라면을 끓였어요. 계란은 {p이} 양보했어요', '최소 주문을 맞추려고 넣은 치즈볼이 제일 맛있었어요', '정확히 반으로 나눴어요. 마지막 한 조각은 서로 미루다 식었어요', '오늘은 {p이} 샀어요. 월급날이래요'] },
  bet: { n: '내기 한 판', d: '진 쪽이 설거지해요', L: ['설거지가 걸려서 둘 다 말이 없어요', '「아까 그거 무르면 안 돼?」 안 돼요', '한 끗 차이예요', '마지막 한 수. 숨도 안 쉬어요'], S: ['{n이} 이겼어요. {p이} 「삼세판」이라고 했는데 못 들은 척했어요', '{n이} 규칙을 처음 들었다고 하고 이겼어요. 설거지는 {p이} 했어요', '한 끗 차이로 {n이} 이겼어요. {p이} 아직도 그 한 수를 생각해요', '{p이} 봐준 거라고 우겨요. 어쨌든 {n이} 이겼어요', '{n이} 이기고 설거지도 같이 했어요. {p이} 제일 약 올라 했어요'] },
  loaf: { n: '각자 누워 있기', d: '같이 있는데 말은 안 해도 돼요', L: ['누웠어요. 오늘 할 일은 끝났어요', '바로 옆에서 서로에게 영상을 보내요', '「이제 뭐 하지」 「몰라」', '둘 다 조용해요. 불편하지 않아요'], S: ['두 시간 동안 한마디도 안 했어요. 제일 잘 쉬었대요', '누워서 서로에게 웃긴 영상을 보냈어요. 바로 옆인데요', '{p이} 「이제 뭐 하지」를 네 번 말했어요. 아무것도 안 했어요', '아무 계획이 없는 게 계획이었어요. 지켰어요', '배터리가 같이 떨어져서 그제야 얼굴을 봤어요'] },
  tidy: { n: '방 정리 돕기', d: '버릴 것만 고르기로 했어요', L: ['「이건 언젠가 입어」 안 입어요', '상자에서 더 작은 상자가 나왔어요', '먼지를 털었더니 옆으로 갔어요', '버릴 봉지에서 하나를 도로 꺼냈어요'], S: ['버릴 것 세 봉지를 골랐다가 두 봉지를 도로 풀었어요', '서랍 안쪽에서 첫 월급날 영수증이 나왔어요. {p이} 안 버렸어요', '정리하다 앨범이 나와서, 정리는 거기서 끝났어요', '이삿짐 상자 하나는 이번에도 안 열었어요. 이 년째래요', '깨끗해진 방이 낯설어서 둘이 가운데에 가만히 앉아 있었어요'] },
  talk: { n: '하소연 듣기', d: '해결은 안 해 줘도 돼요', L: ['「아니 근데」로 시작했어요', '고개를 끄덕이는 중. 세 번째 같은 얘기예요', '「그래서 뭐라 그랬어?」 「암말도 못 했지」', '차가 식어서 다시 끓였어요'], S: ['「아니 근데」로 시작한 얘기가 한 시간이었어요. {n이} 끝까지 들었어요', '월세 얘기를 하다 둘 다 창밖만 봤어요. 그래도 귤은 맛있었어요', '그만두고 싶다는 말이 여덟 번 나왔어요. 내일도 출근은 한대요', '명절에 들을 말에 미리 답을 정했어요. 「네, 건강하세요」예요', '조언은 안 했어요. {n이} 같이 화내 줬더니 그걸로 됐대요'] }
}
export const PLAYS = Object.keys(PLAY), TALES1 = PLAYS.reduce((n, k) => n + PLAY[k].S.length, 0), isPlay = k => typeof k === 'string' && Object.hasOwn(PLAY, k)
const num = id => parseInt(String(id).replace(/[^0-9a-f]/gi, '').slice(0, 8), 16) || 0
/** 이 방문에서 무슨 일이 있었나. v는 놀러 간 쪽이 이겼는지(내기에서만) */
export const outcome = (id, k) => { const a = num(id); if (!isPlay(k)) k = PLAYS[a % PLAYS.length]; return { k, i: (a >>> 3) % PLAY[k].S.length, v: k === 'bet' ? a >>> 1 & 1 : 0 } }
/** 그 이야기를 글로. a는 놀러 간 펫, b는 집주인. fill은 이름과 조사를 채우는 함수(tell2) */
export const taleText = (o, a, b, fill) => { const t = PLAY[o.k].S[o.i], [n, p] = o.k === 'bet' && !o.v ? [b, a] : [a, b]; return fill(t, n, p) }
/** 노는 동안 뜨는 말. 끝까지 남은 비율로 고른다 */
export const lineOf = (k, left, all) => { const L = PLAY[isPlay(k) ? k : 'loaf'].L; return L[Math.max(0, Math.min(L.length - 1, Math.floor((1 - left / all) * L.length)))] }
const LOG = 8
/** 다녀온 일, 다녀간 일을 친구마다 여덟 개까지 적는다. 내기 전적은 내 쪽에서 센다 */
export function jot(s, p, id, k, w, now) {
  const o = outcome(id, k); p.log = [{ ...o, w, at: now }, ...(p.log ?? [])].slice(0, LOG); if (o.k === 'bet') { const win = +(o.v === (w === 'went' ? 1 : 0)); p.vs = [(p.vs?.[0] ?? 0) + win, (p.vs?.[1] ?? 0) + 1 - win] }
  const t = o.k + o.i; s.vst ??= []; const fresh = !s.vst.includes(t); if (fresh) s.vst.push(t); return { ...o, w, fresh }
}
export const seenOf = (s, k) => (s.vst ?? []).filter(t => !k || t.slice(0, -1) === k).length
const good = o => o && isPlay(o.k) && Number.isInteger(o.i) && o.i >= 0 && o.i < PLAY[o.k].S.length
export const cleanLog = L => (Array.isArray(L) ? L : []).filter(good).slice(0, LOG).map(o => ({ k: o.k, i: o.i, v: o.v ? 1 : 0, w: o.w === 'came' ? 'came' : 'went', at: typeof o.at === 'number' && o.at >= 0 && o.at <= 8.64e15 ? o.at : 0 })), cleanVs = v => [0, 1].map(i => Number.isInteger(v?.[i]) && v[i] >= 0 && v[i] < 1e5 ? v[i] : 0)
export const cleanVst = L => [...new Set((Array.isArray(L) ? L : []).filter(t => typeof t === 'string' && good({ k: t.slice(0, -1), i: +t.slice(-1) })))]
