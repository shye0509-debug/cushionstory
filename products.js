// 쿠션이야기 상품 목록
// 상품을 추가하려면:
//   1) 배경을 지운 상품 사진(webp 또는 png, 투명 배경)을 images 폴더에 넣고
//   2) 아래 목록 맨 끝에 { ... } 한 덩어리를 복사해 붙인 뒤 내용을 바꾸세요.
// name  : 화면에 보이는 상품 이름
// tags  : 검색이 잘 되도록 넣는 단어 (띄어쓰기로 구분)
// image : images 폴더 안 사진 파일 경로
// price : 가격(숫자, 원). 모르면 null
// link  : 구매 페이지 주소. 모르면 null
window.PRODUCTS = [
  {
    "name": "부클 쿠션 아이보리",
    "tags": "부클 뽀글이 boucle 아이보리 화이트 크림 겨울 정사각",
    "image": "images/cushion-01.webp",
    "price": null,
    "link": null
  },
  {
    "name": "고급 자가드 로이드 쿠션 커버 그린",
    "tags": "초록 자가드",
    "image": "images/cushion-02.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673662"
  },
  {
    "name": "고급 자가드 로이드 쿠션 커버 와인",
    "tags": "버건디 레드 자가드",
    "image": "images/cushion-03.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673662"
  },
  {
    "name": "도톰따듯 슬로우 체크 커버 브릭레드",
    "tags": "레드 빨강 체크",
    "image": "images/cushion-04.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673472"
  },
  {
    "name": "따듯한 포포 쿠션 방석 커버 인디핑크",
    "tags": "핑크 분홍 뽀글이",
    "image": "images/cushion-05.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673364"
  },
  {
    "name": "따듯한 포포 쿠션 방석 커버 화이트",
    "tags": "흰색 아이보리 뽀글이",
    "image": "images/cushion-06.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673364"
  },
  {
    "name": "무스 부클레 쿠션 방석 커버 맷차콜",
    "tags": "부클 뽀글이 차콜 그레이 회색 블랙",
    "image": "images/cushion-07.webp",
    "price": 26900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681151"
  },
  {
    "name": "허니 와플 소파 쿠션 커버 A타입",
    "tags": "옐로우 노랑 체크",
    "image": "images/cushion-08.webp",
    "price": 16800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681084"
  },
  {
    "name": "허니 와플 소파 쿠션 커버 B타입",
    "tags": "블루 파랑 체크",
    "image": "images/cushion-09.webp",
    "price": 16800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681084"
  },
  {
    "name": "코듀로이 버터 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-1419.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=1419"
  },
  {
    "name": "데일리 코듀로이 각방석 45x45",
    "tags": "서울의아침 저녁하늘 레드벨벳 깨끗한날 석양이진다 나홀로집에 포도쥬스",
    "image": "images/cs-2366.webp",
    "price": 24900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2366"
  },
  {
    "name": "고급 자가드 아마레또 방석 커버",
    "tags": "",
    "image": "images/cs-2610.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2610"
  },
  {
    "name": "소이 자수 누비 쿠션커버",
    "tags": "",
    "image": "images/cs-2668236.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2668236"
  },
  {
    "name": "가이악 자수 쿠션 커버 45x45",
    "tags": "",
    "image": "images/cs-2669615.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669615"
  },
  {
    "name": "데일리 프리미엄 린넨 쿠션 방석 커버",
    "tags": "아이보리 내추럴 카키브라운 브라운 그레이 네이비블루 라이트퍼플 퍼플네이비",
    "image": "images/cs-2670011.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2670011"
  },
  {
    "name": "모먼트 코듀로이 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2673684.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673684"
  },
  {
    "name": "플레인 누빔 방석 커버",
    "tags": "",
    "image": "images/cs-2674125.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674125"
  },
  {
    "name": "촘촘 뮤트 누비 바디필로우 3mm 110x35",
    "tags": "",
    "image": "images/cs-2674159.webp",
    "price": 29800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674159"
  },
  {
    "name": "플레인 누비 헤드쿠션 커버 7mm",
    "tags": "",
    "image": "images/cs-2674181.webp",
    "price": 32500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674181"
  },
  {
    "name": "오드 카치온 모달 와플 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2674190.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674190"
  },
  {
    "name": "홀리데이 코듀로이 쿠션 방석 커버",
    "tags": "레드 그린",
    "image": "images/cs-2677043.webp",
    "price": 8900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677043"
  },
  {
    "name": "솜포함 라운드 탄탄 프리미엄 등쿠션",
    "tags": "아이보리 베이비핑크 베이비블루 레몬옐로우 베이비민트 연그린 로즈핑크 연핑크 핑크 퍼플 레드 와인 주황 오렌지 옐로우 머스타드 그린 진그린 풀그린 스카이 스카이블루 에메랄드 블루 네이비 브라운 그레이(빠른출고가능)",
    "image": "images/cs-2678838.webp",
    "price": 49900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678838"
  },
  {
    "name": "올데이 니트 극세사 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2679736.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679736"
  },
  {
    "name": "폭신한 푸들 방석 커버",
    "tags": "",
    "image": "images/cs-2680088.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680088"
  },
  {
    "name": "소프 라이닝 극세사 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2681220.webp",
    "price": 25900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681220"
  },
  {
    "name": "더 탄탄 기도 명상 방석",
    "tags": "",
    "image": "images/cs-2682503.webp",
    "price": 36900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682503"
  },
  {
    "name": "솜포함 크리스마스 트리 부클레 쿠션",
    "tags": "",
    "image": "images/cs-2682654.webp",
    "price": 29500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682654"
  },
  {
    "name": "따듯한 스웨터 니트 쿠션 커버",
    "tags": "",
    "image": "images/cs-2682887.webp",
    "price": 18800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682887"
  },
  {
    "name": "오코텍스 플라워 라이프 패턴",
    "tags": "",
    "image": "images/cs-2683893.webp",
    "price": 19600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683893"
  },
  {
    "name": "비타민 가든 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2683908.webp",
    "price": 22900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683908"
  },
  {
    "name": "빈티지 플라워 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2683909.webp",
    "price": 23900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683909"
  },
  {
    "name": "NAPOLI TWO-TONE TEXTURED COVER",
    "tags": "화이트 핑크 퍼플 스카이 블루 그레이 차콜",
    "image": "images/cs-2684607.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684607"
  },
  {
    "name": "솜포함 크리스마스 리본 쿠션",
    "tags": "",
    "image": "images/cs-2685493.webp",
    "price": 17900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685493"
  },
  {
    "name": "스위트 크리스마스 쿠션 커버",
    "tags": "레드-스트라이프 레드-솔리드 그린-스트라이프 그린-솔리드",
    "image": "images/cs-2685494.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685494"
  },
  {
    "name": "폭신한 클로버 퍼 포인트 쿠션",
    "tags": "화이트 베이지",
    "image": "images/cs-2685498.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685498"
  },
  {
    "name": "윈터 크리스마스 체크 커버",
    "tags": "",
    "image": "images/cs-3013.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=3013"
  },
  {
    "name": "고급 자가드 아마레또 쿠션 커버",
    "tags": "",
    "image": "images/cs-891.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=891"
  },
  {
    "name": "몽글몽글 푸들 쿠션 방석 커버 4color",
    "tags": "핑크 뽀글이 부클",
    "image": "images/cs-2672884.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2672884"
  },
  {
    "name": "빈티지 터치 코튼 린넨 커버 19color",
    "tags": "코랄 핑크 레드 린넨",
    "image": "images/cs-2679008.webp",
    "price": 13800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679008"
  },
  {
    "name": "빈티지 핸드 블록 커버 11종",
    "tags": "블루 패턴 플라워",
    "image": "images/cs-2682468.webp",
    "price": 14700,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682468"
  },
  {
    "name": "무스 부클레 원형 쿠션 방석 커버",
    "tags": "레드 버건디 원형 부클",
    "image": "images/cs-2682663.webp",
    "price": 27900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682663"
  },
  {
    "name": "강아지 슬개골 안심 힐링 베드 2size, 4color",
    "tags": "오렌지 강아지 반려견 펫 오트밀 블루 그레이",
    "image": "images/cs-2683830.webp",
    "price": 89900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683830"
  },
  {
    "name": "자체제작 디셈버 레터링 자수 커버 45x45",
    "tags": "레드 체크 크리스마스 레터링",
    "image": "images/cs-2685446.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685446"
  },
  {
    "name": "솜포함 베베 바디필로우 110x35",
    "tags": "아이보리 바디필로우 롱",
    "image": "images/cs-2668698.webp",
    "price": 29900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2668698"
  },
  {
    "name": "고급 자가드 로이드 방석 커버",
    "tags": "오트밀 베이지 자가드 방석",
    "image": "images/cs-2673671.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673671"
  },
  {
    "name": "폭신한 구름 쿠션 방석 커버 4color",
    "tags": "핑크 퍼 털",
    "image": "images/cs-2676807.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676807"
  },
  {
    "name": "솜포함 삼각 탄탄 프리미엄 등쿠션",
    "tags": "아이보리 삼각 등쿠션 베이비핑크 베이비블루 레몬옐로우 베이비민트 연그린 로즈핑크 연핑크 핑크 퍼플 레드 와인 주황 오렌지 옐로우 머스타드 그린 진그린 풀그린 스카이 스카이블루 에메랄드 블루 네이비 브라운 그레이",
    "image": "images/cs-2678831.webp",
    "price": 39900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678831"
  },
  {
    "name": "빈티지 터치 솔리드 방석 커버",
    "tags": "핑크 린넨 방석",
    "image": "images/cs-2679126.webp",
    "price": 13800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679126"
  },
  {
    "name": "빈티지 핸드 블록 방석 커버",
    "tags": "오렌지 피치 패턴 방석",
    "image": "images/cs-2682473.webp",
    "price": 13700,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682473"
  },
  {
    "name": "FABB MAVEL SUEDE COVER",
    "tags": "머스타드 옐로우 스웨이드 웜베이지 리치브라운 뮤트 로즈 틸 네이비 딥그레이",
    "image": "images/cs-2684604.webp",
    "price": 27900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684604"
  },
  {
    "name": "듀라론 파워냉감 등받이 등쿠션",
    "tags": "화이트 냉감 등쿠션 눈꽃 스노우 다이아",
    "image": "images/cs-2685246.webp",
    "price": 39900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685246"
  },
  {
    "name": "1+1 가을 플라워 오코텍스 커버 16종",
    "tags": "오렌지 플라워 꽃 가을",
    "image": "images/cs-2685394.webp",
    "price": 23900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685394"
  },
  {
    "name": "프리미엄 구름자리 절 명상방석",
    "tags": "아이보리 명상 방석",
    "image": "images/cs-2685421.webp",
    "price": 46900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685421"
  },
  {
    "name": "크리스마스 무비 시리즈 쿠션 커버 4종 50x50",
    "tags": "크리스마스 레드 영화",
    "image": "images/cs-2685478.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685478"
  },
  {
    "name": "털박힘없는 말끔 쿠션 커버 5color",
    "tags": "베이지 오트밀 반려동물",
    "image": "images/cs-2685522.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685522"
  }
];
