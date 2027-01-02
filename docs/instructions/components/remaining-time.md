# RemainingTime

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: 없음, 지시문 값 사용
- 파일: src/components/remaining-time/RemainingTime.tsx, RemainingTime.module.scss, RemainingTime.stories.tsx
- layer: ui
- 사용 위치: ListPanel의 새로고침 CircleButton children

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| until | number | 필수 | 제한 종료 시각 ms |
| onMinutesChange | (minutes: number) => void | 없음 | 첫 표시와 분이 바뀔 때 실행 |
- 전체 시간: src/constants/stations.ts의 STATIONS_LIFE, 10분

## 구조
```
span.remainingtime
├ svg.gauge aria-hidden="true"
│ ├ circle.track
│ └ circle.progress
└ span.text, {분}분
```
- svg: viewBox 0 0 48 48
- circle: 가운데 24, 반지름 23, 두께 2
- progress의 stroke-dasharray: 원 둘레에 남은 시간 비율을 곱한 길이, 원 둘레

## 스타일
| 대상 | 값 |
| --- | --- |
| 최상위 | position relative, 48×48, 가로세로 가운데, 줄어들지 않음 |
| 남은 시간 원 | position absolute, 최상위와 같은 크기, 12시에서 시작하도록 -90도 회전 |
| track | 채움 없음, 선 gray 30 |
| progress | 채움 없음, 선 blue 70 |
| 글자 | body s 14 500, 줄 높이 1.5, gray 70 |
- 전환 애니메이션 없음, 동작 줄이기 설정에서도 같은 화면

## 동작
| 남은 시간 | 글자 | 원 |
| --- | --- | --- |
| 10분 | 10분 | 전체 |
| 9분 1초 | 10분 | 남은 시간 비율 |
| 9분 | 9분 | 남은 시간 비율 |
| 1초 | 1분 | 남은 시간 비율 |
- 글자: 남은 시간을 분 단위로 올림, 10분부터 1분까지
- 원: 12시 위치에서 시계 방향으로 표시, 시간이 지나면 길이가 줄어들고 12시 위치에서 사라짐
- 첫 표시: useLayoutEffect에서 남은 시간을 계산해 화면 표시 전에 반영, 렌더링 중 현재 시각 조회 없음
- 갱신: 남은 시간의 초가 바뀌는 시점마다 현재 시각으로 다시 계산
- 화면이 보이지 않던 동안 멈춘 타이머: visibilitychange에서 현재 시각으로 다시 계산
- 기기 시각이 서버보다 늦어 남은 시간이 10분을 넘는 경우: 10분으로 표시
- 제한 종료: 갱신 중지, 사용하는 곳에서 출력 제거

## 접근성
- 원: 장식으로 aria-hidden true
- 남은 시간 낭독: 버튼의 aria-label로 전달, aria-live 없음

## 스토리
- title "Components/RemainingTime", layout centered
- 제한 종료 시각: 스토리의 loaders에서 표시 시점을 기준으로 계산

| 스토리 | 내용 |
| --- | --- |
| Default | 10분 |
| EightMinutes | 8분 |
| FiveMinutes | 5분 |
| OneMinute | 1분 |
