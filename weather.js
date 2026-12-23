// 우리 동네 날씨. 사람이 고른 도시의 좌표만 묻는다. 기기 위치나 펫 이야기는 보내지 않는다.
// 지금 쓰는 곳(open-meteo.com, CC BY 4.0)은 광고나 결제가 없는 앱에서만 무료다. 광고를 붙이기 전에 url과 read만 다른 곳으로 바꾼다.
export const CITY = [null, ['서울', 37.57, 126.98], ['인천', 37.46, 126.71], ['수원', 37.26, 127.03], ['춘천', 37.88, 127.73], ['강릉', 37.75, 128.88], ['청주', 36.64, 127.49], ['대전', 36.35, 127.38], ['세종', 36.48, 127.29], ['전주', 35.82, 127.15], ['광주', 35.16, 126.85], ['목포', 34.81, 126.39], ['대구', 35.87, 128.6], ['포항', 36.02, 129.34], ['부산', 35.18, 129.08], ['울산', 35.54, 129.31], ['창원', 35.23, 128.68], ['제주', 33.5, 126.53]]
const url = i => `https://api.open-meteo.com/v1/forecast?latitude=${CITY[i][1]}&longitude=${CITY[i][2]}&current=temperature_2m,weather_code&hourly=weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FSeoul&forecast_days=2`
const kind = c => c >= 95 ? 'storm' : c >= 71 && c <= 77 || c === 85 || c === 86 ? 'snow' : c >= 51 ? 'rain' : c >= 45 ? 'fog' : c >= 2 ? 'cloud' : 'sun'
export const WET = ['rain', 'storm', 'snow'], NAME = { sun: '맑음', cloud: '흐림', fog: '안개', rain: '비', snow: '눈', storm: '천둥 비' }
const n = v => typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : null
/** 받은 답에서 필요한 숫자만 꺼낸다. 이상하면 null */
export function read(j, city) {
  const t = n(j?.current?.temperature_2m), H = j?.hourly, D = j?.daily; if (t === null || !Array.isArray(H?.time) || !Array.isArray(D?.temperature_2m_max)) return null
  const wet = []; for (let i = 0; i < Math.min(48, H.time.length); i++) { const k = kind(H.weather_code?.[i]); if (WET.includes(k) && (H.precipitation_probability?.[i] ?? 0) >= 50) wet.push([i, k]) }
  return { city, now: kind(j.current.weather_code), t, hi: n(D.temperature_2m_max[0]), lo: n(D.temperature_2m_min[0]), hi2: n(D.temperature_2m_max[1]), wet, day: String(j.current.time).slice(0, 10) }
}
const clock = h => h < 6 ? '새벽' : h < 12 ? `오전 ${h}시쯤` : h === 12 ? '점심때' : `${h < 18 ? '오후' : '저녁'} ${h - 12}시쯤`
/** 지금 펫이 해 줄 말: [무슨 말인지, 글]. 같은 말은 부르는 쪽에서 하루 한 번만 한다 */
export function line(w, h) {
  if (!w) return null; const nx = w.wet.find(([i]) => i >= h && i < 24), tm = w.wet.find(([i]) => i >= 30 && i < 45), wet = k => k === 'snow' ? '눈' : '비'
  if (h >= 5 && h < 23 && nx && !WET.includes(w.now)) return ['wet', nx[1] === 'snow' ? `오늘 ${clock(nx[0])} 눈 온대요. 따뜻하게 입고 미끄럼 조심해요` : `오늘 ${clock(nx[0])} 비 온대요. 우산 챙겨요!`]
  if (h >= 5 && h < 23 && WET.includes(w.now)) return ['now', w.now === 'snow' ? '밖에 눈 와요! 길 미끄러우니까 천천히 걸어요' : '지금 밖에 비 와요. 우산 있어요?']
  if (h >= 5 && h < 12) { if (w.hi >= 33) return ['temp', `오늘 ${w.hi}도까지 올라요. 물 자주 마셔요`]; if (w.lo <= -8) return ['temp', `오늘 ${w.lo}도예요. 목도리 꼭 해요`]; if (w.hi - w.lo >= 12) return ['temp', `아침엔 ${w.lo}도, 낮엔 ${w.hi}도예요. 겉옷 하나 챙겨요`]; return ['fine', w.now === 'sun' ? `오늘은 맑아요. ${w.hi}도까지 올라요` : `오늘은 ${w.hi}도까지 올라요. 비 소식은 없어요`] }
  if (h >= 18 && h < 23 && tm) return ['next', `내일은 ${wet(tm[1])} 소식이 있어요. ${tm[1] === 'snow' ? '장갑' : '우산'} 미리 꺼내 둬요`]
  return null
}
/** 한 시간에 한 번만 묻는다. 안 되면 10분 뒤에 다시. get은 주소를 받아 답을 돌려주는 함수 */
export function sky(get, changed) {
  let w = null, at = 0, busy = 0, id = 0
  return { now: () => w, async step(city, t = Date.now()) {
    if (!CITY[city]) { if (w) { w = null; changed() } at = 0; return } if (busy || id === city && t < at) return; if (id !== city) w = null; id = city; busy = 1; at = t + 6e5
    try { const r = read(await get(url(city)), city); if (r && id === city) { w = r; at = t + 36e5; changed() } } catch {} finally { busy = 0 }
  } }
}
