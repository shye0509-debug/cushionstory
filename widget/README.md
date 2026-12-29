# 아침 채찍 · 갤럭시 홈 화면 위젯

2027년 5월 31일까지 남은 날, 매일 바뀌는 한마디, 오늘 할 일 3개, 구글 캘린더의 오늘 일정을 보여 주는 안드로이드 위젯이에요.

- 한마디 문구와 목표 날짜: `app/src/main/java/com/cushionstory/morning/Days.java`
- 할 일은 휴대폰 안에 저장돼요. 끝낸 일은 다음 날 지워지고, 못 끝낸 일은 넘어가요.
- 일정은 휴대폰에 동기화된 구글 캘린더에서 읽기만 해요. 앱에 인터넷 권한이 없어서 밖으로 나가지 않아요.
- 쿠션 그림은 `images/cs-1419.webp`, `images/cs-2678902.webp`로 만들었어요.

## 빌드

Android SDK 35와 JDK 17 이상이 필요해요. 이 `widget` 폴더에서:

    gradle testDebugUnitTest assembleRelease

서명 열쇠(`keystore.properties`, `release.jks`)는 저장소에 없어요. 열쇠가 다르면 휴대폰에서 앱을 지우고 새로 깔아야 해요.
