// 웹 버전에만 들어가는 것: 폰으로 처음 온 사람에게는 PC 펫이라는 것을 먼저 알리고(폰에서만 키우는 길은 남긴다), 아이폰에서는 홈 화면에 추가하는 법을 보여 준다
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
  let has = false; try { const P = JSON.parse(localStorage.getItem('kongal:phone')); has = !!(P?.S || P?.link || P?.old?.length) } catch { /* 새로 시작 */ }
  if (win && !app) { const a = document.createElement('a'); a.id = 'get'; a.href = SETUP; a.textContent = '윈도우용 받기'; named(a); document.body.append(a) }
  const inv = /^#f=[0-9A-Za-z-]{12,14}$/.test(location.hash), keep = async b => { try { await navigator.clipboard.writeText(location.href); if (b) b.textContent = '복사했어요'; return 1 } catch { if (b) b.textContent = location.hash.slice(3); return 0 } } // 초대를 받고 왔다
  const pair = /^#l=([0-9A-Z]{12})$/.exec(location.hash)?.[1] // PC의 QR을 찍고 왔다
  const fresh = !win && !inv && !pair && location.hash !== '#p' && (ios || inApp || /Android/.test(UA)) // 폰으로 그냥 왔다: PC 안내부터. #p는 폰에서 키우겠다고 이미 고른 것(카톡에서 인터넷 앱으로 옮겨도 다시 묻지 않게)
  if (app || has && !win || !ios && !inApp && !win && !fresh) return
  const g = document.createElement('div'), w = document.createElement('div'); g.id = 'gate'; w.className = 'win'; g.append(w); document.body.append(g)
  let box = w; const add = (t, x, c = '') => { const e = document.createElement(t); e.textContent = x; e.className = c; box.append(e); return e }, desk = () => { const d = add('div', '', 'desk'), i = document.createElement('i'); i.append(document.createElement('b')); d.append(i) }, close = () => g.remove()
  const top = () => { w.replaceChildren(); const icon = add('img', ''); icon.src = 'icon-180.png'; icon.alt = ''; add('h2', inv ? '친구의 펫이 놀러 오고 싶대요!' : pair ? 'PC와 이어요' : '콩알펫') }; if (!fresh) top()
  const steps = l => { const o = add('ol', ''); for (const t of l) { const i = document.createElement('li'); i.textContent = t; o.append(i) } return o }
  const pcFirst = () => {
    w.replaceChildren(); desk(); add('h2', '콩알펫은 PC에서 살아요')
    add('p', '일하는 동안 컴퓨터 화면 아래를 돌아다니는 작은 펫이에요. 퇴근할 때 폰으로 데리고 나갈 수도 있어요.')
    const b = add('button', '내 PC로 주소 보내기', 'main'), s = add('p', '윈도우 10, 11에서 쓸 수 있어요. 무료예요.', 'sm'), url = location.origin + location.pathname, sent = t => { s.textContent = t }
    b.onclick = async () => { try { if (navigator.share) { await navigator.share({ title: '콩알펫', url }); return sent('PC에서 그 주소를 열고 「윈도우용 받기」를 눌러요.') } } catch (e) { if (e.name === 'AbortError') return } try { await navigator.clipboard.writeText(url); sent('주소를 복사했어요. 카톡 「나와의 채팅」이나 메일로 보내서 PC에서 열어요.') } catch { sent(`PC에서 이 주소를 열어요: ${url.replace('https://', '')}`) } }
    add('button', '이미 키우고 있어요').onclick = () => mine(); add('button', '폰에서만 키울래요', 'link').onclick = () => phone()
  }
  const mine = () => { if (inApp) return phone(); w.replaceChildren(); add('h2', '우리 펫을 만나러 가요'); add('p', `폰에서 키웠다면, ${ios ? '홈 화면의 콩알펫' : '홈 화면의 콩알펫이나 늘 쓰던 인터넷 앱'}으로 열어요.`); add('p', 'PC에서 키운다면, PC 펫 방의 「설정 → 이름과 잇기」에서 「폰과 잇기 켜기」를 누르고, 나온 QR을 폰 카메라로 비춰요.'); add('button', ios ? '홈 화면에 추가하는 법' : '글자나 이사 번호 넣기', 'main').onclick = phone; add('button', '뒤로').onclick = pcFirst }
  const phone = () => { history.replaceState(null, '', '#p'); if (!ios && !inApp) return close(); top(); rest() }
  const rest = () => { if (win) {
    w.replaceChildren(); w.classList.add('pc'); desk(); box = document.createElement('div'); box.className = 'col'; w.append(box) // PC에서 받을지 정하는 화면: 왼쪽은 어떤 펫인지, 오른쪽은 받기
    add('p', '콩알펫', 'name'); add('h2', inv ? '친구의 펫이 놀러 오고 싶대요!' : '모니터 아래에 사는 작은 펫'); add('p', '켜 두고 일하다가 가끔 쳐다보고 쓰다듬어 주세요.\n안 챙겨도 아프거나 떠나지 않아요.', 'pre')
    const a = add('a', '윈도우용 받기', 'main'); named(a); a.href = SETUP; if (inv) { const b = add('button', '이미 깔았어요. 초대만 복사하기'); b.onclick = async () => { if (await keep()) b.textContent = '복사했어요. 콩알펫의 「친구」에서 「초대 받기」를 눌러요'; else b.textContent = location.hash.slice(3) } } a.onclick = () => { if (inv) keep(); w.querySelector('ol')?.remove(); w.querySelector('ul')?.remove(); a.after(steps([...(/Edg\//.test(UA) ? ['받기가 멈추고 「일반적으로 다운로드되지 않음」이 뜨면, 파일 옆의 ··· 를 누르고 「유지」를 골라요'] : []), ...(inv ? ['깔고 나서 펫 방의 「친구」에서 「초대 받기」를 눌러요'] : []), '받은 파일을 열어요. 저절로 깔리고 켜져요', '파란 「PC 보호」 창이 뜨면, 아직 정식 등록 전이라 그래요. 이 주소를 보내 준 사람을 알 때만 「추가 정보」 → 「실행」을 눌러요'])) }
    add('p', '윈도우 10, 11 · 무료 · 광고 없음 · 가입 없음', 'sm')
    { const u = add('ul', ''); for (const t of ['어떤 키를 치는지, 창 이름과 내용은 읽지 않아요', '직장인 모드를 켜면 펫 방이 표 프로그램 같아요', '퇴근할 때 폰으로 데리고 나갈 수도 있어요']) { const i = document.createElement('li'); i.textContent = t; u.append(i) } }
    add('button', has ? '이 브라우저에서 키우던 펫 보기' : '깔지 않고 여기서 볼래요', 'link').onclick = close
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
  } }
  if (fresh) pcFirst(); else rest()
})
