// 던전의 규칙: 펫이 혼자 내려가며 싸운다. 1초에 한 번 센다(engine.js의 tick). 꺼 둔 동안도 같은 규칙으로 센다. 화면은 home.js의 dgView, 띠에서는 strip.js의 delve
// 져도 잃는 것이 없다: 기운이 다하면 도망쳐 나와 쉬고, 다 쉬면 한 층 위에서 다시 내려간다. 아프거나 다치지 않는다(지칠 뿐이다). 마석과 도토리는 게임 안에서만 모은다
const M = (name, a, A, top, hi, bye) => ({ name, a, A, top, hi, bye }), CROWN = ['...o..o.oo.o..o...', '...oyoyoyyoyoyo...', '...oyyyyYYyyyyo...']
/** 던전의 몬스터. 그림은 monster.js의 몸통에 머리만 바꿔 쓴다 */
export const DGM = {
  slime: M('말랑 슬라임', '#7CC08A', '#4C8F5E', ['........oo........', '.......oaao.......', '......oaaaao......'], '말랑말랑, 못 지나가!', '말랑... 졌다...'),
  bat: M('동굴 박쥐', '#8E7CC3', '#5E4C93', ['..o............o..', '.oao..........oao.', '.oaao........oaao.'], '끼익! 여긴 내 천장이야', '끼익... 잘 가...'),
  shroom: M('독버섯', '#E4766E', '#B0443E', ['....oooooooooo....', '..oowaawwaawaaoo..', '.oaaaawaaaawaaaao.'], '먹으면 배 아플걸?', '안 먹어도... 아프네...'),
  sprout: M('덩굴 새싹', '#9CCB5B', '#6A9636', ['......oo.oo.......', '.....oaaoaao......', '......oaaao.......'], '감아 버릴 거야!', '풀렸다...'),
  gem: M('수정 벌레', '#7FD3E0', '#4A9AAD', ['....o....o....o...', '...owo..owo..owo..', '...oao..oao..oao..'], '반짝! 눈부시지?', '빛이... 꺼진다...'),
  mole: M('굴 두더지', '#B08A62', '#7C5C3A', ['.......oooo.......', '......oyYYyo......', '.....oooooooo.....'], '여긴 공사 중이야!', '퇴근할게...'),
  frost: M('서리 방울', '#A9D8F5', '#6BA4CC', ['...o....oo....o...', '..owo..owwo..owo..', '..oao..oaao..oao..'], '꽁꽁 얼려 주마', '녹는다...'),
  snow: M('눈덩이', '#DCEBF5', '#9DB8CC', ['......oooooo......', '.....owwwwwwo.....', '....owwwwwwwwo....'], '데굴데굴 깔아뭉갠다!', '부서졌다...'),
  ember: M('불씨', '#F2994A', '#C0621E', ['........o.........', '.......oyo..o.....', '......oyYyooyo....'], '앗 뜨거, 조심해!', '꺼진다...'),
  lizard: M('용암 도마뱀', '#D9483F', '#9C2B25', ['..o...o....o...o..', '.oro.oro..oro.oro.', '.oao.oao..oao.oao.'], '꼬리는 또 자라거든', '꼬리 살려...'),
  wisp: M('도깨비불', '#B8A6F0', '#7E68C8', ['.......oo.........', '......owwo........', '.....owwwwo.......'], '이리 와, 이리...', '스르르...'),
  shade: M('그림자', '#5A5A72', '#37374C', ['.o..............o.', '.oo............oo.', '.oao..........oao.'], '네 뒤에 있었지', '해가 뜬다...'),
  kslime: M('왕 슬라임', '#5FB36E', '#3A7F4B', CROWN, '내 동굴에 잘 왔다. 말랑하게 눌러 주마', '왕관은... 무거웠어...'),
  kshroom: M('버섯 대장', '#D95F8A', '#9E3560', CROWN, '포자 맛 좀 볼 테냐!', '숲은... 네 거다...'),
  golem: M('수정 골렘', '#5FB8C9', '#357F92', CROWN, '쿵. 쿵. 지나갈 수 없다', '금이... 갔다...'),
  yeti: M('설인 대장', '#CFE4F2', '#8FAEC4', CROWN, '추운 데서 오래 버텼지', '따뜻한 데로... 갈게...'),
  magma: M('용암 거인', '#E9622E', '#A83C14', CROWN, '다 녹여 버리겠다!', '식는다... 식어...'),
  voidk: M('심연의 왕', '#6D5AA8', '#3E2F70', CROWN, '여기까지 온 건 네가 처음이다', '다음엔... 더 깊이서 보자...'),
}
export const ZONES = [
  { n: '이끼 동굴', m: ['slime', 'bat'], b: 'kslime', c: ['#3E6B4E', '#22382C', '#6FA37C'] }, { n: '버섯 숲굴', m: ['shroom', 'sprout'], b: 'kshroom', c: ['#6B3E5A', '#33202C', '#C77CA0'] }, { n: '수정 굴', m: ['gem', 'mole'], b: 'golem', c: ['#2F5F72', '#162F3A', '#7FD3E0'] },
  { n: '얼음 굴', m: ['frost', 'snow'], b: 'yeti', c: ['#5C7F9C', '#2B3E50', '#CFE4F2'] }, { n: '용암 굴', m: ['ember', 'lizard'], b: 'magma', c: ['#7A3A22', '#33160E', '#F2994A'] }, { n: '별빛 심연', m: ['wisp', 'shade'], b: 'voidk', c: ['#3A3166', '#14102B', '#B8A6F0'] },
]
export const STEP = 10, PACK = 5, REST = 300, BACK = 3, GROW = 1.25, DAY = 30, MAXF = 999, GMAX = 80, WALK = 3, BOSSDIA = 2, MELT = [8, 8, 25, 80, 300]
export const GEAR = { w: ['발톱 싸개', '때리는 힘이 세져요'], a: ['든든 목도리', '오래 버텨요'], c: ['도토리 부적', '빨리 쉬고 도토리를 더 주워요'] }
const KEYS = Object.keys(GEAR), int = (v, m) => Number.isFinite(v) && v > 0 ? Math.min(m, Math.floor(v)) : 0
export const dg0 = () => ({ on: 0, f: 1, hi: 0, c: 0, hp: 0, rest: 0, n: 0, st: 0, bag: 0, day: '', got: 0, part: 0, w: WALK, g: { w: 0, a: 0, c: 0 }, foe: null, fl: 0, wall: 0, pw: 0 })
export const isBoss = f => f % STEP === 0, zoneNo = f => Math.floor((f - 1) / STEP) % ZONES.length, zoneOf = f => ZONES[zoneNo(f)], lapOf = f => Math.floor((f - 1) / STEP / ZONES.length)
/** 어디쯤인가: 「이끼 동굴 7층」. 여섯 굴을 다 돌면 「깊은」이 붙는다 */
export const placeName = f => `${'깊은 '.repeat(Math.min(3, lapOf(f)))}${zoneOf(f).n} ${f}층`
/** 던전 레벨: 물리친 수로 오른다 */
export const lvOf = q => Math.floor(Math.sqrt(q.n / 25))
/** 펫의 힘. 자란 단계, 배운 재주(수련까지), 신화 펫, 던전 레벨, 장비로 정해진다 */
export function power(s, q, myth) { const j = Object.values(s.jobs ?? {}).reduce((a, r) => a + r, 0), lv = lvOf(q); return { lv, atk: (3 + s.stage * 1.5) * (1 + j * .12) * (myth ? 1.25 : 1) * (1 + lv * .04) * 1.16 ** q.g.w, hp: Math.round((30 + s.stage * 8) * (1 + lv * .03) * 1.16 ** q.g.a) } }
export const foeHp = f => Math.round(12 * 1.17 ** (f - 1) * (isBoss(f) ? 6 : 1)), foeHit = f => 1.2 * 1.16 ** (f - 1) * (isBoss(f) ? 1.5 : 1)
export const cost = n => Math.round(80 * 1.3 ** n), restOf = q => Math.max(120, Math.round(REST * .95 ** q.g.c)), stone = f => 1 + Math.floor(f / STEP)
export const resting = (q, now) => q.rest > now
/** 1초. P는 power()의 값. 일어난 일을 돌려준다 */
export function step(q, P, now, day, rnd = Math.random) {
  const ev = []; if (!q.on) return ev; if (q.day !== day) { q.day = day; q.got = 0 }
  if (q.rest) { if (q.rest > now) return ev; q.rest = 0; q.hp = P.hp; ev.push({ k: 'dgup' }) } if (!(q.hp > 0)) q.hp = P.hp; q.hp = Math.min(q.hp, P.hp)
  if (!q.foe) { if (--q.w > 0) return ev; const b = isBoss(q.f), Z = zoneOf(q.f), max = foeHp(q.f); q.foe = { k: b ? Z.b : Z.m[rnd() * Z.m.length | 0], b: b ? 1 : 0, hp: max, max }; ev.push({ k: 'dgfoe', id: q.foe.k, b: q.foe.b }); return ev }
  q.foe.hp -= P.atk * (.85 + rnd() * .3); if (q.foe.hp > 0) { q.hp -= foeHit(q.f); if (q.hp <= 0) { q.foe = null; q.c = 0; q.w = WALK; q.hp = 0; q.rest = now + restOf(q) * 1000; q.fl = Math.min(1e6, q.fl + 1); q.wall = q.f; q.pw = P.atk * P.hp; q.f = Math.max(1, q.f - BACK); ev.push({ k: 'dgflee', f: q.f }) } return ev }
  const f = q.foe; q.foe = null; q.w = P.atk >= f.max ? 1 : WALK; q.n = Math.min(1e8, q.n + 1); q.st = Math.min(1e9, q.st + stone(q.f) * (f.b ? 10 : 1)); ev.push({ k: 'dgkill', id: f.k, b: f.b })
  q.part += (1 + .1 * q.g.c) / 40; if (q.part >= 1) { q.part -= 1; if (q.got < DAY && q.bag < DAY * 3) { q.got++; q.bag++ } }
  if (++q.c >= (f.b ? 1 : PACK)) { q.c = 0; q.hp = Math.min(P.hp, q.hp + P.hp * .35); if (q.f > q.hi) { q.hi = q.f; if (f.b) ev.push({ k: 'dgboss', id: f.k, f: q.f }) } if (q.wall && q.f >= q.wall) q.wall = 0; q.f = Math.min(MAXF, q.f + 1); /* 버거웠던 층 앞에서는 힘이 붙을 때까지 위층을 돌며 기른다 */ if (q.wall === q.f && P.atk * P.hp < q.pw * GROW) q.f = Math.max(1, q.f - BACK); ev.push({ k: 'dgfloor', f: q.f }) }
  return ev
}
/** 꺼 둔 동안: 같은 규칙으로 sec초를 센다(engine.js가 10시간까지만 넘긴다). 보스를 처음 잡은 일만 돌려준다 */
export function skip(q, power1, sec, now, dayOf, rnd = Math.random) { const ev = [], t0 = now - sec * 1000; for (let i = 1; i <= sec; i++) { const t = t0 + i * 1000; for (const e of step(q, power1(), t, dayOf(t), rnd)) if (e.k === 'dgboss') ev.push(e) } return ev }
/** 장비를 한 단 올린다. 마석을 쓴다 */
export function forge(q, k) { if (!Object.hasOwn(GEAR, k) || q.g[k] >= GMAX || q.st < cost(q.g[k])) return false; q.st -= cost(q.g[k]); q.g[k]++; return true }
/** 눌러서 거들기(띠에서 몬스터를 터뜨렸다): 지금 상대를 바로 물리친다. 보스는 셋 중 하나만큼 깎는다 */
export function help(q) { if (!q.on || !q.foe) return false; q.foe.hp = q.foe.b ? q.foe.hp - q.foe.max / 3 : 0; if (q.foe.hp < 1) q.foe.hp = .01; return true }
export function cleanDg(v) {
  if (!v || typeof v !== 'object') return null; const o = dg0(); o.on = v.on ? 1 : 0; o.f = Math.max(1, int(v.f, MAXF)); o.hi = int(v.hi, MAXF); if (o.f > o.hi + 1) o.f = o.hi + 1; o.c = int(v.c, PACK - 1); o.hp = Number.isFinite(v.hp) && v.hp > 0 ? Math.min(v.hp, 1e12) : 0; o.rest = int(v.rest, 8e15); o.n = int(v.n, 1e8); o.st = int(v.st, 1e9); o.bag = int(v.bag, DAY * 3); o.day = /^\d{4}-\d{1,2}-\d{1,2}$/.test(v.day) ? v.day : ''; o.got = int(v.got, DAY); o.part = v.part >= 0 && v.part < 1 ? v.part : 0; o.w = int(v.w, WALK) || 1; o.fl = int(v.fl, 1e6); o.wall = int(v.wall, MAXF); o.pw = Number.isFinite(v.pw) && v.pw > 0 ? Math.min(v.pw, 1e30) : 0
  for (const k of KEYS) o.g[k] = int(v.g?.[k], GMAX); const F = v.foe; if (F && typeof F === 'object' && Object.hasOwn(DGM, F.k) && F.hp > 0 && F.max > 0) o.foe = { k: F.k, b: F.b ? 1 : 0, hp: Math.min(+F.hp, 1e15), max: Math.min(+F.max, 1e15) }; return o
}
