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
    "name": "도톰따듯 슬로우 체크 커버",
    "tags": "레드 빨강 체크 브릭레드 블루브라운",
    "image": "images/cushion-04.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673472",
    "colors": [
      {
        "name": "브릭레드",
        "image": "images/cushion-04.webp"
      },
      {
        "name": "블루브라운",
        "image": "images/colors/cs-2673472-c02.webp"
      }
    ]
  },
  {
    "name": "따듯한 포포 쿠션 방석 커버",
    "tags": "핑크 분홍 뽀글이 인디핑크 화이트 베이지 그레이",
    "image": "images/cushion-05.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673364",
    "colors": [
      {
        "name": "인디핑크",
        "image": "images/cushion-05.webp"
      },
      {
        "name": "화이트",
        "image": "images/cushion-06.webp"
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
    "name": "무스 부클레 쿠션 방석 커버",
    "tags": "부클 뽀글이 차콜 그레이 회색 블랙 매트차콜 스노우화이트 솔트그레이 딥와인 패미닌그린",
    "image": "images/cushion-07.webp",
    "price": 26900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2681151",
    "colors": [
      {
        "name": "매트차콜",
        "image": "images/cushion-07.webp"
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
    "name": "데일리 코듀로이 각방석 45x45",
    "tags": "서울의아침 저녁하늘 레드벨벳 깨끗한날 석양이진다 나홀로집에 포도쥬스",
    "image": "images/cs-2366.webp",
    "price": 24900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2366"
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
    "name": "촘촘 뮤트 누비 바디필로우 3mm 110x35",
    "tags": "인디핑크 아이보리 그레이지 민트 연브라운 브라운 그레이",
    "image": "images/cs-2674159.webp",
    "price": 29800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2674159",
    "colors": [
      {
        "name": "인디핑크",
        "image": "images/cs-2674159.webp"
      },
      {
        "name": "아이보리",
        "image": "images/colors/cs-2674159-c01.webp"
      },
      {
        "name": "그레이지",
        "image": "images/colors/cs-2674159-c02.webp"
      },
      {
        "name": "민트",
        "image": "images/colors/cs-2674159-c04.webp"
      },
      {
        "name": "연브라운",
        "image": "images/colors/cs-2674159-c05.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2674159-c06.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2674159-c07.webp"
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
    "name": "솜포함 라운드 탄탄 프리미엄 등쿠션",
    "tags": "아이보리 베이비핑크 베이비블루 레몬옐로우 베이비민트 연그린 로즈핑크 연핑크 핑크 퍼플 레드 와인 주황 오렌지 옐로우 머스타드 그린 진그린 풀그린 스카이 스카이블루 에메랄드 블루 네이비 브라운 그레이(빠른출고가능)",
    "image": "images/colors/cs-2678838-c01.webp",
    "price": 49900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678838",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/colors/cs-2678838-c01.webp"
      },
      {
        "name": "베이비핑크",
        "image": "images/colors/cs-2678838-c02.webp"
      },
      {
        "name": "베이비블루",
        "image": "images/colors/cs-2678838-c03.webp"
      },
      {
        "name": "레몬옐로우",
        "image": "images/colors/cs-2678838-c04.webp"
      },
      {
        "name": "베이비민트",
        "image": "images/colors/cs-2678838-c05.webp"
      },
      {
        "name": "연그린",
        "image": "images/colors/cs-2678838-c06.webp"
      },
      {
        "name": "로즈핑크",
        "image": "images/colors/cs-2678838-c07.webp"
      },
      {
        "name": "연핑크",
        "image": "images/colors/cs-2678838-c08.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2678838-c09.webp"
      },
      {
        "name": "퍼플",
        "image": "images/colors/cs-2678838-c10.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2678838-c11.webp"
      },
      {
        "name": "와인",
        "image": "images/colors/cs-2678838-c12.webp"
      },
      {
        "name": "주황",
        "image": "images/colors/cs-2678838-c13.webp"
      },
      {
        "name": "오렌지",
        "image": "images/colors/cs-2678838-c14.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2678838-c15.webp"
      },
      {
        "name": "머스타드",
        "image": "images/colors/cs-2678838-c16.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2678838-c17.webp"
      },
      {
        "name": "진그린",
        "image": "images/colors/cs-2678838-c18.webp"
      },
      {
        "name": "풀그린",
        "image": "images/colors/cs-2678838-c19.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2678838-c20.webp"
      },
      {
        "name": "스카이블루",
        "image": "images/colors/cs-2678838-c21.webp"
      },
      {
        "name": "에메랄드",
        "image": "images/colors/cs-2678838-c22.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2678838-c23.webp"
      },
      {
        "name": "네이비",
        "image": "images/colors/cs-2678838-c24.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2678838-c25.webp"
      },
      {
        "name": "그레이(빠른출고가능)",
        "image": "images/colors/cs-2678838-c26.webp"
      }
    ]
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
    "name": "더 탄탄 기도 명상 방석",
    "tags": "군청 베이지 밤색 진옐로우 풀그린 그레이핑크 와인 그레이 먹색",
    "image": "images/cs-2682503.webp",
    "price": 36900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682503",
    "colors": [
      {
        "name": "군청",
        "image": "images/cs-2682503.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2682503-c01.webp"
      },
      {
        "name": "밤색",
        "image": "images/colors/cs-2682503-c02.webp"
      },
      {
        "name": "진옐로우",
        "image": "images/colors/cs-2682503-c03.webp"
      },
      {
        "name": "풀그린",
        "image": "images/colors/cs-2682503-c04.webp"
      },
      {
        "name": "그레이핑크",
        "image": "images/colors/cs-2682503-c05.webp"
      },
      {
        "name": "와인",
        "image": "images/colors/cs-2682503-c06.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2682503-c07.webp"
      },
      {
        "name": "먹색",
        "image": "images/colors/cs-2682503-c09.webp"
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
    "name": "빈티지 핸드 블록 커버 11종",
    "tags": "블루 패턴 플라워",
    "image": "images/cs-2682468.webp",
    "price": 14700,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682468"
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
    "name": "솜포함 베베 바디필로우 110x35",
    "tags": "아이보리 바디필로우 롱",
    "image": "images/cs-2668698.webp",
    "price": 29900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2668698"
  },
  {
    "name": "고급 자가드 로이드 방석 커버",
    "tags": "오트밀 베이지 자가드 방석 오프화이트 스웨터 새틴린넨 라이트브라운 모카브라운 브라운 옐로우브라운 스노우그레이 실버그레이 미들그레이 차콜 그레이블루 스콜피온 내추럴그레이 스톤 문샷 허리케인 그레이시스카이 스카이 로얄 미드나잇블루 마티니크 그린 와인",
    "image": "images/cs-2673671.webp",
    "price": 16900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2673671",
    "colors": [
      {
        "name": "01.오프화이트",
        "image": "images/cs-2673671.webp"
      },
      {
        "name": "02.오트밀",
        "image": "images/colors/cs-2673671-c02.webp"
      },
      {
        "name": "03.스웨터",
        "image": "images/colors/cs-2673671-c03.webp"
      },
      {
        "name": "04.새틴린넨",
        "image": "images/colors/cs-2673671-c04.webp"
      },
      {
        "name": "05.라이트브라운",
        "image": "images/colors/cs-2673671-c05.webp"
      },
      {
        "name": "06.모카브라운",
        "image": "images/colors/cs-2673671-c06.webp"
      },
      {
        "name": "07.브라운",
        "image": "images/colors/cs-2673671-c07.webp"
      },
      {
        "name": "08.옐로우브라운",
        "image": "images/colors/cs-2673671-c08.webp"
      },
      {
        "name": "09.스노우그레이",
        "image": "images/colors/cs-2673671-c09.webp"
      },
      {
        "name": "10.실버그레이",
        "image": "images/colors/cs-2673671-c10.webp"
      },
      {
        "name": "11.미들그레이",
        "image": "images/colors/cs-2673671-c11.webp"
      },
      {
        "name": "12.차콜",
        "image": "images/colors/cs-2673671-c12.webp"
      },
      {
        "name": "13.그레이블루",
        "image": "images/colors/cs-2673671-c13.webp"
      },
      {
        "name": "14.스콜피온",
        "image": "images/colors/cs-2673671-c14.webp"
      },
      {
        "name": "15.내추럴그레이",
        "image": "images/colors/cs-2673671-c15.webp"
      },
      {
        "name": "16.스톤",
        "image": "images/colors/cs-2673671-c16.webp"
      },
      {
        "name": "17.문샷",
        "image": "images/colors/cs-2673671-c17.webp"
      },
      {
        "name": "18.허리케인",
        "image": "images/colors/cs-2673671-c18.webp"
      },
      {
        "name": "19.그레이시스카이",
        "image": "images/colors/cs-2673671-c19.webp"
      },
      {
        "name": "20.스카이",
        "image": "images/colors/cs-2673671-c20.webp"
      },
      {
        "name": "21.로얄",
        "image": "images/colors/cs-2673671-c21.webp"
      },
      {
        "name": "22.미드나잇블루",
        "image": "images/colors/cs-2673671-c22.webp"
      },
      {
        "name": "23.마티니크",
        "image": "images/colors/cs-2673671-c23.webp"
      },
      {
        "name": "24.그린",
        "image": "images/colors/cs-2673671-c24.webp"
      },
      {
        "name": "25.와인",
        "image": "images/colors/cs-2673671-c25.webp"
      }
    ]
  },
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
    "name": "솜포함 삼각 탄탄 프리미엄 등쿠션",
    "tags": "아이보리 삼각 등쿠션 베이비핑크 베이비블루 레몬옐로우 베이비민트 연그린 로즈핑크 연핑크 핑크 퍼플 레드 와인 주황 오렌지 옐로우 머스타드 그린 진그린 풀그린 스카이 스카이블루 에메랄드 블루 네이비 브라운 그레이",
    "image": "images/cs-2678831.webp",
    "price": 39900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2678831",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2678831.webp"
      },
      {
        "name": "베이비핑크",
        "image": "images/colors/cs-2678831-c02.webp"
      },
      {
        "name": "베이비블루",
        "image": "images/colors/cs-2678831-c03.webp"
      },
      {
        "name": "레몬옐로우",
        "image": "images/colors/cs-2678831-c04.webp"
      },
      {
        "name": "베이비민트",
        "image": "images/colors/cs-2678831-c05.webp"
      },
      {
        "name": "연그린",
        "image": "images/colors/cs-2678831-c06.webp"
      },
      {
        "name": "로즈핑크",
        "image": "images/colors/cs-2678831-c07.webp"
      },
      {
        "name": "연핑크",
        "image": "images/colors/cs-2678831-c08.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2678831-c09.webp"
      },
      {
        "name": "퍼플",
        "image": "images/colors/cs-2678831-c10.webp"
      },
      {
        "name": "레드",
        "image": "images/colors/cs-2678831-c11.webp"
      },
      {
        "name": "와인",
        "image": "images/colors/cs-2678831-c12.webp"
      },
      {
        "name": "주황",
        "image": "images/colors/cs-2678831-c13.webp"
      },
      {
        "name": "오렌지",
        "image": "images/colors/cs-2678831-c14.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2678831-c15.webp"
      },
      {
        "name": "머스타드",
        "image": "images/colors/cs-2678831-c16.webp"
      },
      {
        "name": "그린",
        "image": "images/colors/cs-2678831-c17.webp"
      },
      {
        "name": "진그린",
        "image": "images/colors/cs-2678831-c18.webp"
      },
      {
        "name": "풀그린",
        "image": "images/colors/cs-2678831-c19.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2678831-c20.webp"
      },
      {
        "name": "스카이블루",
        "image": "images/colors/cs-2678831-c21.webp"
      },
      {
        "name": "에메랄드",
        "image": "images/colors/cs-2678831-c22.webp"
      },
      {
        "name": "블루",
        "image": "images/colors/cs-2678831-c23.webp"
      },
      {
        "name": "네이비",
        "image": "images/colors/cs-2678831-c24.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2678831-c25.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2678831-c26.webp"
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
    "name": "프리미엄 구름자리 절 명상방석",
    "tags": "아이보리 명상 방석 베이지 브라운 카키 네이비 그레이",
    "image": "images/cs-2685421.webp",
    "price": 46900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685421",
    "colors": [
      {
        "name": "베이지",
        "image": "images/cs-2685421.webp"
      },
      {
        "name": "브라운",
        "image": "images/colors/cs-2685421-c02.webp"
      },
      {
        "name": "카키",
        "image": "images/colors/cs-2685421-c03.webp"
      },
      {
        "name": "네이비",
        "image": "images/colors/cs-2685421-c04.webp"
      },
      {
        "name": "그레이",
        "image": "images/colors/cs-2685421-c05.webp"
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
    "name": "폭신한 푸들 원형 쿠션 방석 커버",
    "tags": "브라운 화이트 핑크 초코브라운",
    "image": "images/cs-2685325.webp",
    "price": 18500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685325",
    "colors": [
      {
        "name": "브라운",
        "image": "images/cs-2685325.webp"
      },
      {
        "name": "화이트",
        "image": "images/colors/cs-2685325-c01.webp"
      },
      {
        "name": "핑크",
        "image": "images/colors/cs-2685325-c02.webp"
      },
      {
        "name": "초코브라운",
        "image": "images/colors/cs-2685325-c04.webp"
      }
    ]
  },
  {
    "name": "포근한 구름 원형 쿠션 방석 커버",
    "tags": "화이트 타로핑크 베이지 차콜",
    "image": "images/cs-2685324.webp",
    "price": 18500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685324",
    "colors": [
      {
        "name": "화이트",
        "image": "images/cs-2685324.webp"
      },
      {
        "name": "타로핑크",
        "image": "images/colors/cs-2685324-c02.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2685324-c03.webp"
      },
      {
        "name": "차콜",
        "image": "images/colors/cs-2685324-c04.webp"
      }
    ]
  },
  {
    "name": "오드 카치온 모달와플 원형 쿠션 방석 커버",
    "tags": "아이보리 라이트핑크 베이지 옐로우 스카이",
    "image": "images/cs-2685323.webp",
    "price": 16500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685323",
    "colors": [
      {
        "name": "아이보리",
        "image": "images/cs-2685323.webp"
      },
      {
        "name": "라이트핑크",
        "image": "images/colors/cs-2685323-c02.webp"
      },
      {
        "name": "베이지",
        "image": "images/colors/cs-2685323-c03.webp"
      },
      {
        "name": "옐로우",
        "image": "images/colors/cs-2685323-c04.webp"
      },
      {
        "name": "스카이",
        "image": "images/colors/cs-2685323-c05.webp"
      }
    ]
  },
  {
    "name": "말랑 도트 원형 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685322.webp",
    "price": 24900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685322"
  },
  {
    "name": "리본 포인트 오가닉 체크 원형 방석 커버",
    "tags": "A타입(무지) B타입(잔체크) D타입(스트라이프)",
    "image": "images/cs-2685321.webp",
    "price": 21900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685321"
  },
  {
    "name": "빈티지 플라워 원형 쿠션 방석 커버 7종",
    "tags": "",
    "image": "images/cs-2685320.webp",
    "price": 18800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685320"
  },
  {
    "name": "베베 원형 쿠션 방석 커버",
    "tags": "",
    "image": "images/cs-2685319.webp",
    "price": 14900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685319"
  },
  {
    "name": "듀라론 파워냉감 베개커버",
    "tags": "스노우 다이아",
    "image": "images/cs-2685247.webp",
    "price": 19900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685247"
  },
  {
    "name": "듀라론 파워냉감 바디필로우",
    "tags": "스노우 다이아",
    "image": "images/cs-2685238.webp",
    "price": 29900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2685238"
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
    "name": "솜포함 빈티지 플라워 바디필로우 7종",
    "tags": "아일릿-화이트 아일릿-핑크 베일리 쉐리 로엠 멜리아 파티",
    "image": "images/cs-2683195.webp",
    "price": 31500,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683195"
  },
  {
    "name": "빈티지 플라워 원형 쿠션 방석 커버 7종",
    "tags": "",
    "image": "images/cs-2683194.webp",
    "price": 17800,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683194"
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
    "name": "플라워 라이프 패턴 20종",
    "tags": "",
    "image": "images/cs-2683124.webp",
    "price": 9900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2683124"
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
    "name": "사랑스런폭신누빔 하트팝 누빔 방석 커버",
    "tags": "",
    "image": "images/cs-2682893.webp",
    "price": 18900,
    "link": "https://www.cushionstory.com/shop/shopdetail.html?branduid=2682893"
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
  }
];
