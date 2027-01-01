// 뽑기와 비밀. 다이아는 같이 지내면 모이고 팔지 않는다. 같은 것은 두 번 나오지 않고, 확률은 화면에 다 적는다.
export const LUCK = { cost: 3, day: 1, week: 3, start: 6, sure: 10, pick: [4, 6, 10, 15], book: [10, 25, 50, 75, 100, 150], bonus: 2, want: 1 } // pick: 진열장에서 골라 데려올 때 값, book: 도감이 이만큼 찰 때마다 bonus개, want: 오늘의 부탁을 다 들어줬을 때, sure: 이만큼 뽑는 동안 안 나왔으면 다음은 반드시 「뽑기에만」
export const GRADE = [['흔한 것', 55], ['예쁜 것', 30], ['귀한 것', 10], ['뽑기에만', 5]]
/** 뽑기에서만 나오는 모자 */
export const WEAR3 = { berryhat: { s: 'hat', name: '딸기 모자', g: 1 }, mushhat: { s: 'hat', name: '버섯 모자', g: 1 }, froghat: { s: 'hat', name: '개구리 모자', g: 1 }, planet: { s: 'hat', name: '행성 모자', g: 1 }, shellhat: { s: 'hat', name: '알껍데기', g: 1 }, breadhat: { s: 'hat', name: '식빵 모자', g: 1 }, cloudhat: { s: 'hat', name: '구름 모자', g: 1 }, moonhat: { s: 'hat', name: '초승달', g: 1 }, cakehat: { s: 'hat', name: '조각 케이크', g: 1 }, tuliphat: { s: 'hat', name: '튤립 모자', g: 1 }, fairywing: { s: 'back', name: '요정 날개', g: 1 }, dragonwing: { s: 'back', name: '아기 용 날개', g: 1 }, fireflies: { s: 'aura', name: '반딧불', g: 1 }, autumn: { s: 'aura', name: '가을바람', g: 1 }, ghosthat: { s: 'hat', name: '꼬마 유령', x: 1 }, slimecrown: { s: 'hat', name: '말랑 왕관', x: 1 }, shroomcap: { s: 'hat', name: '대장 버섯 갓', x: 1 }, gemhorn: { s: 'hat', name: '수정 뿔', x: 1 }, yetihat: { s: 'hat', name: '설인 털모자', x: 1 }, magmahorn: { s: 'hat', name: '용암 뿔', x: 1 }, voidcrown: { s: 'hat', name: '심연의 관', x: 1 }, borihat: { s: 'hat', name: '보리의 빨간 천', x: 1 }, threehat: { s: 'hat', name: '세 갈래 꽃', x: 1 } }
/** 아직 없는 것들: [종류, id, 등급] */
export function pool(s, DECOR, WEAR, ROOM) { const L = [], g = c => c < 300 ? 0 : c < 900 ? 1 : 2; for (const k in DECOR) if (DECOR[k].c && !s.decor.includes(k)) L.push(['decor', k, g(DECOR[k].c)]); for (const k in WEAR) if (!s.wear.includes(k) && (WEAR[k].c || WEAR[k].g)) L.push(['wear', k, WEAR[k].g ? 3 : g(WEAR[k].c)]); for (const p in ROOM) for (const id in ROOM[p]) if (Array.isArray(ROOM[p][id]) && ROOM[p][id][1] && !s.own.includes(p + '.' + id)) L.push(['room', p + '.' + id, g(ROOM[p][id][1])]); return L }
/** 등급을 먼저 정하고 그 안에서 하나. 다 모은 등급은 남은 등급끼리 나눈다 */
/** 오늘의 진열장 셋. 날마다 바뀌고, 하나는 뽑기에만 있는 것 */
const mix = t => { let a = 2166136261; for (const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619); a = Math.imul(a ^ a >>> 15, 2246822507); return (a ^ a >>> 13) >>> 0 }
export function shelf(L, key) { const S = L.map(q => [q, mix(key + q[1])]).sort((a, b) => a[1] - b[1]).map(q => q[0]), out = []; for (const f of [q => q[2] < 2, q => q[2] === 2, q => q[2] === 3]) { const q = S.find(q => f(q) && !out.includes(q)); if (q) out.push(q) } for (const q of S) if (out.length < 3 && !out.includes(q)) out.push(q); return out.map(q => [...q, LUCK.pick[q[2]]]) }
export const odds = L => { const has = GRADE.map(([, w], i) => L.some(q => q[2] === i) ? w : 0), t = has.reduce((a, b) => a + b, 0); return has.map(w => t ? w / t * 100 : 0) }
export function draw(L, miss, rnd) { let g = 3; if (!(miss >= LUCK.sure && L.some(q => q[2] === 3))) { let r = rnd() * 100; const o = odds(L); g = o.findIndex(w => (r -= w) < 0); if (g < 0) g = L.at(-1)[2] } const l = L.filter(q => q[2] === g); return l[rnd() * l.length | 0] }
/** 숨은 직업. 재주 옷으로 갈아입는다 */
export const HIDDEN = { nightpost: { name: '한밤의 우체부', d: '전하지 못한 말을 밤에 배달해요' }, woodsdoc: { name: '숲속 의사', d: '아픈 아이 옆에 끝까지 있어 줘요' }, starmail: { name: '별 배달부', d: '일 년을 모아 별 하나를 가져와요' }, doorkeep: { name: '문지기', d: '아무도 문밖에서 기다리지 않게 해요' } }
const H = t => new Date(t).getHours(), MD = t => { const d = new Date(t); return (d.getMonth() + 1) * 100 + d.getDate() }, v = (s, k) => s.heart?.[k] ?? 0
/** 비밀: name 이름, hint 못 찾았을 때 보이는 귀띔, t 찾았을 때 하는 말, f 찾았나, wear·form 받는 것. 놓치면 영영 못 얻는 것은 두지 않는다 */
export const SECRETS = {
  four: { name: '4시 44분', hint: '시계의 숫자가 모두 같아지는 때', t: '방금 뒤에 누구 지나갔어요. 모자를 두고 갔는데요?', wear: 'ghosthat', f: (s, t) => H(t) % 12 === 4 && new Date(t).getMinutes() === 44 },
  bori: { name: '그 이름', hint: '오래된 이야기에 나오는 강아지의 이름', t: '그 이름, 어디서 들어 본 것 같아요. 아주 오래전에요', wear: 'borihat', f: s => s.name === '보리' },
  three: { name: '세 갈래 마음', hint: '바름도 장난도 다정함도 똑같이', t: '착하기도 하고 얄밉기도 하고 따뜻하기도 해요. 그게 저예요', wear: 'threehat', f: s => v(s, 'just') >= 5 && v(s, 'just') === v(s, 'sly') && v(s, 'sly') === v(s, 'warm') },
  post: { name: '열 번의 문', hint: '친구네 문을 열 번 두드리면', t: '이제 길을 다 외웠어요. 밤에도 갈 수 있어요', form: 'nightpost', f: s => s.pals.reduce((a, p) => a + (p.went ?? 0), 0) >= 10 },
  care: { name: '끝까지', hint: '아팠던 아이가 다 나은 날', t: '아파 봐서 알아요. 옆에 있어 주는 게 제일 좋은 약이에요', form: 'woodsdoc', f: s => s.cured > 0 },
  year: { name: '삼백예순다섯', hint: '해가 한 바퀴 도는 동안', t: '별을 하나 가져왔어요. 일 년 동안 모은 빛이에요', form: 'starmail', f: s => s.days >= 365 },
  door: { name: '모두 집에', hint: '셋이 살고, 아무도 두고 오지 않으면', t: '오늘은 문 앞에 아무도 없어요. 다 집에 있으니까요', form: 'doorkeep', f: s => !s.egg && s.pets.filter(p => p.left === 0 && !p.egg).length >= 2 && !s.pets.some(p => p.left > 0) },
  hands: { name: '닳은 손', hint: '하루에 쉰 번', t: '오늘 오십 번이나 쓰다듬었어요. 손 괜찮아요?', f: s => s.today.pet >= 50 },
  late: { name: '야근 동무', hint: '자정이 지나도록 같이 집중하면', t: '이 시간까지 고생했어요. 저도 안 졸았어요. 조금만 졸았어요', f: (s, t) => H(t) < 4 && s.today.focus > 0 },
  snowday: { name: '흰 날의 약속', hint: '한 해가 저무는 스물다섯 번째 날', t: '선물이요? 저는 벌써 받았는데요. 오늘도 왔잖아요', f: (s, t) => MD(t) === 1225 },
  first: { name: '새 달력', hint: '달력을 새로 거는 날', t: '새해예요! 올해도 제가 먼저 인사할게요', f: (s, t) => MD(t) === 101 },
  silent: { name: '아무것도 안 하기', hint: '한 번도 쓰다듬지 않고 세 시간을 나란히', t: '아무 말도 안 했는데 좋았어요. 이런 날도 필요해요', f: s => s.today.near >= 10800 && !s.today.pet },
  full: { name: '빵빵', hint: '배가 가득 찬 한밤', t: '...못 움직이겠어요. 행복해요', f: (s, t, X) => (H(t) >= 22 || H(t) < 4) && s.today.fed >= X.full },
  shelf: { name: '박물관', hint: '물건 백 가지가 모이면', t: '우리 집에 표를 팔아도 되겠어요', f: s => Object.keys(s.finds).length >= 100 },
}
export const found = (s, now, X) => Object.keys(SECRETS).filter(k => !s.secrets[k] && SECRETS[k].f(s, now, X))
