# 쿠션이야기 · 우리 집에 대보기

- `index.html` : 고객용 페이지. 거실 사진 위에 쿠션을 올려 보는 화면
- `admin.html` : 상품 관리 페이지. 상품 추가(자동 누끼), 수정, 순서, 숨기기
- `products.js` : 상품 목록. 관리 페이지에서 저장하면 자동으로 바뀌어요
- `images/` : 배경을 지운 상품 사진 (webp)

관리 페이지의 자동 누끼는 [@imgly/background-removal](https://github.com/imgly/background-removal-js) (AGPL-3.0)을 브라우저에서 불러와 써요.
