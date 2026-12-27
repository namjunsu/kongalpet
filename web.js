// 웹 버전에만 들어가는 것: 아이폰에서는 홈 화면에 추가하는 법을 먼저 보여 준다
window.WEB = 1
const SETUP = 'https://github.com/namjunsu/kongalpet/raw/main/Kongalpet-setup.exe' // 윈도우 설치 파일
// 받기 단추에 지금 받을 버전을 적는다. 인터넷이 느리면 버전 없이 먼저 보인다
const ver = fetch('version.json', { cache: 'no-store' }).then(r => r.json()).then(m => /^\d+\.\d+\.\d+$/.test(m.v) ? m.v : '').catch(() => ''), named = a => ver.then(v => { if (v) a.textContent += ` (${v})` })
const SW = navigator.serviceWorker, had = !!SW?.controller; let touched = false, stale = false, reg = null; SW?.register('sw.js').then(r => { reg = r }).catch(() => {})
SW?.addEventListener('controllerchange', () => { if (!had || stale) return; stale = true; if (!touched && performance.now() < 15000) location.reload() }) // 새 판이 왔다
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (stale && document.querySelector('#ui')?.hidden) location.reload(); else reg?.update().catch(() => {}) })
addEventListener('pointerdown', () => { touched = true }, true); addEventListener('blur', () => { touched = true }) // 안쪽 창을 누르면 blur가 온다
navigator.storage?.persist?.().catch(() => {})
addEventListener('DOMContentLoaded', () => {
  const UA = navigator.userAgent, win = /Windows NT/.test(UA), ios = /iPhone|iPad|iPod/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1, kakao = /KAKAOTALK/i.test(UA)
  const inApp = kakao || /NAVER\(|Instagram|FBAN|FBAV|Line\/|Barcelona|Threads|Twitter|; wv\)/i.test(UA), app = navigator.standalone || matchMedia('(display-mode: standalone)').matches
  document.querySelector('#home').addEventListener('load', e => e.target.contentWindow.addEventListener('focusout', () => setTimeout(() => scrollTo(0, 0), 60))) // 자판이 닫힌 뒤 밀린 화면을 되돌린다
  let has = false; try { has = !!JSON.parse(localStorage.getItem('kongal:phone'))?.S } catch { /* 새로 시작 */ }
  if (win && !app) { const a = document.createElement('a'); a.id = 'get'; a.href = SETUP; a.textContent = '윈도우용 받기'; named(a); document.body.append(a) }
  if (app || has && !win || !ios && !inApp && !win) return
  const inv = /^#f=[0-9A-Za-z-]{12,14}$/.test(location.hash), keep = async b => { try { await navigator.clipboard.writeText(location.href); if (b) b.textContent = '복사했어요'; return 1 } catch { if (b) b.textContent = location.hash.slice(3); return 0 } } // 초대를 받고 왔다
  const pair = /^#l=([0-9A-Z]{12})$/.exec(location.hash)?.[1] // PC의 QR을 찍고 왔다
  const g = document.createElement('div'), w = document.createElement('div'); g.id = 'gate'; w.className = 'win'; g.append(w); document.body.append(g)
  const add = (t, x, c = '') => { const e = document.createElement(t); e.textContent = x; e.className = c; w.append(e); return e }, close = () => g.remove()
  const icon = add('img', ''); icon.src = 'icon-180.png'; icon.alt = ''; add('h2', inv ? '친구의 펫이 놀러 오고 싶대요!' : pair ? 'PC와 이어요' : '콩알펫')
  const steps = l => { const o = add('ol', ''); for (const t of l) { const i = document.createElement('li'); i.textContent = t; o.append(i) } }
  if (win) {
    add('p', '컴퓨터 화면 아래를 돌아다니는 작은 펫이에요. 폰으로 데리고 나갈 수도 있어요.')
    const a = add('a', '윈도우용 받기', 'main'); named(a); a.href = SETUP; if (inv) { const b = add('button', '이미 깔았어요. 초대만 복사하기'); b.onclick = async () => { if (await keep()) b.textContent = '복사했어요. 콩알펫의 「친구」에서 「초대 받기」를 눌러요'; else b.textContent = location.hash.slice(3) } } a.onclick = () => { if (inv) keep(); w.querySelector('ol')?.remove(); steps([...(inv ? ['깔고 나서 펫 방의 「친구」에서 「초대 받기」를 눌러요'] : []), '받은 파일을 열어요. 저절로 깔리고 켜져요', '파란 「PC 보호」 창이 뜨면, 아직 정식 등록 전이라 그래요. 이 주소를 보내 준 사람을 알 때만 「추가 정보」 → 「실행」을 눌러요']) }
    add('p', '폰에서는 이 주소를 폰으로 열면 돼요.'); add('button', has ? '여기서 이어서 하기' : '깔지 않고 여기서 볼래요').onclick = close
  } else if (inApp) {
    add('p', `여기서는 펫을 오래 간직할 수 없어요. ${ios ? '사파리' : '인터넷 앱'}에서 열어 주세요.`)
    if (kakao) add('button', `${ios ? '사파리' : '인터넷 앱'}로 열기`.replace('앱로', '앱으로'), 'main').onclick = () => { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(location.href) }
    const c = add('button', '주소 복사'); c.onclick = async () => { try { await navigator.clipboard.writeText(location.href); c.textContent = '복사했어요. 주소창에 붙여 넣어요' } catch { c.textContent = '메뉴에서 다른 브라우저로 열어 주세요' } }
  } else {
    if (pair) { const c = pair.replace(/(.{4})(?=.)/g, '$1-'); add('p', '아이폰은 홈 화면의 콩알펫에 글자를 넣어서 이어요. 글자를 복사한 다음, 홈 화면의 콩알펫을 열고 「PC와 잇기」에 붙여 넣어 주세요.'); const b = add('button', '글자 복사하기', 'main'); b.onclick = async () => { try { await navigator.clipboard.writeText(c); b.textContent = '복사했어요' } catch { b.textContent = c } }; add('h2', '아직 홈 화면에 없나요?') }
    add('p', '홈 화면에 추가하면 앱처럼 쓸 수 있고, 펫도 안전하게 지낼 수 있어요.')
    if (inv) { const b = add('button', '1. 초대 복사하기', 'main'); b.onclick = () => keep(b); add('p', '2. 홈 화면에 추가하기') }
    steps(['주소 왼쪽의 줄 세 개 그림을 눌러요. 없으면 ··· 를 눌러요', '「공유」를 눌러요. 안 보이면 주소를 길게 눌러요', '아래로 내려 「홈 화면에 추가」를 눌러요', '「추가」를 눌러요', '홈 화면에 생긴 콩알펫을 열어요', ...(inv ? ['펫을 고르고 「친구」에서 「초대 받기」를 눌러요'] : [])])
    add('button', '여기서 잠깐만 볼래요').onclick = () => { w.replaceChildren(); add('h2', '여기서 볼까요?'); add('p', '일주일 넘게 안 열면 여기서 키운 펫이 사라질 수 있어요. 나중에 홈 화면으로 옮기려면 「설정 → 이름과 잇기」에서 이사 번호를 만들어요.'); add('button', '홈 화면에 추가할래요', 'main').onclick = () => location.reload(); add('button', '그래도 볼래요').onclick = close }
  }
})
