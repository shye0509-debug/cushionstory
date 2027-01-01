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
    "name": "폭신한 구름 쿠션 방석 커버 4color",
    "tags": "핑크 퍼 털 타로핑크 화이트 베이지 차콜",
    "image": "images/cs-2676807.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676807",
    "colors": [
      {
        "name": "타로핑크",
        "image": "images/cs-2676807.webp"
      },
      {
        "name": "화이트",
        "image": "images/colors/cs-2676807-c01.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2676807-c02.webp"
      },
      {
        "name": "차콜",
        "image": "images/colors/cs-2676807-c04.webp"
      }
    ]
  },
  {
    "name": "무스 부클레 쿠션 방석 커버",
    "tags": "부클 뽀글이 차콜 그레이 회색 블랙 매트차콜 스노우화이트 솔트그레이 딥와인 패미닌그린",
    "image": "images/colors/cs-2681151-c03.webp",
    "price": 26900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681151",
    "colors": [
      {
        "name": "매트차콜",
        "image": "images/colors/cs-2681151-c03.webp"
      },
      {
        "name": "스노우화이트",
        "image": "images/colors/cs-2681151-c01.webp"
      },
      {
        "name": "솔트그레이",
        "image": "images/colors/cs-2681151-c02.webp"
      },
      {
        "name": "딥와인",
        "image": "images/colors/cs-2681151-c04.webp"
      },
      {
        "name": "패미닌그린",
        "image": "images/colors/cs-2681151-c05.webp"
      }
    ]
  },
  {
    "name": "모먼트 코듀로이 쿠션 방석 커버",
    "tags": "다크브라운 크림 베이지브라운 인디핑크 와인베리 카키그린 다크그레이",
    "image": "images/cs-2673684.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673684",
    "colors": [
      {
        "name": "다크브라운",
        "image": "images/cs-2673684.webp"
      },
      {
        "name": "크림",
        "image": "images/colors/cs-2673684-c01.webp"
      },
      {
        "name": "베이지브라운",
        "image": "images/colors/cs-2673684-c02.webp"
      },
      {
        "name": "인디핑크",
        "image": "images/colors/cs-2673684-c03.webp"
      },
      {
        "name": "와인베리",
        "image": "images/colors/cs-2673684-c04.webp"
      },
      {
        "name": "카키그린",
        "image": "images/colors/cs-2673684-c05.webp"
      },
      {
        "name": "다크그레이",
        "image": "images/colors/cs-2673684-c07.webp"
      }
    ]
  },
  {
    "name": "고급 자가드 로이드 쿠션 커버",
    "tags": "초록 자가드 그린 오프화이트 오트밀 스웨터 새틴린넨 라이트브라운 모카브라운 브라운 옐로우브라운 스노우그레이 실버그레이 미들그레이 차콜 그레이블루 스콜피온 내추럴그레이 스톤 문샷 허리케인 그레이시스카이 스카이 로얄 미드나잇블루 마티니크 와인",
    "image": "images/cushion-02.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673662",
    "colors": [
      {
        "name": "24.그린",
        "image": "images/cushion-02.webp"
      },
      {
        "name": "01.오프화이트",
        "image": "images/colors/cs-2673662-c01.webp"
      },
      {
        "name": "02.오트밀",
        "image": "images/colors/cs-2673662-c02.webp"
      },
      {
        "name": "03.스웨터",
        "image": "images/colors/cs-2673662-c03.webp"
      },
      {
        "name": "04.새틴린넨",
        "image": "images/colors/cs-2673662-c04.webp"
      },
      {
        "name": "05.라이트브라운",
        "image": "images/colors/cs-2673662-c05.webp"
      },
      {
        "name": "06.모카브라운",
        "image": "images/colors/cs-2673662-c06.webp"
      },
      {
        "name": "07.브라운",
        "image": "images/colors/cs-2673662-c07.webp"
      },
      {
        "name": "08.옐로우브라운",
        "image": "images/colors/cs-2673662-c08.webp"
      },
      {
        "name": "09.스노우그레이",
        "image": "images/colors/cs-2673662-c09.webp"
      },
      {
        "name": "10.실버그레이",
        "image": "images/colors/cs-2673662-c10.webp"
      },
      {
        "name": "11.미들그레이",
        "image": "images/colors/cs-2673662-c11.webp"
      },
      {
        "name": "12.차콜",
        "image": "images/colors/cs-2673662-c12.webp"
      },
      {
        "name": "13.그레이블루",
        "image": "images/colors/cs-2673662-c13.webp"
      },
      {
        "name": "14.스콜피온",
        "image": "images/colors/cs-2673662-c14.webp"
      },
      {
        "name": "15.내추럴그레이",
        "image": "images/colors/cs-2673662-c15.webp"
      },
      {
        "name": "16.스톤",
        "image": "images/colors/cs-2673662-c16.webp"
      },
      {
        "name": "17.문샷",
        "image": "images/colors/cs-2673662-c17.webp"
      },
      {
        "name": "18.허리케인",
        "image": "images/colors/cs-2673662-c18.webp"
      },
      {
        "name": "19.그레이시스카이",
        "image": "images/colors/cs-2673662-c19.webp"
      },
      {
        "name": "20.스카이",
        "image": "images/colors/cs-2673662-c20.webp"
      },
      {
        "name": "21.로얄",
        "image": "images/colors/cs-2673662-c21.webp"
      },
      {
        "name": "22.미드나잇블루",
        "image": "images/colors/cs-2673662-c22.webp"
      },
      {
        "name": "23.마티니크",
        "image": "images/colors/cs-2673662-c23.webp"
      },
      {
        "name": "25.와인",
        "image": "images/cushion-03.webp"
      }
    ]
  },
  {
    "name": "스위트 크리스마스 쿠션 커버",
    "tags": "레드-스트라이프 레드-솔리드 그린-스트라이프 그린-솔리드",
    "image": "images/cs-2685494.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685494",
    "colors": [
      {
        "name": "레드-스트라이프",
        "image": "images/cs-2685494.webp"
      },
      {
        "name": "레드-솔리드",
        "image": "images/colors/cs-2685494-c02.webp"
      },
      {
        "name": "그린-스트라이프",
        "image": "images/colors/cs-2685494-c03.webp"
      },
      {
        "name": "그린-솔리드",
        "image": "images/colors/cs-2685494-c04.webp"
      }
    ]
  },
  {
    "name": "코듀로이 버터 쿠션 방석 커버",
    "tags": "머스타드 아이보리 그린 블루 오렌지레드 코코아 다크민트",
    "image": "images/cs-1419.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=1419",
    "colors": [
      {
        "name": "머스타드",
        "image": "images/cs-1419.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-1419-c01.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-1419-c02.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-1419-c03.webp"
      },
      {
        "name": "오렌지레드",
        "image": "images/colors/cs-1419-c04.webp"
      },
      {
        "name": "코코아",
        "image": "images/colors/cs-1419-c06.webp"
      },
      {
        "name": "다크민트",
        "image": "images/colors/cs-1419-c07.webp"
      }
    ]
  },
  {
    "name": "소프 라이닝 극세사 쿠션 방석 커버",
    "tags": "아이보리 베이지 그레이",
    "image": "images/cs-2681220.webp",
    "price": 25900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681220",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2681220.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2681220-c02.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2681220-c03.webp"
      }
    ]
  },
  {
    "name": "오드 카치온 모달 와플 쿠션 방석 커버",
    "tags": "베이지 아이보리 라이트핑크 머스타드 옐로우 그린 스카이",
    "image": "images/cs-2674190.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674190",
    "colors": [
      {
        "name": "베이지",
        "image": "images/cs-2674190.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-2674190-c01.webp"
      },
      {
        "name": "라이트핑크",
        "image": "images/colors/cs-2674190-c02.webp"
      },
      {
        "name": "머스타드 옐로우",
        "image": "images/colors/cs-2674190-c04.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2674190-c05.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2674190-c06.webp"
      }
    ]
  },
  {
    "name": "허니 와플 소파 쿠션 커버 A타입",
    "tags": "옐로우 노랑 체크",
    "image": "images/cs-2681084-a.webp",
    "price": 16800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681084"
  },
  {
    "name": "허니 와플 소파 쿠션 커버 B타입",
    "tags": "블루 파랑 체크",
    "image": "images/cs-2681084-b.webp",
    "price": 16800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681084"
  },
  {
    "name": "올데이 니트 극세사 쿠션 방석 커버",
    "tags": "브라운 아이보리 베이지",
    "image": "images/cs-2679736.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679736",
    "colors": [
      {
        "name": "브라운",
        "image": "images/cs-2679736.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-2679736-c01.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2679736-c02.webp"
      }
    ]
  },
  {
    "name": "홀리데이 코듀로이 쿠션 방석 커버",
    "tags": "레드 그린",
    "image": "images/cs-2677043.webp",
    "price": 8900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677043",
    "colors": [
      {
        "name": "그린",
        "image": "images/cs-2677043.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2677043-c01.webp"
      }
    ]
  },
  {
    "name": "크리스마스 무비 시리즈 쿠션 커버 4종 50x50",
    "tags": "크리스마스 레드 영화",
    "image": "images/cs-2685478.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685478"
  },
  {
    "name": "노엘 선염 면 체크 커버 3color",
    "tags": "화이트 레드 블랙",
    "image": "images/cs-2682653.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682653",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2682653.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2682653-c02.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-2682653-c03.webp"
      }
    ]
  },
  {
    "name": "빈티지 터치 코튼 린넨 커버 19color",
    "tags": "코랄 핑크 레드 린넨 레드핑크 오프화이트 오트밀 모카 그레이 차콜 블랙 라이트핑크 피치 라일락 퍼플 옐로우 옐로우그린 올리브그린 그린 스카이 로얄 미드나잇블루 플럼",
    "image": "images/cs-2679008.webp",
    "price": 13800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679008",
    "colors": [
      {
        "name": "9.레드핑크",
        "image": "images/cs-2679008.webp"
      },
      {
        "name": "1.오프화이트",
        "image": "images/colors/cs-2679008-c01.webp"
      },
      {
        "name": "2.오트밀",
        "image": "images/colors/cs-2679008-c02.webp"
      },
      {
        "name": "3.모카",
        "image": "images/colors/cs-2679008-c03.webp"
      },
      {
        "name": "4.그레이",
        "image": "images/colors/cs-2679008-c04.webp"
      },
      {
        "name": "5.차콜",
        "image": "images/colors/cs-2679008-c05.webp"
      },
      {
        "name": "6.블랙",
        "image": "images/colors/cs-2679008-c06.webp"
      },
      {
        "name": "7.라이트핑크",
        "image": "images/colors/cs-2679008-c07.webp"
      },
      {
        "name": "8.피치",
        "image": "images/colors/cs-2679008-c08.webp"
      },
      {
        "name": "10.라일락",
        "image": "images/colors/cs-2679008-c10.webp"
      },
      {
        "name": "11.퍼플",
        "image": "images/colors/cs-2679008-c11.webp"
      },
      {
        "name": "12.옐로우",
        "image": "images/colors/cs-2679008-c12.webp"
      },
      {
        "name": "13.옐로우그린",
        "image": "images/colors/cs-2679008-c13.webp"
      },
      {
        "name": "14.올리브그린",
        "image": "images/colors/cs-2679008-c14.webp"
      },
      {
        "name": "15.그린",
        "image": "images/colors/cs-2679008-c15.webp"
      },
      {
        "name": "16.스카이",
        "image": "images/colors/cs-2679008-c16.webp"
      },
      {
        "name": "17.로얄",
        "image": "images/colors/cs-2679008-c17.webp"
      },
      {
        "name": "18.미드나잇블루",
        "image": "images/colors/cs-2679008-c18.webp"
      },
      {
        "name": "19.플럼",
        "image": "images/colors/cs-2679008-c19.webp"
      }
    ]
  },
  {
    "name": "몽글몽글 푸들 쿠션 방석 커버 4color",
    "tags": "핑크 뽀글이 부클 인디핑크 화이트 브라운 초코브라운",
    "image": "images/cs-2672884.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2672884",
    "colors": [
      {
        "name": "인디핑크",
        "image": "images/cs-2672884.webp"
      },
      {
        "name": "화이트",
        "image": "images/colors/cs-2672884-c01.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2672884-c03.webp"
      },
      {
        "name": "초코브라운",
        "image": "images/colors/cs-2672884-c04.webp"
      }
    ]
  },
  {
    "name": "따듯한 포포 쿠션 방석 커버",
    "tags": "핑크 분홍 뽀글이 인디핑크 화이트 베이지 그레이",
    "image": "images/colors/cs-2673364-c01.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673364",
    "colors": [
      {
        "name": "인디핑크",
        "image": "images/colors/cs-2673364-c01.webp"
      },
      {
        "name": "화이트",
        "image": "images/colors/cs-2673364-c03.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2673364-c02.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2673364-c04.webp"
      }
    ]
  },
  {
    "name": "빈티지 핸드 블록 커버 11종",
    "tags": "블루 패턴 플라워",
    "image": "images/cs-2682468.webp",
    "price": 14700,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682468"
  },
  {
    "name": "베베 원형 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685319.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685319"
  },
  {
    "name": "소이 자수 누비 쿠션커버",
    "tags": "",
    "image": "images/cs-2668236.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2668236"
  },
  {
    "name": "오코텍스 플라워 라이프 패턴",
    "tags": "",
    "image": "images/cs-2683893.webp",
    "price": 19600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683893"
  },
  {
    "name": "플라워 라이프 패턴 20종",
    "tags": "",
    "image": "images/cs-2683124.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683124"
  },
  {
    "name": "강아지 슬개골 안심 힐링 베드 2size, 4color",
    "tags": "오렌지 강아지 반려견 펫 오트밀 블루 그레이",
    "image": "images/cs-2683830.webp",
    "price": 89900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683830",
    "colors": [
      {
        "name": "오렌지",
        "image": "images/cs-2683830.webp"
      },
      {
        "name": "오트밀",
        "image": "images/colors/cs-2683830-c01.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2683830-c03.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2683830-c04.webp"
      }
    ]
  },
  {
    "name": "폭신한 푸들 방석 커버",
    "tags": "화이트 인디핑크 브라운 초코브라운",
    "image": "images/cs-2680088.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680088",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2680088.webp"
      },
      {
        "name": "인디핑크",
        "image": "images/colors/cs-2680088-c02.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2680088-c03.webp"
      },
      {
        "name": "초코브라운",
        "image": "images/colors/cs-2680088-c04.webp"
      }
    ]
  },
  {
    "name": "가이악 자수 쿠션 커버 45x45",
    "tags": "",
    "image": "images/cs-2669615.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669615"
  },
  {
    "name": "도톰따듯 슬로우 체크 커버",
    "tags": "레드 빨강 체크 브릭레드 블루브라운",
    "image": "images/colors/cs-2673472-c01.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673472",
    "colors": [
      {
        "name": "브릭레드",
        "image": "images/colors/cs-2673472-c01.webp"
      },
      {
        "name": "블루브라운",
        "image": "images/colors/cs-2673472-c02.webp"
      }
    ]
  },
  {
    "name": "고급 자가드 아마레또 방석 커버",
    "tags": "레드오렌지 아이보리스카이 그레이블랙 블랙브라운 스카이그레이 네이비브라운 그린오렌지",
    "image": "images/cs-2610.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2610",
    "colors": [
      {
        "name": "레드오렌지",
        "image": "images/cs-2610.webp"
      },
      {
        "name": "아이보리스카이",
        "image": "images/colors/cs-2610-c01.webp"
      },
      {
        "name": "그레이블랙",
        "image": "images/colors/cs-2610-c02.webp"
      },
      {
        "name": "블랙브라운",
        "image": "images/colors/cs-2610-c03.webp"
      },
      {
        "name": "스카이그레이",
        "image": "images/colors/cs-2610-c04.webp"
      },
      {
        "name": "네이비브라운",
        "image": "images/colors/cs-2610-c05.webp"
      },
      {
        "name": "그린오렌지",
        "image": "images/colors/cs-2610-c06.webp"
      }
    ]
  },
  {
    "name": "데일리 프리미엄 린넨 쿠션 방석 커버",
    "tags": "아이보리 내추럴 카키브라운 브라운 그레이 네이비블루 라이트퍼플 퍼플네이비",
    "image": "images/colors/cs-2670011-c01.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2670011",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/colors/cs-2670011-c01.webp"
      },
      {
        "name": "내추럴",
        "image": "images/colors/cs-2670011-c02.webp"
      },
      {
        "name": "카키브라운",
        "image": "images/colors/cs-2670011-c03.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2670011-c04.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2670011-c05.webp"
      },
      {
        "name": "네이비블루",
        "image": "images/colors/cs-2670011-c06.webp"
      },
      {
        "name": "라이트퍼플",
        "image": "images/colors/cs-2670011-c07.webp"
      },
      {
        "name": "퍼플네이비",
        "image": "images/colors/cs-2670011-c08.webp"
      }
    ]
  },
  {
    "name": "플레인 누빔 방석 커버",
    "tags": "아이보리 그레이지 라이트핑크 민트 블루",
    "image": "images/cs-2674125.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674125",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2674125.webp"
      },
      {
        "name": "그레이지",
        "image": "images/colors/cs-2674125-c02.webp"
      },
      {
        "name": "라이트핑크",
        "image": "images/colors/cs-2674125-c03.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2674125-c04.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2674125-c05.webp"
      }
    ]
  },
  {
    "name": "플레인 누비 헤드쿠션 커버 7mm",
    "tags": "라이트핑크 아이보리 그레이지 민트 블루",
    "image": "images/cs-2674181.webp",
    "price": 32500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674181",
    "colors": [
      {
        "name": "라이트핑크",
        "image": "images/cs-2674181.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-2674181-c01.webp"
      },
      {
        "name": "그레이지",
        "image": "images/colors/cs-2674181-c02.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2674181-c04.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2674181-c05.webp"
      }
    ]
  },
  {
    "name": "솜포함 크리스마스 트리 부클레 쿠션",
    "tags": "딥와인 스노우화이트 솔트그레이 패미닌그린",
    "image": "images/cs-2682654.webp",
    "price": 29500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682654",
    "colors": [
      {
        "name": "딥와인",
        "image": "images/cs-2682654.webp"
      },
      {
        "name": "스노우화이트",
        "image": "images/colors/cs-2682654-c01.webp"
      },
      {
        "name": "솔트그레이",
        "image": "images/colors/cs-2682654-c02.webp"
      },
      {
        "name": "패미닌그린",
        "image": "images/colors/cs-2682654-c04.webp"
      }
    ]
  },
  {
    "name": "따듯한 스웨터 니트 쿠션 커버",
    "tags": "",
    "image": "images/cs-2682887.webp",
    "price": 18800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682887"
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
    "image": "images/colors/cs-2684607-c01.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684607",
    "colors": [
      {
        "name": "화이트",
        "image": "images/colors/cs-2684607-c01.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2684607-c02.webp"
      },
      {
        "name": "퍼플",
        "image": "images/colors/cs-2684607-c03.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2684607-c04.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2684607-c05.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2684607-c06.webp"
      },
      {
        "name": "차콜",
        "image": "images/colors/cs-2684607-c07.webp"
      }
    ]
  },
  {
    "name": "솜포함 크리스마스 리본 쿠션",
    "tags": "레드 그린",
    "image": "images/cs-2685493.webp",
    "price": 17900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685493",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2685493.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2685493-c02.webp"
      }
    ]
  },
  {
    "name": "폭신한 클로버 퍼 포인트 쿠션",
    "tags": "화이트 베이지",
    "image": "images/cs-2685498.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685498",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2685498.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2685498-c02.webp"
      }
    ]
  },
  {
    "name": "윈터 크리스마스 체크 커버",
    "tags": "레드 그린",
    "image": "images/cs-3013.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=3013",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-3013.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-3013-c02.webp"
      }
    ]
  },
  {
    "name": "고급 자가드 아마레또 쿠션 커버",
    "tags": "그레이블랙 아이보리스카이 블랙브라운 스카이그레이 네이비브라운 그린오렌지 레드오렌지",
    "image": "images/cs-891.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=891",
    "colors": [
      {
        "name": "그레이블랙",
        "image": "images/cs-891.webp"
      },
      {
        "name": "아이보리스카이",
        "image": "images/colors/cs-891-c01.webp"
      },
      {
        "name": "블랙브라운",
        "image": "images/colors/cs-891-c03.webp"
      },
      {
        "name": "스카이그레이",
        "image": "images/colors/cs-891-c04.webp"
      },
      {
        "name": "네이비브라운",
        "image": "images/colors/cs-891-c05.webp"
      },
      {
        "name": "그린오렌지",
        "image": "images/colors/cs-891-c06.webp"
      },
      {
        "name": "레드오렌지",
        "image": "images/colors/cs-891-c07.webp"
      }
    ]
  },
  {
    "name": "무스 부클레 원형 쿠션 방석 커버",
    "tags": "레드 버건디 원형 부클 딥와인 스노우화이트 솔트그레이 매트차콜 패미닌그린",
    "image": "images/cs-2682663.webp",
    "price": 27900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682663",
    "colors": [
      {
        "name": "딥와인",
        "image": "images/cs-2682663.webp"
      },
      {
        "name": "스노우화이트",
        "image": "images/colors/cs-2682663-c01.webp"
      },
      {
        "name": "솔트그레이",
        "image": "images/colors/cs-2682663-c02.webp"
      },
      {
        "name": "매트차콜",
        "image": "images/colors/cs-2682663-c03.webp"
      },
      {
        "name": "패미닌그린",
        "image": "images/colors/cs-2682663-c05.webp"
      }
    ]
  },
  {
    "name": "자체제작 디셈버 레터링 자수 커버 45x45",
    "tags": "레드 체크 크리스마스 레터링 그린",
    "image": "images/cs-2685446.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685446",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2685446.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2685446-c02.webp"
      }
    ]
  },
  {
    "name": "빈티지 터치 솔리드 방석 커버",
    "tags": "핑크 린넨 방석 라이트핑크 오프화이트 오트밀 모카 그레이 차콜 블랙 피치 레드핑크 라일락 퍼플 옐로우 옐로우그린 올리브그린 그린 스카이 로얄 미드나잇블루 플럼",
    "image": "images/cs-2679126.webp",
    "price": 13800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679126",
    "colors": [
      {
        "name": "7.라이트핑크",
        "image": "images/cs-2679126.webp"
      },
      {
        "name": "1.오프화이트",
        "image": "images/colors/cs-2679126-c01.webp"
      },
      {
        "name": "2.오트밀",
        "image": "images/colors/cs-2679126-c02.webp"
      },
      {
        "name": "3.모카",
        "image": "images/colors/cs-2679126-c03.webp"
      },
      {
        "name": "4.그레이",
        "image": "images/colors/cs-2679126-c04.webp"
      },
      {
        "name": "5.차콜",
        "image": "images/colors/cs-2679126-c05.webp"
      },
      {
        "name": "6.블랙",
        "image": "images/colors/cs-2679126-c06.webp"
      },
      {
        "name": "8.피치",
        "image": "images/colors/cs-2679126-c08.webp"
      },
      {
        "name": "9.레드핑크",
        "image": "images/colors/cs-2679126-c09.webp"
      },
      {
        "name": "10.라일락",
        "image": "images/colors/cs-2679126-c10.webp"
      },
      {
        "name": "11.퍼플",
        "image": "images/colors/cs-2679126-c11.webp"
      },
      {
        "name": "12.옐로우",
        "image": "images/colors/cs-2679126-c12.webp"
      },
      {
        "name": "13.옐로우그린",
        "image": "images/colors/cs-2679126-c13.webp"
      },
      {
        "name": "14.올리브그린",
        "image": "images/colors/cs-2679126-c14.webp"
      },
      {
        "name": "15.그린",
        "image": "images/colors/cs-2679126-c15.webp"
      },
      {
        "name": "16.스카이",
        "image": "images/colors/cs-2679126-c16.webp"
      },
      {
        "name": "17.로얄",
        "image": "images/colors/cs-2679126-c17.webp"
      },
      {
        "name": "18.미드나잇블루",
        "image": "images/colors/cs-2679126-c18.webp"
      },
      {
        "name": "19.플럼",
        "image": "images/colors/cs-2679126-c19.webp"
      }
    ]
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
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684604",
    "colors": [
      {
        "name": "머스타드",
        "image": "images/cs-2684604.webp"
      },
      {
        "name": "웜베이지",
        "image": "images/colors/cs-2684604-c01.webp"
      },
      {
        "name": "리치브라운",
        "image": "images/colors/cs-2684604-c03.webp"
      },
      {
        "name": "뮤트 로즈",
        "image": "images/colors/cs-2684604-c04.webp"
      },
      {
        "name": "틸",
        "image": "images/colors/cs-2684604-c05.webp"
      },
      {
        "name": "네이비",
        "image": "images/colors/cs-2684604-c06.webp"
      },
      {
        "name": "딥그레이",
        "image": "images/colors/cs-2684604-c07.webp"
      }
    ]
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
    "name": "털박힘없는 말끔 쿠션 커버 5color",
    "tags": "베이지 오트밀 반려동물 브라운 카키 그레이 네이비",
    "image": "images/cs-2685522.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685522",
    "colors": [
      {
        "name": "베이지",
        "image": "images/cs-2685522.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2685522-c02.webp"
      },
      {
        "name": "카키",
        "image": "images/colors/cs-2685522-c03.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2685522-c04.webp"
      },
      {
        "name": "네이비",
        "image": "images/colors/cs-2685522-c05.webp"
      }
    ]
  },
  {
    "name": "코스모스 누비 커버 35x35",
    "tags": "",
    "image": "images/cs-2685524.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685524"
  },
  {
    "name": "허쉬 페이즐리 자수 쿠션 커버",
    "tags": "",
    "image": "images/cs-2685436.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685436"
  },
  {
    "name": "미드센추리 패턴 파이핑 방석커버 4종 45x45 50x50",
    "tags": "",
    "image": "images/cs-2685412.webp",
    "price": 16000,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685412"
  },
  {
    "name": "미드센추리 패턴 파이핑 쿠션커버 4종 45x45 50x50",
    "tags": "",
    "image": "images/cs-2685411.webp",
    "price": 16000,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685411"
  },
  {
    "name": "스모어 니트 스트라이프 쿠션",
    "tags": "",
    "image": "images/cs-2685410.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685410"
  },
  {
    "name": "에일리 린넨 프릴 방석 커버",
    "tags": "내추럴 아이보리 브라운",
    "image": "images/cs-2685409.webp",
    "price": 28000,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685409",
    "colors": [
      {
        "name": "내추럴",
        "image": "images/cs-2685409.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-2685409-c01.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2685409-c03.webp"
      }
    ]
  },
  {
    "name": "에일리 린넨 프릴 쿠션 커버",
    "tags": "아이보리 내추럴 브라운",
    "image": "images/cs-2685407.webp",
    "price": 28000,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685407",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2685407.webp"
      },
      {
        "name": "내추럴",
        "image": "images/colors/cs-2685407-c02.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2685407-c03.webp"
      }
    ]
  },
  {
    "name": "베베 잔꽃 잔체크 쿠션 커버",
    "tags": "",
    "image": "images/cs-2685406.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685406"
  },
  {
    "name": "베베 잔꽃 잔체크 방석 커버",
    "tags": "",
    "image": "images/cs-2685405.webp",
    "price": 15400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685405"
  },
  {
    "name": "가을 플라워 오코텍스 커버 16종",
    "tags": "",
    "image": "images/cs-2685390.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685390"
  },
  {
    "name": "메이플 블룸 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685389.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685389"
  },
  {
    "name": "어썸 데이지 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685388.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685388"
  },
  {
    "name": "엠버 블룸 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685387.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685387"
  },
  {
    "name": "어텀 브리즈 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685386.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685386"
  },
  {
    "name": "코랄 뮤즈 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685385.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685385"
  },
  {
    "name": "행운의 해바라기 커버",
    "tags": "화이트 옐로우",
    "image": "images/cs-2684616.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684616"
  },
  {
    "name": "MORAL LINOLA 100 LINEN",
    "tags": "소프트아이보리 웜샌드 내추럴 더스티블루 딥세이지 테라코타로즈",
    "image": "images/cs-2684601.webp",
    "price": 27900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684601",
    "colors": [
      {
        "name": "테라코타로즈",
        "image": "images/cs-2684601.webp"
      },
      {
        "name": "소프트아이보리",
        "image": "images/colors/cs-2684601-c01.webp"
      },
      {
        "name": "웜샌드",
        "image": "images/colors/cs-2684601-c02.webp"
      },
      {
        "name": "내추럴",
        "image": "images/colors/cs-2684601-c03.webp"
      },
      {
        "name": "더스티블루",
        "image": "images/colors/cs-2684601-c04.webp"
      },
      {
        "name": "딥세이지",
        "image": "images/colors/cs-2684601-c05.webp"
      }
    ]
  },
  {
    "name": "해피 데이즈 커버 시리즈",
    "tags": "모던체크 큐티베어 스마일플라워",
    "image": "images/cs-2684599.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684599"
  },
  {
    "name": "행운의 물고기 커버",
    "tags": "레드 블루",
    "image": "images/cs-2684598.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684598"
  },
  {
    "name": "하얀 동백꽃 쿠션 커버",
    "tags": "",
    "image": "images/cs-2684597.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684597"
  },
  {
    "name": "행운을 가져다 줄 럭키 커버",
    "tags": "화이트 그린",
    "image": "images/cs-2684596.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684596"
  },
  {
    "name": "에덴 보테니컬 슬럽 면 커버",
    "tags": "화이트 그린",
    "image": "images/cs-2684594.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684594"
  },
  {
    "name": "해피 바니 커버 시리즈 6종",
    "tags": "",
    "image": "images/cs-2684553.webp",
    "price": 14800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684553"
  },
  {
    "name": "편안한 자연감성 린넨 시리즈 8종",
    "tags": "에스터 아멜리 몽테뉴 제인 그랑발 보르도 메리골드 피렌체",
    "image": "images/cs-2684551.webp",
    "price": 14400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684551"
  },
  {
    "name": "정원 시리즈 쿠션 방석 커버 5종",
    "tags": "모네의정원 봄빛정원 풀빛정원 해질녘정원 물빛정원",
    "image": "images/cs-2684499.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684499"
  },
  {
    "name": "솜포함 모달 와플 구름쿠션",
    "tags": "아이보리 스카이 라이트핑크 베이지 머스타드옐로우 그린",
    "image": "images/cs-2684489.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684489",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2684489.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2684489-c02.webp"
      },
      {
        "name": "라이트핑크",
        "image": "images/colors/cs-2684489-c03.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2684489-c04.webp"
      },
      {
        "name": "머스타드옐로우",
        "image": "images/colors/cs-2684489-c05.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2684489-c06.webp"
      }
    ]
  },
  {
    "name": "모던 심플 블랙 앤 화이트 커버 6종",
    "tags": "",
    "image": "images/cs-2684486.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684486"
  },
  {
    "name": "솜포함 캔디 멜란지 체크 리본 쿠션",
    "tags": "내추럴 옐로우 핑크 스카이민트 블루 라일락",
    "image": "images/cs-2684485.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684485",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2684485.webp"
      },
      {
        "name": "내추럴",
        "image": "images/colors/cs-2684485-c01.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2684485-c03.webp"
      },
      {
        "name": "스카이민트",
        "image": "images/colors/cs-2684485-c04.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2684485-c05.webp"
      },
      {
        "name": "라일락",
        "image": "images/colors/cs-2684485-c06.webp"
      }
    ]
  },
  {
    "name": "3중 거즈 뜨왈 드 주이 쿠션 커버 3color",
    "tags": "스카이 핑크 그레이",
    "image": "images/cs-2684456.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684456",
    "colors": [
      {
        "name": "스카이",
        "image": "images/cs-2684456.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2684456-c01.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2684456-c03.webp"
      }
    ]
  },
  {
    "name": "달리아 잔꽃 플라워 4종",
    "tags": "",
    "image": "images/cs-2684453.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684453"
  },
  {
    "name": "해리티지 스트라이프 커버 2type",
    "tags": "A타입 B타입",
    "image": "images/cs-2684448.webp",
    "price": 14800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684448"
  },
  {
    "name": "누아 플라워 고급 자수 쿠션 커버 3type",
    "tags": "다크브라운 브라운 그린",
    "image": "images/cs-2684434.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684434"
  },
  {
    "name": "애착 테디베어 극세사 커버",
    "tags": "",
    "image": "images/cs-2684409.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684409"
  },
  {
    "name": "오후의 체크 커버 3color",
    "tags": "",
    "image": "images/cs-2684408.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684408"
  },
  {
    "name": "빈티지 블룸 플라워 커버 2color",
    "tags": "",
    "image": "images/cs-2684402.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684402"
  },
  {
    "name": "겨울숲 기모 면 쿠션 커버 2color",
    "tags": "",
    "image": "images/cs-2684399.webp",
    "price": 14400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684399"
  },
  {
    "name": "코듀로이 심볼 크리스마스 쿠션 커버",
    "tags": "",
    "image": "images/cs-2684398.webp",
    "price": 14400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684398"
  },
  {
    "name": "하얀 니트 쿠션 커버",
    "tags": "",
    "image": "images/cs-2684397.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684397"
  },
  {
    "name": "리봉봉 니트 쿠션커버 2color",
    "tags": "",
    "image": "images/cs-2684396.webp",
    "price": 16400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684396"
  },
  {
    "name": "니트스타일 후르츠 린넨 커버",
    "tags": "",
    "image": "images/cs-2684389.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684389"
  },
  {
    "name": "윈터 뜨왈 린넨 쿠션커버 2color",
    "tags": "그린 레드",
    "image": "images/cs-2684387.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684387",
    "colors": [
      {
        "name": "그린",
        "image": "images/cs-2684387.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2684387-c01.webp"
      }
    ]
  },
  {
    "name": "클래식 크리스마스 체크 커버 2color",
    "tags": "레드 그린",
    "image": "images/cs-2684386.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684386",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2684386.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2684386-c02.webp"
      }
    ]
  },
  {
    "name": "포근한 아가일 체크 쿠션커버",
    "tags": "",
    "image": "images/cs-2684384.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684384"
  },
  {
    "name": "K-쿠션 컬렉션 화원 프리미엄 쿠션커버",
    "tags": "",
    "image": "images/cs-2684247.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684247"
  },
  {
    "name": "K-쿠션 컬렉션 프리미엄 쿠션커버",
    "tags": "",
    "image": "images/cs-2684244.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684244"
  },
  {
    "name": "PT사 내추럴 컬렉션",
    "tags": "",
    "image": "images/cs-2684132.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2684132"
  },
  {
    "name": "프리미엄 조지아 워싱 솔리드 쿠션 방석 커버 23종",
    "tags": "오렌지 레드 핫핑크 베이비옐로우 풀그린 진그린 그린 연그린 밤색 브라운 연브라운 진옐로우 군청 베이비블루 하늘색 백아이보리 보라 연보라 연분홍 그레이핑크 와인 먹색 그레이빛그린",
    "image": "images/cs-2683936.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683936",
    "colors": [
      {
        "name": "3.오렌지",
        "image": "images/cs-2683936.webp"
      },
      {
        "name": "1.레드",
        "image": "images/colors/cs-2683936-c01.webp"
      },
      {
        "name": "2.핫핑크",
        "image": "images/colors/cs-2683936-c02.webp"
      },
      {
        "name": "4.베이비옐로우",
        "image": "images/colors/cs-2683936-c04.webp"
      },
      {
        "name": "5.풀그린",
        "image": "images/colors/cs-2683936-c05.webp"
      },
      {
        "name": "6.진그린",
        "image": "images/colors/cs-2683936-c06.webp"
      },
      {
        "name": "7.그린",
        "image": "images/colors/cs-2683936-c07.webp"
      },
      {
        "name": "8.연그린",
        "image": "images/colors/cs-2683936-c08.webp"
      },
      {
        "name": "9.밤색",
        "image": "images/colors/cs-2683936-c09.webp"
      },
      {
        "name": "10.브라운",
        "image": "images/colors/cs-2683936-c10.webp"
      },
      {
        "name": "11.연브라운",
        "image": "images/colors/cs-2683936-c11.webp"
      },
      {
        "name": "12.진옐로우",
        "image": "images/colors/cs-2683936-c12.webp"
      },
      {
        "name": "13.군청",
        "image": "images/colors/cs-2683936-c13.webp"
      },
      {
        "name": "14.베이비블루",
        "image": "images/colors/cs-2683936-c14.webp"
      },
      {
        "name": "15.하늘색",
        "image": "images/colors/cs-2683936-c15.webp"
      },
      {
        "name": "16.백아이보리",
        "image": "images/colors/cs-2683936-c16.webp"
      },
      {
        "name": "17.보라",
        "image": "images/colors/cs-2683936-c17.webp"
      },
      {
        "name": "18.연보라",
        "image": "images/colors/cs-2683936-c18.webp"
      },
      {
        "name": "19.연분홍",
        "image": "images/colors/cs-2683936-c19.webp"
      },
      {
        "name": "20.그레이핑크",
        "image": "images/colors/cs-2683936-c20.webp"
      },
      {
        "name": "21.와인",
        "image": "images/colors/cs-2683936-c21.webp"
      },
      {
        "name": "22.먹색",
        "image": "images/colors/cs-2683936-c22.webp"
      },
      {
        "name": "23.그레이빛그린",
        "image": "images/colors/cs-2683936-c23.webp"
      }
    ]
  },
  {
    "name": "바이오워싱 도쿄 커버 10종",
    "tags": "",
    "image": "images/cs-2683912.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683912"
  },
  {
    "name": "빈티지 플라워 시리즈 7종",
    "tags": "",
    "image": "images/cs-2683193.webp",
    "price": 14500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683193"
  },
  {
    "name": "오코텍스 비올레타 플라워 커버",
    "tags": "",
    "image": "images/cs-2683191.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683191"
  },
  {
    "name": "오코텍스 엠프레사 플라워 커버",
    "tags": "",
    "image": "images/cs-2683190.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683190"
  },
  {
    "name": "하늘동백 플라워 커버",
    "tags": "",
    "image": "images/cs-2683189.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683189"
  },
  {
    "name": "카멜리아 플라워 커버",
    "tags": "",
    "image": "images/cs-2683188.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683188"
  },
  {
    "name": "오코텍스 이리스 플라워 커버",
    "tags": "",
    "image": "images/cs-2683187.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683187"
  },
  {
    "name": "오코텍스 시안 플라워 커버",
    "tags": "",
    "image": "images/cs-2683186.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683186"
  },
  {
    "name": "오코텍스 매그놀리아 플라워 커버",
    "tags": "",
    "image": "images/cs-2683185.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683185"
  },
  {
    "name": "오코텍스 로렐라이 플라워 커버",
    "tags": "",
    "image": "images/cs-2683184.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683184"
  },
  {
    "name": "비타민 가든 커버 6종",
    "tags": "",
    "image": "images/cs-2683183.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683183"
  },
  {
    "name": "물방울 도비 면 방석 커버",
    "tags": "녹색 백색 상아색 황색 갈색 회색 검정색",
    "image": "images/cs-2682897.webp",
    "price": 18800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682897",
    "colors": [
      {
        "name": "녹색",
        "image": "images/cs-2682897.webp"
      },
      {
        "name": "백색",
        "image": "images/colors/cs-2682897-c01.webp"
      },
      {
        "name": "상아색",
        "image": "images/colors/cs-2682897-c02.webp"
      },
      {
        "name": "황색",
        "image": "images/colors/cs-2682897-c03.webp"
      },
      {
        "name": "갈색",
        "image": "images/colors/cs-2682897-c04.webp"
      },
      {
        "name": "회색",
        "image": "images/colors/cs-2682897-c06.webp"
      },
      {
        "name": "검정색",
        "image": "images/colors/cs-2682897-c07.webp"
      }
    ]
  },
  {
    "name": "물방울 도비 면 쿠션 커버 7color",
    "tags": "갈색 백색 상아색 황색 녹색 회색 검정색",
    "image": "images/cs-2682892.webp",
    "price": 18800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682892",
    "colors": [
      {
        "name": "갈색",
        "image": "images/cs-2682892.webp"
      },
      {
        "name": "백색",
        "image": "images/colors/cs-2682892-c01.webp"
      },
      {
        "name": "상아색",
        "image": "images/colors/cs-2682892-c02.webp"
      },
      {
        "name": "황색",
        "image": "images/colors/cs-2682892-c03.webp"
      },
      {
        "name": "녹색",
        "image": "images/colors/cs-2682892-c05.webp"
      },
      {
        "name": "회색",
        "image": "images/colors/cs-2682892-c06.webp"
      },
      {
        "name": "검정색",
        "image": "images/colors/cs-2682892-c07.webp"
      }
    ]
  },
  {
    "name": "스웨터 니트 방석 커버 10종",
    "tags": "",
    "image": "images/cs-2682889.webp",
    "price": 17800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682889"
  },
  {
    "name": "스웨터 니트 사이드 커버 10종 30x50",
    "tags": "",
    "image": "images/cs-2682888.webp",
    "price": 18800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682888"
  },
  {
    "name": "하트팝 누빔 쿠션 커버",
    "tags": "",
    "image": "images/cs-2682886.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682886"
  },
  {
    "name": "크리스마스 보우 2중 거즈 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2682753.webp",
    "price": 14400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682753"
  },
  {
    "name": "베어월드 커버 2color",
    "tags": "",
    "image": "images/cs-2682738.webp",
    "price": 14500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682738"
  },
  {
    "name": "안젤리카 플라워 커버",
    "tags": "",
    "image": "images/cs-2682681.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682681"
  },
  {
    "name": "크리스마스 루돌프 쿠션 커버",
    "tags": "",
    "image": "images/cs-2682662.webp",
    "price": 13400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682662"
  },
  {
    "name": "크리스마스 골든 스노우 쿠션 커버 2color",
    "tags": "레드 그린",
    "image": "images/cs-2682660.webp",
    "price": 13400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682660",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2682660.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2682660-c02.webp"
      }
    ]
  },
  {
    "name": "크리스마스 골든 베리 쿠션 커버 3color",
    "tags": "화이트 레드 그린",
    "image": "images/cs-2682658.webp",
    "price": 14400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682658",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2682658.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2682658-c02.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2682658-c03.webp"
      }
    ]
  },
  {
    "name": "빈티지 오너먼트 쿠션 커버 2color",
    "tags": "레드 블루",
    "image": "images/cs-2682657.webp",
    "price": 14500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682657",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2682657.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2682657-c02.webp"
      }
    ]
  },
  {
    "name": "솜포함 크리스마스 트리 와플 쿠션 3color",
    "tags": "아이보리 그린 머스타드옐로우",
    "image": "images/cs-2682656.webp",
    "price": 26600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682656",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2682656.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2682656-c02.webp"
      },
      {
        "name": "머스타드옐로우",
        "image": "images/colors/cs-2682656-c03.webp"
      }
    ]
  },
  {
    "name": "쁘엘 천연 광목 커버 3color",
    "tags": "",
    "image": "images/cs-2682547.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682547"
  },
  {
    "name": "수입 스칸디나 북유럽 자가드 쿠션 커버 45 50 60",
    "tags": "",
    "image": "images/cs-2682546.webp",
    "price": 21800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682546"
  },
  {
    "name": "따듯하고 부드러운 웜니트 커버 시리즈 45 50 60, 15종",
    "tags": "",
    "image": "images/cs-2682544.webp",
    "price": 21900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682544"
  },
  {
    "name": "프루티 체크 커버 5color",
    "tags": "",
    "image": "images/cs-2682464.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682464"
  },
  {
    "name": "단델리온 플라워 커버",
    "tags": "옐로우 그린",
    "image": "images/cs-2682463.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682463"
  },
  {
    "name": "세이지 코튼린넨 보테니컬 커버",
    "tags": "",
    "image": "images/cs-2682462.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682462"
  },
  {
    "name": "다프네 린넨 보테니컬 커버",
    "tags": "",
    "image": "images/cs-2682461.webp",
    "price": 21800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682461"
  },
  {
    "name": "INDIA FABRIC - SCHERZO 50x50 3color",
    "tags": "레드 블루 블랙",
    "image": "images/cs-2682460.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682460",
    "colors": [
      {
        "name": "블루",
        "image": "images/cs-2682460.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2682460-c01.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-2682460-c03.webp"
      }
    ]
  },
  {
    "name": "INDIA FABRIC - MAHARANI 50x50, 3color",
    "tags": "레드 블루 브라운",
    "image": "images/cs-2682459.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682459",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2682459.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2682459-c02.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2682459-c03.webp"
      }
    ]
  },
  {
    "name": "메리 체크 커버",
    "tags": "격자 크리스마스 성탄 레드 그린",
    "image": "images/cs-2673552.webp",
    "price": 8900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673552",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2673552.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2673552-c02.webp"
      }
    ]
  },
  {
    "name": "부드러운 슈가 체크 커버",
    "tags": "격자 레드 그린",
    "image": "images/cs-2681116.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681116",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2681116.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2681116-c02.webp"
      }
    ]
  },
  {
    "name": "클린 바이오워싱 슬럽 쿠션 방석 커버",
    "tags": "무지 민무늬 단색 크림화이트 와인 청록 차콜블루",
    "image": "images/cs-2668193.webp",
    "price": 13500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2668193",
    "colors": [
      {
        "name": "크림화이트",
        "image": "images/cs-2668193.webp"
      },
      {
        "name": "와인",
        "image": "images/colors/cs-2668193-c02.webp"
      },
      {
        "name": "청록",
        "image": "images/colors/cs-2668193-c03.webp"
      },
      {
        "name": "차콜블루",
        "image": "images/colors/cs-2668193-c04.webp"
      }
    ]
  },
  {
    "name": "작은잎 자수 누비 쿠션 방석 커버",
    "tags": "식물 나뭇잎 보태니컬 누빔",
    "image": "images/cs-2678957.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678957"
  },
  {
    "name": "트리 린넨 쿠션 방석 커버",
    "tags": "마 크리스마스 성탄 화이트 내추럴",
    "image": "images/cs-2681186.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681186",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2681186.webp"
      },
      {
        "name": "내추럴",
        "image": "images/colors/cs-2681186-c02.webp"
      }
    ]
  },
  {
    "name": "식물정원 코튼린넨 플라워 커버 45x45, 50x50",
    "tags": "꽃 꽃무늬 마 내추럴 블랙",
    "image": "images/cs-2677322.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677322",
    "colors": [
      {
        "name": "내추럴",
        "image": "images/cs-2677322.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-2677322-c02.webp"
      }
    ]
  },
  {
    "name": "아델리오 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬 그레이 청블루",
    "image": "images/cs-4827.webp",
    "price": 13800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=4827",
    "colors": [
      {
        "name": "그레이",
        "image": "images/cs-4827.webp"
      },
      {
        "name": "청블루",
        "image": "images/colors/cs-4827-c02.webp"
      }
    ]
  },
  {
    "name": "도톰 홀리 체크 커버",
    "tags": "격자 크리스마스 성탄 레드 그린",
    "image": "images/cs-2676808.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676808",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2676808.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2676808-c02.webp"
      }
    ]
  },
  {
    "name": "블랑쉬 소프트 쿠션 방석 커버",
    "tags": "무지 민무늬 단색 Snow Peach Plum Darkgray",
    "image": "images/cs-2679859.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679859",
    "colors": [
      {
        "name": "Snow",
        "image": "images/cs-2679859.webp"
      },
      {
        "name": "Peach",
        "image": "images/colors/cs-2679859-c02.webp"
      },
      {
        "name": "Plum",
        "image": "images/colors/cs-2679859-c03.webp"
      },
      {
        "name": "Darkgray",
        "image": "images/colors/cs-2679859-c04.webp"
      }
    ]
  },
  {
    "name": "캔디 멜란지 무지체크 쿠션 방석 커버",
    "tags": "격자 민무늬 단색 옐로우 무지 핑크 무지",
    "image": "images/cs-2674511.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674511",
    "colors": [
      {
        "name": "옐로우 무지",
        "image": "images/cs-2674511.webp"
      },
      {
        "name": "핑크 무지",
        "image": "images/colors/cs-2674511-c02.webp"
      }
    ]
  },
  {
    "name": "캐롤 체크 커버",
    "tags": "격자 크리스마스 성탄",
    "image": "images/cs-2679719.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679719"
  },
  {
    "name": "봉쥬르 니트 쿠션 방석 커버",
    "tags": "뜨개 블랙 민트",
    "image": "images/cs-2676565.webp",
    "price": 17900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676565",
    "colors": [
      {
        "name": "블랙",
        "image": "images/cs-2676565.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2676565-c02.webp"
      }
    ]
  },
  {
    "name": "스퀘어 와플 코듀로이 쿠션 방석 커버",
    "tags": "골덴 화이트 아이보리 베이지 연핑크 인디핑크 스카이 옐로우 카라멜",
    "image": "images/cs-2681695.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681695",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2681695.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-2681695-c02.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2681695-c03.webp"
      },
      {
        "name": "연핑크",
        "image": "images/colors/cs-2681695-c04.webp"
      },
      {
        "name": "인디핑크",
        "image": "images/colors/cs-2681695-c05.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2681695-c06.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2681695-c07.webp"
      },
      {
        "name": "카라멜",
        "image": "images/colors/cs-2681695-c08.webp"
      }
    ]
  },
  {
    "name": "허니롤 페이크 양털 쿠션 커버",
    "tags": "A타입 B타입 C타입 D타입",
    "image": "images/cs-2679917.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679917",
    "colors": [
      {
        "name": "A타입",
        "image": "images/cs-2679917.webp"
      },
      {
        "name": "B타입",
        "image": "images/colors/cs-2679917-c02.webp"
      },
      {
        "name": "C타입",
        "image": "images/colors/cs-2679917-c03.webp"
      },
      {
        "name": "D타입",
        "image": "images/colors/cs-2679917-c04.webp"
      }
    ]
  },
  {
    "name": "소담 린넨 쿠션 방석 커버",
    "tags": "마 무지 민무늬 단색 황색 녹색 분홍색",
    "image": "images/cs-4811.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=4811",
    "colors": [
      {
        "name": "황색",
        "image": "images/cs-4811.webp"
      },
      {
        "name": "녹색",
        "image": "images/colors/cs-4811-c02.webp"
      },
      {
        "name": "분홍색",
        "image": "images/colors/cs-4811-c03.webp"
      }
    ]
  },
  {
    "name": "고밀도 드라이 스트라이프 커버",
    "tags": "줄무늬 블랙 머스타드옐로우 그린 브라운",
    "image": "images/cs-2681693.webp",
    "price": 14600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681693",
    "colors": [
      {
        "name": "블랙",
        "image": "images/cs-2681693.webp"
      },
      {
        "name": "머스타드옐로우",
        "image": "images/colors/cs-2681693-c02.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2681693-c03.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2681693-c04.webp"
      }
    ]
  },
  {
    "name": "코튼캔디 누비 7mm 쿠션 방석 커버",
    "tags": "누빔 무지 민무늬 단색 아이보리 라이트머스타드 핑크 그린 그레이 다크그레이",
    "image": "images/cs-2673901.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673901",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2673901.webp"
      },
      {
        "name": "라이트머스타드",
        "image": "images/colors/cs-2673901-c02.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2673901-c03.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2673901-c04.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2673901-c05.webp"
      },
      {
        "name": "다크그레이",
        "image": "images/colors/cs-2673901-c06.webp"
      }
    ]
  },
  {
    "name": "화랑꽃 플라워 커버",
    "tags": "꽃무늬 아이보리 레드 블루",
    "image": "images/cs-2673301.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673301",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2673301.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2673301-c02.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2673301-c03.webp"
      }
    ]
  },
  {
    "name": "드로잉 린넨 플라워 커버",
    "tags": "꽃 꽃무늬 마 화이트 네츄럴",
    "image": "images/cs-2669965.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669965",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2669965.webp"
      },
      {
        "name": "네츄럴",
        "image": "images/colors/cs-2669965-c02.webp"
      }
    ]
  },
  {
    "name": "치즈쿠키 울 체크 커버",
    "tags": "격자 옐로우 다크브라운",
    "image": "images/cs-2673470.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673470",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2673470.webp"
      },
      {
        "name": "다크브라운",
        "image": "images/colors/cs-2673470-c02.webp"
      }
    ]
  },
  {
    "name": "디오니스 플라워 커버",
    "tags": "꽃 꽃무늬 A타입 B타입",
    "image": "images/cs-2676532.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676532",
    "colors": [
      {
        "name": "A타입",
        "image": "images/cs-2676532.webp"
      },
      {
        "name": "B타입",
        "image": "images/colors/cs-2676532-c02.webp"
      }
    ]
  },
  {
    "name": "16수 옥스포드 쿠션 방석 커버",
    "tags": "무지 민무늬 단색 그레이 블랙",
    "image": "images/cs-3059.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=3059",
    "colors": [
      {
        "name": "그레이",
        "image": "images/cs-3059.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-3059-c02.webp"
      }
    ]
  },
  {
    "name": "퓨어 거즈 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2683017.webp",
    "price": 17900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683017"
  },
  {
    "name": "워싱 리얼린넨 쿠션 방석 커버",
    "tags": "마 그레이",
    "image": "images/cs-1393.webp",
    "price": 15300,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=1393"
  },
  {
    "name": "국내생산 영도 면벨벳 쿠션 커버",
    "tags": "벨뱃 무지 민무늬 단색 화이트 스카이 진네이비 옐로우 차분한연두 차콜그린 연보라 연핑크 진핑크 오렌지 진레드 딥바이올렛 브라운 딥브라운 딥카키 그레이 딥그레이 블랙",
    "image": "images/cs-2097.webp",
    "price": 33900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2097",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2097.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2097-c02.webp"
      },
      {
        "name": "진네이비",
        "image": "images/colors/cs-2097-c03.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2097-c04.webp"
      },
      {
        "name": "차분한연두",
        "image": "images/colors/cs-2097-c05.webp"
      },
      {
        "name": "차콜그린",
        "image": "images/colors/cs-2097-c06.webp"
      },
      {
        "name": "연보라",
        "image": "images/colors/cs-2097-c07.webp"
      },
      {
        "name": "연핑크",
        "image": "images/colors/cs-2097-c08.webp"
      },
      {
        "name": "진핑크",
        "image": "images/colors/cs-2097-c09.webp"
      },
      {
        "name": "오렌지",
        "image": "images/colors/cs-2097-c10.webp"
      },
      {
        "name": "진레드",
        "image": "images/colors/cs-2097-c11.webp"
      },
      {
        "name": "딥바이올렛",
        "image": "images/colors/cs-2097-c12.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2097-c13.webp"
      },
      {
        "name": "딥브라운",
        "image": "images/colors/cs-2097-c14.webp"
      },
      {
        "name": "딥카키",
        "image": "images/colors/cs-2097-c15.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2097-c16.webp"
      },
      {
        "name": "딥그레이",
        "image": "images/colors/cs-2097-c17.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-2097-c18.webp"
      }
    ]
  },
  {
    "name": "레트로장미 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2681820.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681820"
  },
  {
    "name": "튤립 누비 자수 쿠션 방석 커버",
    "tags": "꽃 꽃무늬 플라워 누빔",
    "image": "images/cs-2678956.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678956"
  },
  {
    "name": "미니 트리 린넨 쿠션 방석 커버",
    "tags": "마 크리스마스 성탄 레드 그린",
    "image": "images/cs-2681187.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681187",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2681187.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2681187-c02.webp"
      }
    ]
  },
  {
    "name": "멜란지 와플 쿠션 방석 커버",
    "tags": "무지 민무늬 단색 아이보리 옐로우베이지 퍼플",
    "image": "images/cs-2678916.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678916",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2678916.webp"
      },
      {
        "name": "옐로우베이지",
        "image": "images/colors/cs-2678916-c02.webp"
      },
      {
        "name": "퍼플",
        "image": "images/colors/cs-2678916-c03.webp"
      }
    ]
  },
  {
    "name": "마리 플라워 커버",
    "tags": "꽃 꽃무늬 옐로우 오렌지 퍼플",
    "image": "images/cs-2677313.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677313",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2677313.webp"
      },
      {
        "name": "오렌지",
        "image": "images/colors/cs-2677313-c02.webp"
      },
      {
        "name": "퍼플",
        "image": "images/colors/cs-2677313-c03.webp"
      }
    ]
  },
  {
    "name": "캐슨 플라워 커버",
    "tags": "꽃 꽃무늬 그린 스카이",
    "image": "images/cs-2680205.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680205",
    "colors": [
      {
        "name": "그린",
        "image": "images/cs-2680205.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2680205-c02.webp"
      }
    ]
  },
  {
    "name": "고밀도 리본 커버",
    "tags": "A타입-블랙리본 A타입-화이트리본 B타입-핑크리본 B타입-화이트리본",
    "image": "images/cs-2681807.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681807",
    "colors": [
      {
        "name": "A타입-블랙리본",
        "image": "images/cs-2681807.webp"
      },
      {
        "name": "A타입-화이트리본",
        "image": "images/colors/cs-2681807-c02.webp"
      },
      {
        "name": "B타입-핑크리본",
        "image": "images/colors/cs-2681807-c03.webp"
      },
      {
        "name": "B타입-화이트리본",
        "image": "images/colors/cs-2681807-c04.webp"
      }
    ]
  },
  {
    "name": "이브 체크 커버",
    "tags": "격자 크리스마스 성탄 레드 그린",
    "image": "images/cs-2679723.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679723",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2679723.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2679723-c02.webp"
      }
    ]
  },
  {
    "name": "델루나 린넨100% 자수 쿠션 커버",
    "tags": "마 아이보리 그레이지",
    "image": "images/cs-2681025.webp",
    "price": 26900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681025",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2681025.webp"
      },
      {
        "name": "그레이지",
        "image": "images/colors/cs-2681025-c02.webp"
      }
    ]
  },
  {
    "name": "플라워 가든 커버",
    "tags": "꽃 꽃무늬 옐로우 핑크",
    "image": "images/cs-2680885.webp",
    "price": 13400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680885",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2680885.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2680885-c02.webp"
      }
    ]
  },
  {
    "name": "로렌 니트 쿠션커버",
    "tags": "뜨개",
    "image": "images/cs-2675511.webp",
    "price": 24900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2675511"
  },
  {
    "name": "스마일 자수 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2674192.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674192"
  },
  {
    "name": "오코텍스 플로티칼 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2680199.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680199"
  },
  {
    "name": "테디 체크 커버",
    "tags": "격자 곰돌이 곰",
    "image": "images/cs-2672921.webp",
    "price": 11900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2672921"
  },
  {
    "name": "캔디 멜란지 프릴 쿠션커버",
    "tags": "레이스 옐로우 핑크 블루 라일락",
    "image": "images/cs-2678949.webp",
    "price": 16400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678949",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2678949.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2678949-c02.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2678949-c03.webp"
      },
      {
        "name": "라일락",
        "image": "images/colors/cs-2678949-c04.webp"
      }
    ]
  },
  {
    "name": "팔레트 자수 쿠션 커버 45x45",
    "tags": "",
    "image": "images/cs-2672883.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2672883"
  },
  {
    "name": "썸데이 누비 12mm 쿠션 방석 커버",
    "tags": "누빔 아이보리 인디핑크",
    "image": "images/cs-2580.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2580",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2580.webp"
      },
      {
        "name": "인디핑크",
        "image": "images/colors/cs-2580-c02.webp"
      }
    ]
  },
  {
    "name": "촘촘 뮤트 누비 3mm 쿠션 방석 커버",
    "tags": "누빔 무지 민무늬 단색 아이보리 민트 연브라운 브라운",
    "image": "images/cs-2674157.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674157",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2674157.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2674157-c02.webp"
      },
      {
        "name": "연브라운",
        "image": "images/colors/cs-2674157-c03.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2674157-c04.webp"
      }
    ]
  },
  {
    "name": "스무디 코튼린넨 체크 커버",
    "tags": "격자 마 그린 브라운",
    "image": "images/cs-2669301.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669301",
    "colors": [
      {
        "name": "그린",
        "image": "images/cs-2669301.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2669301-c02.webp"
      }
    ]
  },
  {
    "name": "조이 4중거즈 커버",
    "tags": "레드 그린",
    "image": "images/cs-2679750.webp",
    "price": 14400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679750",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2679750.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2679750-c02.webp"
      }
    ]
  },
  {
    "name": "쁘띠 트리 자수 쿠션 방석 커버",
    "tags": "크리스마스 성탄",
    "image": "images/cs-2679718.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679718"
  },
  {
    "name": "카네이션 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2674264.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674264"
  },
  {
    "name": "데이지 자수 쿠션 방석 커버",
    "tags": "꽃 꽃무늬 플라워",
    "image": "images/cs-2673924.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673924"
  },
  {
    "name": "별빛 총총 쿠션 방석 커버",
    "tags": "크리스마스 성탄 레드 그린",
    "image": "images/cs-2673551.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673551",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2673551.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2673551-c02.webp"
      }
    ]
  },
  {
    "name": "테디베어 3중거즈 쿠션 방석 커버",
    "tags": "곰돌이 곰",
    "image": "images/cs-2674502.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674502"
  },
  {
    "name": "패미닌 3중 거즈 쿠션 방석 커버",
    "tags": "아이보리 인디핑크 차콜",
    "image": "images/cs-24.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=24",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-24.webp"
      },
      {
        "name": "인디핑크",
        "image": "images/colors/cs-24-c02.webp"
      },
      {
        "name": "차콜",
        "image": "images/colors/cs-24-c03.webp"
      }
    ]
  },
  {
    "name": "바니 양면 자수 누비 쿠션 방석 커버",
    "tags": "누빔 레드 브라운 블랙",
    "image": "images/cs-2680021.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680021",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2680021.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2680021-c02.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-2680021-c03.webp"
      }
    ]
  },
  {
    "name": "아마레또Ver.2 고급 자가드 쿠션 방석 커버",
    "tags": "레드 오렌지 그린 그레이 차콜",
    "image": "images/cs-2679432.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679432",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2679432.webp"
      },
      {
        "name": "오렌지",
        "image": "images/colors/cs-2679432-c02.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2679432-c03.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2679432-c04.webp"
      },
      {
        "name": "차콜",
        "image": "images/colors/cs-2679432-c05.webp"
      }
    ]
  },
  {
    "name": "라일락 자수 광목 쿠션 방석 커버",
    "tags": "꽃 꽃무늬 플라워 퍼플",
    "image": "images/cs-2679257.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679257"
  },
  {
    "name": "오코텍스 오랑쥬 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2668234.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2668234"
  },
  {
    "name": "어도라블 리본 자수 쿠션 커버",
    "tags": "내추럴 핑크 그레이",
    "image": "images/cs-2682346.webp",
    "price": 20900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682346",
    "colors": [
      {
        "name": "내추럴",
        "image": "images/cs-2682346.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2682346-c02.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2682346-c03.webp"
      }
    ]
  },
  {
    "name": "플로라 린넨100% 자수 쿠션 커버",
    "tags": "마 아이보리 그레이지",
    "image": "images/cs-2681027.webp",
    "price": 26900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681027",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2681027.webp"
      },
      {
        "name": "그레이지",
        "image": "images/colors/cs-2681027-c02.webp"
      }
    ]
  },
  {
    "name": "오코텍스 썸머브리즈 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬",
    "image": "images/cs-2680339.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680339"
  },
  {
    "name": "피치블로썸 코튼린넨 플라워 커버",
    "tags": "꽃 꽃무늬 마",
    "image": "images/cs-2680198.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680198"
  },
  {
    "name": "블루베리 보테니컬 린넨 커버",
    "tags": "식물 나뭇잎 보태니컬 마",
    "image": "images/cs-2669971.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669971"
  },
  {
    "name": "베쥬 코튼린넨 자수 쿠션 커버",
    "tags": "마 내추럴 핑크 블루",
    "image": "images/cs-2681766.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681766",
    "colors": [
      {
        "name": "내추럴",
        "image": "images/cs-2681766.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2681766-c02.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2681766-c03.webp"
      }
    ]
  },
  {
    "name": "오코텍스 화이트 라벤더 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2681630.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681630"
  },
  {
    "name": "벨라 플라워 코튼린넨 커버",
    "tags": "꽃 꽃무늬 마",
    "image": "images/cs-2681490.webp",
    "price": 15500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681490"
  },
  {
    "name": "체커보드 자수 쿠션 커버 45x45",
    "tags": "",
    "image": "images/cs-2679422.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679422"
  },
  {
    "name": "스윗펄프 커버",
    "tags": "",
    "image": "images/cs-2681823.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681823"
  },
  {
    "name": "광목 그린스피릿 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2681802.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681802"
  },
  {
    "name": "고밀도 스위트 스트라이프 커버",
    "tags": "줄무늬 그레이 옐로우 핑크 민트",
    "image": "images/cs-2681691.webp",
    "price": 14600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681691",
    "colors": [
      {
        "name": "그레이",
        "image": "images/cs-2681691.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2681691-c02.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2681691-c03.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2681691-c04.webp"
      }
    ]
  },
  {
    "name": "앤의정원 코튼린넨 플라워 커버 45x45 50x50",
    "tags": "꽃 꽃무늬 마 아이보리 스카이",
    "image": "images/cs-2677328.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677328",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2677328.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2677328-c02.webp"
      }
    ]
  },
  {
    "name": "어썸 트위드 쿠션 방석 커버",
    "tags": "그린 민트스카이",
    "image": "images/cs-2676416.webp",
    "price": 13500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676416",
    "colors": [
      {
        "name": "그린",
        "image": "images/cs-2676416.webp"
      },
      {
        "name": "민트스카이",
        "image": "images/colors/cs-2676416-c02.webp"
      }
    ]
  },
  {
    "name": "체리 패치 쿠션 커버 45x45",
    "tags": "화이트 그레이 블랙",
    "image": "images/cs-2664268.webp",
    "price": 5900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2664268",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2664268.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2664268-c02.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-2664268-c03.webp"
      }
    ],
    "hidden": true
  },
  {
    "name": "오코텍스 옐로우 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2680202.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680202"
  },
  {
    "name": "화이트 빅튤립 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2680201.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680201"
  },
  {
    "name": "마리 코듀로이 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬 골덴",
    "image": "images/cs-2676961.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676961"
  },
  {
    "name": "샌디 니트 쿠션 커버",
    "tags": "뜨개",
    "image": "images/cs-2676540.webp",
    "price": 20900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676540"
  },
  {
    "name": "로즈마리 린넨 자수 커버",
    "tags": "꽃 꽃무늬 플라워 화이트 내추럴",
    "image": "images/cs-2675397.webp",
    "price": 15500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2675397",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2675397.webp"
      },
      {
        "name": "내추럴",
        "image": "images/colors/cs-2675397-c02.webp"
      }
    ]
  },
  {
    "name": "헬레나 2중 거즈 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2674503.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674503"
  },
  {
    "name": "프랜치 뜨왈 린넨 커버",
    "tags": "마 레드 블루 그레이",
    "image": "images/cs-2680330.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680330",
    "colors": [
      {
        "name": "레드",
        "image": "images/cs-2680330.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2680330-c02.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2680330-c03.webp"
      }
    ]
  },
  {
    "name": "오코텍스 어니언J 커버",
    "tags": "A타입 B타입",
    "image": "images/cs-2680247.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680247",
    "colors": [
      {
        "name": "A타입",
        "image": "images/cs-2680247.webp"
      },
      {
        "name": "B타입",
        "image": "images/colors/cs-2680247-c02.webp"
      }
    ]
  },
  {
    "name": "안개꽃자수 광목 쿠션 방석 커버",
    "tags": "꽃무늬 플라워",
    "image": "images/cs-2679204.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679204"
  },
  {
    "name": "쥬시 20수 바이오워싱 쿠션 방석 커버",
    "tags": "무지 민무늬 단색 베리 피스타치오",
    "image": "images/cs-2677330.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677330",
    "colors": [
      {
        "name": "베리",
        "image": "images/cs-2677330.webp"
      },
      {
        "name": "피스타치오",
        "image": "images/colors/cs-2677330-c02.webp"
      }
    ]
  },
  {
    "name": "핑크 튤립 자수 쿠션 방석 커버",
    "tags": "꽃 꽃무늬 플라워",
    "image": "images/cs-2674211.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674211"
  },
  {
    "name": "썸머스프링 도비 면 쿠션 방석 커버",
    "tags": "그린 라이트핑크 블루 그레이 화이트",
    "image": "images/cs-2674103.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674103",
    "colors": [
      {
        "name": "그린",
        "image": "images/cs-2674103.webp"
      },
      {
        "name": "라이트핑크",
        "image": "images/colors/cs-2674103-c02.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2674103-c03.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2674103-c04.webp"
      },
      {
        "name": "화이트",
        "image": "images/colors/cs-2674103-c05.webp"
      }
    ]
  },
  {
    "name": "오코텍스 러브썸 플라워 커버",
    "tags": "꽃 꽃무늬 핑크 블루",
    "image": "images/cs-2681642.webp",
    "price": 14600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681642",
    "colors": [
      {
        "name": "핑크",
        "image": "images/cs-2681642.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2681642-c02.webp"
      }
    ]
  },
  {
    "name": "허밍 쿠션 커버",
    "tags": "무지 민무늬 단색 블루 브라운 오트베이지",
    "image": "images/cs-2681541.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681541",
    "colors": [
      {
        "name": "블루",
        "image": "images/cs-2681541.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2681541-c02.webp"
      },
      {
        "name": "오트베이지",
        "image": "images/colors/cs-2681541-c03.webp"
      }
    ]
  },
  {
    "name": "그린랜드 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬",
    "image": "images/cs-2680568.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680568"
  },
  {
    "name": "소울 메이트 라탄 쿠션 방석 커버",
    "tags": "린넨 마",
    "image": "images/cs-2670381.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2670381"
  },
  {
    "name": "바이오워싱 도쿄 라임 쿠션 방석 커버",
    "tags": "무지 민무늬 단색",
    "image": "images/cs-881.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=881"
  },
  {
    "name": "블루 스노우 크리스마스 커버 45x45",
    "tags": "성탄 A타입 B타입",
    "image": "images/cs-1253.webp",
    "price": 13600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=1253",
    "colors": [
      {
        "name": "A타입",
        "image": "images/cs-1253.webp"
      },
      {
        "name": "B타입",
        "image": "images/colors/cs-1253-c02.webp"
      }
    ]
  },
  {
    "name": "옐로우 베리 자수 쿠션 커버",
    "tags": "화이트 내추럴",
    "image": "images/cs-2681764.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681764",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2681764.webp"
      },
      {
        "name": "내추럴",
        "image": "images/colors/cs-2681764-c02.webp"
      }
    ]
  },
  {
    "name": "플로앙 플라워 커버",
    "tags": "꽃 꽃무늬 베이비핑크 베이비그린",
    "image": "images/cs-2681495.webp",
    "price": 14600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681495",
    "colors": [
      {
        "name": "베이비핑크",
        "image": "images/cs-2681495.webp"
      },
      {
        "name": "베이비그린",
        "image": "images/colors/cs-2681495-c02.webp"
      }
    ]
  },
  {
    "name": "GMF 인도 패브릭 디자인 커버",
    "tags": "탈리아 사이렌",
    "image": "images/cs-2679593.webp",
    "price": 24900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679593",
    "colors": [
      {
        "name": "탈리아",
        "image": "images/cs-2679593.webp"
      },
      {
        "name": "사이렌",
        "image": "images/colors/cs-2679593-c02.webp"
      }
    ]
  },
  {
    "name": "스위트 플라워 커버",
    "tags": "꽃 꽃무늬 허니브라운 허니민트",
    "image": "images/cs-2679468.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679468",
    "colors": [
      {
        "name": "허니브라운",
        "image": "images/cs-2679468.webp"
      },
      {
        "name": "허니민트",
        "image": "images/colors/cs-2679468-c02.webp"
      }
    ]
  },
  {
    "name": "데이 드림 플라워 커버",
    "tags": "꽃 꽃무늬 네이비 블루",
    "image": "images/cs-2679426.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679426",
    "colors": [
      {
        "name": "네이비",
        "image": "images/cs-2679426.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2679426-c02.webp"
      }
    ]
  },
  {
    "name": "테디베어 린넨 커버",
    "tags": "마 곰돌이 곰",
    "image": "images/cs-2675726.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2675726"
  },
  {
    "name": "60수 시어 오가닉 쿠션 방석 커버",
    "tags": "무지 민무늬 단색 오렌지 크림아이보리",
    "image": "images/cs-2674528.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674528",
    "colors": [
      {
        "name": "오렌지",
        "image": "images/cs-2674528.webp"
      },
      {
        "name": "크림아이보리",
        "image": "images/colors/cs-2674528-c02.webp"
      }
    ]
  },
  {
    "name": "꽃의바다 플라워 커버",
    "tags": "꽃무늬",
    "image": "images/cs-2674266.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674266"
  },
  {
    "name": "케두 자수 쿠션 커버 45x45",
    "tags": "옐로우 머스타드",
    "image": "images/cs-2674166.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674166",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2674166.webp"
      },
      {
        "name": "머스타드",
        "image": "images/colors/cs-2674166-c02.webp"
      }
    ]
  },
  {
    "name": "레시피 린넨 쿠션 방석 커버",
    "tags": "마 머스타드 선셋오렌지 블루그린",
    "image": "images/cs-2670390.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2670390",
    "colors": [
      {
        "name": "머스타드",
        "image": "images/cs-2670390.webp"
      },
      {
        "name": "선셋오렌지",
        "image": "images/colors/cs-2670390-c02.webp"
      },
      {
        "name": "블루그린",
        "image": "images/colors/cs-2670390-c03.webp"
      }
    ]
  },
  {
    "name": "카스테라 체크 커버",
    "tags": "격자",
    "image": "images/cs-2669847.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669847"
  },
  {
    "name": "밀키 린넨 쿠션 방석커버",
    "tags": "마 무지 민무늬 단색 베이지 그린 스카이 블루",
    "image": "images/cs-2664284.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2664284",
    "colors": [
      {
        "name": "베이지",
        "image": "images/cs-2664284.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2664284-c02.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2664284-c03.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2664284-c04.webp"
      }
    ]
  },
  {
    "name": "리쉬 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬 퍼플 그린",
    "image": "images/cs-2664228.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2664228",
    "colors": [
      {
        "name": "퍼플",
        "image": "images/cs-2664228.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2664228-c02.webp"
      }
    ]
  },
  {
    "name": "모던 쥬디 커버",
    "tags": "",
    "image": "images/cs-1346.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=1346"
  },
  {
    "name": "바이오워싱 도쿄 핑크 쿠션 방석 커버",
    "tags": "무지 민무늬 단색",
    "image": "images/cs-4188.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=4188"
  },
  {
    "name": "내추럴 스트라이프 커버",
    "tags": "줄무늬 A타입 B타입",
    "image": "images/cs-2724.webp",
    "price": 11900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2724",
    "colors": [
      {
        "name": "A타입",
        "image": "images/cs-2724.webp"
      },
      {
        "name": "B타입",
        "image": "images/colors/cs-2724-c02.webp"
      }
    ]
  },
  {
    "name": "해외 수입 스파클링 커버 50x50",
    "tags": "블루 네이비 레드",
    "image": "images/cs-2685501.webp",
    "price": 5900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685501",
    "colors": [
      {
        "name": "블루",
        "image": "images/cs-2685501.webp"
      },
      {
        "name": "네이비",
        "image": "images/colors/cs-2685501-c02.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2685501-c03.webp"
      }
    ]
  },
  {
    "name": "하나에 플라워 커버",
    "tags": "꽃 꽃무늬 그린 오렌지 베이지",
    "image": "images/cs-2681685.webp",
    "price": 14600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681685",
    "colors": [
      {
        "name": "그린",
        "image": "images/cs-2681685.webp"
      },
      {
        "name": "오렌지",
        "image": "images/colors/cs-2681685-c02.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2681685-c03.webp"
      }
    ]
  },
  {
    "name": "리시안셔스 코튼린넨 플라워 커버",
    "tags": "꽃 꽃무늬 마 퍼플 블루",
    "image": "images/cs-2680867.webp",
    "price": 16400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680867",
    "colors": [
      {
        "name": "퍼플",
        "image": "images/cs-2680867.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2680867-c02.webp"
      }
    ]
  },
  {
    "name": "오코텍스 어니언 커버",
    "tags": "",
    "image": "images/cs-2680248.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680248"
  },
  {
    "name": "오코텍스 썬데이즈 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2680224.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680224"
  },
  {
    "name": "샤베트 인견 누비 쿠션 방석 커버",
    "tags": "누빔 무지 민무늬 단색 아이보리 옐로우 핑크 스카이 민트 그레이",
    "image": "images/cs-2678987.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678987",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2678987.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2678987-c02.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2678987-c03.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2678987-c04.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2678987-c05.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2678987-c06.webp"
      }
    ]
  },
  {
    "name": "화이트 크레이프 프릴 쿠션 방석 커버 45x45",
    "tags": "레이스",
    "image": "images/cs-2678902.webp",
    "price": 24900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678902"
  },
  {
    "name": "해피 플라워 쿠션 방석 커버",
    "tags": "꽃 꽃무늬 옐로우 레드",
    "image": "images/cs-2677315.webp",
    "price": 8900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677315",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2677315.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2677315-c02.webp"
      }
    ]
  },
  {
    "name": "망고튤립 린넨 커버",
    "tags": "꽃 꽃무늬 플라워 마",
    "image": "images/cs-2675802.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2675802"
  },
  {
    "name": "화이 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬 카키 네이비",
    "image": "images/cs-2674549.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674549",
    "colors": [
      {
        "name": "카키",
        "image": "images/cs-2674549.webp"
      },
      {
        "name": "네이비",
        "image": "images/colors/cs-2674549-c02.webp"
      }
    ]
  },
  {
    "name": "노란 꽃다발 자수 쿠션 방석 커버",
    "tags": "꽃무늬 플라워",
    "image": "images/cs-2674418.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674418"
  },
  {
    "name": "무아르 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬",
    "image": "images/cs-2338.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2338"
  },
  {
    "name": "코바사 보테니컬 플라워 커버",
    "tags": "꽃 꽃무늬 식물 나뭇잎 보태니컬",
    "image": "images/cs-1243.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=1243"
  },
  {
    "name": "바이오워싱 도쿄 퍼플 브라운 쿠션 방석 커버",
    "tags": "무지 민무늬 단색",
    "image": "images/cs-2754.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2754"
  },
  {
    "name": "반짝이는 봉쥬르 니트 쿠션 방석 커버",
    "tags": "뜨개 펄민트 펄네이비 펄그레이",
    "image": "images/cs-2682208.webp",
    "price": 17900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682208",
    "colors": [
      {
        "name": "펄민트",
        "image": "images/cs-2682208.webp"
      },
      {
        "name": "펄네이비",
        "image": "images/colors/cs-2682208-c02.webp"
      },
      {
        "name": "펄그레이",
        "image": "images/colors/cs-2682208-c03.webp"
      }
    ]
  },
  {
    "name": "고밀도 빈티지 테디하트 커버",
    "tags": "곰돌이 곰 핑크 아이보리",
    "image": "images/cs-2681622.webp",
    "price": 14600,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681622",
    "colors": [
      {
        "name": "핑크",
        "image": "images/cs-2681622.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-2681622-c02.webp"
      }
    ]
  },
  {
    "name": "멜로디 솔리드 쿠션 커버",
    "tags": "무지 민무늬 단색 퍼플 민트",
    "image": "images/cs-2681530.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681530",
    "colors": [
      {
        "name": "퍼플",
        "image": "images/cs-2681530.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2681530-c02.webp"
      }
    ]
  },
  {
    "name": "오코텍스 정글피버 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬",
    "image": "images/cs-2680594.webp",
    "price": 14400,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680594"
  },
  {
    "name": "유니크 감성 포인트 쿠션 커버 50x50",
    "tags": "핑크 블루",
    "image": "images/cs-2680461.webp",
    "price": 40900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680461",
    "colors": [
      {
        "name": "핑크",
        "image": "images/cs-2680461.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2680461-c02.webp"
      }
    ]
  },
  {
    "name": "자연다움 황마 린넨 100% 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2680424.webp",
    "price": 22800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680424"
  },
  {
    "name": "비욘 페이즐리 커버",
    "tags": "A타입 B타입",
    "image": "images/cs-2680419.webp",
    "price": 14500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680419",
    "colors": [
      {
        "name": "A타입",
        "image": "images/cs-2680419.webp"
      },
      {
        "name": "B타입",
        "image": "images/colors/cs-2680419-c02.webp"
      }
    ]
  },
  {
    "name": "달콤한 팝콘 쿠션 커버 45x45",
    "tags": "밀크화이트 버터옐로우 베리핑크 그레이프퍼플",
    "image": "images/cs-2680393.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680393",
    "colors": [
      {
        "name": "밀크화이트",
        "image": "images/cs-2680393.webp"
      },
      {
        "name": "버터옐로우",
        "image": "images/colors/cs-2680393-c02.webp"
      },
      {
        "name": "베리핑크",
        "image": "images/colors/cs-2680393-c03.webp"
      },
      {
        "name": "그레이프퍼플",
        "image": "images/colors/cs-2680393-c04.webp"
      }
    ]
  },
  {
    "name": "핑크 플라워티 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2680292.webp",
    "price": 16200,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2680292"
  },
  {
    "name": "엘르 양면 자수 누비 쿠션 방석 커버",
    "tags": "누빔 핑크 브라운 블랙",
    "image": "images/cs-2679920.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679920",
    "colors": [
      {
        "name": "핑크",
        "image": "images/cs-2679920.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2679920-c02.webp"
      },
      {
        "name": "블랙",
        "image": "images/colors/cs-2679920-c03.webp"
      }
    ]
  },
  {
    "name": "와일드 플라워 커버",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2679506.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679506"
  },
  {
    "name": "자연 담은 뱀부 방석 쿠션 커버",
    "tags": "화이트 베이지 핑크",
    "image": "images/cs-2679180.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2679180",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2679180.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2679180-c02.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2679180-c03.webp"
      }
    ]
  },
  {
    "name": "네온 린넨 피그먼트 쿠션 방석 커버",
    "tags": "마 무지 민무늬 단색 핑크 오렌지 옐로우 그린 퍼플",
    "image": "images/cs-2678945.webp",
    "price": 15300,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678945",
    "colors": [
      {
        "name": "핑크",
        "image": "images/cs-2678945.webp"
      },
      {
        "name": "오렌지",
        "image": "images/colors/cs-2678945-c02.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2678945-c03.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2678945-c04.webp"
      },
      {
        "name": "퍼플",
        "image": "images/colors/cs-2678945-c05.webp"
      }
    ]
  },
  {
    "name": "보헤미안 에스닉 쿠션 방석 커버",
    "tags": "지그재그",
    "image": "images/cs-2678933.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678933"
  },
  {
    "name": "포레스트 모달 보테니컬 커버",
    "tags": "식물 나뭇잎 보태니컬",
    "image": "images/cs-2677578.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677578"
  },
  {
    "name": "들꽃허브 린넨 플라워 커버",
    "tags": "꽃무늬 마 A타입 B타입 C타입",
    "image": "images/cs-2677321.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677321",
    "colors": [
      {
        "name": "A타입",
        "image": "images/cs-2677321.webp"
      },
      {
        "name": "B타입",
        "image": "images/colors/cs-2677321-c02.webp"
      },
      {
        "name": "C타입",
        "image": "images/colors/cs-2677321-c03.webp"
      }
    ]
  },
  {
    "name": "봉봉 3중 양면 다이마루 쿠션 방석 커버",
    "tags": "무지 민무늬 단색 핑크 민트 옐로우 화이트",
    "image": "images/cs-2677252.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677252",
    "colors": [
      {
        "name": "핑크",
        "image": "images/cs-2677252.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2677252-c02.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2677252-c03.webp"
      },
      {
        "name": "화이트",
        "image": "images/colors/cs-2677252-c04.webp"
      }
    ]
  },
  {
    "name": "말랑 도트 레드 양면 누빔 쿠션 방석 커버",
    "tags": "누비",
    "image": "images/cs-2677053.webp",
    "price": 21900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2677053"
  },
  {
    "name": "북유럽 블랙 트리 크리스마스 커버 45x45",
    "tags": "성탄",
    "image": "images/cs-2676828.webp",
    "price": 8900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676828"
  },
  {
    "name": "리본 곰 자수 쿠션 커버",
    "tags": "곰돌이",
    "image": "images/cs-2676499.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676499"
  },
  {
    "name": "아로하 린넨 플라워 쿠션 방석 커버",
    "tags": "꽃 꽃무늬 마 스카이",
    "image": "images/cs-2676313.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2676313"
  },
  {
    "name": "워터리 로즈 쿠션 방석 커버 50x50",
    "tags": "꽃 꽃무늬 플라워",
    "image": "images/cs-2674267.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674267"
  },
  {
    "name": "해외/국내 디자인 쿠션커버",
    "tags": "C-1 네이비",
    "image": "images/cs-2674168.webp",
    "price": 15900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674168"
  },
  {
    "name": "이자벨 린넨 쿠션 커버 45x45",
    "tags": "마",
    "image": "images/cs-2673668.webp",
    "price": 10900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673668"
  },
  {
    "name": "따듯한 니트 쿠션 방석 커버",
    "tags": "뜨개 핑크 민트블루 다크그레이",
    "image": "images/cs-2673436.webp",
    "price": 14500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673436",
    "colors": [
      {
        "name": "핑크",
        "image": "images/cs-2673436.webp"
      },
      {
        "name": "민트블루",
        "image": "images/colors/cs-2673436-c02.webp"
      },
      {
        "name": "다크그레이",
        "image": "images/colors/cs-2673436-c03.webp"
      }
    ]
  },
  {
    "name": "초코베리 선염면 체크 커버",
    "tags": "격자 인디핑크 브라운",
    "image": "images/cs-2672919.webp",
    "price": 11900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2672919",
    "colors": [
      {
        "name": "인디핑크",
        "image": "images/cs-2672919.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2672919-c02.webp"
      }
    ]
  },
  {
    "name": "동물의 숲 커버",
    "tags": "",
    "image": "images/cs-2670396.webp",
    "price": 12900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2670396"
  },
  {
    "name": "땡스 프리미엄 린넨 커버",
    "tags": "마",
    "image": "images/cs-2669979.webp",
    "price": 24900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669979"
  },
  {
    "name": "나비에 린넨 플라워 커버",
    "tags": "꽃 꽃무늬 마 옐로우 그레이",
    "image": "images/cs-2669978.webp",
    "price": 13500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669978",
    "colors": [
      {
        "name": "옐로우",
        "image": "images/cs-2669978.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2669978-c02.webp"
      }
    ]
  },
  {
    "name": "블레싱 플라워 커버 45x45",
    "tags": "꽃 꽃무늬",
    "image": "images/cs-2669632.webp",
    "price": 13900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669632"
  },
  {
    "name": "꽃라인 자수 커버",
    "tags": "꽃무늬 플라워",
    "image": "images/cs-2669299.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669299"
  },
  {
    "name": "꽃 바람 자수 커버",
    "tags": "꽃무늬 플라워",
    "image": "images/cs-2669278.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2669278"
  },
  {
    "name": "프리지아 쿠션 커버",
    "tags": "꽃 꽃무늬 플라워 블루",
    "image": "images/cs-2664707.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2664707"
  },
  {
    "name": "프리미엄 네스트 솔리드",
    "tags": "무지 민무늬 단색",
    "image": "images/cs-4351.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=4351"
  },
  {
    "name": "털빠짐없는 구름 극세사 헤드 쿠션 100x50",
    "tags": "헤드쿠션 등쿠션 롱쿠션 극세사 털 퍼 화이트 아이보리 흰색 침대 100x50 110x60",
    "image": "images/cs-2685538.webp",
    "price": 31900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685538"
  }
];
