# 쿠션이야기 · 우리 집에 대보기

- `index.html` : 고객용 페이지. 거실 사진 위에 쿠션을 올려 보는 화면
- `admin.html` : 상품 관리 페이지. 상품 추가(자동 누끼), 수정, 순서, 숨기기
- `products.js` : 상품 목록. 관리 페이지에서 저장하면 자동으로 바뀌어요
- `images/` : 배경을 지운 상품 사진 (webp)

관리 페이지의 자동 누끼는 [@imgly/background-removal](https://github.com/imgly/background-removal-js) (AGPL-3.0)을 브라우저에서 불러와 써요.

## 소파 자동 인식
- 고객이 거실 사진을 올리면 `sofa.js`가 브라우저 안에서 소파 자리를 찾아 쿠션을 등받이에 기대 나란히 놓아요. 사진은 밖으로 나가지 않아요.
- 모델 파일은 `models/` (EfficientDet-Lite0 물체 찾기, DeepLab v3 영역 나누기), 계산 라이브러리는 MediaPipe(jsDelivr)에서 처음 한 번만 받아요.
- 예시 거실은 `index.html`의 `ROOMS[].s`에 미리 계산한 소파 자리가 들어 있어요.
