// 바닷가에서 벌어지는 일. 펫이 스스로 다녀오기도 하고, 가 있는 동안 하나씩 일이 생긴다. 고르면 그대로 되고, 못 보고 지나쳐도 펫이 제 성격대로 고른다. 벌은 없다
const MIN = 6e4, H = 36e5
/** wait 도착하고 얼마 뒤에, hold 얼마나 기다리나, day 하루에 몇 번, cap 하루 도토리, stay 스스로 간 나들이의 길이, gap 스스로 가는 사이, near 오늘 곁에 있은 초 */
export const SHO = { wait: 4e4, hold: 4 * MIN, day: 3, cap: 10, stay: 15 * MIN, gap: 2.5 * H, near: 900, rare: .1, again: 14 * 24 * H, twice: 2 * 24 * H }
/** 바닷가에서만 얻는 것. 도감에 남고, 선물하거나 재료로 쓰지 않는다 */
export const SOUV = { conch: ['노래하는 소라', 'shore', 1], seaglass: ['바다 유리', 'shore', 1], turtlestone: ['거북 조약돌', 'shore', 2], lighthouse: ['모모의 작은 등대', 'shore', 2], whaledrop: ['고래 물방울', 'shore', 3] }
/** 일마다: n 이름, p 그림, hi 멀리서 보이는 한마디, t 펫의 말, a 고를 것, r 고른 것마다 나오는 일([말, 기념품, 나올 확률]), by 성격마다 스스로 고르는 것([몇째, 말]), d 일기 한 줄 */
export const EV = {
  // ── 이어지는 이야기 ──
  letter: { n: '병에 든 편지', S: [
    { p: 'bottle', hi: '병이 떠내려왔어요!', t: '안에 편지가 있어요. 「거기 누구 있나요? 여기는 아주 작은 섬이에요. 모모가」', a: ['반갑다고 답장하기', '섬에서 뭘 먹는지 묻기'], after: 20 * H, d: '바다에 편지를 띄웠다. 답장이 올까.',
      r: [[['반가워요, 하고 크게 썼어요. 잘 떠가야 할 텐데요']], [['거기는 뭐가 맛있냐고 물어봤어요. 답장이 올까요?']]],
      by: { sweet: [0, '하트를 세 개 그려서 띄웠어요'], slow: [0, '천천히 쓰다 보니 두 글자만 썼어요. 「안녕」'], curious: [1, '궁금한 걸 열두 개나 적었어요'], foodie: [1, '뭐가 맛있냐고 물어봤어요. 제일 중요하잖아요'], proud: [0, '심심해서 답장한 거예요. 안 기다려요'] } },
    { p: 'bottle', hi: '모모한테서 답장이 왔어요!', t: ['「반갑다고 해 준 건 처음이에요! 저는 등대를 지켜요. 밤에 불빛이 보이나요?」', '「섬에서는 미역국이 제일 맛있어요! 저는 등대를 지켜요. 밤에 불빛이 보이나요?」'], a: ['보인다고 하기', '여기서 손 흔들기'], after: 30 * H, d: '모모는 등대를 지킨다고 했다. 밤에 바다 쪽을 한참 봤다.',
      r: [[['보인다고 썼어요. 정말로 조금 반짝인 것 같아요']], [['바다 쪽으로 한참 손을 흔들었어요. 팔이 아파요']]],
      by: { sweet: [1, '두 손으로 흔들었어요. 저쪽에서도 흔들었을 거예요'], slow: [0, '보인다고 썼어요. 보다가 잠들 뻔했지만요'], curious: [0, '등대가 몇 층인지도 물어봤어요'], foodie: [0, '보인다고 했어요. 미역국 냄새도 나는 것 같다고요'], proud: [1, '파리를 쫓은 거예요. 손 흔든 거 아니에요'] } },
    { p: 'bottle', hi: '병이 또 왔어요!', t: '「불빛을 봐 주는 친구가 생기다니! 저, 거기로 놀러 가도 돼요?」', a: ['언제든 와요!', '맛있는 거 들고 와요'], after: 44 * H, d: '모모가 놀러 온다고 했다. 뭘 보여 줄지 생각해 뒀다.',
      r: [[['언제든 오라고 썼어요! 모래성을 미리 지어 둘까요?']], [['맛있는 걸 꼭 들고 오라고 밑줄까지 그었어요']]],
      by: { sweet: [0, '빨리 오라고 다섯 번 썼어요'], slow: [0, '천천히 와도 된다고 썼어요. 저도 느리거든요'], curious: [0, '오는 길을 그림으로 그려 달라고 했어요'], foodie: [1, '미역국은 식으면 맛없으니까 뛰어오래요, 제가'], proud: [0, '오든지 말든지... 아니, 오라고 썼어요'] } },
    { p: 'momo', hi: '저기 튜브 타고 오는 거, 모모예요!', t: '모모는 조그만 소라게였어요! 등대 불빛을 등에 지고 왔대요', a: ['꼭 안아 주기', '같이 모래 놀이'], d: '모모가 왔다. 생각보다 작고, 생각보다 말이 많았다.',
      r: [[['모모가 웃다가 껍데기 속으로 쏙 들어갔어요. 작은 등대를 선물로 두고 갔어요', 'lighthouse', 1]], [['둘이서 모래 등대를 지었어요. 모모가 진짜 등대도 하나 주고 갔어요', 'lighthouse', 1]]],
      by: { sweet: [0, '꼭 안아 줬어요! 모모가 작은 등대를 주고 갔어요'], slow: [1, '둘이 앉아서 바다만 봤어요. 모모가 작은 등대를 주고 갔어요'], curious: [1, '껍데기 속을 구경했어요. 모모가 작은 등대를 주고 갔어요'], foodie: [1, '미역국을 나눠 먹었어요. 모모가 작은 등대도 주고 갔어요'], proud: [0, '모모가 먼저 안았어요. 작은 등대는... 잘 둘게요'] } },
  ] },
  turtle: { n: '아기 거북', S: [
    { p: 'baby', hi: '아기 거북이 길을 잃었나 봐요', t: '바다는 저쪽인데 자꾸 이쪽으로 와요. 어떻게 도와줄까요?', a: ['바다까지 길 파 주기', '그늘 만들어 주기'], after: 44 * H, d: '아기 거북이 바다로 가는 걸 봤다. 한 번 돌아봤다.',
      r: [[['길을 파 줬더니 아장아장 바다로 갔어요. 한 번 돌아봤어요']], [['제 그림자에서 쉬다가 바다로 갔어요. 한 번 돌아봤어요']]],
      by: { sweet: [1, '옆에서 같이 걸어 줬어요. 바다까지요'], slow: [1, '제가 느려서 속도가 딱 맞았어요. 바다까지 같이 갔어요'], curious: [0, '길을 파다가 조개도 찾았어요. 거북은 바다로 잘 갔어요'], foodie: [0, '간식 냄새로 바다 쪽을 알려 줬어요. 잘 갔어요'], proud: [0, '마침 땅을 파고 싶었어요. 거북이 그 길로 갔을 뿐이에요'] } },
    { p: 'turtle', hi: '어, 그때 그 거북이에요!', t: ['그새 많이 컸어요. 등에 모래 길 같은 줄이 생겼어요', '그새 많이 컸어요. 제 그림자를 기억하고 찾아왔대요'], a: ['같이 헤엄치기', '등 닦아 주기'], after: 20 * H, d: '거북이 다시 왔다. 나를 기억하고 있었다.',
      r: [[['등을 타고 한 바퀴 돌았어요! 조약돌도 하나 물어다 줬어요', 'turtlestone', 1]], [['등이 반짝반짝해졌어요. 고맙다고 조약돌을 물어다 줬어요', 'turtlestone', 1]]],
      by: { sweet: [1, '등을 닦아 주고 리본도 매 줬어요. 조약돌을 선물로 받았어요'], slow: [0, '등에 탔다가 잠들었어요. 깨 보니 조약돌을 쥐고 있었어요'], curious: [0, '바닷속을 구경했어요! 조약돌도 하나 받았어요'], foodie: [0, '미역밭까지 데려다줬어요. 조약돌도 하나 받았어요'], proud: [1, '더러워서 닦아 준 거예요. 조약돌은 받아 둘게요'] } },
  ] },
  // ── 가벼운 일. 다시 만나면 다른 일이 벌어진다 ──
  crab: { n: '게의 도전장', p: 'crabby', hi: '게가 길을 막았어요!', t: ['가위를 들고 가위바위보를 하재요. 뭘 낼까요?', '게가 또 왔어요. 밤새 연습했대요. 뭘 낼까요?'], a: ['가위', '바위', '보'], d: '게와 가위바위보를 했다. 게는 가위만 낸다.',
    r: [[['비겼어요! 게가 “통했다” 하고 악수를 청했어요'], ['또 비겼어요. 이제 우리 친구 같아요']], [['이겼어요! 게가 분해서 옆으로 뛰어갔어요', 0, 0, 1], ['이겼어요! 게는 가위밖에 못 낸대요. 비밀이래요', 0, 0, 1]], [['졌어요... 게가 두 손을 들고 한 바퀴 돌았어요'], ['졌어요. 게가 오늘 처음 이겼다고 울었어요. 잘한 것 같아요']]],
    by: { sweet: [2, '일부러 졌어요. 게가 정말 좋아했어요'], slow: [0, '늦게 냈더니 게가 기다려 줬어요. 비겼어요'], curious: [1, '게 손을 잘 보고 바위를 냈어요. 이겼어요!'], foodie: [2, '보를 냈는데 손에 과자가 있었어요. 게가 과자를 이겼어요'], proud: [1, '이겼어요. 당연하죠'] } },
  castle: { n: '모래성과 파도', p: 'bucket', hi: '파도가 모래성으로 와요!', t: ['큰 파도가 오기 전에 뭘 할까요?', '이번 파도는 더 크대요. 뭘 할까요?'], a: ['탑을 더 높이', '앞에 둑 쌓기'], d: '모래성을 지켰다. 반쯤은.',
    r: [[['삼 층까지 쌓았는데 파도가 한 입 먹고 갔어요. 이 층이 됐어요'], ['파도가 발끝까지만 왔어요! 탑 꼭대기에 깃발도 꽂았어요', 'seaglass', .5, 1]], [['둑이 파도를 막았어요! 게들이 이사 왔어요', 0, 0, 1], ['둑만 멋지게 쌓고 성 짓는 걸 깜빡했어요']]],
    by: { sweet: [1, '무너지지 말라고 밤새 안아 줄 뻔했어요. 둑이 막아 줬어요'], slow: [1, '둑을 쌓는 동안 파도가 먼저 가 버렸어요. 이긴 거죠?'], curious: [0, '탑 위에서 보니까 섬이 하나 보여요!'], foodie: [0, '탑을 케이크처럼 쌓았어요. 파도가 한 입 먹었어요'], proud: [0, '제 성이에요. 파도도 돌아갔어요'] } },
  conch: { n: '소라의 소리', p: 'conch', hi: '소라에서 소리가 나요', t: ['귀에 대 볼까요? 무슨 소리 같아요?', '저번 그 소라예요. 오늘은 무슨 소리일까요?'], a: ['파도 소리', '누가 부르는 소리'], d: '소라를 귀에 대고 한참 있었다. 바다가 들어 있었다.',
    r: [[['쏴아... 바다가 이 안에 들어 있나 봐요', 'conch', .5], ['파도가 “또 와” 하고 말했어요. 진짜예요', 'conch', .7]], [['“여보세요?” 했더니 “여보세요?” 하고 대답했어요', 'conch', .5], ['집사 목소리랑 비슷했어요. 그래서 오래 들었어요', 'conch', .7]]],
    by: { sweet: [1, '집사가 부르는 소리 같아서 얼른 뛰어올 뻔했어요'], slow: [0, '파도 소리를 듣다가 잠들었어요. 좋은 소라예요'], curious: [1, '안에 누가 사는지 물어봤어요. 비밀이래요'], foodie: [0, '보글보글 소리예요. 국 끓이는 줄 알았어요'], proud: [0, '그냥 파도 소리예요. 세 번 더 들었지만요'] } },
  foot: { n: '두 줄 발자국', p: 'steps', hi: '모래에 발자국이 있어요', t: ['큰 것과 작은 것, 두 줄이에요. 어느 쪽을 따라갈까요?', '오늘도 발자국이 두 줄이에요. 어느 쪽일까요?'], a: ['큰 발자국', '작은 발자국'], d: '발자국을 따라갔다. 끝까지 가 보면 늘 뭔가 있다.',
    r: [[['한참 따라갔더니 제 발자국이었어요. 섬을 한 바퀴 돌았나 봐요'], ['갈매기가 장화를 신고 있었어요. 발이 시리대요', 'seaglass', .4]], [['끝에 둥근 유리 조각이 있었어요. 바다가 깎아 준 거래요', 'seaglass', 1], ['병아리만 한 게들이 줄넘기를 하고 있었어요', 0, 0, 1]]],
    by: { sweet: [1, '작은 발자국 옆에 제 발자국도 찍어 줬어요'], slow: [1, '따라가다가 쉬고, 또 쉬었어요. 해가 다 갔어요'], curious: [0, '큰 쪽이죠! 끝에 갈매기가 장화를 신고 있었어요'], foodie: [0, '과자 가게로 가는 발자국일 줄 알았는데 아니었어요'], proud: [0, '제 발이 더 커요. 재 봤어요'] } },
  // ── 같이 하는 놀이 ──
  skip: { n: '물수제비', p: 'flat', hi: '납작한 돌을 찾았어요!', t: ['물수제비 해 볼까요? 돌이 물에 닿을 때 「통!」을 눌러 주세요', '오늘 돌은 더 납작해요. 돌이 물에 닿을 때 「통!」이에요'], a: ['같이 하기'], game: 1, d: '물수제비를 했다. 돌이 통통 뛰어갔다.',
    r: [[['']]], by: { sweet: [0, '세 번 튕겼어요! 집사한테 보여 주고 싶었는데'], slow: [0, '던지기 전에 돌이 따뜻해져서 그냥 쥐고 있었어요'], curious: [0, '네 번 튕겼어요! 돌이 어디까지 갔을까요?'], foodie: [0, '두 번 튕겼어요. 돌이 꼭 쿠키처럼 생겼었어요'], proud: [0, '다섯 번이요. 못 봤어요? 정말 다섯 번이었는데'] } },
  // ── 드문 일. 고를 것 없이 보기만 한다 ──
  whale: { n: '고래가 지나간 날', p: '', rare: 1, hi: '쉿... 저기 바다 좀 봐요!', t: '', a: [], d: '고래를 봤다. 정말로 봤다. 산만 했다.', r: [], show: [['고래예요! 진짜 고래예요! 물방울이 여기까지 튀었어요', 'whaledrop', 1, 1], ['또 만났어요! 저를 알아보고 물을 뿜은 것 같아요', 0, 0, 1]] },
}
/** 처음 만나는 차례. 다 만난 뒤에는 오래된 것부터 섞는다 */
export const FIRST = ['letter', 'skip', 'turtle', 'crab', 'foot', 'conch', 'castle'], LIGHT = ['crab', 'castle', 'conch', 'foot', 'skip']
const has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), int = (v, lo, hi, d = lo) => Number.isInteger(v) && v >= lo && v <= hi ? v : d, time = v => Number.isFinite(v) && v >= 0 && v <= 4e12 ? v : 0
export const sho0 = () => ({ day: '', n: 0, a: 0, trip: 0, away: 0, seen: {}, last: [], on: {}, th: {}, now: null, best: 0, show: null, di: '' })
/** 저장에서 읽은 것을 믿을 수 있는 모양으로 */
export function cleanSho(q) {
  if (!q || typeof q !== 'object' || Array.isArray(q)) return null; const b = sho0()
  b.day = typeof q.day === 'string' && /^\d{4}-\d{1,2}-\d{1,2}$/.test(q.day) ? q.day : ''; b.n = int(q.n, 0, SHO.day); b.a = int(q.a, 0, SHO.cap); b.trip = time(q.trip); b.away = time(q.away); b.best = int(q.best, 0, 99); b.di = has(EV, q.di) ? q.di : ''
  for (const k in EV) { const n = int(q.seen?.[k], 0, 99999); if (n) b.seen[k] = n } for (const k in EV) if (time(q.on?.[k])) b.on[k] = q.on[k]; b.last = (Array.isArray(q.last) ? q.last : []).filter(k => has(EV, k)).slice(-3)
  for (const k in EV) if (EV[k].S && q.th?.[k] && typeof q.th[k] === 'object') b.th[k] = { st: int(q.th[k].st, 0, EV[k].S.length + 1), at: time(q.th[k].at), c: int(q.th[k].c, 0, 2) }
  if (has(EV, q.now?.id) && time(q.now.at)) b.now = { id: q.now.id, at: q.now.at, ...(q.now.w ? { w: 1 } : {}) }; if (has(SOUV, q.show?.id) || ['shell', 'stone'].includes(q.show?.id)) b.show = { id: q.show.id, at: time(q.show.at) }
  return b
}
/** 지금 보여 줄 장면. 이어지는 이야기는 몇째인지에 따라, 가벼운 일은 전에 만났는지에 따라 말이 다르다 */
export function shoCard(s) {
  const q = s.sho, id = q?.now?.id; if (!id) return null; const e = EV[id], t = q.th[id], st = e.S ? t?.st ?? 0 : 0, c = e.S ? e.S[st] : e; if (!c) return null; const k = e.S ? t?.c ?? 0 : Math.min(1, q.seen[id] ?? 0)
  return { id, st, n: e.n, p: c.p, hi: c.hi, t: Array.isArray(c.t) ? c.t[Math.min(k, c.t.length - 1)] : c.t, a: c.a, game: e.game ? 1 : 0, rare: e.rare ? 1 : 0 }
}
export const roll = (s, day) => { const q = s.sho ??= sho0(); if (q.day !== day) Object.assign(q, { day, n: 0, a: 0, di: '' }); return q }
/** 다시 겪어도 될 만큼 지났나. 두 번째는 다른 말이 나오니 이틀, 세 번째부터는 같은 말이라 두 주. 물수제비는 놀이라 이틀 */
const rested = (q, k, now) => { const t = q.on[k] ?? 0; return !t || now < t || now - t >= (k === 'skip' || (q.seen[k] ?? 0) < 2 ? SHO.twice : SHO.again) }
const light = (q, now) => LIGHT.filter(k => !q.last.includes(k) && rested(q, k, now))
/** 이어지는 이야기 가운데 때가 된 것 */
const due = (q, now) => Object.keys(EV).filter(k => EV[k].S && q.th[k] && q.th[k].st < EV[k].S.length && now >= q.th[k].at)
export function nextSho(s, now, rnd = Math.random) {
  const q = s.sho ?? sho0(), d = due(q, now); if (d.length) return d[0]; const f = FIRST.find(k => !q.seen[k] && !q.th[k]), met = Object.values(q.seen).reduce((a, b) => a + b, 0)
  if (met > 3 && !q.last.includes('whale') && rested(q, 'whale', now) && rnd() < SHO.rare * (q.seen.whale ? .4 : 1 + met / 20)) return 'whale'; if (f) return f
  const L = light(q, now); if (!L.length) return ''; const lo = Math.min(...L.map(k => q.seen[k] ?? 0)), M = L.filter(k => (q.seen[k] ?? 0) <= lo + 1); return M[Math.min(M.length - 1, rnd() * M.length | 0)]
}
/** 새로 겪을 일이 남았나 */
const any = (q, now) => !q || !!due(q, now).length || FIRST.some(k => !q.seen[k] && !q.th[k]) || !!light(q, now).length
/** 스스로 다녀올 때인가. 할 일이 있을 때만 가고, 하루 세 번을 넘기지 않는다 */
export const wants = (s, now, day) => { const q = s.sho, n = q?.day === day ? q.n : 0; return !!s.opt.roam && s.days >= 2 && s.tips.how > 8 && s.today.near >= SHO.near && n < SHO.day && any(q, now) && now - Math.max(q?.away ?? 0, s.place?.till ?? 0) >= SHO.gap }
/** 바닷가에 있는 동안 1초마다. 새 일이 생기면 그 이름을 돌려준다 */
export function shoTick(s, now, day, here, idle, rnd = Math.random) {
  const q = roll(s, day); if (q.now || !here || q.n >= SHO.day || q.trip === s.place.at || now - s.place.at < SHO.wait || s.place.till - now < 9e4 || idle > 120) return null
  q.trip = s.place.at; const id = nextSho(s, now, rnd); if (!id) return null; if (EV[id].S) q.th[id] ??= { st: 0, at: 0, c: 0 }; q.now = { id, at: now }; q.n++; return id
}
/** 폰을 닫아 둔 동안 혼자 다녀온 것으로 친다. 하루 세 번과 사이 시간은 PC와 같다. w: 집사가 열어서 고를 때까지 기다린다(사흘이 지나면 펫이 고른다) */
const KEEP = 72 * H
export function shoHome(s, now, day, rnd = Math.random) {
  const q = roll(s, day); if (q.now) { q.now.w = 1; return q.now.id } if (!(s.opt.roam ?? 1) || q.n >= SHO.day || now - Math.max(q.away, s.place?.till ?? 0) < SHO.gap) return null
  const id = nextSho(s, now, rnd); if (!id) return null; if (EV[id].S) q.th[id] ??= { st: 0, at: 0, c: 0 }; q.now = { id, at: now, w: 1 }; q.away = now; q.n++; return id
}
/** 기다릴 만큼 기다렸나. 바닷가를 떠났어도 펫이 마저 한다 */
export const shoLate = (s, now, here) => !!s.sho?.now && (s.sho.now.w ? !(now - s.sho.now.at < KEEP && now >= s.sho.now.at) : !here || now - s.sho.now.at >= SHO.hold || now < s.sho.now.at)
/** i: 몇째를 골랐나, 'me'면 못 봐서 펫이 고른다, 'you'면 펫에게 맡겼다. n: 물수제비를 몇 번 튕겼나. 돌려주는 것: { id, i, t 말, keep 기념품, fresh, a 도토리 } */
export function shoEnd(s, i, n, now, day, rnd = Math.random) {
  const q = s.sho, c = shoCard(s); if (!c) return null; roll(s, day); const e = EV[c.id], S = e.S ? e.S[c.st] : e, was = q.seen[c.id] ?? 0, me = i === 'me', own = (me || i === 'you') && !e.rare, by = e.rare ? null : S.by[s.nature] ?? S.by.sweet
  if (!own && !e.rare && !(Number.isInteger(i) && i >= 0 && i < c.a.length)) return null; const k = own ? by[0] : i, L = e.rare ? e.show : S.r[k]; let [t, keep, p, win] = L[Math.min(L.length - 1, e.S ? 0 : was % L.length)]
  if (e.rare && was) [t, keep, p, win] = e.show[1]; if (own) { t = by[1]; if (p < 1) keep = 0 } else if (e.game) { n = int(n, 0, 99); t = n > 8 ? `${n}번! 돌이 수평선까지 갔어요!` : n > 4 ? `${n}번이나 튕겼어요! 우리 잘하죠?` : n > 1 ? `${n}번 튕겼어요. 다음엔 더 멀리 보내요` : n ? '한 번 튕기고 퐁당! 돌이 헤엄을 못 치나 봐요' : '퐁당. 바로 가라앉았어요. 물고기가 놀랐겠어요'; win = n > 4; if (n > q.best) { if (q.best) t += ' 새 기록이에요!'; q.best = n } }
  if (keep && !(rnd() < p)) keep = 0; if (keep && e.S === undefined && s.finds[keep] && rnd() < .6) keep = 0
  const a = Math.min(SHO.cap - q.a, me ? 1 : win ? 3 : 2); q.a += a; s.acorn += a; q.seen[c.id] = was + 1; q.on[c.id] = now; q.last = [...q.last.filter(x => x !== c.id), c.id].slice(-3); q.now = null; q.di = c.id; if (e.S) q.th[c.id] = { st: c.st + 1, at: now + (S.after ?? 20 * H), c: k }
  let fresh = false; if (keep) { fresh = !s.finds[keep]; s.finds[keep] = (s.finds[keep] ?? 0) + 1; s.today.finds++; q.show = { id: keep, at: now } } return { k: 'shoend', id: c.id, st: c.st, i: me ? -1 : k, t, keep: keep || '', fresh, a, auto: me ? 1 : 0 }
}
/** 거북이 집까지 놀러 올 때인가. 한 번뿐이다. 그 뒤로는 바닷속 배경에서 리본을 매고 헤엄친다 */
export const guestDue = (s, now) => { const t = s.sho?.th.turtle, n = EV.turtle.S.length; return !!t && t.st === n && now >= t.at }
export const guestDone = s => { const t = s.sho?.th.turtle; if (t) t.st = EV.turtle.S.length + 1 }
export const bow = s => (s?.sho?.th.turtle?.st ?? 0) > EV.turtle.S.length
/** 일기에 적을 한 줄 */
export const shoDiary = s => { const q = s.sho; if (!q?.di || q.day !== s.today.day) return ''; const e = EV[q.di]; return e.S ? e.S[Math.max(0, Math.min(e.S.length, q.th[q.di]?.st ?? 1) - 1)].d : e.d }
/** 수첩: 만난 일과 아직 못 만난 일 */
export const shoBook = s => Object.keys(EV).map(k => { const n = s.sho?.seen[k] ?? 0, t = s.sho?.th[k], m = EV[k].S?.length ?? 0; return { k, n, name: n ? EV[k].n : '???', step: m && t ? `${Math.min(m, t.st)} / ${m}` : '', end: m ? (t?.st ?? 0) >= m : n > 0 } })
