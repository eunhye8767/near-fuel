# MyLocation

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasRefreshWhite, V2ActLogo, V2Ev, V2EvSelect의 지도 내 위치 표시
- 파일: src/components/my-location/MyLocation.tsx, MyLocation.module.scss, MyLocation.stories.tsx, MyLocation.stories.module.scss
- layer: ui
- 카카오맵 연동: 지도 작업에서 작성

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| heading | number | 없음 | 바라보는 방향, 북쪽 0에서 시계 방향 각도 |
- heading이 undefined이면 부채꼴 출력 없음, 0은 북쪽으로 출력

## 구조
```
div.mylocation role="img" aria-label="내 위치"
├ span.halo
├ svg.heading
└ span.dot
```

heading
```svg
<svg viewBox="0 0 40 40">
  <path d="M20 20L11 3A19 19 0 0 1 29 3Z" />
</svg>
```

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 최상위 | 기준 위치 relative, 64x64, 하위 요소는 모두 가로세로 가운데에 겹침 |
| .halo | 64x64, 모서리 radius full, 배경 $marker location-halo blue 70 원형 그라데이션 |
| .heading | 40x40, 채움 $marker location-heading blue 70 투명도 35%, heading 각도만큼 회전 |
| .dot | 18x18, 배경 $marker location blue 70, 테두리 3px white, 모서리 radius full |
- heading 각도: 인라인 style의 CSS 변수 --mylocation-heading-rotate로 전달
- .halo 애니메이션: 투명도 0.4에서 1, 2초 ease-in-out 무한 왕복, 크기 변화 없음
- 애니메이션은 prefers-reduced-motion: no-preference에서만 실행, 동작 줄이기 설정 시 투명도 1로 고정

## 동작과 접근성
- 최상위 div: role="img", aria-label "내 위치"로 하나의 이미지로 전달
- 포커스되는 요소 없음

## 스토리
- title "Components/MyLocation", layout centered
- MyLocation.stories.module.scss의 래퍼 안에 출력, 배경 gray 20, 여백 40

| 스토리 | 내용 |
| --- | --- |
| Default | heading 없음 |
| Heading | heading 330, Controls range 0에서 359 |
