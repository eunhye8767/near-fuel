# 내 주변 주유소

> 제작 중인 개인 프로젝트입니다. 문서는 진행에 맞춰 업데이트됩니다. 초안 2026.12.21

## 목차

1. [기본 정보](#1-기본-정보)
2. [작업 순서](#2-작업-순서)
3. [주요 기능](#3-주요-기능)
4. [작업 방식](#4-작업-방식)
5. [폴더 구조](#5-폴더-구조)
6. [외부 API](#6-외부-api)
7. [환경 변수](#7-환경-변수)
8. [세팅](#8-세팅)
9. [화면 목록](#9-화면-목록)
10. [동작 명세](#10-동작-명세)
11. [코딩 컨벤션](#11-코딩-컨벤션)
12. [커밋 컨벤션](#12-커밋-컨벤션)
13. [배포](#13-배포)
14. [검수 기기](#14-검수-기기)
15. [트러블슈팅](#15-트러블슈팅)
16. [확인 필요](#16-확인-필요)

---

## 1. 기본 정보

- 서비스: 현재 위치 주변 최저가 주유소, 전기 충전소 찾기
- 구분: 개인 포트폴리오
- 기획, 시안: [캔버스](https://claude.ai/artifact/XFeVoVBQqT6xpxMxYsCz2k), Claude 활용
- 기술: Next.js 16, React 19, TypeScript, SCSS Modules, 카카오맵, 오피넷, 한국환경공단
- 진행 상태: 제작 중
- 배포 주소: 작성 예정
- 스크린샷: 작성 예정

---

## 2. 작업 순서

<details>
<summary>2.1. 작업 순서 보기</summary>

  ### 2.1.1. 준비
  - [x] 시안 확정
  - [x] 개발 환경 확정
  - [x] 카카오, 오피넷, 공공데이터포털 API 키 발급
  - [x] 카카오 JavaScript SDK 도메인에 localhost 등록

  ### 2.1.2. 세팅
  - [x] Next.js 프로젝트 생성
  - [x] GitHub 저장소 연결
  - [x] `.env.local` 환경 변수 등록
  - [x] SCSS 설치, `styles/` 폴더 구성
  - [x] Pretendard, 어그로 폰트 설정
  - [x] Stylelint, Prettier, VS Code 설정
  - [x] SVG 컴포넌트 설정

  ### 2.1.3. 화면
  - [ ] Mock 데이터 기반 컴포넌트 마크업
  - [ ] 로딩, 빈 화면, 위치 권한, 검색 결과 없음 상태 화면
  - [ ] PC 화면
  - [ ] 시안 대비 확인

  ### 2.1.4. 기능
  - [ ] 오피넷, 환경공단 데이터 연결
  - [ ] 카카오맵, 말풍선, 주소 자동 변경
  - [ ] 위치 검색, 더보기

  ### 2.1.5. 마무리
  - [ ] Vercel 배포
  - [ ] 카카오에 배포 주소 등록
  - [ ] SEO 설정, 공유 이미지, sitemap, robots, 대표 주소
  - [ ] 실기기 확인
  - [ ] README 스크린샷, 배포 주소 추가

</details>

---

## 3. 주요 기능

- 최저가 주유소: 반경 1, 2, 3km 내 주유소 최저가순 표시, 브랜드 필터
- 전기 충전소: 충전 타입별 필터
- 지도, 목록 연동: 가격 말풍선 선택 시 해당 목록 카드 활성화
- 위치 검색: 지하철역, 건물, 주소 검색, 지도 이동 후 재검색
- 길찾기: 카카오맵 연결
- 상태별 화면: 로딩, 빈 화면, 위치 권한 차단, 검색 결과 없음
- 모바일, PC 대응

---

## 4. 작업 방식

- 화면: Mock 데이터로 마크업 완료 후 API 연결
- API 호출: 브라우저 → Route Handler → 외부 API
- API 키: 카카오 JavaScript 키를 제외하고 서버에만 보관
- 스타일: SCSS Modules

---

## 5. 폴더 구조

<details>
<summary>5.1. 폴더 구조 보기</summary>

  ```
  near-fuel/
  ├── README.md                 프로젝트 문서
  ├── AGENTS.md                 Next.js 자동 생성 에이전트 지침
  ├── package.json              패키지, 명령어
  ├── pnpm-lock.yaml            패키지 버전 고정
  ├── next.config.ts            Next 설정
  ├── tsconfig.json             TypeScript 설정, 경로 별칭 @/*
  ├── eslint.config.mjs         ESLint 설정
  ├── .storybook/               Storybook 설정
  ├── .vscode/                  VS Code 권장 확장, 저장 시 자동 적용
  ├── pnpm-workspace.yaml       pnpm 빌드 스크립트 허용
  ├── stylelint.config.mjs      Stylelint 설정
  ├── .prettierrc               Prettier 설정
  ├── .gitignore                git 제외 목록
  ├── docs/
  │   ├── design/               시안 내보내기 파일
  │   └── instructions/         작업 지시문
  └── src/
      ├── app/
      │   ├── layout.tsx        루트 레이아웃
      │   ├── page.tsx          메인 페이지
      │   └── api/              ← 예정, 외부 API 호출 Route Handler
      ├── components/           화면 컴포넌트, tsx, module.scss
      │   ├── alert/            얼럿
      │   ├── button/           버튼
      │   ├── empty/            빈 화면, 오류 안내
      │   ├── filter-chip/      필터 칩
      │   ├── icon/             SvgIcon
      │   ├── list-panel/       목록 패널
      │   ├── page-title/       페이지 제목
      │   ├── search/           주소 검색 팝업
      │   ├── select/           선택 목록
      │   ├── skeleton/         로딩 전환
      │   ├── station-item/     주유소, 충전소 카드
      │   ├── tab/              탭
      │   └── update-info/      기준 정보
      ├── hooks/                공통, 위치, 지도 훅
      │   ├── useDirection.ts   이전 값 대비 이동 방향
      │   ├── useDragScroll.ts  마우스 드래그 가로 스크롤
      │   ├── useEscapeKey.ts   Esc 키 입력 처리
      │   ├── useFocusTrap.ts   모달 안 포커스 순환
      │   ├── usePanelDrag.ts   패널 끌어서 여닫기
      │   ├── useScrollFit.ts   스크롤 영역 내용 넘침 여부
      │   ├── useScrollLock.ts  모달 뒤 화면 스크롤 고정
      │   └── useSheetDrag.ts   하단 시트 높이 변경
      ├── lib/                  ← 예정, API 호출 함수, 좌표 변환
      ├── types/                ← 예정, API 응답 타입
      ├── styles/               SCSS 전체
      │   ├── abstracts/        변수, 함수, mixin
      │   ├── base/             color, fonts, typography
      │   ├── components/       버튼 공통 mixin
      │   └── global.scss       리셋, base 진입점
      ├── stories/              Storybook 전용 스토리
      └── assets/               폰트, 아이콘
          └── images/
              ├── icon/         단색 아이콘
              ├── logo/         상표 로고
              └── motion/       모션 아이콘
                  ├── location-radius.svg  목록 빈 화면
                  ├── map-route.svg        오류
                  ├── refresh-line.svg     SvgIcon 사용 예시
                  └── search-status.svg    주소 검색 버튼
  ```

</details>

---

## 6. 외부 API

| API | 용도 | 비고 |
|------|------|------|
| 카카오맵 | 지도, 장소 검색, 주소 변환 | 좌표계 WGS84 |
| 오피넷 | 주유소 가격 | 좌표계 KATEC, WGS84 변환 필요 |
| 한국환경공단 | 전기 충전소 | 공공데이터포털에서 키 발급 |

### 6.1. 오피넷 요청, 응답

- 작성 예정

#### 6.1.1. 상표 코드

- 출처: 오피넷 주유소 상세정보(ID) 오픈 API 반환값 POLL_DIV_CD, https://www.opinet.co.kr/user/custapi/openApiInfoDtl.do?apiId=1

| 오피넷 코드 | 상표 | 시안 칩 | 로고 필요 |
|---|---|---|---|
| SKE | SK에너지 | SK에너지 | 필요 |
| GSC | GS칼텍스 | GS칼텍스 | 필요 |
| HDO | 현대오일뱅크 | 현대오일뱅크 | 필요 |
| SOL | S-OIL | S-OIL | 필요 |
| RTE | 자영알뜰 | 알뜰 | 필요, 알뜰 로고 하나 |
| RTX | 고속도로알뜰 | 알뜰 | 위와 같음 |
| NHO | 농협알뜰 | 알뜰 | 위와 같음 |
| ETC | 자가상표 | 자가상표 | 없음, 주유소 아이콘 |
| E1G | E1 | 없음 | 미정 |
| SKG | SK가스 | 없음 | 미정 |

### 6.2. 한국환경공단 요청, 응답

- 작성 예정

#### 6.2.1. 가격 미표시 사유

- 한국환경공단 충전기 정보 API에 요금 항목 없음
- 충전소별 요금을 전국 단위로 제공하는 API 없음
- 요금은 운영사, 충전 속도, 회원 여부에 따라 다름
- 요금표를 직접 관리하면 갱신 부담 발생
- 전기 탭은 가까운순 정렬과 최대 출력 표시로 대체

---

## 7. 환경 변수

- 파일: git에서 제외된 `.env.local`

| 이름 | 용도 | 공개 범위 |
|------|------|------|
| `NEXT_PUBLIC_KAKAO_MAP_KEY` | 카카오 JavaScript 키, 지도 표시 | 브라우저, 등록 도메인만 허용 |
| `KAKAO_REST_KEY` | 카카오 REST API 키, 위치 검색 | 서버 |
| `OPINET_API_KEY` | 오피넷, 주유소 가격 | 서버 |
| `EV_API_KEY` | 한국환경공단, 전기 충전소 | 서버 |

```
# .env.local
NEXT_PUBLIC_KAKAO_MAP_KEY=카카오 JavaScript 키
KAKAO_REST_KEY=카카오 REST API 키
OPINET_API_KEY=오피넷 API 키
EV_API_KEY=한국환경공단 API 키
```

---

## 8. 세팅

<details>
<summary><b>8.1. 개발 환경</b></summary>

  | 항목 | 버전 |
  |------|------|
  | Node.js | 24.12.0, Next 16 최소 20.9 |
  | pnpm | 10.27.0 |
  | Next.js | 16.5.3, App Router, Turbopack |
  | React | 19.3.1 |
  | TypeScript | 5.9.3 |

  - pnpm 선택 사유: `package.json`에 없는 패키지의 import 차단

</details>

<details>
<summary><b>8.2. Node, pnpm 설치</b></summary>

  ```
  nvm install 24            # Node 설치
  brew install pnpm         # pnpm 설치
  node -v                   # Node 버전 확인
  pnpm -v                   # pnpm 버전 확인
  ```

  - macOS 기준, [nvm](https://github.com/nvm-sh/nvm#installing-and-updating), [Homebrew](https://brew.sh) 필요
  - nvm: Node 버전 관리 도구
  - Homebrew: macOS 패키지 관리 도구
  - 다른 OS: [Node](https://nodejs.org/en/download), [pnpm](https://pnpm.io/installation) 공식 문서 참고

</details>

<details>
<summary><b>8.3. 프로젝트 생성</b></summary>

  ```
  pnpm create next-app@16 . --ts --eslint --no-tailwind --app --src-dir --import-alias "@/*" --use-pnpm --yes
  ```

  - `--no-tailwind`: SCSS Modules 사용
  - `--src-dir`: 작업 코드를 `src/`로 분리

</details>

<details>
<summary><b>8.4. 패키지 설치</b></summary>

  ```
  pnpm install              # 전체 의존성 설치
  pnpm add <패키지>           # 패키지 추가
  pnpm add -D <패키지>        # 개발 의존성 추가
  ```

</details>

<details>
<summary><b>8.5. 명령어</b></summary>

  | 명령어 | 설명 |
  |------|------|
  | `pnpm dev` | 개발 서버 실행, http://localhost:3000 |
  | `pnpm build` | 프로덕션 빌드 |
  | `pnpm start` | 프로덕션 서버 실행 |
  | `pnpm lint` | ESLint 실행 |
  | `pnpm lint:css` | SCSS 검사 |
  | `pnpm lint:css:fix` | SCSS 자동 수정, 속성 정렬 |
  | `pnpm storybook` | Storybook 실행, http://localhost:6006 |
  | `pnpm build-storybook` | Storybook 정적 빌드 |

</details>

<details>
<summary><b>8.6. 브라우저 지원</b></summary>

  Next.js 16 공식 최소 버전 기준, `package.json`의 `browserslist`에 적용

  | 구분 | 최소 버전 | 비고 |
  |------|------|------|
  | PC | Chrome 111, Edge 111, Safari 16.4 | 2023.03 출시, macOS Ventura 13.3 기본 탑재 |
  | Android | Chrome 111 | 2023.03 출시, Galaxy S23 이상, 2023.02 Android 13으로 출시 |
  | Android | 삼성 인터넷 22 | 2023.07 출시, Galaxy S23 이상, 2023.02 Android 13으로 출시 |
  | iOS | Safari 16.4 | 2023.03 출시, iPhone 14 이상, 2022.09 iOS 16으로 출시 |

  ```jsonc
  // package.json
  "browserslist": [
    "chrome 111",
    "edge 111",
    "safari 16.4",
    "ios_saf 16.4",
    "samsung 22"
  ]
  ```

</details>

<details>
<summary><b>8.7. Next 설정</b></summary>

  ```ts
  // next.config.ts

  import type { NextConfig } from 'next';

  type TurbopackRule = NonNullable<
    NonNullable<NextConfig['turbopack']>['rules']
  >[string];

  // 아이콘, 로고 초기화, 크기는 CSS로 제어
  function svgrRule(currentColor: boolean): TurbopackRule {
    return {
      loaders: [
        {
          loader: '@svgr/webpack',
          options: {
            dimensions: false,
            svgoConfig: {
              plugins: [
                {
                  name: 'preset-default',
                  params: {
                    overrides: {
                      // 크기 조절 시 잘림 방지
                      removeViewBox: false,
                      convertColors: currentColor
                        ? { currentColor: true }
                        : false,
                      // 파일 간 id 충돌 방지
                      cleanupIds: false,
                    },
                  },
                },
                // svg 태그의 class, style 제거
                {
                  name: 'removeAttrs',
                  params: { attrs: 'svg:(class|style)' },
                },
              ],
            },
          },
        },
      ],
      as: '*.js',
    };
  }

  const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    // SCSS @use 경로 기준
    sassOptions: {
      loadPaths: ['src/styles'],
    },
    // 폴더별 svg 변환 방식
    turbopack: {
      rules: {
        // 아이콘, 색은 CSS로 제어
        '**/images/icon/*.svg': svgrRule(true),
        // 로고, 원래 색 유지
        '**/images/logo/*.svg': svgrRule(false),
        // 모션 svg, 초기화 제외
        '**/images/motion/*.svg': {
          loaders: [{ loader: '@svgr/webpack', options: { svgo: false } }],
          as: '*.js',
        },
      },
    },
  };

  export default nextConfig;
  ```

  ```tsx
  // src/app/layout.tsx

  import type { Metadata } from 'next';
  import ViewportHeight from '@/components/ViewportHeight';
  import { aggro, pretendard } from './fonts';
  import '@/styles/global.scss';

  export const metadata: Metadata = {
    title: '내 주변 주유소',
    description: '현재 위치 주변 최저가 주유소, 전기 충전소 찾기',
    // iOS 자동 링크 방지
    formatDetection: {
      telephone: false,
      date: false,
      address: false,
      email: false,
      url: false,
    },
  };

  export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
      <html lang="ko" className={`${pretendard.variable} ${aggro.variable}`}>
        <body>
          <ViewportHeight />
          {children}
        </body>
      </html>
    );
  }
  ```

  | 설정 | 내용 |
  |------|------|
  | `cacheComponents` | `use cache`를 지정한 데이터만 캐시 |
  | `partialPrefetching` | 링크 이동 전 정적 영역만 프리페치 |
  | `formatDetection` | iOS에서 전화번호, 날짜, 주소, 이메일, URL 자동 링크 방지 |

</details>

<details>
<summary><b>8.8. SCSS</b></summary>

  ```
  pnpm add -D sass@^1
  ```

  ```ts
  // next.config.ts
  // SCSS @use 경로 기준
  sassOptions: {
    loadPaths: ['src/styles'],
  },
  ```

  ```tsx
  // src/app/layout.tsx
  import ViewportHeight from '@/components/ViewportHeight';
  import '@/styles/global.scss';

  <body>
    <ViewportHeight />
    {children}
  </body>
  ```

  - 버전: Next.js 16 지원 범위인 1.x 사용
  - 전역 스타일: `layout.tsx`에서 `global.scss` 한 번만 import
  - 컴포넌트 스타일: 컴포넌트별 `.module.scss` 사용
  - 경로 기준: `next.config.ts`의 `sassOptions.loadPaths`에 `src/styles` 등록
  - 크기 단위: `fn.rem(16)`으로 px 값을 rem으로 변환
  - 화면 높이: `100dvh` 사용, 미지원 브라우저는 `calc(var(--vh, 1vh) * 100)` 적용
  - 타이포: 본문 `typo.body('m')`, 제목 `typo.title('m')` 사용
  - 굵기: `typo.$font-weight`의 regular 400, medium 500, semibold 600, bold 700을 `typo.body('m', 'semibold')`처럼 이름으로 지정
  - 불러오기: 모듈 상단에 아래 이름으로 선언

  | 용도 | 선언 | 사용 |
  |------|------|------|
  | mixin | `@use 'abstracts/mixins' as mx;` | `mx.flex` |
  | 변수 | `@use 'abstracts/variables' as v;` | `v.$변수명` |
  | 함수 | `@use 'abstracts/functions' as fn;` | `fn.rem(16)` |
  | 타이포 | `@use 'base/typography' as typo;` | `typo.body('m')` |
  | 컬러 | `@use 'base/color' as color;` | `color.$변수명` |

  <details>
  <summary>8.8.1. <code>src/styles/global.scss</code> 소스 보기</summary>

   ```scss
   // src/styles/global.scss
   // 전역 스타일

   @use 'sass:color' as sass-color;
   @use 'sass:map';
   @use 'base/color' as color;
   @use 'base/fonts' as fonts;
   @use 'base/typography' as typo;
   @use 'abstracts/mixins' as mx;
   @use 'abstracts/variables' as v;
   @layer reset, ui, components;

   $-field-tags: 'button', 'input', 'select', 'textarea';
   $-skeleton: (
     'bar-color': map.get(color.$gray, '10'),
     'shine-color': sass-color.mix(
         map.get(color.$surface, 'white'),
         map.get(color.$gray, '10'),
         50%
       ),
   );

   @layer reset {
     @each $selector in '*', '*::before', '*::after' {
       #{$selector} {
         box-sizing: border-box;
         padding: 0;
         margin: 0;
       }
     }

     html {
       text-size-adjust: 100%;
       font-family: fonts.$family;
       line-height: 1.5;
       word-break: keep-all;
       overflow-wrap: break-word;

       // 터치 하이라이트 제거
       -webkit-tap-highlight-color: transparent;
     }

     body {
       @include typo.body($color: map.get(color.$text, 'default'));

       // 모바일 주소창 높이 반영
       min-height: 100vh;
       min-height: calc(var(--vh, 1vh) * 100);
       min-height: 100dvh;
       background: map.get(color.$surface, 'white');
     }

     @each $tag in 'h1', 'h2', 'h3', 'h4', 'h5', 'h6' {
       #{$tag} {
         font-size: inherit;
         font-weight: inherit;
       }
     }

     @each $tag in 'ul', 'ol' {
       #{$tag} {
         list-style: none;
       }
     }

     a {
       color: inherit;
       text-decoration: none;

       // iOS 자동 링크 스타일 초기화, 인라인 스타일 우선 적용 방지
       &[x-apple-data-detectors] {
         font: inherit !important;
         color: inherit !important;
         text-decoration: none !important;
       }
     }

     @each $tag in 'img', 'svg', 'video', 'canvas' {
       #{$tag} {
         display: block;
         max-width: 100%;
       }
     }

     @each $tag in 'img', 'video' {
       #{$tag} {
         height: auto;
       }
     }

     @each $tag in $-field-tags {
       #{$tag} {
         font: inherit;
         color: inherit;
         letter-spacing: inherit;
         appearance: none;
         background: none;
         border: 0;
         border-radius: 0;
       }
     }

     // iOS 포커스 시 확대 방지
     @supports (-webkit-touch-callout: none) {
       @each $tag in $-field-tags {
         #{$tag} {
           font-size: max(16px, 1em);
         }
       }
     }

     button {
       // 두 번 탭 확대 방지
       touch-action: manipulation;

       // 길게 누를 때 글자 선택 방지
       user-select: none;

       &:not(:disabled) {
         cursor: pointer;
       }
     }

     textarea {
       resize: vertical;
     }

     // 자동완성 노란 배경 제거
     @each $tag in 'input', 'select', 'textarea' {
       #{$tag}:autofill {
         -webkit-text-fill-color: map.get(color.$text, 'default');
         transition: background-color 100000s;
       }
     }

     table {
       width: 100%;
       border-collapse: collapse;

       th {
         font-weight: inherit;
         text-align: left;
       }
     }

     fieldset {
       border: 0;
     }

     [hidden] {
       display: none !important;
     }

     .sr-only {
       @include mx.sr-only;
     }

     .skeleton {
       position: relative;
       max-width: 100%;
       min-height: 1lh;

       &::before {
         position: absolute;
         inset: calc((1lh - 1em) / 2) 0;
         content: '';
         background: linear-gradient(
             90deg,
             map.get($-skeleton, 'bar-color') 34%,
             map.get($-skeleton, 'shine-color') 46% 54%,
             map.get($-skeleton, 'bar-color') 66%
           )
           100% 0 / 300% 100%;
         border-radius: map.get(v.$radius, 's');

         @media (prefers-reduced-motion: no-preference) {
           animation: skeleton 1.2s linear infinite;
         }
       }

       &[data-shape='box']::before {
         inset: 0;
         border-radius: inherit;
       }
     }

     @keyframes skeleton {
       to {
         background-position: 0 0;
       }
     }

     // body 스크롤 고정
     .scroll-lock {
       position: fixed;
       top: calc(var(--scroll-y) * -1);
       width: 100%;
       padding-right: var(--scrollbar-w);
       overflow: hidden;
     }
   }
   ```

  </details>

  <details>
  <summary>8.8.2. <code>src/components/ViewportHeight.tsx</code> 소스 보기</summary>

   ```tsx
   // src/components/ViewportHeight.tsx

   'use client';

   import { useEffect } from 'react';

   // dvh 미지원 브라우저 주소창 오차 보정용 --vh 노출
   export default function ViewportHeight() {
     useEffect(() => {
       const setVh = () => {
         document.documentElement.style.setProperty(
           '--vh',
           `${window.innerHeight * 0.01}px`,
         );
       };

       setVh();
       window.addEventListener('resize', setVh);

       return () => window.removeEventListener('resize', setVh);
     }, []);

     return null;
   }
   ```

  </details>

</details>

<details>
<summary><b>8.9. 폰트</b></summary>

  - 방식: `next/font/local`로 `src/app/fonts.ts`에서 선언

  | 폰트 | 굵기 | 변수 |
  |------|------|------|
  | Pretendard | 100~900 | `--font-pretendard` |
  | 어그로 | 300, 500, 700 | `--font-aggro` |

  - 기본 폰트: Pretendard 16px, 굵기 400, 줄 높이 1.5, 자간 -0.04em, 색 #1d232b
  - 어그로 적용: `typo.title('m')` 사용
  - Pretendard 파일: [GitHub 릴리스 v1.3.9](https://github.com/orioncactus/pretendard/releases/tag/v1.3.9)의 `Pretendard-1.3.9.zip`에서 `public/static/Pretendard-*.otf` 9개를 `src/assets/fonts/`에 저장
  - 어그로 파일: [산돌구름 SB 어그로](https://www.sandollcloud.com/free-font/16929/SB-AggroOTF)에서 OTF 3종을 받아 `SB_AggroOTF_L.otf`, `SB_AggroOTF_M.otf`, `SB_AggroOTF_B.otf`로 이름 변경 후 `src/assets/fonts/`에 저장

  ```tsx
  // src/app/layout.tsx
  import { aggro, pretendard } from './fonts';

  <html lang="ko" className={`${pretendard.variable} ${aggro.variable}`}>
  ```

  <details>
  <summary>8.9.1. <code>src/app/fonts.ts</code> 소스 보기</summary>

   ```ts
   import localFont from 'next/font/local';

   export const pretendard = localFont({
     src: [
       { path: '../assets/fonts/Pretendard-Thin.otf', weight: '100' },
       { path: '../assets/fonts/Pretendard-ExtraLight.otf', weight: '200' },
       { path: '../assets/fonts/Pretendard-Light.otf', weight: '300' },
       { path: '../assets/fonts/Pretendard-Regular.otf', weight: '400' },
       { path: '../assets/fonts/Pretendard-Medium.otf', weight: '500' },
       { path: '../assets/fonts/Pretendard-SemiBold.otf', weight: '600' },
       { path: '../assets/fonts/Pretendard-Bold.otf', weight: '700' },
       { path: '../assets/fonts/Pretendard-ExtraBold.otf', weight: '800' },
       { path: '../assets/fonts/Pretendard-Black.otf', weight: '900' },
     ],
     variable: '--font-pretendard',
     // 사용 굵기만 다운로드
     preload: false,
   });

   export const aggro = localFont({
     src: [
       { path: '../assets/fonts/SB_AggroOTF_L.otf', weight: '300' },
       { path: '../assets/fonts/SB_AggroOTF_M.otf', weight: '500' },
       { path: '../assets/fonts/SB_AggroOTF_B.otf', weight: '700' },
     ],
     variable: '--font-aggro',
     preload: false,
   });
   ```

  </details>

</details>

<details>
<summary><b>8.10. CSS 처리</b></summary>

  - `browserslist` 기준 Lightning CSS 자동 변환, 별도 설정 없음

</details>

<details>
<summary><b>8.11. Stylelint, Prettier</b></summary>

  ```
  pnpm add -D stylelint@^17 stylelint-config-standard-scss@^17 stylelint-config-recess-order stylelint-order
  pnpm add -D prettier eslint-config-prettier
  ```

  ```jsonc
  // package.json
  "scripts": {
    "lint:css": "stylelint \"src/**/*.scss\"",
    "lint:css:fix": "stylelint \"src/**/*.scss\" --fix"
  }
  ```

  - Stylelint: `stylelint.config.mjs`에서 SCSS 문법, 속성 순서 검사
  - 블록 내부 순서: `@include` → `@extend` → 선언 → 중첩 규칙 → `@media` → 블록이 있는 `@include`
  - Prettier: `.prettierrc`에서 들여쓰기 2칸, 작은따옴표 지정
  - `eslint-config-prettier`: ESLint와 Prettier의 규칙 충돌 방지
  - Stylelint 버전: Node.js 24.12.0에서 지원하는 17 사용

    <details>
    <summary>8.11.1. <code>stylelint.config.mjs</code> 소스 보기</summary>

      ```js
      /** @type {import('stylelint').Config} */
      const config = {
        extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],

        plugins: ['stylelint-order'],

        rules: {
          // 블록 내부 순서: @include → @extend → 선언 → 중첩 규칙 → @media → 블록이 있는 @include
          'order/order': [
            { type: 'at-rule', name: 'include', hasBlock: false },
            { type: 'at-rule', name: 'extend', hasBlock: false },
            'declarations',
            'rules',
            { type: 'at-rule', name: 'media' },
            // 미디어 쿼리 mixin이 기본 값보다 앞에 정렬되는 문제 방지
            { type: 'at-rule', name: 'include', hasBlock: true },
          ],

          // 저장 시 max-height → height <= 변환 방지
          'media-feature-range-notation': null,

          'selector-class-pattern': null,
          'selector-id-pattern': null,
          'no-descending-specificity': null,

          // CSS Modules의 :global, :local 오탐 방지
          'selector-pseudo-class-no-unknown': [
            true,
            { ignorePseudoClasses: ['global', 'local'] },
          ],

          // 줄바꿈된 변수 선언 오탐 방지
          'scss/dollar-variable-colon-space-after': null,
        },

        ignoreFiles: ['**/node_modules/**', '.next/**', 'public/**'],
      };

      export default config;
      ```

    </details>

    <details>
    <summary>8.11.2. <code>.prettierrc</code> 소스 보기</summary>

      ```json
      {
        "tabWidth": 2,
        "useTabs": false,
        "singleQuote": true
      }
      ```

    </details>

    <details>
    <summary>8.11.3. <code>eslint.config.mjs</code> 소스 보기</summary>

      ```js
      import { defineConfig, globalIgnores } from 'eslint/config';
      import nextVitals from 'eslint-config-next/core-web-vitals';
      import nextTs from 'eslint-config-next/typescript';
      import prettier from 'eslint-config-prettier/flat';

      const eslintConfig = defineConfig([
        ...nextVitals,
        ...nextTs,
        prettier,
        // Override default ignores of eslint-config-next.
        globalIgnores([
          // Default ignores of eslint-config-next:
          '.next/**',
          'out/**',
          'build/**',
          'next-env.d.ts',
          // Storybook 빌드 산출물
          'storybook-static/**',
        ]),
      ]);

      export default eslintConfig;
      ```

    </details>

</details>

<details>
<summary><b>8.12. VS Code</b></summary>

  | 확장 프로그램 | 용도 |
  |------|------|
  | [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) | ts, tsx 문법 검사, 자동 수정 |
  | [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) | 코드 정리 |
  | [Stylelint](https://marketplace.visualstudio.com/items?itemName=stylelint.vscode-stylelint) | SCSS 문법 검사, 속성 정렬 |
  | [Some Sass](https://marketplace.visualstudio.com/items?itemName=somewhatstationery.some-sass) | SCSS 변수, mixin 자동 완성 |

  - 설치: 확장 탭 `Cmd+Shift+X`에서 `@recommended` 검색 후 설치
  - 권장 확장 목록: `.vscode/extensions.json`에 등록
  - 저장 시 자동 적용: `.vscode/settings.json`에서 설정

  | 파일 | 저장 시 적용 |
  |------|------|
  | `ts`, `tsx`, `mjs` | ESLint 자동 수정, Prettier 정리 |
  | `scss` | Stylelint 속성 정렬, Prettier 정리 |

  - `somesass.workspace.loadPaths`: `src/styles` 기준 `@use` 경로 자동 완성
  - `liveSassCompile.settings.excludeList`: `src/` 하위 css, map 파일 생성 방지

    <details>
    <summary>8.12.1. <code>.vscode/extensions.json</code> 소스 보기</summary>

      ```json
      {
        "recommendations": [
          "dbaeumer.vscode-eslint",
          "esbenp.prettier-vscode",
          "stylelint.vscode-stylelint",
          "somewhatstationery.some-sass"
        ]
      }
      ```

    </details>

    <details>
    <summary>8.12.2. <code>.vscode/settings.json</code> 소스 보기</summary>

      ```jsonc
      {
        // 저장 시 자동 수정
        "editor.codeActionsOnSave": {
          "source.fixAll.eslint": "always",
          "source.fixAll.stylelint": "always"
        },
        "[scss]": {
          "editor.defaultFormatter": "esbenp.prettier-vscode",
          "editor.formatOnSave": true
        },
        "[javascript]": {
          "editor.defaultFormatter": "esbenp.prettier-vscode",
          "editor.formatOnSave": true
        },
        "[typescript]": {
          "editor.defaultFormatter": "esbenp.prettier-vscode",
          "editor.formatOnSave": true
        },
        "[typescriptreact]": {
          "editor.defaultFormatter": "esbenp.prettier-vscode",
          "editor.formatOnSave": true
        },

        // Stylelint
        "stylelint.enable": true,
        "stylelint.validate": ["scss"],
        "stylelint.packageManager": "pnpm",

        // Sass 자동 완성 경로
        "somesass.workspace.loadPaths": ["src/styles"],

        // Live Sass Compiler의 css, map 생성 방지
        "liveSassCompile.settings.excludeList": [
          "/**/node_modules/**",
          "/.vscode/**",
          "/src/**"
        ],

        // Next.js TypeScript 플러그인
        "js/ts.tsdk.path": "node_modules/typescript/lib",
        "js/ts.tsdk.promptToUseWorkspaceVersion": true,

        // 같은 이름 파일의 탭 구분
        "workbench.editor.customLabels.patterns": {
          "**/app/**/page.tsx": "${dirname(1)}/${dirname} - page.tsx",
          "**/app/**/layout.tsx": "${dirname(1)}/${dirname} - layout.tsx",
          "**/app/**/loading.tsx": "${dirname(1)}/${dirname} - loading.tsx",
          "**/app/**/error.tsx": "${dirname(1)}/${dirname} - error.tsx",
          "**/app/**/not-found.tsx": "${dirname(1)}/${dirname} - not-found.tsx",
          "**/app/**/template.tsx": "${dirname(1)}/${dirname} - template.tsx",
          "**/app/**/default.tsx": "${dirname(1)}/${dirname} - default.tsx",
          "**/app/**/route.ts": "${dirname(1)}/${dirname} - route.ts"
        }
      }
      ```

    </details>

</details>

<details>
<summary><b>8.13. SVG 컴포넌트</b></summary>

  ### 8.13.1. 패키지 설치

  ```
  pnpm add -D @svgr/webpack@^8
  ```

  - 선행 조건: SCSS 항목의 `sass` 설치, `src/styles/abstracts`의 mixin, 함수
  - `@svgr/webpack`: svg 파일을 React 컴포넌트로 변환

  ### 8.13.2. svg 파일 위치

  | 위치 | 용도 | svg 처리 |
  |------|------|------|
  | `src/assets/images/icon/` | 단색 아이콘 | 원본 그대로 이동, 너비와 높이 제거, svg 태그의 class와 style 제거, 색을 `currentColor`로 변환, CSS `url()` 사용 불가 |
  | `src/assets/images/logo/` | 상표 로고 | 원본 그대로 이동, 너비와 높이 제거, svg 태그의 class와 style 제거, viewBox와 id 유지, 색 변환 없음, CSS `url()` 사용 불가 |
  | `src/assets/images/motion/` | 애니메이션 | 원본 유지, 파일 내부 `<style>`에 애니메이션 선언, CSS `url()` 사용 불가 |

  ### 8.13.3. Next 설정

  <details>
  <summary>8.13.3.1. <code>next.config.ts</code> 소스 보기</summary>

   ```ts
   // next.config.ts

   import type { NextConfig } from 'next';

   type TurbopackRule = NonNullable<
     NonNullable<NextConfig['turbopack']>['rules']
   >[string];

   // 아이콘, 로고 초기화, 크기는 CSS로 제어
   function svgrRule(currentColor: boolean): TurbopackRule {
     return {
       loaders: [
         {
           loader: '@svgr/webpack',
           options: {
             dimensions: false,
             svgoConfig: {
               plugins: [
                 {
                   name: 'preset-default',
                   params: {
                     overrides: {
                       // 크기 조절 시 잘림 방지
                       removeViewBox: false,
                       convertColors: currentColor
                         ? { currentColor: true }
                         : false,
                       // 파일 간 id 충돌 방지
                       cleanupIds: false,
                     },
                   },
                 },
                 // svg 태그의 class, style 제거
                 {
                   name: 'removeAttrs',
                   params: { attrs: 'svg:(class|style)' },
                 },
               ],
             },
           },
         },
       ],
       as: '*.js',
     };
   }

   const nextConfig: NextConfig = {
     cacheComponents: true,
     partialPrefetching: true,
     // SCSS @use 경로 기준
     sassOptions: {
       loadPaths: ['src/styles'],
     },
     // 폴더별 svg 변환 방식
     turbopack: {
       rules: {
         // 아이콘, 색은 CSS로 제어
         '**/images/icon/*.svg': svgrRule(true),
         // 로고, 원래 색 유지
         '**/images/logo/*.svg': svgrRule(false),
         // 모션 svg, 초기화 제외
         '**/images/motion/*.svg': {
           loaders: [{ loader: '@svgr/webpack', options: { svgo: false } }],
           as: '*.js',
         },
       },
     },
   };

   export default nextConfig;
   ```

  </details>

  ### 8.13.4. 컴포넌트 생성

  <details>
  <summary>8.13.4.1. <code>src/components/icon/SvgIcon.tsx</code> 소스 보기</summary>

   ```tsx
   // src/components/icon/SvgIcon.tsx

   import type { CSSProperties, FC, HTMLAttributes, SVGProps } from 'react';
   import styles from './SvgIcon.module.scss';

   type SvgComponent = FC<SVGProps<SVGSVGElement>>;

   // fn.rem 루트 기준 px
   const REM_ROOT = 16;

   // 폴더 일괄 로드
   const ICONS = import.meta.glob<SvgComponent>('./*.svg', {
     base: '../../assets/images/icon',
     import: 'default',
     eager: true,
   });
   const MOTIONS = import.meta.glob<SvgComponent>('./*.svg', {
     base: '../../assets/images/motion',
     import: 'default',
     eager: true,
   });
   const LOGOS = import.meta.glob<SvgComponent>('./*.svg', {
     base: '../../assets/images/logo',
     import: 'default',
     eager: true,
   });
   const FOLDERS = { icon: ICONS, motion: MOTIONS, logo: LOGOS };

   // 경로와 확장자 제외한 파일명 목록
   function toNames(files: Record<string, SvgComponent>) {
     return Object.keys(files).map((path) => path.replace(/^\.\/|\.svg$/g, ''));
   }

   export const ICON_NAMES = toNames(ICONS);
   export const LOGO_NAMES = toNames(LOGOS);

   interface SvgIconProps extends HTMLAttributes<HTMLSpanElement> {
     // 파일명
     name: string;
     // 너비, 높이 px, 없으면 상속받은 --svgicon-size
     size?: number;
     // motion 폴더 사용
     motion?: boolean;
     // logo 폴더 사용
     logo?: boolean;
     // flex 부모 안 크기 유지
     noShrink?: boolean;
     // 추가 클래스
     className?: string;
   }

   export default function SvgIcon({
     name,
     size,
     motion = false,
     logo = false,
     noShrink = false,
     className,
     style,
     ...props
   }: SvgIconProps) {
     const folder = motion ? 'motion' : logo ? 'logo' : 'icon';
     const Svg = FOLDERS[folder][`./${name}.svg`];

     if (!Svg) {
       // 파일명 오타 확인용
       if (process.env.NODE_ENV === 'development') {
         console.warn(`없는 아이콘: ${folder}/${name}`);
       }

       return null;
     }

     return (
       <span
         aria-hidden="true"
         {...props}
         className={[styles.svg, className].filter(Boolean).join(' ')}
         style={
           size === undefined
             ? style
             : ({
                 ...style,
                 '--svgicon-size': `${size / REM_ROOT}rem`,
               } as CSSProperties)
         }
         data-no-shrink={noShrink ? '' : undefined}
       >
         <Svg className={styles.graphic} />
       </span>
     );
   }
   ```

  </details>

  <details>
  <summary>8.13.4.2. <code>src/components/icon/SvgIcon.module.scss</code> 소스 보기</summary>

   ```scss
   // src/components/icon/SvgIcon.module.scss

   @use 'abstracts/functions' as fn;
   @use 'abstracts/mixins' as mx;

   @layer ui {
     .svg {
       @include mx.flex;

       // 부모에서 상속, 없으면 16px
       @include mx.size(var(--svgicon-size, #{fn.rem(16)}));

       &[data-no-shrink] {
         flex-shrink: 0;
       }
     }

     .graphic {
       @include mx.size(100%);
     }
   }
   ```

  </details>

  ### 8.13.5. 사용법

  | props | 기본값 | 설명 |
  |------|------|------|
  | `name` | 필수 | 확장자를 제외한 svg 파일명 |
  | `size` | 없음 | 너비, 높이 px, 지정하지 않으면 상속받은 `--svgicon-size` 또는 16px |
  | `motion` | `false` | `motion/` 폴더의 svg 사용 |
  | `logo` | `false` | `logo/` 폴더의 svg 사용 |
  | `noShrink` | `false` | flex 부모 안에서 크기 유지 |
  | `className` | 없음 | 추가 클래스 |

  <details>
  <summary>8.13.5.1. 사용 예시 보기</summary>

   ```tsx
   import SvgIcon from '@/components/icon/SvgIcon';
   import styles from './page.module.scss';

   export default function Page() {
     return (
       <>
         {/* 기본 16px */}
         <SvgIcon name="search-line" />

         {/* 크기 지정 */}
         <SvgIcon name="search-line" size={24} />

         {/* 부모 CSS에 선언한 --svgicon-size 상속 */}
         <div className={styles.toolbar}>
           <SvgIcon name="search-line" />
         </div>

         {/* 상속받은 color 값으로 색 지정 */}
         <SvgIcon name="search-line" className={styles.searchIcon} />

         {/* flex 부모 안 크기 유지 */}
         <SvgIcon name="search-line" noShrink />

         {/* 아이콘만 있는 버튼은 aria-label 필수 */}
         <button type="button" aria-label="새로고침">
           {/* 모션 */}
           <SvgIcon name="refresh-line" motion />
         </button>
       </>
     );
   }
   ```

  </details>

</details>

<details>
<summary><b>8.14. 훅</b></summary>

  - `useScrollLock` 용도: 모달이 열린 동안 body 스크롤 고정, 닫힘 시 기존 스크롤 위치 복원
  - 고정 스타일: `global.scss`의 `.scroll-lock`
  - 모달 중첩: 열린 모달 수를 기준으로 마지막 모달이 닫힐 때 해제
  - 사용법: 모달 컴포넌트에서 열림 상태 값을 인수로 전달

  ```tsx
  import { useScrollLock } from '@/hooks/useScrollLock';

  useScrollLock(open);
  ```

  <details>
  <summary>8.14.1. <code>src/hooks/useScrollLock.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/useScrollLock.ts

   import { useEffect } from 'react';

   const LOCK_CLASS = 'scroll-lock';

   // 동시에 열린 모달 수
   let lockCount = 0;
   let savedScrollY = 0;

   function lockScroll() {
     lockCount += 1;
     if (lockCount > 1) return;

     const { body, documentElement: root } = document;
     // 화면 밀림 보정용 스크롤바 폭
     const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);

     savedScrollY = window.scrollY;
     root.style.setProperty('--scroll-y', `${savedScrollY}px`);
     root.style.setProperty('--scrollbar-w', `${scrollbarWidth}px`);
     body.classList.add(LOCK_CLASS);
   }

   function unlockScroll() {
     lockCount -= 1;
     if (lockCount > 0) return;

     const { body, documentElement: root } = document;

     body.classList.remove(LOCK_CLASS);
     root.style.removeProperty('--scroll-y');
     root.style.removeProperty('--scrollbar-w');
     // 고정 해제 후 기존 스크롤 위치 복원
     window.scrollTo(0, savedScrollY);
   }

   export function useScrollLock(open: boolean) {
     useEffect(() => {
       if (!open) return;

       lockScroll();

       return () => unlockScroll();
     }, [open]);
   }
   ```

  </details>

  - `useFocusTrap` 용도: 모달이 열린 동안 Tab, Shift+Tab 포커스를 모달 안에서 순환, 닫힘 시 열기 전 포커스 요소로 복귀
  - 사용법: 활성화 상태, 순환 영역 ref, 처음 포커스할 요소 ref를 순서대로 전달

  ```tsx
  import { useFocusTrap } from '@/hooks/useFocusTrap';

  useFocusTrap(open, containerRef, initialFocusRef);
  ```

  <details>
  <summary>8.14.2. <code>src/hooks/useFocusTrap.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/useFocusTrap.ts

   import { useEffect, type RefObject } from 'react';

   const FOCUSABLE = [
     'a[href]',
     'button:not(:disabled)',
     'input:not(:disabled)',
     'select:not(:disabled)',
     'textarea:not(:disabled)',
     '[tabindex]',
   ].join(',');

   // 화면에 보이는 요소만, 순서는 문서 순서
   function getFocusables(container: HTMLElement) {
     return [...container.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
       (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
     );
   }

   export function useFocusTrap(
     active: boolean,
     // 포커스 순환 영역
     containerRef: RefObject<HTMLElement | null>,
     // 활성화 시 포커스 대상
     initialFocusRef: RefObject<HTMLElement | null>,
   ) {
     useEffect(() => {
       if (!active) return;

       const previous = document.activeElement;

       initialFocusRef.current?.focus({ preventScroll: true });

       const handleKeyDown = (event: KeyboardEvent) => {
         const container = containerRef.current;

         if (event.key !== 'Tab' || !container) return;

         const focusables = getFocusables(container);
         const first = focusables[0];
         const last = focusables[focusables.length - 1];
         const current = document.activeElement;
         const isInside = container.contains(current);

         if (!first) {
           event.preventDefault();
         } else if (event.shiftKey && (current === first || !isInside)) {
           event.preventDefault();
           last.focus();
         } else if (!event.shiftKey && (current === last || !isInside)) {
           event.preventDefault();
           first.focus();
         }
       };

       document.addEventListener('keydown', handleKeyDown);

       return () => {
         document.removeEventListener('keydown', handleKeyDown);

         if (previous instanceof HTMLElement) {
           previous.focus({ preventScroll: true });
         }
       };
     }, [active, containerRef, initialFocusRef]);
   }
   ```

  </details>

  - `useEscapeKey` 용도: 활성화 상태에서 Esc 키 입력 시 전달한 함수 실행
  - 사용법: 활성화 상태, 실행할 함수를 순서대로 전달

  ```tsx
  import { useEscapeKey } from '@/hooks/useEscapeKey';

  useEscapeKey(open, onClose);
  ```

  <details>
  <summary>8.14.3. <code>src/hooks/useEscapeKey.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/useEscapeKey.ts

   import { useEffect, useEffectEvent } from 'react';

   export function useEscapeKey(active: boolean, onEscape: () => void) {
     const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
       // 한글 조합 취소용 Esc 제외
       if (event.key === 'Escape' && !event.isComposing) onEscape();
     });

     useEffect(() => {
       if (!active) return;

       const listener = (event: KeyboardEvent) => handleKeyDown(event);

       document.addEventListener('keydown', listener);

       return () => document.removeEventListener('keydown', listener);
     }, [active]);
   }
   ```

  </details>

  - `useDirection` 용도: 숫자 값의 이전 값과 비교해 이동 방향 반환, 'left', 'right', 첫 렌더링은 null, 같은 값으로 다시 렌더링되면 마지막 방향 유지
  - 사용법: 비교할 숫자 값을 전달하고 'left', 'right', null 중 하나를 받음

  ```tsx
  import { useDirection } from '@/hooks/useDirection';

  const direction = useDirection(selectedIndex);
  ```

  <details>
  <summary>8.14.4. <code>src/hooks/useDirection.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/useDirection.ts

   import { useState } from 'react';

   export type Direction = 'left' | 'right' | null;

   export function useDirection(value: number): Direction {
     const [previous, setPrevious] = useState(value);
     const [direction, setDirection] = useState<Direction>(null);

     // 렌더링 중 이전 값 갱신
     if (value !== previous) {
       setPrevious(value);
       setDirection(value > previous ? 'right' : 'left');
     }

     return direction;
   }
   ```

  </details>

  - `useDragScroll` 용도: 가로 스크롤 영역을 마우스로 끌어 스크롤, 5px 넘게 움직이면 손을 뗀 뒤 클릭 1회 무시, 터치는 브라우저 기본 스크롤
  - 사용법: 가로 스크롤 영역의 ref를 인수로 전달

  ```tsx
  import { useDragScroll } from '@/hooks/useDragScroll';

  useDragScroll(containerRef);
  ```

  <details>
  <summary>8.14.5. <code>src/hooks/useDragScroll.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/useDragScroll.ts

   import { useEffect, type RefObject } from 'react';

   // 드래그 판정 이동 거리 px
   const DRAG_THRESHOLD = 5;

   export function useDragScroll(ref: RefObject<HTMLElement | null>) {
     useEffect(() => {
       const element = ref.current;

       if (!element) return;

       // 누른 마우스 포인터, 없으면 null
       let pointerId: number | null = null;
       let startX = 0;
       let startScrollLeft = 0;
       let isDragging = false;
       let isClickBlocked = false;

       const handlePointerDown = (event: PointerEvent) => {
         // 포인터 종류 구분 없이 클릭 무시 해제
         isClickBlocked = false;

         // 터치, 펜은 브라우저 기본 스크롤
         if (event.pointerType !== 'mouse' || event.button !== 0) return;

         pointerId = event.pointerId;
         startX = event.clientX;
         startScrollLeft = element.scrollLeft;
         isDragging = false;
       };

       const handlePointerMove = (event: PointerEvent) => {
         if (event.pointerId !== pointerId) return;

         // 영역 밖에서 버튼을 놓은 경우
         if (event.buttons === 0) {
           pointerId = null;
           isDragging = false;
           return;
         }

         const distance = event.clientX - startX;

         if (!isDragging && Math.abs(distance) > DRAG_THRESHOLD) {
           isDragging = true;
           // 누를 때 고정하면 클릭 대상이 영역으로 바뀌어 하위 버튼 클릭 누락
           element.setPointerCapture(event.pointerId);
         }

         if (isDragging) element.scrollLeft = startScrollLeft - distance;
       };

       const handlePointerUp = (event: PointerEvent) => {
         if (event.pointerId !== pointerId) return;

         isClickBlocked = isDragging;
         pointerId = null;
         isDragging = false;
       };

       // 드래그 후 클릭 1회 무시
       const handleClick = (event: MouseEvent) => {
         if (!isClickBlocked) return;

         isClickBlocked = false;
         event.preventDefault();
         event.stopPropagation();
       };

       // 키 입력 시 클릭 무시 해제
       const handleKeyDown = () => {
         isClickBlocked = false;
       };

       // 누르는 동안 글자 선택 방지
       const handleSelectStart = (event: Event) => {
         if (pointerId !== null) event.preventDefault();
       };

       element.addEventListener('pointerdown', handlePointerDown);
       element.addEventListener('pointermove', handlePointerMove);
       element.addEventListener('pointerup', handlePointerUp);
       // 하위 요소 클릭 처리 전 실행
       element.addEventListener('click', handleClick, true);
       element.addEventListener('keydown', handleKeyDown);
       element.addEventListener('selectstart', handleSelectStart);

       return () => {
         element.removeEventListener('pointerdown', handlePointerDown);
         element.removeEventListener('pointermove', handlePointerMove);
         element.removeEventListener('pointerup', handlePointerUp);
         element.removeEventListener('click', handleClick, true);
         element.removeEventListener('keydown', handleKeyDown);
         element.removeEventListener('selectstart', handleSelectStart);
       };
     }, [ref]);
   }
   ```

  </details>

  - `useSheetDrag` 용도: 모바일, 태블릿 하단 시트의 높이를 끌기와 손잡이로 변경, 손잡이가 화면에 출력되지 않으면 실행 안 함
  - 높이 범위: 최소는 시트 위쪽부터 세로 스크롤 영역 위쪽까지 + 17px, 최대는 main 높이에서 타이틀 높이와 68px를 뺀 값
  - 사용법: 최상위, 타이틀, 시트, 손잡이, 세로 스크롤 영역, 끌기 제외 요소의 ref를 전달하고 height를 시트 높이에 적용, 최상위는 main 바로 아래에 배치
  - 옵션: isScrollLocked는 목록 스크롤 막힘 여부, 기본 false, true이면 목록에서 시작한 세로 끌기도 높이 변경, 끄는 중에 true로 바뀌면 목록 스크롤 끌기만 종료
  - 옵션: ignoreRef는 끌기에서 제외할 요소의 ref, 선택
  - 반환 값: height는 변경 전 null, isMin, isDragging, toggleHeight는 손잡이 클릭 시 실행, isMinSheet는 시트가 최소 높이인지 확인

  ```tsx
  import { useSheetDrag } from '@/hooks/useSheetDrag';

  const { height, isMin, isDragging, toggleHeight, isMinSheet } = useSheetDrag({
    rootRef,
    titleRef,
    sheetRef,
    handleRef,
    scrollRef,
    ignoreRef: locationRef,
    isScrollLocked: isFit || loading,
    onHeightChange,
  });
  ```

  <details>
  <summary>8.14.6. <code>src/hooks/useSheetDrag.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/useSheetDrag.ts

   import {
     useEffect,
     useEffectEvent,
     useRef,
     useState,
     type RefObject,
   } from 'react';

   // 끌기 판정 이동 거리 px
   const DRAG_THRESHOLD = 5;
   // main 높이 대비 처음 높이
   const INITIAL_RATIO = 0.5;
   // 최소 높이에서 보이는 목록 높이 px, 카드 높이 114의 15%
   const MIN_LIST_HEIGHT = 17;
   // 타이틀과 시트 사이 px, 간격 10 + 현재 위치로 이동 버튼 48 + 간격 10
   const BUTTON_SPACE = 10 + 48 + 10;
   // 최소 높이 판정 허용 오차 px
   const MIN_TOLERANCE = 1;

   interface SheetDragOptions {
     // main 바로 아래 최상위 요소
     rootRef: RefObject<HTMLElement | null>;
     titleRef: RefObject<HTMLElement | null>;
     sheetRef: RefObject<HTMLElement | null>;
     handleRef: RefObject<HTMLElement | null>;
     // 세로 스크롤 영역
     scrollRef: RefObject<HTMLElement | null>;
     // 끌기 제외 요소
     ignoreRef?: RefObject<HTMLElement | null>;
     // 목록 스크롤 막힘
     isScrollLocked?: boolean;
     onHeightChange?: (height: number, isDragging: boolean) => void;
   }

   interface SheetState {
     // 높이 px, 변경 전은 null
     height: number | null;
     isMin: boolean;
     isDragging: boolean;
   }

   // sheet 시트 높이 변경, scroll 마우스 목록 스크롤, none 동작 없음
   type DragMode = 'sheet' | 'scroll' | 'none';

   function clamp(height: number, { min, max }: { min: number; max: number }) {
     return Math.min(Math.max(height, min), max);
   }

   export function useSheetDrag({
     rootRef,
     titleRef,
     sheetRef,
     handleRef,
     scrollRef,
     ignoreRef,
     isScrollLocked = false,
     onHeightChange,
   }: SheetDragOptions) {
     const [state, setState] = useState<SheetState>({
       height: null,
       isMin: false,
       isDragging: false,
     });
     const rangeRef = useRef({ min: 0, max: 0 });
     // 같은 값 중복 전달 방지
     const reportedRef = useRef({ height: -1, isDragging: false });
     // 진행 중인 목록 스크롤 끌기 종료 함수
     const endScrollRef = useRef<(() => void) | null>(null);

     // 손잡이 출력 여부로 시트 배치 판단
     const isSheet = () => Boolean(handleRef.current?.getClientRects().length);

     // 높이 범위 갱신과 처음 높이 반환, 시트 배치가 아니면 null
     const measure = () => {
       const main = rootRef.current?.parentElement;
       const title = titleRef.current;
       const sheet = sheetRef.current;
       const scroll = scrollRef.current;

       if (!main || !title || !sheet || !scroll || !isSheet()) return null;

       const min =
         scroll.getBoundingClientRect().top -
         sheet.getBoundingClientRect().top +
         MIN_LIST_HEIGHT;
       const max = main.clientHeight - title.offsetHeight - BUTTON_SPACE;

       rangeRef.current = { min, max: Math.max(min, max) };

       return main.clientHeight * INITIAL_RATIO;
     };

     const applyHeight = (
       height: number,
       isDragging: boolean,
       // 처음 높이 유지 시 null
       styleHeight: number | null = height,
     ) => {
       const isMin = height <= rangeRef.current.min + MIN_TOLERANCE;
       const reported = reportedRef.current;

       setState({ height: styleHeight, isMin, isDragging });

       if (isMin && scrollRef.current) scrollRef.current.scrollTop = 0;

       if (reported.height !== height || reported.isDragging !== isDragging) {
         reportedRef.current = { height, isDragging };
         onHeightChange?.(height, isDragging);
       }
     };

     // 최소이면 처음 높이, 최소보다 높으면 최소
     const toggleHeight = () => {
       const initial = measure();

       if (initial === null) return;

       applyHeight(
         state.isMin ? clamp(initial, rangeRef.current) : rangeRef.current.min,
         false,
       );
     };

     const isMinSheet = () => state.isMin && isSheet();

     const handleResize = useEffectEvent(() => {
       const initial = measure();

       if (initial === null) return;

       const current = state.height ?? initial;
       const next = clamp(current, rangeRef.current);

       applyHeight(next, state.isDragging, next === current ? state.height : next);
     });

     const isDragReady = useEffectEvent(() => isSheet());
     const isListScrollable = useEffectEvent(
       () => !state.isMin && !isScrollLocked,
     );
     const startDrag = useEffectEvent(() => {
       measure();
     });
     const changeHeight = useEffectEvent((height: number, isDragging: boolean) => {
       const next = clamp(height, rangeRef.current);

       applyHeight(next, isDragging);

       return next;
     });

     useEffect(() => {
       const main = rootRef.current?.parentElement;
       const title = titleRef.current;

       if (!main || !title) return;

       const observer = new ResizeObserver(() => handleResize());

       observer.observe(main);
       observer.observe(title);

       return () => observer.disconnect();
     }, [rootRef, titleRef]);

     useEffect(() => {
       const sheet = sheetRef.current;

       if (!sheet) return;

       // 누른 포인터, 없으면 null
       let pointerId: number | null = null;
       let isMouse = false;
       let isInList = false;
       let startX = 0;
       let startY = 0;
       let startHeight = 0;
       let startScrollTop = 0;
       let lastHeight = 0;
       // 방향 판정 전은 null
       let mode: DragMode | null = null;
       let isClickBlocked = false;

       const getMode = (distanceX: number, distanceY: number): DragMode => {
         if (Math.abs(distanceX) >= Math.abs(distanceY)) return 'none';
         // 최소 높이이거나 목록 스크롤이 막히면 목록에서도 높이 변경
         if (!isInList || !isListScrollable()) return 'sheet';

         // 터치, 펜은 브라우저 기본 스크롤
         return isMouse ? 'scroll' : 'none';
       };

       const finish = () => {
         if (mode === 'sheet') changeHeight(lastHeight, false);

         pointerId = null;
         mode = null;
       };

       const handlePointerDown = (event: PointerEvent) => {
         // 포인터 종류 구분 없이 클릭 무시 해제
         isClickBlocked = false;

         if (ignoreRef?.current?.contains(event.target as Node)) return;

         if (!event.isPrimary || event.button !== 0 || !isDragReady()) return;

         pointerId = event.pointerId;
         isMouse = event.pointerType === 'mouse';
         isInList = Boolean(scrollRef.current?.contains(event.target as Node));
         startX = event.clientX;
         startY = event.clientY;
         mode = null;
       };

       const handlePointerMove = (event: PointerEvent) => {
         if (event.pointerId !== pointerId) return;

         // 화면 밖에서 버튼을 놓은 경우
         if (event.buttons === 0) {
           finish();
           return;
         }

         const distanceX = event.clientX - startX;
         const distanceY = event.clientY - startY;

         if (mode === null) {
           if (Math.hypot(distanceX, distanceY) < DRAG_THRESHOLD) return;

           mode = getMode(distanceX, distanceY);
           // 가로로 끈 마우스 클릭 포함, 터치는 짧은 가로 흔들림의 탭 허용
           isClickBlocked = mode !== 'none' || isMouse;

           if (mode === 'none') return;

           startDrag();
           startHeight = sheet.getBoundingClientRect().height;
           startScrollTop = scrollRef.current?.scrollTop ?? 0;
           // 누를 때 고정하면 클릭 대상이 시트로 바뀌어 하위 버튼 클릭 누락
           sheet.setPointerCapture(event.pointerId);
         }

         if (mode === 'none') return;

         // useDragScroll 전달 방지
         event.stopPropagation();

         if (mode === 'sheet') {
           lastHeight = changeHeight(startHeight - distanceY, true);
         } else if (scrollRef.current) {
           scrollRef.current.scrollTop = startScrollTop - distanceY;
         }
       };

       const handlePointerUp = (event: PointerEvent) => {
         if (event.pointerId === pointerId) finish();
       };

       const handlePointerCancel = (event: PointerEvent) => {
         if (event.pointerId === pointerId) finish();
       };

       // 끌기 후 클릭 1회 무시
       const handleClick = (event: MouseEvent) => {
         if (!isClickBlocked) return;

         isClickBlocked = false;
         event.preventDefault();
         event.stopPropagation();
       };

       // 키 입력 시 클릭 무시 해제
       const handleKeyDown = () => {
         isClickBlocked = false;
       };

       // 마우스로 누르는 동안 글자 선택, 링크 끌기 방지
       const preventMouseDefault = (event: Event) => {
         if (pointerId !== null && isMouse) event.preventDefault();
       };

       endScrollRef.current = () => {
         if (mode === 'scroll') finish();
       };
       sheet.addEventListener('pointerdown', handlePointerDown);
       // 시트 밖으로 빠르게 벗어난 이동 포함, 하위 요소보다 먼저 실행
       document.addEventListener('pointermove', handlePointerMove, true);
       document.addEventListener('pointerup', handlePointerUp, true);
       document.addEventListener('pointercancel', handlePointerCancel, true);
       // 하위 요소 클릭 처리 전 실행
       sheet.addEventListener('click', handleClick, true);
       sheet.addEventListener('keydown', handleKeyDown);
       sheet.addEventListener('selectstart', preventMouseDefault);
       sheet.addEventListener('dragstart', preventMouseDefault);

       return () => {
         endScrollRef.current = null;
         sheet.removeEventListener('pointerdown', handlePointerDown);
         document.removeEventListener('pointermove', handlePointerMove, true);
         document.removeEventListener('pointerup', handlePointerUp, true);
         document.removeEventListener('pointercancel', handlePointerCancel, true);
         sheet.removeEventListener('click', handleClick, true);
         sheet.removeEventListener('keydown', handleKeyDown);
         sheet.removeEventListener('selectstart', preventMouseDefault);
         sheet.removeEventListener('dragstart', preventMouseDefault);
       };
     }, [sheetRef, scrollRef, ignoreRef]);

     // 끄는 중에 목록 스크롤이 막히면 목록 스크롤 끌기만 종료
     useEffect(() => {
       if (isScrollLocked) endScrollRef.current?.();
     }, [isScrollLocked]);

     return { ...state, toggleHeight, isMinSheet };
   }
   ```

  </details>

  - `usePanelDrag` 용도: PC 패널을 여닫기 버튼으로 끌어서 접고 펼침, 놓을 때 끌기 시작 위치에서 패널 너비의 1/10 이상 이동했으면 반대 상태로 변경, 여닫기 버튼이 화면에 출력되지 않으면 실행 안 함
  - 사용법: 패널과 여닫기 버튼의 ref, 닫힘 여부와 변경 함수를 전달하고 offset이 null이 아니면 패널 위치에 적용
  - 옵션: panelRef는 이동하는 패널, handleRef는 끌기 시작 버튼, isClosed는 현재 닫힘 여부, onClosedChange는 놓은 뒤 바뀐 닫힘 여부로 실행
  - 반환 값: offset은 끄는 중의 패널 위치 px, 끌기 중이 아니면 null

  ```tsx
  import { usePanelDrag } from '@/hooks/usePanelDrag';

  const { offset } = usePanelDrag({
    panelRef: rootRef,
    handleRef: toggleRef,
    isClosed,
    onClosedChange: setIsClosed,
  });
  ```

  <details>
  <summary>8.14.7. <code>src/hooks/usePanelDrag.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/usePanelDrag.ts

   import { useEffect, useEffectEvent, useState, type RefObject } from 'react';

   // 끌기 판정 이동 거리 px
   const DRAG_THRESHOLD = 5;
   // 상태 변경 이동 거리, 패널 너비 대비 비율
   const CHANGE_RATIO = 0.1;

   interface PanelDragOptions {
     // 이동하는 패널
     panelRef: RefObject<HTMLElement | null>;
     // 끌기 시작 버튼
     handleRef: RefObject<HTMLElement | null>;
     // 현재 닫힘 여부
     isClosed: boolean;
     onClosedChange: (isClosed: boolean) => void;
   }

   export function usePanelDrag({
     panelRef,
     handleRef,
     isClosed,
     onClosedChange,
   }: PanelDragOptions) {
     // 끄는 중의 패널 위치 px, 끌기 중이 아니면 null
     const [offset, setOffset] = useState<number | null>(null);

     // 패널 너비의 1/10 이상 이동 시 반대 상태, 미만이면 원래 상태
     const changeClosed = useEffectEvent((distance: number, width: number) => {
       const threshold = width * CHANGE_RATIO;
       const isChanged = isClosed
         ? distance >= threshold
         : distance <= threshold * -1;

       setOffset(null);

       if (isChanged) onClosedChange(!isClosed);
     });

     useEffect(() => {
       const panel = panelRef.current;
       const handle = handleRef.current;

       if (!panel || !handle) return;

       // 누른 포인터, 없으면 null
       let pointerId: number | null = null;
       let startX = 0;
       let startY = 0;
       // 끌기 판정 전은 null
       let startLeft: number | null = null;
       let width = 0;
       let lastLeft = 0;
       let isClickBlocked = false;

       const finish = () => {
         pointerId = null;
         startLeft = null;
       };

       // 놓은 위치로 상태 변경
       const release = () => {
         if (startLeft !== null) changeClosed(lastLeft - startLeft, width);

         finish();
       };

       // 원래 상태로 복귀
       const cancel = () => {
         if (startLeft !== null) setOffset(null);

         finish();
       };

       const handlePointerDown = (event: PointerEvent) => {
         // 포인터 종류 구분 없이 클릭 무시 해제
         isClickBlocked = false;

         if (!event.isPrimary || event.button !== 0) return;

         pointerId = event.pointerId;
         startX = event.clientX;
         startY = event.clientY;
         startLeft = null;
       };

       const handlePointerMove = (event: PointerEvent) => {
         if (event.pointerId !== pointerId) return;

         // 화면 밖에서 버튼을 놓은 경우
         if (event.buttons === 0) {
           release();
           return;
         }

         const distanceX = event.clientX - startX;
         const distanceY = event.clientY - startY;

         if (startLeft === null) {
           if (Math.hypot(distanceX, distanceY) < DRAG_THRESHOLD) return;

           // 세로 이동은 끌기 처리 종료
           if (Math.abs(distanceX) <= Math.abs(distanceY)) {
             finish();
             return;
           }

           isClickBlocked = true;
           width = panel.offsetWidth;
           startLeft = panel.offsetLeft;
           handle.setPointerCapture(event.pointerId);
         }

         // 패널 너비만큼 왼쪽부터 0까지
         lastLeft = Math.min(Math.max(startLeft + distanceX, width * -1), 0);
         setOffset(lastLeft);
       };

       const handlePointerUp = (event: PointerEvent) => {
         if (event.pointerId === pointerId) release();
       };

       const handlePointerCancel = (event: PointerEvent) => {
         if (event.pointerId === pointerId) cancel();
       };

       // 끌기 후 클릭 1회 무시
       const handleClick = (event: MouseEvent) => {
         if (!isClickBlocked) return;

         isClickBlocked = false;
         event.preventDefault();
         event.stopPropagation();
       };

       // 키 입력 시 클릭 무시 해제
       const handleKeyDown = () => {
         isClickBlocked = false;
       };

       handle.addEventListener('pointerdown', handlePointerDown);
       // 버튼 밖으로 빠르게 벗어난 이동 포함
       document.addEventListener('pointermove', handlePointerMove);
       document.addEventListener('pointerup', handlePointerUp);
       document.addEventListener('pointercancel', handlePointerCancel);
       // 버튼 클릭 처리 전 실행
       handle.addEventListener('click', handleClick, true);
       handle.addEventListener('keydown', handleKeyDown);

       return () => {
         handle.removeEventListener('pointerdown', handlePointerDown);
         document.removeEventListener('pointermove', handlePointerMove);
         document.removeEventListener('pointerup', handlePointerUp);
         document.removeEventListener('pointercancel', handlePointerCancel);
         handle.removeEventListener('click', handleClick, true);
         handle.removeEventListener('keydown', handleKeyDown);
       };
     }, [panelRef, handleRef]);

     return { offset };
   }
   ```

  </details>

  - `useScrollFit` 용도: 스크롤 영역의 내용이 영역 안에 모두 들어가는지 확인, 스크롤 영역과 Skeleton 내용 요소의 크기 변경과 교체 시 다시 측정
  - 사용법: 스크롤 영역 ref와 스크롤 영역을 다시 생성하는 값을 전달하고 반환 값으로 스크롤 막힘 클래스 출력
  - 옵션: scrollRef는 첫 자식이 Skeleton 최상위인 스크롤 영역, key는 바뀌면 스크롤 영역을 다시 찾아 측정하는 값
  - 반환 값: scrollHeight가 clientHeight보다 크지 않으면 true

  ```tsx
  import { useScrollFit } from '@/hooks/useScrollFit';

  const isFit = useScrollFit(scrollRef, target);
  ```

  <details>
  <summary>8.14.8. <code>src/hooks/useScrollFit.ts</code> 소스 보기</summary>

   ```ts
   // src/hooks/useScrollFit.ts

   import { useEffect, useState, type RefObject } from 'react';

   export function useScrollFit(
     // 스크롤 영역
     scrollRef: RefObject<HTMLElement | null>,
     // 재측정 의존성 값
     key?: unknown,
   ) {
     // 콘텐츠 전체 표시 여부
     const [isFit, setIsFit] = useState(false);

     useEffect(() => {
       const scroll = scrollRef.current;
       // Skeleton 루트 요소
       const content = scroll?.firstElementChild;

       if (!scroll || !content) return;

       const resizeObserver = new ResizeObserver(() => {
         setIsFit(scroll.scrollHeight <= scroll.clientHeight);
       });
       // 콘텐츠 변경 시 크기 재측정
       const observe = () => {
         resizeObserver.disconnect();
         resizeObserver.observe(scroll);
         [...content.children].forEach((child) => resizeObserver.observe(child));
       };
       const mutationObserver = new MutationObserver(observe);

       observe();
       mutationObserver.observe(content, { childList: true });

       return () => {
         mutationObserver.disconnect();
         resizeObserver.disconnect();
       };
     }, [scrollRef, key]);

     return isFit;
   }
   ```

  </details>

</details>

<details>
<summary><b>8.15. Storybook</b></summary>

  ### 8.15.1. 설치

  ```
  pnpm create storybook@latest --type nextjs --builder vite --features a11y --no-dev
  ```

  - 프레임워크: `@storybook/nextjs-vite`
  - `--features`: 설치할 기능 선택

  | 기능 | 내용 | 설치 |
  |------|------|------|
  | `a11y` | 접근성 검사 | 설치 |
  | `docs` | 컴포넌트별 설명 페이지 자동 생성 | 미설치 |
  | `test` | Vitest 기반 스토리 테스트 | 미설치 |
  | `onboarding` | 첫 실행 사용 안내 | 미설치 |
  | `ai` | AI 도구 연동 설정 | 미설치 |

  - esbuild 빌드 스크립트: 설치 과정에서 `pnpm-workspace.yaml`의 `allowBuilds`에 자동 등록
  - 설치 후 정리: 예제 스토리 `src/stories/` 삭제, `eslint-plugin-storybook` 제거
  - `eslint.config.mjs`: 설치 시 추가된 `eslint-plugin-storybook` 설정 삭제
  - `.storybook/preview.tsx` 삭제, [`preview.ts`](#storybook-preview) 생성
  - 정리 사유: 예제 스토리와 ESLint 플러그인은 설치 옵션으로 끌 수 없음

  ### 8.15.2. 패키지 추가

  ```
  pnpm exec storybook add storybook-addon-pseudo-states
  pnpm add -D vite@^8.4.5 vite-plugin-svgr @svgr/plugin-svgo
  ```

  - `storybook-addon-pseudo-states`: hover, focus 상태 확인
  - `vite`: `latest` 대신 `^8.4.5`로 버전 고정
  - `vite-plugin-svgr`: svg를 React 컴포넌트로 변환
  - `@svgr/plugin-svgo`: 아이콘 svg 최적화

  ### 8.15.3. 설정

  ```jsonc
  // tsconfig.json
  "paths": {
    "@/*": ["./src/*"],
    "@sb-config/*": ["./.storybook/*"]
  }
  ```

  | 별칭 | 실제 위치 |
  |------|------|
  | `@/` | `src/` |
  | `@sb-config/` | `.storybook/` |

  - `tsconfig.json`: `paths`에 `@sb-config/*` 직접 추가
  - `.storybook/main.ts`: `resolve.tsconfigPaths: true`로 Storybook에 별칭 적용
  - 사용: 스토리에서 `import preview from '@sb-config/preview';`
  - 설정 변경 후 `pnpm storybook` 재실행

  <details>
  <summary>8.15.3.1. <code>.storybook/main.ts</code> 소스 보기</summary>

   ```ts
   // .storybook/main.ts

   import { defineMain } from '@storybook/nextjs-vite/node';
   import { mergeConfig } from 'vite';
   import svgr from 'vite-plugin-svgr';

   // 아이콘, 로고 초기화, 크기는 CSS로 제어
   function svgrPlugin(include: string, currentColor: boolean) {
     return svgr({
       include,
       svgrOptions: {
         plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
         dimensions: false,
         svgoConfig: {
           plugins: [
             {
               name: 'preset-default',
               params: {
                 overrides: {
                   // 크기 조절 시 잘림 방지
                   removeViewBox: false,
                   convertColors: currentColor ? { currentColor: true } : false,
                   // 파일 간 id 충돌 방지
                   cleanupIds: false,
                 },
               },
             },
             // svg 태그의 class, style 제거
             { name: 'removeAttrs', params: { attrs: 'svg:(class|style)' } },
           ],
         },
       },
     });
   }

   export default defineMain({
     stories: ['../src/**/*.stories.tsx'],
     addons: ['storybook-addon-pseudo-states', '@storybook/addon-a11y'],
     // 사이드바 분류 순서
     storySorts: [
       {
         order: [
           'Foundation',
           'Components',
           [
             'BoxButton',
             'TextButton',
             'TileButton',
             'CircleButton',
             'CapsuleButton',
             'MoreButton',
             'Select',
             'Tab',
             'FilterChip',
             'UpdateInfo',
             'PageTitle',
             'Empty',
             'Alert',
             '*',
           ],
           'Pages',
         ],
       },
     ],
     framework: {
       name: '@storybook/nextjs-vite',
       // icon, logo, motion 폴더 svg는 이미지 처리에서 제외, svgr로 변환
       // 11.1.0 버그로 문서의 exclude 대신 excludeFiles 사용
       options: {
         image: { excludeFiles: ['**/images/{icon,logo,motion}/*.svg'] },
       },
     },
     viteFinal(config) {
       return mergeConfig(config, {
         // tsconfig.json @/ 경로
         resolve: { tsconfigPaths: true },
         // next.config.ts sassOptions와 동일한 @use 경로 기준
         css: { preprocessorOptions: { scss: { loadPaths: ['src/styles'] } } },
         // next.config.ts turbopack.rules와 동일한 폴더별 svg 변환
         plugins: [
           // 아이콘, 색은 CSS로 제어
           svgrPlugin('**/images/icon/*.svg', true),
           // 로고, 원래 색 유지
           svgrPlugin('**/images/logo/*.svg', false),
           // 모션 svg, 초기화 제외
           svgr({ include: '**/images/motion/*.svg' }),
         ],
       });
     },
   });
   ```

   - SVG, Sass 경로: `next.config.ts` 값이 적용되지 않아 같은 값 작성, 변경 시 함께 수정
   - `resolve.tsconfigPaths`: Storybook에서 경로 별칭 `@/`, `@sb-config/` 사용

  </details>

  <a id="storybook-preview"></a>
  <details>
  <summary>8.15.3.2. <code>.storybook/preview.ts</code> 소스 보기</summary>

   ```ts
   // .storybook/preview.ts

   import addonA11y from '@storybook/addon-a11y';
   import { definePreview } from '@storybook/nextjs-vite';
   import storybookAddonPseudoStates from 'storybook-addon-pseudo-states';
   import { aggro, pretendard } from '../src/app/fonts';
   import '../src/styles/global.scss';

   export default definePreview({
     addons: [storybookAddonPseudoStates(), addonA11y()],
     parameters: {
       // next/navigation App Router 기준
       nextjs: { appDirectory: true },
       controls: {
         matchers: {
           color: /(background|color)$/i,
           date: /Date$/i,
         },
       },
     },
     // layout.tsx html 폰트 변수 클래스
     beforeAll() {
       document.documentElement.classList.add(pretendard.variable, aggro.variable);
     },
   });
   ```

   - 전역 스타일, 폰트: `global.scss`, `fonts.ts` import 후 폰트 변수 클래스를 `<html>`에 추가
   - `../src/` 상대 경로: `.storybook/` 폴더 파일에서는 `@/` 사용 불가

  </details>

  <details>
  <summary>8.15.3.3. <code>.storybook/manager.ts</code> 소스 보기</summary>

   ```ts
   // .storybook/manager.ts

   import { addons } from 'storybook/manager-api';

   addons.setConfig({
     layoutCustomisations: {
       // Foundation 스토리 패널 숨김
       showPanel: (state, defaultValue) =>
         state.storyId?.startsWith('foundation-') ? false : defaultValue,
     },
   });
   ```

   - 패널: Foundation 스토리는 컨트롤 입력이 없어 하단 패널 숨김
   - 적용: `manager.ts` 수정 후 `pnpm storybook` 재실행
   - 다른 스토리 숨김: 숨길 스토리 id 앞부분을 `HIDE_PANEL` 배열에 추가
   - 스토리 id: `title`을 소문자로 바꾸고 `/`를 `-`로 연결한 값, `Components/Button`은 `components-button`

   ```ts
   // .storybook/manager.ts

   import { addons } from 'storybook/manager-api';

   // 패널 숨김 스토리 id 앞부분
   const HIDE_PANEL = ['foundation-', 'components-button--'];

   addons.setConfig({
     layoutCustomisations: {
       showPanel: (state, defaultValue) =>
         HIDE_PANEL.some((id) => state.storyId?.startsWith(id))
           ? false
           : defaultValue,
     },
   });
   ```

  </details>

  ### 8.15.4. 스토리 작성

  - 위치: 컴포넌트 파일 옆 `[컴포넌트명].stories.tsx`
  - Foundation 위치: 컴포넌트가 없어 `src/stories/foundation/`에 작성
  - 사이드바 분류: `Foundation`, `Components`, `Pages`
  - boolean 옵션은 모두 `meta.args` 기본값 `false`
  - 기본값: 선택형 옵션과 boolean은 컴포넌트 기본값과 같은 값을 `meta.args`에 지정, 입력형 문자열은 제외
  - layout: Components는 centered, Pages는 fullscreen, Foundation은 기본값 padded
  - Controls로 바꿀 수 있는 옵션, boolean 값만 다른 스토리 작성 금지, 예: size, disabled, 기본 스토리 Controls에서 확인
  - 상태 스토리는 Controls로 바꿀 수 없는 pseudo 상태만 작성, hover, active, focus-visible
  - decorator가 필요한 확인용 스토리는 유지, 예: 말줄임 너비 제한
  - 기본 스토리 이름: Default
  - 버튼 스토리: Controls에 as, href 추가

    <details>
    <summary>8.15.4.1. 기본 컴포넌트 예시 보기</summary>

      1. 컴포넌트 작성

      ```tsx
      // src/components/button/Button.tsx

      import type { MouseEventHandler, ReactNode } from 'react';

      interface ButtonProps {
        disabled?: boolean;
        onClick?: MouseEventHandler<HTMLButtonElement>;
        children: ReactNode;
      }

      export default function Button({
        disabled = false,
        onClick,
        children,
      }: ButtonProps) {
        return (
          <button type="button" disabled={disabled} onClick={onClick}>
            {children}
          </button>
        );
      }
      ```

      2. 스토리 작성

      ```tsx
      // src/components/button/Button.stories.tsx

      import { fn } from 'storybook/test';
      import preview from '@sb-config/preview';
      import Button from './Button';

      const meta = preview.meta({
        title: 'Components/Button',
        component: Button,
        // onClick: 클릭 기록을 Actions 패널에 표시
        args: { disabled: false, children: '주소 검색', onClick: fn() },
        argTypes: { children: { control: 'text' } },
      });

      // 기본, 클릭 확인
      export const Default = meta.story();

      // 마우스 오버
      export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

      // 누르는 중
      export const Active = meta.story({ parameters: { pseudo: { active: true } } });

      // 키보드 포커스
      export const FocusVisible = meta.story({
        parameters: { pseudo: { focusVisible: true } },
      });
      ```

      3. `pnpm storybook` 실행 후 사이드바 `Components/Button`에서 확인

      - `pseudo`: `storybook-addon-pseudo-states` 기능, 마우스를 올리지 않아도 hover, active, focus 상태 고정
      - 상태별 모양: `:hover`, `:active`, `:focus-visible` 스타일을 컴포넌트 `.module.scss`에 작성해야 표시
      - 클릭 확인: `Default`에서 버튼 클릭 후 하단 `Actions` 패널에서 기록 확인
      - 설명용 최소 코드, 실제 버튼은 `src/components/button/` 참고

    </details>

</details>

---

## 9. 화면 목록

<details>
<summary>9.1. 화면 21개 보기</summary>

  ### 9.1.1. 주유소
  - [ ] 기본
  - [ ] 로딩
  - [ ] 선택
  - [ ] 브랜드 선택
  - [ ] 빈 화면
  - [ ] 오류
  - [ ] 목록 펼침
  - [ ] 반경 선택
  - [ ] 검색 후
  - [ ] 지도 이동 후

  ### 9.1.2. 전기
  - [ ] 기본
  - [ ] 충전 타입 선택
  - [ ] 빈 화면

  ### 9.1.3. 위치 권한
  - [ ] 안내
  - [ ] 권한 없음

  ### 9.1.4. 위치 검색
  - [ ] 기본
  - [ ] 지하철역
  - [ ] 건물
  - [ ] 주소
  - [ ] 더보기
  - [ ] 결과 없음

  PC: 같은 스토리를 PC 화면 너비로 확인

</details>

---

## 10. 동작 명세

<details>
<summary>10.1. 동작 명세 보기</summary>

  ### 10.1.1. 위치 값
  - 최초 진입 시 동일한 GPS 값, 기준 값 2개 관리
  - 내 위치 버튼 선택 시 기준 값을 GPS 값으로 재설정

  ### 10.1.2. 거리, 타이틀
  - 거리 기준: GPS 위치
  - 반경: 1, 2, 3km 중 기본 3km
  - 타이틀: 기본 "내 주변 3km", 기준 위치 변경 시 "이 주변 3km"

  ### 10.1.3. 목록 갱신
  - 검색 위치 선택, 새로고침 버튼 선택 시 갱신
  - 1시간 단위 자동 갱신
  - 지도 이동 후 주소는 정지 시 자동 변경
  - 지도 이동 후 목록은 "이 위치에서 다시 찾기" 선택 시 갱신

  ### 10.1.4. 필터
  - 주유소: 브랜드
  - 전기: DC콤보, NACS, AC완속, 차데모 충전 타입

  ### 10.1.5. 위치 검색
  - 카카오 키워드, 주소 검색
  - 가까운 순 정렬
  - 도로명, 지번 주소 함께 표시
  - 더보기 선택 시 15개 단위 추가
  - 마지막 페이지에서 더보기 버튼 숨김

  ### 10.1.6. 지도 말풍선
  - 겹침 여부와 관계없이 전체 표시
  - 선택한 말풍선 최상단 표시

  ### 10.1.7. 길찾기
  - 카카오맵 링크 연결
  - 출발지 GPS 위치, 도착지 선택 주유소

  ### 10.1.8. 위치 권한
  - 차단 상태 최초 진입 시 안내 팝업
  - 팝업 닫은 뒤 안내 문구, 주소 검색 버튼 표시

</details>

---

## 11. 코딩 컨벤션

### 11.1. CSS 변수 이름
- 형식: --컴포넌트-상태-대상-속성, 최대 4단어
- 컴포넌트: 컴포넌트 이름을 소문자로 붙여 한 단어
- 상태: hover, active, disabled, selected 등, 없으면 생략
- 대상: text, icon, bg, border 등, 컴포넌트 자체면 생략
- 속성: color, size, gap, radius 등
- 선언 위치: 컴포넌트 최상위
- 커스텀: 추가 클래스에서 변수 값만 변경

| 컴포넌트 | 첫 칸 | 컴포넌트 | 첫 칸 |
|---|---|---|---|
| BoxButton | button | PageTitle | pagetitle |
| TextButton | button | UpdateInfo | updateinfo |
| CircleButton | button | StationItem | stationitem |
| TileButton | button | Skeleton | skeleton |
| CapsuleButton | button | Empty | empty |
| MoreButton | button | Alert | alert |
| Tab | tab | ListPanel | listpanel |
| FilterChip | filterchip | Search | search |
| Select | select | Map | map |

| 종류 | 예시 |
|---|---|
| 크기 | --button-height, --empty-icon-size |
| 간격 | --button-padding-right, --empty-icon-margin |
| 색 | --button-text-color, --button-border-color |
| 상태 색 | --button-hover-border-color, --button-disabled-text-color |
| 동작 | --select-arrow-rotate, --select-list-visibility |

### 11.2. 옵션·상태 표시
| 구분 | 방식 | 예 |
|---|---|---|
| 옵션, props로 정해지는 값 | data 속성 | data-variant="secondary", data-size="s", data-type="error", data-bordered, data-no-shrink |
| 동작으로 바뀌는 상태 | is- 클래스 | is-playing, is-opened, is-selected, is-active |
| 비활성 | button은 disabled 속성, a는 aria-disabled 속성 | disabled, aria-disabled="true" |
| 바깥에서 하는 커스텀 | className | 사용하는 곳의 추가 클래스, 최상위에만 전달 |

- data 속성은 기본값이 아닐 때만 출력, boolean은 true일 때만 출력
- 셀렉터: 컴포넌트 클래스 하나 + data 속성, 상태 클래스는 대상 클래스와 결합, 예: .box-button[data-size='s'], .icon.is-playing

### 11.3. CSS layer
| layer | 순서 | 대상 |
|---|---|---|
| reset | 1 | global.scss의 리셋과 전역 기본 스타일 |
| ui | 2 | 다른 컴포넌트가 가져다 쓰는 작은 컴포넌트: 버튼, SvgIcon, Tab, FilterChip, Select, UpdateInfo, Skeleton |
| components | 3 | ui를 조합하는 컴포넌트: Alert, Empty, ListPanel, PageTitle, Search, StationItem |
| layer 밖 | 최우선 | 화면 스타일, 스토리 전용 클래스 |

- 순서 선언: @layer reset, ui, components;는 global.scss 맨 위에 한 번만 작성
- @font-face: layer 밖에 유지
- 컴포넌트 .module.scss: @use, map, 변수는 layer 밖, 스타일 규칙은 대상에 맞는 @layer ui { } 또는 @layer components { } 안에 작성
- 조합 컴포넌트에서 ui 컴포넌트를 커스텀하는 클래스: @layer components { } 안에 작성
- 스토리 전용 .module.scss: layer 밖에 작성

### 11.4. 로딩 표시
1. 막대가 필요한 자리에 전역 클래스 skeleton 추가

| 자리 | 작성 |
|---|---|
| 글자 | 글자 스타일 클래스 + skeleton |
| 버튼, 이미지 | skeleton + data-shape="box" |

```tsx
<span className={`${styles.name} skeleton`} />
<TileButton as="a" data-shape="box" className="skeleton">길찾기</TileButton>
```

2. 목록을 Skeleton으로 한 번 감싸기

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

| 이름 | 내용 |
|---|---|
| loading | 데이터를 불러오는 중이면 true |
| fallback | 데이터 도착 전에 표시할 스켈레톤 |
| children | 데이터 도착 후 표시할 내용 |

- fallback의 태그와 클래스는 children과 같게 작성
- StationItem은 loading만 전달하면 1번이 적용된 카드 출력

---

## 12. 커밋 컨벤션

- 형식: [Conventional Commits](https://www.conventionalcommits.org/ko/v1.0.0/) 기준 `타입: 제목`

| 타입 | 용도 | 예시 |
|------|------|------|
| `feat` | 새 기능 | `feat: 주유소 목록 카드 추가` |
| `fix` | 버그 수정 | `fix: 말풍선 겹침 수정` |
| `docs` | 문서 | `docs: SCSS 설정 방법 추가` |
| `style` | 동작 변화 없는 코드 포맷 | `style: SCSS 속성 정렬` |
| `refactor` | 기능 변화 없는 리팩터링 | `refactor: 거리 계산 함수 분리` |
| `chore` | 패키지, 설정 | `chore: sass 설치` |

---

## 13. 배포

- 작성 예정

---

## 14. 검수 기기

- 작성 예정

---

## 15. 트러블슈팅

### 15.1. pnpm 빌드 스크립트 차단
- 문제: 패키지 설치 시 `Ignored build scripts` 경고, pnpm이 패키지의 설치 스크립트 실행을 기본 차단
- 해결: `pnpm approve-builds` 실행 후 필요한 패키지만 선택해 허용, 결과는 `pnpm-workspace.yaml`에 자동 저장

### 15.2. Sass 값 tsx 전달
- 문제: Next.js 16 기본 번들러 Turbopack에서 CSS Modules의 `:export` 미지원
- 해결: `guide.scss`에서 Sass 맵을 CSS 변수로 출력, tsx에서 `getComputedStyle`로 조회

### 15.3. Foundation 컬러 값 표기
- 문제: 프로덕션 빌드의 CSS 압축으로 컬러 값이 `_color.scss`와 다르게 표시, `rgba(0, 0, 0, 0.4)` → `#0006`
- 해결: `guide.scss`에서 값을 `'#{$value}'` 문자열로 출력해 압축 제외, `useGuideTokens.ts`에서 `slice(1, -1)`로 따옴표 제거

### 15.4. Storybook svg 변환
- 문제: `@storybook/nextjs-vite` 11.1.0에서 `image.exclude` 옵션 미적용으로 아이콘 svg가 `next/image`로 처리
- 해결: `main.ts`에서 플러그인 내부 옵션명 `excludeFiles` 사용

---

## 16. 확인 필요

- [ ] 휘발유, 경유 등 유종 선택
- [ ] 위치 권한이 없을 때 거리 기준, 길찾기 출발지
- [ ] 오피넷 반경 검색 응답에 주소 포함 여부
- [ ] GS칼텍스 로고 이미지
