# Skeleton

## 기준
- 공통 기준: .claude/rules/component.md
- 시안: V2GasLoading
- 파일: src/components/skeleton/Skeleton.tsx, Skeleton.module.scss, Skeleton.stories.tsx, Skeleton.stories.module.scss
- 회색 막대: src/styles/global.scss의 전역 클래스 .skeleton, layer reset
- 전환 컴포넌트 layer: ui
- 데이터 요청과 검색 결과 적용: 사용하는 화면에서 작성

## 전역 .skeleton
사용 방법
```tsx
<span className={`${styles.name} skeleton`} />
<TileButton as="a" data-shape="box" className="skeleton">길찾기</TileButton>
```
- 글자 자리: 글자 스타일이 있는 빈 블록 요소에 추가, 높이는 그 요소의 줄 높이 한 줄, 막대 높이는 글자 크기
- 네모 자리: data-shape="box" 함께 추가, 요소 전체를 덮고 모서리는 요소 값 사용
- 너비: 요소 너비 전체
- .skeleton을 붙인 영역의 aria-hidden="true": 사용하는 곳에서 작성

| 대상 | 값 |
| --- | --- |
| .skeleton | 기준 위치 relative, 최대 너비 100%, 최소 높이 1lh |
| .skeleton::before | 위아래 간격 (1lh - 1em) / 2, 좌우 0, 모서리 radius s 6 |
| 배경 | 각도 90deg, gray 10 34%, white와 gray 10을 50%씩 섞은 색 46%에서 54%, gray 10 66%, 크기 300% 100%, 기본 위치 100% 0 |
| 빛 | 배경 위치 100% 0에서 0 0, 1.2초 linear 무한 반복 |
| data-shape="box" | ::before 간격 0, 모서리는 요소 값 |

## props
| 이름 | 값 | 기본값 | 내용 |
| --- | --- | --- | --- |
| loading | boolean | 필수 | 데이터를 불러오는 중 |
| fallback | ReactNode | 필수 | 스켈레톤으로 표시할 내용, 안에 전역 .skeleton 사용 |
| children | ReactNode | 필수 | 데이터 도착 후 표시할 내용 |
| className | string | 없음 | 최상위 추가 클래스 |
| onEnd | () => void | 없음 | 스켈레톤 종료 단계로 바뀐 뒤 실행 |

```tsx
<Skeleton
  loading={isLoading}
  fallback={
    <ul className={styles.list}>
      <li><StationItem loading /></li>
    </ul>
  }
>
  <ul className={styles.list}>
    <li><StationItem {...station} /></li>
  </ul>
</Skeleton>
```
- fallback의 태그와 클래스는 children과 같게 작성
- StationItem은 loading만 전달하면 전역 .skeleton이 적용된 카드 출력

## 구조
```
div.skeleton aria-busy
├ children
└ div.fallback aria-hidden="true"
```

| 단계 | children | .fallback |
| --- | --- | --- |
| 스켈레톤 노출 | 출력 없음 | 출력 |
| 스켈레톤 해제 중 | 출력 | children 위에 겹쳐 출력, is-leaving 클래스 |
| 스켈레톤 종료 | 출력 | 출력 없음 |

## 스타일
기본 값
| 대상 | 값 |
| --- | --- |
| 최상위 | 기준 위치 relative |

상태별 값
| 상태 | 대상 | 값 |
| --- | --- | --- |
| 스켈레톤 해제 중, is-leaving | .fallback | 위치 absolute, 위 0, 왼쪽 0, 너비 100%, 배경 white, 왼쪽부터 오른쪽으로 숨김, 0.5초 ease-in-out |
| 스켈레톤 해제 중, is-leaving | 전역 .skeleton::before | 애니메이션 없음 |

## 동작과 접근성
- 처음부터 loading false: 스켈레톤 종료 단계로 시작
- loading true에서 false: 빛의 animationiteration 이벤트에서 스켈레톤 해제 중, 해제 애니메이션의 animationend 이벤트에서 스켈레톤 종료로 변경
- loading false에서 true: 단계와 관계없이 스켈레톤 노출로 변경
- 동작 줄이기: 빛 정지, loading이 false가 되면 스켈레톤 종료로 변경
- onEnd: 스켈레톤 종료 단계로 바뀔 때마다 한 번 실행, 동작 줄이기로 해제 단계를 생략한 경우 포함, 처음부터 loading false이면 실행 없음
- fallback에 전역 .skeleton이 없으면 animationiteration 이벤트가 없어 스켈레톤 노출 단계 유지
- aria-busy: 스켈레톤 노출 단계에서 true
- .fallback: aria-hidden="true"로 낭독 제외, 포커스되는 요소 사용 금지

## 스토리
- title "Components/Skeleton", layout centered
- 너비 360 래퍼 안에 출력
- Controls: fallback, children 제외

| 스토리 | 내용 |
| --- | --- |
| Default | loading true, fallback StationItem loading 3장, children StationItem 3장, 카드 사이 간격 8 |
