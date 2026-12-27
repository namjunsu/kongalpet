// 손님 방문. 나들이에서 도와준 친구가 며칠 뒤 펫을 보러 걸어온다. 그때 무엇을 골라 줬는지에 따라 모습과 말이 다르다. 주고받는 것은 없고, 못 봐도 잃는 것은 없다
const H = 36e5, DAY = 24 * H
/** wait 이야기가 끝나고 올 수 있을 때까지, gap 손님과 손님 사이, again 같은 손님이 다시 올 때까지 */
export const CL = { wait: 20 * H, gap: 44 * H, again: 10 * DAY }
/** from 어떤 일에서 만났나(pack 뒷이야기까지 끝난 것 / only 그때만의 이야기 / sho 바닷가 일). p 고른 것마다 그림, v 걸음, t 고른 것마다 하는 말, night 밤에만 */
export const CALL = {
  hog: { n: '고슴도치', from: 'pack.forest.umb', p: ['hogumb', 'hogleaf'], v: 24, hi: '어, 그때 그 고슴도치예요!', t: ['꽃잎으로 기운 우산을 쓰고 왔어요. 자랑하러요', '잎 모자를 쓰고 왔어요. 제가 씌워 준 거예요'], bye: '가시 때문에 안아 주지는 못했어요' },
  gull: { n: '갈매기', from: 'pack.beach.umb', p: ['gullumb', 'gullkid'], v: 26, hi: '갈매기가 왔어요! 비 맞던 그 갈매기요', t: ['맑은데 우산을 쓰고 왔어요. 이제 없으면 허전하대요', '알에서 나온 아이들이에요! 둘 다 저를 빤히 봐요'], bye: '과자는 숨겨 뒀어요. 들킨 것 같아요' },
  squir: { n: '다람쥐', from: 'pack.forest.eat', p: ['squirnut', 'squirpot'], v: 40, hi: '다람쥐가 왔어요! 볼은 홀쭉하네요', t: ['깐 도토리를 보여 줬어요. 제 이가 괜찮은지 물어요', '심은 간식에서 싹이 났대요! 화분째 들고 왔어요'], bye: '가면서 세 번 돌아봤어요' },
  crow: { n: '까마귀', from: 'pack.forest.shine', p: ['crowbow', 'crowcap'], v: 28, hi: '까마귀가 걸어와요. 날 줄 알면서요', t: ['리본을 또 매 왔어요. 이번 건 자기 거래요', '병뚜껑을 보여 줬어요. 만지지는 말래요'], bye: '반짝이는 건 다 제자리에 있어요. 세어 봤어요' },
  chick: { n: '아기 새', from: 'pack.forest.soft', p: ['chickfly', 'chickcape'], v: 30, hi: '그 아기 새예요! 많이 컸죠?', t: ['이제 안 떨어지고 날아요. 조금 흔들리지만요', '아직도 그 이불을 두르고 다닌대요'], bye: '저녁 먹을 시간이라고 갔어요' },
  mole: { n: '두더지', from: 'pack.forest.dig', p: ['moleflower', 'moleglass'], v: 22, hi: '바닥이 볼록해졌어요. 두더지예요!', t: ['지붕에 핀 꽃을 하나 들고 왔어요', '창문이 많아서 눈부시대요. 안경을 맞췄어요'], bye: '파 놓은 데는 다 덮고 갔어요' },
  seal: { n: '물개', from: 'pack.beach.pipe', p: ['sealwalk', 'sealpillow'], v: 30, hi: '물개가 배로 미끄러져 왔어요!', t: ['다음 공연은 맨 앞줄에 앉고 싶대요', '베개를 들고 왔어요. 자고 가려나 봐요'], bye: '바닥이 조금 젖었어요. 제가 닦을게요' },
  ant: { n: '개미', from: 'pack.beach.soft', p: ['antsign', 'antrow'], v: 20, hi: '발밑 조심해요. 개미 손님이에요', t: ['제 이름을 딴 길에 표지판을 세운대요', '스무 마리쯤 왔어요. 세다가 놓쳤어요'], bye: '줄이 끝날 때까지 손을 흔들었어요' },
  crab: { n: '식당 게', from: 'pack.beach.eat', p: ['crabplate', 'crabhat'], v: 26, hi: '그 게예요! 옆으로 오느라 오래 걸렸대요', t: ['접시를 찾으러 왔대요. 제가 씻어 놨어요', '식당이 쉬는 날이래요. 모자는 안 벗네요'], bye: '나갈 때도 옆으로 나갔어요' },
  snail: { n: '달팽이', from: 'only.rain.umb', p: ['snail', 'snail'], v: 13, hi: '달팽이가 왔어요. 어제 출발했대요', t: ['인사가 아직 안 끝났는데 갈 시간이래요', '이번엔 얼굴을 보여 줬어요. 문이 거기 있었네요'], bye: '내일쯤 집에 도착할 거예요' },
  coon: { n: '너구리', from: 'only.night.eat', p: ['raccoon', 'raccoon'], v: 24, night: 1, hi: '너구리가 냄비를 들고 왔어요. 또요', t: ['오늘은 빈 냄비예요. 뭐라도 넣어 달래요', '오늘은 국물 말고 건더기를 준대요. 빈 냄비인데요'], bye: '냄비에 제 마음을 넣어 줬어요. 싱겁대요' },
  dok: { n: '꼬마 도깨비', from: 'wish.cave.6', p: ['dokumb', 'dokdown'], v: 24, hi: '똑똑 소리가 났어요. 문은 열려 있는데요!', t: ['우산을 같이 쓰자고 왔어요. 비는 안 오는데요', '우산을 거꾸로 들고 왔어요. 펴는 법을 알려 줬어요'], bye: '갈 때도 똑똑 하고 갔어요' },
  claw: { n: '가위 게', from: 'sho.crab', p: ['crabby', 'crabby'], sea: 1, v: 26, hi: '가위바위보 하던 게가 왔어요!', t: ['또 하재요. 또 가위를 냈어요', '또 하재요. 또 가위를 냈어요'], bye: '지고도 당당하게 갔어요' },
  momo: { n: '모모', from: 'sho.letter', p: ['momo', 'momo'], sea: 1, v: 20, hi: '모모예요! 튜브도 안 벗고 왔어요', t: ['오는 길에 있었던 일을 다 말해 줬어요. 전부 다요', '오는 길에 있었던 일을 다 말해 줬어요. 전부 다요'], bye: '아직 문밖에서 말하고 있어요' },
}
/** 두 번째부터는 볼일 없이 온다 */
export const AGAIN = ['이번엔 그냥 놀러 왔대요', '지나가다 불이 켜져 있어서 들렀대요', '제가 잘 있나 보러 왔대요', '오늘은 말없이 옆에 있다 간대요']
const has = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), time = v => Number.isFinite(v) && v > 0 && v <= 4e12 ? v : 0
export const call0 = () => ({ at: 0, now: '', seen: {} })
export function cleanCall(q) { const b = call0(); if (!q || typeof q !== 'object') return b; b.at = time(q.at); b.now = has(CALL, q.now) ? q.now : ''; for (const k in CALL) { const v = q.seen?.[k]; if (v && typeof v === 'object' && Number.isInteger(v.n) && v.n > 0) b.seen[k] = { n: Math.min(v.n, 999), at: time(v.at) } } return b }
/** 그 일을 끝냈으면 [끝난 때, 고른 것], 아니면 null */
export function metAt(s, k) {
  const [w, a, b] = CALL[k].from.split('.'); if (w === 'pack') { const v = s.pack?.seen?.[a + '.' + b]; return v?.st === 2 ? [v.at, v.c] : null } if (w === 'wish') return s.wsh?.st >= +b ? [s.wsh.at - 20 * H, s.wsh.c] : null; if (w === 'only') { const v = s.pack?.only?.[a + '.' + b]; return v ? [v.at, v.c] : null }
  return a === 'letter' ? (s.sho?.th?.letter?.st ?? 0) > 3 ? [s.sho.on?.letter ?? 0, 0] : null : s.sho?.seen?.[a] ? [s.sho.on?.[a] ?? 0, 0] : null
}
/** 지금 올 손님. 처음 오는 손님이 먼저고, 그다음은 온 지 오래된 차례다 */
export function callDue(s, now) {
  const q = s.clr ?? call0(), h = new Date(now).getHours(); if (q.now) return ''; if (now - q.at < CL.gap && now >= q.at) return ''
  return Object.keys(CALL).filter(k => (CALL[k].night ? h >= 20 : h >= 7 && h < 22)).map(k => [k, metAt(s, k), q.seen[k]]).filter(([, m, v]) => m && now - m[0] >= CL.wait && (!v || now - v.at >= CL.again)).sort((a, b) => !!a[2] - !!b[2] || (a[2]?.at ?? a[1][0]) - (b[2]?.at ?? b[1][0]))[0]?.[0] ?? ''
}
/** 화면이 보여 줄 것 */
export function callCard(s) { const k = s.clr?.now; if (!has(CALL, k)) return null; const e = CALL[k], c = metAt(s, k)?.[1] ? 1 : 0, n = s.clr.seen[k]?.n ?? 0; return { id: k, n: e.n, p: e.p[c], sea: e.sea ?? 0, v: e.v, hi: e.hi, t: n ? AGAIN[(n + k.length) % AGAIN.length] : e.t[c], bye: e.bye, first: n ? 0 : 1 } }
/** 만났다. 이름을 돌려준다 */
export function callDone(s, now) { const q = s.clr, k = q?.now; if (!has(CALL, k)) return ''; q.now = ''; q.at = now; q.seen[k] = { n: (q.seen[k]?.n ?? 0) + 1, at: now }; return CALL[k].n }
/** 이 일을 끝내면 놀러 올 친구가 있나 */
export const willCall = (s, id) => Object.keys(CALL).some(k => CALL[k].from.endsWith('.' + id) && !s.clr?.seen[k])
/** 도감: 다녀간 손님 */
export const callBook = s => Object.keys(CALL).map(k => ({ k, name: CALL[k].n, sea: CALL[k].sea ?? 0, p: CALL[k].p[metAt(s, k)?.[1] ? 1 : 0], n: s.clr?.seen[k]?.n ?? 0 }))
/** 1초마다. 올 손님이 정해지면 그 이름 */
export function callTick(s, now) { const k = callDue(s, now); if (!k) return ''; (s.clr ??= call0()).now = k; return k }
