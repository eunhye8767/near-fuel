# UpdateInfo

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasBrand, V2EvEmpty
- 파일: src/components/update-info/UpdateInfo.tsx, UpdateInfo.module.scss, UpdateInfo.stories.tsx
- layer: ui

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| target | 'gas', 'ev' | 필수 | gas 주유소, ev 충전소 |
| fetchedAt | Date | 없음 | 데이터를 받아온 시각 |
- fetchedAt이 없거나 유효하지 않은 Date이면 시각과 갱신 주기를 함께 출력 없음, 정렬 문구와 출처는 출력
- 시각 유무에 따른 높이 변화 없음

target별 문구
| target | 정렬 문구 | 출처 |
| --- | --- | --- |
| gas | 최저가순 | 오피넷 |
| ev | 가까운순 | 한국환경공단 |

## 구조
```
div.updateinfo
├ h2.sort, 정렬 문구
└ ul.meta role="list"
  ├ li, 시각 항목, fetchedAt이 유효할 때만 출력
  │ └ span.text
  │   ├ time, HH:mm
  │   ├ 기준
  │   └ span.cycle, (1시간마다)
  └ li
    └ span.text, 출처 {출처}
```
- time: 시각만 포함, dateTime은 fetchedAt의 ISO 문자열
- 갱신 주기: 주유소와 충전소 공통, 새로고침 제한 여부와 관계없이 같은 글자
- 시각 표시: Intl.DateTimeFormat ko-KR, 2자리 시와 분, hourCycle h23, timeZone Asia/Seoul
- 문구에 가운뎃점 글자 없음

## 스타일
| 대상 | 값 |
| --- | --- |
| 배치 | 가로 배치, 세로 가운데, 양 끝 정렬, 간격 8 |
| 정렬 문구 | body l 18 700, 줄 높이 1.5, 글자색 body 기본값 gray 90 |
| 목록 | 가로 배치, 세로 가운데 |
| 항목 | 가로 배치, 세로 가운데 |
| 첫 항목 앞 점 | 첫 li ::before, 크기 5, 오른쪽 여백 6, blue 70, 모서리 radius full, 줄어들지 않음 |
| 항목 사이 구분 점 | 두 번째 li부터 ::before, mx.separator-dot, 크기 2, 좌우 여백 4, gray 60, 모서리 radius full, 줄어들지 않음 |
| 항목 글자 | body s 14 400, 줄 높이 1.5, gray 60 |
| 갱신 주기 | 항목 글자와 같은 값, 360 미만 출력 숨김, mx.mobile-min |

## 동작과 접근성
- 정렬 문구: h2
- 목록: ul에 role="list" 지정
- 점과 구분 점: ::before 장식, content 빈 문자열

## 스토리
- title "Components/UpdateInfo", layout centered
- Controls: target inline-radio, fetchedAt date
- date Controls의 timestamp 값을 Date로 변환해 전달

| 스토리 | 내용 |
| --- | --- |
| Default | 주유소, target gas, fetchedAt 2026-12-25T09:05:00+09:00, 갱신 주기 포함 |
