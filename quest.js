// 짧은 모험: 가끔 초대장이 온다. 누르면 장소가 바뀌는 1~2분짜리 이야기가 펼쳐진다. 틀려도, 안 가도, 중간에 닫아도 잃는 것은 없다
// 장면: bg 배경 · who [동물, 가로%, 뒤집기] · me 우리 펫의 가로%(없으면 안 보인다) · t 글({n} 펫 이름) · 그리고 다섯 중 하나
//   seq { on: [[그림, 가로%, 이름]], n 몇 개, bye 다 맞혔을 때 } 반짝인 순서를 따라 누른다. 틀리면 다시 보여 준다
//   sneak { n 몇 걸음, bye } 0번 인물이 조는 동안만 걷는다. 들켜도 한 걸음 물러설 뿐이다
//   who의 다섯째 칸은 표정, 넷째 칸과 meY는 바닥에서의 높이(%) · cage면 우리 펫 앞에 쇠창살 · 큰 새(bird)와 수집가(man)는 cast.js에 있다. 납치 이야기는 다치는 장면 없이 꼭 구해 내며 끝낸다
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
  office: { name: '부엉이 부장님의 퇴근', d: '밤늦게 불 켜진 사무실이 있대요', icon: 'owl', ends: ['칼퇴의 전설', '야식 동지'], S: [
    { bg: 'room-night', who: [['owl', 70, 1]], me: 32, t: '부엉이 부장님이 아직도 일하고 있어요. “이것만 하고 가려고 했는데요... 벌써 사흘째예요”' },
    { bg: 'room-night', who: [['owl', 86, 1]], me: 12, t: '바람에 쪽지가 날아가요! 부장님이 할 일을 적어 둔 거래요. 잡아 주세요!', catch: ['postit', 6, '다 잡았어요! 그런데 한 장도 빠짐없이 “퇴근하기”라고 적혀 있어요'] },
    { bg: 'room-night', who: [['owl', 86, 1]], me: 12, t: '이제 불만 끄면 되는데 사무실 열쇠가 안 보여요. 어디 있을까요?', find: [['oldkey', 64, 70, '반짝이는 것', '열쇠예요! 부장님 의자 밑에 있었어요'], ['snackbar', 34, 74, '과자 봉지', '비상식량이래요. 손대면 안 될 것 같아요'], ['eyemask', 50, 40, '안대', '낮에 쓰는 거래요. 부엉이니까요']] },
    { bg: 'road-night', who: [['owl', 66, 1]], me: 36, t: '드디어 밖이에요! “바깥 공기가 이렇게 좋았군요. {n} 덕분이에요. 이제 뭘 할까요?”', pick: [['바로 집에 가자', '부장님이 처음으로 뛰었어요. 부엉이인데 날지 않고요!', 0], ['야식 먹고 가자', '붕어빵 한 봉지를 나눠 먹었어요. 꼬리부터 먹는 쪽으로 의견이 모였어요', 1]] }] },
  snow: { name: '눈 오는 날의 펭귄', d: '펭귄이 눈사람을 잃어버렸대요', icon: 'penguin', ends: ['눈사람 장인', '어묵 단짝'], S: [
    { bg: 'alley-snow', who: [['penguin', 66, 1]], me: 34, t: '펭귄이 골목을 서성이고 있어요. “여기 친구를 세워 뒀는데 없어졌어요. 하얗고, 동그랗고, 말이 없어요”' },
    { bg: 'alley-snow', who: [['penguin', 86, 1]], me: 12, t: '눈밭에 무언가 남아 있어요. 눈사람의 코는 어떤 걸까요?', find: [['carrot', 40, 74, '주황색 뾰족한 것', '당근 코예요! 아직 차가워요'], ['chestnut', 66, 78, '알밤', '눈이 될 수는 있지만 코는 아니래요'], ['sock', 24, 66, '양말', '눈사람은 발이 없는데요?']] },
    { bg: 'shelter-snow', who: [['penguin', 84, 1]], me: 14, t: '눈사람은 햇볕에 녹은 거였어요. 다시 만들면 돼요! 눈송이를 모아 주세요!', catch: ['flake', 6, '커다란 눈덩이가 두 개! {n이} 굴리다가 같이 굴렀어요'] },
    { bg: 'shelter-snow', who: [['penguin', 66, 1]], me: 34, t: '새 눈사람이 생겼어요. 펭귄이 폴짝폴짝 뛰어요. “고마워요! 이제 뭐 할까요?”', pick: [['눈사람 친구도 만들자', '나란히 세웠더니 서로 기댄 것 같아요. 하나는 {n을} 닮았어요', 0], ['따뜻한 어묵 먹자', '펭귄은 후후 불지 않고 식을 때까지 기다렸어요. 아주 오래요', 1]] }] },
  song: { name: '노래를 잊은 앵무새', d: '내일이 공연인데 큰일 났대요', icon: 'parrot', ends: ['골목의 가수', '맨 앞자리 관객'], S: [
    { bg: 'path-dusk', who: [['parrot', 68, 1]], me: 34, t: '앵무새가 나무 아래에서 머리를 싸매고 있어요. “내일이 공연인데 노래를 까먹었어요!”' },
    { bg: 'path-dusk', who: [['parrot', 88, 1]], me: 10, t: '앵무새의 악보가 이 근처에 떨어졌대요. 어떤 걸까요?', find: [['secretnote', 48, 72, '접힌 종이', '악보예요! 뒷면에는 장 볼 것이 적혀 있어요'], ['leaf', 28, 40, '단풍잎', '예쁘지만 노래는 안 적혀 있어요'], ['feather', 68, 74, '깃털', '앵무새가 자기 거라고 가져갔어요']] },
    { bg: 'field-night', who: [['parrot', 90, 1]], me: 9, t: '이제 연습이에요! 반짝이는 순서를 잘 보고 똑같이 눌러 주세요.', seq: { on: [['stardust', 30, '별'], ['shell', 50, '조개'], ['sunflower', 70, '해바라기']], n: 4, bye: '“생각났어요! 딩동댕동!” 앵무새가 신나서 한 바퀴 돌았어요' } },
    { bg: 'yard-dusk', who: [['parrot', 62, 1], ['hedgehog', 12], ['duck', 88, 1]], me: 36, t: '공연 날이에요. 막이 오르기 직전에 앵무새가 속삭여요. “같이 할래요?”', pick: [['같이 부르자', '{n이} 한 박자씩 늦었는데 다들 화음인 줄 알아요', 0], ['맨 앞에서 응원하자', '제일 크게 손뼉을 쳤어요. 앵무새가 눈을 찡긋했어요', 1]] }] },
  parcel: { name: '거북이 택배', d: '느리지만 꼭 도착한대요', icon: 'turtle', ends: ['번개 배달원', '느긋한 산책자'], S: [
    { bg: 'road-dusk', who: [['turtle', 66, 1]], me: 34, t: '거북이가 상자를 지고 걷고 있어요. “오늘 안에 가야 하는데, 어제 출발했거든요. 조금만 도와줄래요?”' },
    { bg: 'road-dusk', who: [['turtle', 88, 1]], me: 10, t: '벨을 누르는 순서가 있대요. 반짝이는 순서를 보고 똑같이 눌러 주세요.', seq: { on: [['button', 30, '단추'], ['clover', 50, '네잎클로버'], ['gem', 70, '파란 보석']], n: 4, bye: '딩동! 문이 열렸어요. 고슴도치가 상자를 받고 활짝 웃었어요' } },
    { bg: 'yard-day', who: [['turtle', 88, 1], ['hedgehog', 74, 1]], me: 12, t: '상자를 열자 풍선처럼 가벼운 솜사탕이 둥실 떠올랐어요! 잡아 주세요!', catch: ['cotton', 5, '다 잡았어요! 하나는 조금 작아졌어요. {n}의 입가가 분홍색이에요'] },
    { bg: 'road-night', who: [['turtle', 66, 1]], me: 34, t: '마지막 배달까지 끝났어요. “오늘은 하루 만에 다 했네요! 돌아가는 길은 어떻게 갈까요?”', pick: [['등에 태우고 달리자', '거북이가 처음으로 바람을 느꼈대요. 등딱지 안에서요', 0], ['천천히 걸어가자', '가로등을 하나씩 세며 걸었어요. 서른두 개였어요', 1]] }] },
  bird: { name: '하늘로 잡혀간 {n}', d: '커다란 그림자가 {n}의 머리 위를 맴돌아요', icon: 'bird', ends: ['하늘 산책자', '둥지의 놀이 선생님'], S: [
    { bg: 'field-day', who: [['bird', 50, 0, 36]], me: 50, meY: 3, t: '휘익! 커다란 새가 내려오더니 {n을} 낚아채 하늘로 날아가요! “집사아아...!”' },
    { bg: 'path-dusk', who: [], t: '새가 어디로 갔을까요? 흔적을 찾아 주세요!', find: [['feather', 70, 34, '하얀 깃털', '깃털이 산꼭대기 쪽으로 이어져 있어요!'], ['leaf', 26, 60, '단풍잎', '그냥 떨어진 나뭇잎이에요'], ['kite', 46, 26, '연', '깜짝이야! 이건 연이에요']] },
    { bg: 'nest', who: [['chick', 74, 1, 26]], me: 30, meY: 26, t: '높은 둥지에 도착했어요. {n이} 멀쩡히 앉아 있어요! 옆에는 심심한 아기 새가 있네요. 바람에 날리는 깃털을 잡아 주면 웃을 것 같아요.', catch: ['feather', 6, '아기 새가 까르르 웃었어요. 어미 새는 놀 친구를 데려온 거였대요!'] },
    { bg: 'nest', who: [['chick', 60, 1, 26], ['bird', 82, 1, 30]], me: 28, meY: 26, t: '어미 새가 고개를 푹 숙여요. “미안해요. 물어보고 데려왔어야 했는데...” 어떻게 돌아갈까요?', pick: [['등에 타고 날아가자', '구름 사이를 한 바퀴 돌았어요. {n이} 눈을 감고 있던 건 비밀이에요', 0], ['조금 더 놀아 주자', '숨바꼭질을 했는데 둥지에는 숨을 곳이 하나뿐이었어요', 1]] }] },
  cage: { name: '수상한 수집가', d: '큰 모자를 쓴 사람이 {n을} 따라다닌대요', icon: 'man', ends: ['모두의 탈출 대장', '수집가의 첫 친구'], S: [
    { bg: 'alley-night', who: [['man', 66, 1]], me: 36, t: '“이렇게 귀여운 건 처음 보는군! 내 수집품으로 딱이야!” 수집가가 커다란 자루를 펼쳤어요. 앗, {n이}!' },
    { bg: 'lair', who: [['man', 84, 1, null, 'sleep']], me: 22, cage: 1, t: '{n이} 쇠창살에 갇혔어요! 다행히 수집가는 꾸벅꾸벅 졸아요. 열쇠를 찾아 주세요!', find: [['oldkey', 62, 32, '못에 걸린 것', '찰칵! 쇠창살이 열렸어요. 쉿, 조용히요!'], ['clip', 46, 74, '클립', '클립으로는 안 열려요. 영화에서는 됐는데요'], ['sock', 70, 76, '양말', '수집가의 양말이에요. 얼른 내려놔요']] },
    { bg: 'lair', who: [['man', 50, 1]], me: 12, t: '문은 저쪽이에요. 수집가가 조는 동안만 살금살금 걸어요. 눈을 뜨면 멈춰야 해요!', sneak: { n: 5, bye: '빠져나왔어요! 그런데 옆방에서 다른 친구들 소리가 들려요' } },
    { bg: 'road-night', who: [['man', 84, 1], ['hedgehog', 12], ['squirrel', 26]], me: 46, t: '뒤따라온 수집가가 훌쩍거려요. “나는 그냥... 같이 있어 줄 친구가 갖고 싶었어요.” 어떻게 할까요?', pick: [['다른 친구들도 구하자', '쇠창살을 전부 열었어요! 수집가도 미안하다며 마지막 문을 같이 열었어요', 0], ['친구가 되어 주자', '먼저 인사하고, 기다려 주기. 이제 수집가는 사진만 모은대요. 첫 장은 {n}!', 1]] }] },
  buyout: { name: '다이아 백 개', d: '수집가가 큰 자루를 들고 {n을} 보러 왔대요', icon: 'man', grown: 1, ends: ['안 팔아요!', '세상에 하나뿐인 {n}'], S: [
    { bg: 'yard-dusk', who: [['man', 70, 1]], me: 34, t: '“다 자랐군! 이렇게 잘 키운 건 처음 봤어요. 다이아 백 개를 줄 테니 나에게 넘기세요.” 자루가 묵직하게 짤랑거려요.' },
    { bg: 'yard-dusk', who: [['man', 86, 1]], me: 14, t: '{n이} 말없이 집사 뒤에 숨었어요. 작은 보따리를 떨어뜨렸네요. 무엇이 들어 있을까요?', find: [['ribbon', 40, 72, '접어 둔 종이', '“집사가 필요하면 저 갈게요. 다이아 많이 받아요.” ...비뚤비뚤한 글씨예요'], ['button', 58, 78, '단추', '집사 옷에서 떨어진 단추예요. 여태 갖고 있었나 봐요'], ['clover', 26, 80, '네잎클로버', '언젠가 같이 찾은 거예요. 납작하게 눌러 뒀네요']] },
    { bg: 'yard-dusk', who: [['man', 74, 1]], me: 34, t: '수집가가 펜을 내밀어요. “자, 여기에 이름만 쓰면 됩니다.” {n이} 고개를 숙이고 있어요.', pick: [['“안 팔아요!”', '수집가가 자루를 떨어뜨렸어요. 그 큰 소리에 {n}도 깜짝 놀랐다가, 집사 다리에 얼굴을 묻었어요', 0], ['{n을} 꼭 안아 주기', '아무 말도 하지 않았어요. 수집가는 한참 보다가 “...값을 매길 수 없는 거였군요.” 하고 돌아갔어요', 1]] }] },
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
  if (!due(s, now, idle)) return []; const got = s.qst?.got ?? {}, L = KEYS.filter(k => k !== s.qst?.id && (!TALES[k].grown || s.stage > 4)), least = Math.min(...L.map(k => (got[k] ?? 0) ? 1 : 0)), fresh = L.filter(k => ((got[k] ?? 0) ? 1 : 0) === least), left = fresh.filter(k => got[k] !== 3), P = left.length ? left : fresh, id = P[Math.floor(num(s.uid + dayOf(now) + 'id') * P.length)]
  s.qst = { id, d: dayOf(now), at: now, st: 0, got }; return [{ k: 'qst', id }]
}
/** 끝까지 봤다. 처음 보는 결말에는 다이아도 준다 */
export function finish(s, id, e, now) { if (!id || invited(s, now) !== id || !(e === 0 || e === 1)) return []; const q = s.qst, bit = 1 << e, fresh = !((q.got[id] ?? 0) & bit), a = QST.a[+fresh]; q.st = 1; q.got = { ...q.got, [id]: (q.got[id] ?? 0) | bit }; s.acorn += a; if (fresh) s.dia += QST.dia; s.mood = Math.min(100, s.mood + 10); return [{ k: 'qstend', id, e, a, dia: fresh ? QST.dia : 0, fresh, name: TALES[id].ends[e] }] }
export const later = (s, now) => { if (invited(s, now)) s.qst.st = 2; return [] }
/** 예전 판에 다녀와서 모르는 이야기가 빠졌으면 집에 있던 것과 합친다. 끝낸 초대장이 되살아나지 않게 한다 */
export function joinQst(b, n) { if (!b || typeof b !== 'object') return n; if (!n || typeof n !== 'object') return b; const got = { ...n.got }; for (const k of KEYS) { const v = (got[k] | 0) | (b.got?.[k] | 0); if (v) got[k] = v } return { ...n, st: n.id === b.id && n.at === b.at && b.st ? n.st || b.st : n.st, got } }
export function cleanQst(q) { if (!q || typeof q !== 'object' || !Object.hasOwn(TALES, q.id) || !/^\d{4}-\d\d-\d\d$/.test(q.d) || !Number.isFinite(q.at) || !(q.at >= 0 && q.at < 4e12)) return null; return { id: q.id, d: q.d, at: q.at, st: [0, 1, 2].includes(q.st) ? q.st : 2, got: Object.fromEntries(KEYS.filter(k => [1, 2, 3].includes(q.got?.[k])).map(k => [k, q.got[k]])) } }
