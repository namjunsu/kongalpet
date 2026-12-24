// 짧은 모험: 가끔 초대장이 온다. 누르면 장소가 바뀌는 1~2분짜리 이야기가 펼쳐진다. 틀려도, 안 가도, 중간에 닫아도 잃는 것은 없다
// 장면: bg 배경 · who [동물, 가로%, 뒤집기] · me 우리 펫의 가로%(없으면 안 보인다) · t 글({n} 펫 이름) · 그리고 셋 중 하나
//   find [[그림, 가로%, 세로%, 이름, 눌렀을 때]] 0번이 정답 · catch [그림, 몇 번, 다 잡았을 때] · pick [[단추, 답, 결말]]
export const TALES = {
  snatch: { name: '사라진 {n}', d: '너구리들이 {n을} 찾고 있어요', icon: 'raccoon', ends: ['너구리네 단골 손님', '다 같이 우리 집으로'], S: [
    { bg: 'alley-dusk', who: [['raccoon', 34], ['raccoon', 62, 1]], me: 48, t: '“찾았다! 소문난 {n}!” 너구리들이 {n을} 번쩍 들더니 골목 안으로 달려가요!' },
    { bg: 'alley-night', who: [], t: '발자국이 여기서 끊겼어요. {n이} 흘린 것이 있을 거예요. 어디를 볼까요?', find: [['ribbon', 71, 62, '반짝이는 것', '{n}의 리본이에요! 골목 끝 언덕 쪽이에요'], ['mushroom', 18, 70, '버섯', '버섯이 재채기를 했어요. 여긴 아니래요'], ['bungeo', 44, 74, '붕어빵', '아직 따끈해요. 하지만 {n}의 것은 아니에요']] },
    { bg: 'path-dusk', who: [['raccoon', 80, 1]], t: '망보는 너구리가 도토리를 던지며 장난을 걸어요. 도토리를 다 잡으면 길을 비켜 준대요!', catch: ['acorn', 5, '“와, 빠르다! 졌어요. 이쪽이에요”'] },
    { bg: 'shelter-night', who: [['raccoon', 20], ['raccoon', 80, 1], ['raccoon', 66, 1]], me: 46, t: '{n이} 방석에 앉아 떡을 먹고 있어요. “왔어요? 얘네가 생일잔치에 손님이 없다고 해서요...” 너구리들이 고개를 숙여요.', pick: [['같이 축하해 주자', '노래를 부르자 막내 너구리가 울다가 웃었어요. 다음 잔치에도 꼭 오래요!', 0], ['우리 집에서 잔치하자', '너구리들이 짐을 싸는 데 3초 걸렸어요. 오늘 우리 집은 북적북적해요!', 1]] }] },
  moon: { name: '달나라 심부름', d: '달토끼가 도와 달래요', icon: 'rabbit', ends: ['달떡 장인', '별 줍는 아이'], S: [
    { bg: 'field-night', who: [['rabbit', 72, 1]], me: 34, t: '하늘에서 토끼가 톡 떨어졌어요. “달에서 떡을 찧다가 절굿공이를 놓쳤어요. 도와줄래요?”' },
    { bg: 'field-night', who: [['rabbit', 84, 1]], me: 12, t: '풀숲 어딘가에서 달그락 소리가 나요. 절굿공이는 어디 있을까요?', find: [['moonbit', 58, 72, '노랗게 빛나는 것', '달빛이 묻은 절굿공이예요! 이제 달까지 올라가요'], ['mitten', 30, 74, '장갑 한 짝', '한 짝만 있는 장갑이에요. 누가 찾고 있겠어요'], ['dandelion', 72, 78, '민들레', '후 불었더니 토끼가 재채기했어요']] },
    { bg: 'moon', who: [['rabbit', 78, 1]], me: 22, t: '달에 도착했어요! 몸이 둥실둥실해요. 떠다니는 떡을 잡아 주세요!', catch: ['tteok', 6, '바구니가 가득 찼어요. {n}의 볼도 가득 찼어요'] },
    { bg: 'moon', who: [['rabbit', 70, 1]], me: 34, t: '“덕분에 살았어요! 답례로 하나 가르쳐 줄게요. 뭐가 좋아요?”', pick: [['떡 찧는 법', '쿵덕쿵덕! 한 번은 토끼 발을 찧을 뻔했어요. 그래도 제일 쫀득하대요', 0], ['별 줍는 법', '가만히 손을 내밀면 별이 내려앉는대요. {n}의 머리에 하나 앉았어요', 1]] }] },
  fair: { name: '들판의 깜짝 잔치', d: '동물 친구들이 우르르 모였어요', icon: 'dog', ends: ['춤의 왕', '간식 나눔이'], S: [
    { bg: 'field-day', who: [['dog', 12], ['fox', 28], ['chick', 66, 1], ['capybara', 82, 1]], me: 47, t: '들판에 가 보니 동물 친구들이 우르르 모여 있어요. “왔다! 이제 시작할 수 있어요!”' },
    { bg: 'field-day', who: [['capybara', 85, 1]], me: 12, t: '그런데 케이크에 꽂을 촛불이 없어졌대요. 대신할 만한 것을 찾아 주세요!', find: [['firefly', 62, 34, '깜빡이는 것', '반딧불이가 “제가 할게요!” 하고 케이크에 앉았어요'], ['persimmon', 36, 70, '감', '맛있지만 불은 안 켜져요'], ['shell', 52, 76, '조개껍데기', '바다 소리가 나요. 들판인데요?']] },
    { bg: 'yard-day', who: [['fox', 10], ['dog', 90, 1]], me: 50, t: '바람이 불어 간식이 날아가요! 어서 잡아요!', catch: ['berry', 6, '하나도 안 떨어뜨렸어요! 박수가 쏟아져요'] },
    { bg: 'yard-dusk', who: [['dog', 12], ['fox', 28], ['chick', 66, 1], ['capybara', 82, 1]], me: 47, t: '노을이 지고 잔치도 끝나 가요. {n}에게 마지막 순서를 맡긴대요.', pick: [['엉덩이춤을 추자', '{n이} 씰룩씰룩하자 카피바라까지 따라 췄어요. 카피바라가요!', 0], ['남은 간식을 나눠 주자', '가방마다 간식을 넣어 줬어요. 병아리 가방은 병아리보다 커졌어요', 1]] }] },
  rain: { name: '비 오는 날의 병아리', d: '누가 훌쩍이는 소리가 나요', icon: 'chick', ends: ['든든한 길잡이', '비 오는 날 친구'], S: [
    { bg: 'alley-rain', who: [['chick', 66, 1]], me: 36, t: '골목에서 병아리가 비를 맞고 있어요. “집에 가는 길을 까먹었어요...”' },
    { bg: 'alley-rain', who: [['chick', 24]], me: 12, t: '우선 비를 피해야 해요. 우산이 될 만한 것은 뭘까요?', find: [['mushroom', 74, 66, '커다란 버섯', '딱 맞아요! 둘이 써도 넉넉해요'], ['kite', 50, 30, '연', '바람에 날아갈 뻔했어요. 병아리가 조금 웃었어요'], ['popsicle', 40, 74, '아이스크림', '지금은 너무 추워요!']] },
    { bg: 'shelter-rain', who: [['chick', 28]], me: 14, t: '병아리가 떨어뜨린 구슬이 빗물에 떠내려가요!', catch: ['gem', 5, '다 찾았어요! “엄마가 준 거예요” 병아리가 꼭 쥐었어요'] },
    { bg: 'shelter-dusk', who: [['chick', 60, 1], ['duck', 84, 1]], me: 34, t: '비가 그치고 저 멀리서 누가 달려와요. “우리 아기!” 병아리가 {n을} 돌아봐요.', pick: [['집까지 바래다주자', '{n이} 앞장섰어요. 돌아오는 길은 조금 헤맸지만 비밀이에요', 0], ['또 놀자고 하자', '병아리가 새끼손가락을 내밀었어요. 병아리한테 새끼손가락이 있었네요?', 1]] }] },
}
export const QST = { stage: 2, days: 2, stay: 864e5, luck: .45, a: [12, 25], dia: 1 }, KEYS = Object.keys(TALES), ALL = KEYS.length * 2
const p2 = n => String(n).padStart(2, '0'), dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` }, gap = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5), num = t => { let a = 2166136261; for (const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619); a = Math.imul(a ^ a >>> 15, 2246822507); return ((a ^ a >>> 13) >>> 0) / 4294967296 }
/** {n} 이름 · {n이} {n을} 조사까지 */
export const tell = (t, name, josa) => t.replaceAll('{n이}', josa(name, '이', '가')).replaceAll('{n을}', josa(name, '을', '를')).replaceAll('{n}', name)
export const ends = s => KEYS.reduce((n, k) => n + ((s.qst?.got[k] ?? 0) & 1) + ((s.qst?.got[k] ?? 0) >> 1), 0)
export const invited = (s, now) => !!s.qst && !s.qst.st && now >= s.qst.at - 6e5 && now < s.qst.at + QST.stay && !s.egg && s.stage >= QST.stage ? s.qst.id : ''
/** 초대장이 올 때인가. 이틀에 한 번쯤, 엿새 넘게 비우지 않는다. 집사가 자리에 있을 때 온다 */
function due(s, now, idle) { const H = new Date(now).getHours(); if (s.egg || s.hide || s.visit || s.focus || s.stage < QST.stage || s.days < QST.days || s.tips.how < 9 || idle > 120 || H < 8 || H > 22 || s.today.near < 600) return false; const q = s.qst; if (!q) return true; const d = dayOf(now), n = gap(q.d, d); return n > 0 && !invited(s, now) && (n > 5 || num(s.uid + d + 'q') < QST.luck) }
export function letter(s, now, idle = 0) {
  if (!due(s, now, idle)) return []; const got = s.qst?.got ?? {}, L = KEYS.filter(k => k !== s.qst?.id), least = Math.min(...L.map(k => (got[k] ?? 0) ? 1 : 0)), fresh = L.filter(k => ((got[k] ?? 0) ? 1 : 0) === least), left = fresh.filter(k => got[k] !== 3), P = left.length ? left : fresh, id = P[Math.floor(num(s.uid + dayOf(now) + 'id') * P.length)]
  s.qst = { id, d: dayOf(now), at: now, st: 0, got }; return [{ k: 'qst', id }]
}
/** 끝까지 봤다. 처음 보는 결말에는 다이아도 준다 */
export function finish(s, id, e, now) { if (!id || invited(s, now) !== id || !(e === 0 || e === 1)) return []; const q = s.qst, bit = 1 << e, fresh = !((q.got[id] ?? 0) & bit), a = QST.a[+fresh]; q.st = 1; q.got = { ...q.got, [id]: (q.got[id] ?? 0) | bit }; s.acorn += a; if (fresh) s.dia += QST.dia; s.mood = Math.min(100, s.mood + 10); return [{ k: 'qstend', id, e, a, dia: fresh ? QST.dia : 0, fresh, name: TALES[id].ends[e] }] }
export const later = (s, now) => { if (invited(s, now)) s.qst.st = 2; return [] }
export function cleanQst(q) { if (!q || typeof q !== 'object' || !Object.hasOwn(TALES, q.id) || !/^\d{4}-\d\d-\d\d$/.test(q.d) || !Number.isFinite(q.at) || !(q.at >= 0 && q.at < 4e12)) return null; return { id: q.id, d: q.d, at: q.at, st: [0, 1, 2].includes(q.st) ? q.st : 2, got: Object.fromEntries(KEYS.filter(k => [1, 2, 3].includes(q.got?.[k])).map(k => [k, q.got[k]])) } }
