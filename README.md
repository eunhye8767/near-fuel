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
9. [동작 명세](#9-동작-명세)
10. [코딩 컨벤션](#10-코딩-컨벤션)
11. [커밋 컨벤션](#11-커밋-컨벤션)
12. [배포](#12-배포)
13. [검수 기기](#13-검수-기기)
14. [트러블슈팅](#14-트러블슈팅)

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
<summary><b>2.1. 준비</b></summary>

  - [x] 시안 확정
  - [x] 개발 환경 확정
  - [x] 카카오, 오피넷, 공공데이터포털 API 키 발급
  - [x] 카카오 JavaScript SDK 도메인에 localhost 등록

</details>

<details>
<summary><b>2.2. 세팅</b></summary>

  - [x] Next.js 프로젝트 생성
  - [x] GitHub 저장소 연결
  - [x] `.env.local` 환경 변수 등록
  - [x] SCSS 설치, `styles/` 폴더 구성
  - [x] Pretendard, 어그로 폰트 설정
  - [x] Stylelint, Prettier, VS Code 설정
  - [x] SVG 컴포넌트 설정

</details>

<details>
<summary><b>2.3. 화면</b></summary>

  - [ ] Mock 데이터 기반 컴포넌트 마크업
  - [ ] 로딩, 빈 화면, 위치 권한, 검색 결과 없음 상태 화면
  - [ ] PC 화면
  - [ ] 시안 대비 확인

</details>

<details>
<summary><b>2.4. 기능</b></summary>

  - [x] 오피넷 데이터 연결
  - [x] 환경공단 데이터 연결
  - [x] 카카오맵, 말풍선, 이 위치에서 다시 찾기
  - [x] 위치 검색, 더보기

</details>

<details>
<summary><b>2.5. 마무리</b></summary>

  - [ ] Vercel 배포
  - [ ] 카카오에 배포 주소 등록
  - [x] SEO 설정, 공유 이미지, sitemap, robots, 대표 주소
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
<summary><b>5.1. 폴더 구조 보기</b></summary>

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
  ├── docs/                     시안, 작업 지시문
  └── src/
      ├── app/                  페이지, 레이아웃, 외부 API 호출
      ├── components/           화면 컴포넌트, tsx, module.scss
      ├── hooks/                공통, 위치, 지도 훅
      ├── lib/                  API 호출 함수, 좌표 변환
      ├── types/                카카오맵 타입, API 응답 타입
      ├── styles/               SCSS 전체
      ├── stories/              Storybook 전용 스토리
      └── assets/               폰트, 아이콘
  ```

</details>

---

## 6. 외부 API

| API | 용도 | 비고 |
|------|------|------|
| 카카오맵 | 지도, 장소 검색, 주소 변환 | 좌표계 WGS84 |
| 오피넷 | 주유소 가격 | 좌표계 KATEC, WGS84 변환 필요 |
| 한국환경공단 | 전기 충전소 | 공공데이터포털에서 키 발급 |

<details>
<summary><b>6.1. 오피넷 요청, 응답</b></summary>

  - 요청 주소: https://www.opinet.co.kr/api/aroundAll.do
  - 출처: 오피넷 반경 내 주유소 오픈 API, https://www.opinet.co.kr/user/custapi/openApiInfoDtl.do?apiId=3
  - 호출 제한: 하루 300회

  | 요청 값 | 값 | 내용 |
  |---|---|---|
  | code | `OPINET_API_KEY` | 인증 키, 공식 문서의 이름은 certkey, 발급받은 키는 code로 보낼 때만 목록 반환 |
  | out | json | 응답 형식 |
  | x, y | KATEC 좌표 | 기준 위치 |
  | radius | 3000 | 반경, m 단위 |
  | prodcd | B027 | 휘발유 |
  | sort | 1 | 가격순 |

  | 응답 항목 | 내용 |
  |---|---|
  | RESULT.OIL | 주유소 배열, 주유소가 없거나 키가 잘못되면 빈 배열 |
  | UNI_ID | 주유소 코드 |
  | OS_NM | 상호 |
  | POLL_DIV_CD | 상표 코드 |
  | PRICE | 가격, 원 단위 |
  | DISTANCE | 기준 위치부터의 거리, m 단위 |
  | GIS_X_COOR, GIS_Y_COOR | KATEC 좌표 |

  - 좌표 변환: proj4로 KATEC와 WGS84 변환, 아래 값 사용

  ```
  +proj=tmerc +lat_0=38 +lon_0=128 +k=0.9999 +x_0=400000 +y_0=600000 +ellps=bessel +units=m +no_defs
  +towgs84=-115.80,474.99,674.11,1.16,-2.31,-1.63,6.43
  ```

  #### 6.1.1. 상표 코드

  - 출처: 오피넷 주유소 상세정보(ID) 오픈 API 반환값 POLL_DIV_CD, https://www.opinet.co.kr/user/custapi/openApiInfoDtl.do?apiId=1
  - RTO 근거
    - 오픈 API 문서의 상표 코드 목록에는 없음
    - 오피넷 주유소 찾기의 상표 선택 목록에 있음, https://www.opinet.co.kr/searRgSelect.do
    - 실제 응답의 RTO 주유소 8곳을 카카오맵에서 알뜰주유소로 확인

  | 오피넷 코드 | 상표 | 시안 칩 | 로고 필요 |
  |---|---|---|---|
  | SKE | SK에너지 | SK에너지 | 필요 |
  | GSC | GS칼텍스 | GS칼텍스 | 필요 |
  | HDO | 현대오일뱅크 | 현대오일뱅크 | 필요 |
  | SOL | S-OIL | S-OIL | 필요 |
  | RTE | 자영알뜰 | 알뜰 | 필요, 알뜰 로고 하나 |
  | RTX | 고속도로알뜰 | 알뜰 | 위와 같음 |
  | RTO | 알뜰 | 알뜰 | 위와 같음 |
  | NHO | 농협알뜰 | 알뜰 | 위와 같음 |
  | ETC | 자가상표 | 자가상표 | 없음, 주유소 아이콘 |
  | E1G | E1 | 없음 | 미정 |
  | SKG | SK가스 | 없음 | 미정 |

</details>

<details>
<summary><b>6.2. 한국환경공단 요청, 응답</b></summary>

  - 요청 주소: https://apis.data.go.kr/B552584/EvCharger/getChargerInfo
  - 출처: 공공데이터포털 한국환경공단 전기자동차 충전소 정보, https://www.data.go.kr/data/15076352/openapi.do
  - 호출 제한: 하루 1,000회

  | 요청 값 | 값 | 내용 |
  |---|---|---|
  | serviceKey | `EV_API_KEY` | 인증 키 |
  | zscode | 시군구 코드 | 일반구가 있는 시는 시 단위 코드만 사용, 예: 수원시 41110 |
  | numOfRows | 2000 | 한 페이지의 충전기 수, 최소 10, 최대 9999 |
  | pageNo | 1부터 | 페이지 번호 |
  | dataType | JSON | 응답 형식 |

  | 응답 항목 | 내용 |
  |---|---|
  | resultCode | 결과 코드, 정상은 00 |
  | totalCount | 시군구의 전체 충전기 수 |
  | items.item | 충전기 배열, 충전기가 없으면 빈 배열 |
  | statId | 충전소 ID, 충전소 하나에 충전기 여러 대 |
  | statNm | 충전소명 |
  | chgerType | 충전기 타입 코드 |
  | addr | 주소 |
  | lat, lng | WGS84 좌표 |
  | output | 충전 용량, kW 단위 |
  | limitYn | 이용자 제한 여부 |
  | delYn | 삭제 여부 |

  - 이용 제한 제외: limitYn이 Y인 충전기는 목록에서 제외

  #### 6.2.1. 가격 미표시 사유

  - 사유: 한국환경공단 API에서 요금 정보 미제공
  - 대체: 가까운순 정렬, 최대 출력 표시

  #### 6.2.2. 충전기 타입 코드

  - 출처: 공공데이터포털 참고문서 OpenAPI 활용가이드 v1.25의 chgerType, https://www.data.go.kr/data/15076352/openapi.do

  | chgerType | 이름 | 시안 칩 |
  |---|---|---|
  | 01 | DC차데모 | 차데모 |
  | 02 | AC완속 | AC완속 |
  | 03 | DC차데모+AC3상 | 차데모 |
  | 04 | DC콤보 | DC콤보 |
  | 05 | DC차데모+DC콤보 | DC콤보, 차데모 |
  | 06 | DC차데모+AC3상+DC콤보 | DC콤보, 차데모 |
  | 07 | AC3상 | 없음 |
  | 08 | DC콤보(완속) | DC콤보 |
  | 09 | NACS | NACS(테슬라) |
  | 10 | DC콤보+NACS | DC콤보, NACS(테슬라) |
  | 11 | DC콤보2(버스전용) | 없음 |

</details>

---

## 7. 환경 변수

<details>
<summary><b>7.1. 환경 변수 보기</b></summary>

  - 파일: git에서 제외된 `.env.local`

  | 이름 | 용도 | 공개 범위 |
  |------|------|------|
  | `NEXT_PUBLIC_KAKAO_MAP_KEY` | 카카오 JavaScript 키, 지도 표시 | 브라우저, 등록 도메인만 허용 |
  | `KAKAO_REST_KEY` | 카카오 REST API 키, 위치 검색 | 서버 |
  | `OPINET_API_KEY` | 오피넷, 주유소 가격 | 서버 |
  | `EV_API_KEY` | 한국환경공단, 전기 충전소, Decoding 키 사용 | 서버 |
  | `RESEND_API_KEY` | Resend API 키, 제안 메일 전송, 사용량 조회, Full access 권한 | 서버 |
  | `CONTACT_TO_EMAIL` | 제안 메일을 받는 이메일 주소 | 서버 |

  ```
  # .env.local
  NEXT_PUBLIC_KAKAO_MAP_KEY=카카오 JavaScript 키
  KAKAO_REST_KEY=카카오 REST API 키
  OPINET_API_KEY=오피넷 API 키
  EV_API_KEY=한국환경공단 API Decoding 키
  RESEND_API_KEY=Resend API 키
  CONTACT_TO_EMAIL=받는 이메일 주소
  ```

</details>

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
  import { SASS_OPTIONS } from './sass.config.ts';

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
    // SCSS @use 경로 기준, breakpoint 전달
    sassOptions: SASS_OPTIONS,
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
  import QueryProvider from '@/components/QueryProvider';
  import ViewportHeight from '@/components/ViewportHeight';
  import site from '@/data/site.json';
  import { aggro, pretendard, sCoreDream, tvnEnjoystories } from './fonts';
  import '@/styles/global.scss';

  export const metadata: Metadata = {
    metadataBase: new URL(site.url),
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
      <html
        lang="ko"
        className={`${pretendard.variable} ${aggro.variable} ${sCoreDream.variable} ${tvnEnjoystories.variable}`}
      >
        <body>
          <ViewportHeight />
          <QueryProvider>{children}</QueryProvider>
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
  import { SASS_OPTIONS } from './sass.config.ts';

  // SCSS @use 경로 기준, breakpoint 전달
  sassOptions: SASS_OPTIONS,
  ```

  ```tsx
  // src/app/layout.tsx
  import QueryProvider from '@/components/QueryProvider';
  import ViewportHeight from '@/components/ViewportHeight';
  import '@/styles/global.scss';

  <body>
    <ViewportHeight />
    <QueryProvider>{children}</QueryProvider>
  </body>
  ```

  - 버전: Next.js 16 지원 범위인 1.x 사용
  - 전역 스타일: `layout.tsx`에서 `global.scss` 한 번만 import
  - 컴포넌트 스타일: 컴포넌트별 `.module.scss` 사용
  - 경로 기준: `next.config.ts`의 `sassOptions.loadPaths`에 `src/styles` 등록
  - 화면 높이: `mx.viewport-height` 사용, `100dvh` 미지원 브라우저는 `calc(var(--vh, 1vh) * 100)`, `100vh` 순서로 대체
  - 반응형 크기: `mx.fluid` 사용, 최소와 최대 사이를 화면 너비 360~1024, 높이 240~640 기준 비율로 계산해 작은 값 적용

  | 용도 | 선언 | 사용 |
  |------|------|------|
  | mixin | `@use 'abstracts/mixins' as mx;` | `mx.flex` |
  | 변수 | `@use 'abstracts/variables' as v;` | `v.$변수명` |
  | 함수 | `@use 'abstracts/functions' as fn;` | `fn.rem(16)` |
  | 타이포 | `@use 'base/typography' as typo;` | `typo.body('m')` |
  | 컬러 | `@use 'base/color' as color;` | `color.$변수명` |

  <details>
  <summary>8.8.1. <code>src/components/ViewportHeight.tsx</code> 소스 보기</summary>

   ```tsx
   // src/components/ViewportHeight.tsx

   'use client';

   import { useEffect } from 'react';

   // dvh 미지원 브라우저용 --vh 설정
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

  <details>
  <summary>8.8.2. <code>sass.config.ts</code> 소스 보기</summary>

   ```ts
   // sass.config.ts

   import { BREAKPOINT } from './src/constants/breakpoint.ts';

   // abstracts/variables의 $breakpoint 전달 값
   const BREAKPOINT_MAP = Object.entries(BREAKPOINT)
     .map(([key, value]) => `'${key}': ${value}px`)
     .join(', ');

   // next.config.ts, .storybook/main.ts 공통 Sass 옵션
   export const SASS_OPTIONS = {
     // SCSS @use 경로 기준
     loadPaths: ['src/styles'],
     additionalData: `@use 'abstracts/variables' with ($breakpoint: (${BREAKPOINT_MAP}));`,
   };
   ```

  </details>

  <details>
  <summary>8.8.3. <code>src/constants/breakpoint.ts</code> 소스 보기</summary>

   ```ts
   // src/constants/breakpoint.ts

   // 화면 구분 시작 너비 px
   export const BREAKPOINT = Object.freeze({
     'mobile-min': 360,
     tablet: 768,
     pc: 1024,
   });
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
  | S-Core Dream | 100~900 | `--font-s-core-dream` |
  | tvN 즐거운이야기 | 700 | `--font-tvn-enjoystories` |

  - 기본 폰트: Pretendard 16px, 굵기 400, 줄 높이 1.5, 자간 -0.04em, 색 #1d232b
  - 어그로 적용: `typo.title('m')` 사용
  - Pretendard 파일: [GitHub 릴리스 v1.3.9](https://github.com/orioncactus/pretendard/releases/tag/v1.3.9)의 `Pretendard-1.3.9.zip`에서 `public/static/Pretendard-*.otf` 9개를 `src/assets/fonts/`에 저장
  - 어그로 파일: [산돌구름 SB 어그로](https://www.sandollcloud.com/free-font/16929/SB-AggroOTF)에서 OTF 3종을 받아 `SB_AggroOTF_L.otf`, `SB_AggroOTF_M.otf`, `SB_AggroOTF_B.otf`로 이름 변경 후 `src/assets/fonts/`에 저장
  - S-Core Dream 파일: [산돌구름 에스코어 드림](https://www.sandollcloud.com/free-font/778/S-CoreDream)의 OTF `SCDream1.otf`부터 `SCDream9.otf`까지 9개를 `src/assets/fonts/`에 저장
  - tvN 즐거운이야기 파일: [산돌구름 tvN 즐거운이야기](https://www.sandollcloud.com/free-font/771/tvNEnjoystories)의 OTF 중 `tvNEnjoystories-Bold.otf`를 `src/assets/fonts/`에 저장

  ```tsx
  // src/app/layout.tsx
  import { aggro, pretendard, sCoreDream, tvnEnjoystories } from './fonts';

  <html
    lang="ko"
    className={`${pretendard.variable} ${aggro.variable} ${sCoreDream.variable} ${tvnEnjoystories.variable}`}
  >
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

   export const sCoreDream = localFont({
     src: [
       { path: '../assets/fonts/SCDream1.otf', weight: '100' },
       { path: '../assets/fonts/SCDream2.otf', weight: '200' },
       { path: '../assets/fonts/SCDream3.otf', weight: '300' },
       { path: '../assets/fonts/SCDream4.otf', weight: '400' },
       { path: '../assets/fonts/SCDream5.otf', weight: '500' },
       { path: '../assets/fonts/SCDream6.otf', weight: '600' },
       { path: '../assets/fonts/SCDream7.otf', weight: '700' },
       { path: '../assets/fonts/SCDream8.otf', weight: '800' },
       { path: '../assets/fonts/SCDream9.otf', weight: '900' },
     ],
     variable: '--font-s-core-dream',
     // OS별 글자 높이 통일
     declarations: [
       { prop: 'ascent-override', value: '90%' },
       { prop: 'descent-override', value: '25.1%' },
       { prop: 'line-gap-override', value: '0%' },
     ],
     preload: false,
   });

   export const tvnEnjoystories = localFont({
     src: [{ path: '../assets/fonts/tvNEnjoystories-Bold.otf', weight: '700' }],
     variable: '--font-tvn-enjoystories',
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
   import { SASS_OPTIONS } from './sass.config.ts';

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
     // SCSS @use 경로 기준, breakpoint 전달
     sassOptions: SASS_OPTIONS,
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
     // 예전 작업물 주소 이동
     redirects() {
       return [
         {
           source: '/:folder(pf23|itt|test|pf-bbmarket|work|skills)/:path*',
           destination: 'https://lab.leh87.kr/:folder/:path*',
           permanent: true,
         },
       ];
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
     // flex 축소 방지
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
<summary><b>8.14. Storybook</b></summary>

  ### 8.14.1. 설치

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

  ### 8.14.2. 패키지 추가

  ```
  pnpm exec storybook add storybook-addon-pseudo-states
  pnpm add -D vite@^8.4.5 vite-plugin-svgr @svgr/plugin-svgo
  ```

  - `storybook-addon-pseudo-states`: hover, focus 상태 확인
  - `vite`: `latest` 대신 `^8.4.5`로 버전 고정
  - `vite-plugin-svgr`: svg를 React 컴포넌트로 변환
  - `@svgr/plugin-svgo`: 아이콘 svg 최적화

  ### 8.14.3. 설정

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
  <summary>8.14.3.1. <code>.storybook/main.ts</code> 소스 보기</summary>

   ```ts
   // .storybook/main.ts

   import { defineMain } from '@storybook/nextjs-vite/node';
   import { mergeConfig } from 'vite';
   import svgr from 'vite-plugin-svgr';
   import { SASS_OPTIONS } from '../sass.config.ts';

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
         // next.config.ts sassOptions와 동일한 Sass 옵션
         css: { preprocessorOptions: { scss: SASS_OPTIONS } },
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

   - SVG 변환: `next.config.ts` 값이 적용되지 않아 같은 값 작성, 변경 시 함께 수정
   - Sass 옵션: `next.config.ts`와 `sass.config.ts`를 함께 사용, `sass.config.ts`에서만 수정
   - `resolve.tsconfigPaths`: Storybook에서 경로 별칭 `@/`, `@sb-config/` 사용

  </details>

  <a id="storybook-preview"></a>
  <details>
  <summary>8.14.3.2. <code>.storybook/preview.ts</code> 소스 보기</summary>

   ```ts
   // .storybook/preview.ts

   import addonA11y from '@storybook/addon-a11y';
   import { definePreview } from '@storybook/nextjs-vite';
   import { createElement } from 'react';
   import storybookAddonPseudoStates from 'storybook-addon-pseudo-states';
   import {
     aggro,
     pretendard,
     sCoreDream,
     tvnEnjoystories,
   } from '../src/app/fonts';
   import QueryProvider from '../src/components/QueryProvider';
   import '../src/styles/global.scss';

   export default definePreview({
     addons: [storybookAddonPseudoStates(), addonA11y()],
     // layout.tsx QueryProvider
     decorators: [
       (Story) => createElement(QueryProvider, null, createElement(Story)),
     ],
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
       document.documentElement.classList.add(
         pretendard.variable,
         aggro.variable,
         sCoreDream.variable,
         tvnEnjoystories.variable,
       );
     },
   });
   ```

   - 전역 스타일, 폰트: `global.scss`, `fonts.ts` import 후 폰트 변수 클래스를 `<html>`에 추가
   - `../src/` 상대 경로: `.storybook/` 폴더 파일에서는 `@/` 사용 불가

  </details>

  <details>
  <summary>8.14.3.3. <code>.storybook/manager.ts</code> 소스 보기</summary>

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

  ### 8.14.4. 스토리 작성

  - 위치: 컴포넌트 파일 옆 `[컴포넌트명].stories.tsx`
  - Foundation 위치: 컴포넌트가 없어 `src/stories/foundation/`에 작성
  - 사이드바 분류: `Foundation`, `Components`, `Pages`
  - boolean 옵션은 모두 `meta.args` 기본값 `false`
  - 기본값: 선택형 옵션과 boolean은 컴포넌트 기본값과 같은 값을 `meta.args`에 지정, 입력형 문자열은 제외
  - layout: Components는 centered, Pages는 fullscreen, Foundation은 기본값 padded
  - Controls로 바꿀 수 있는 옵션, boolean 값만 다른 스토리 작성 금지, 예: size, disabled, 기본 스토리 Controls에서 확인
  - 상태 스토리는 Controls로 바꿀 수 없는 pseudo 상태만 작성, hover, active, focus-visible
  - decorator가 필요한 확인용 스토리는 유지, 예: 말줄임 너비 제한
  - 감싸는 마크업: `decorators`에 작성, `render`는 Controls 연동, args 변환, 조합 출력에만 사용
  - 기본 스토리 이름: Default
  - 버튼 스토리: Controls에 as, href 추가

    <details>
    <summary>8.14.4.1. 기본 컴포넌트 예시 보기</summary>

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
        parameters: { layout: 'centered' },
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

    <details>
    <summary>8.14.4.2. 감싸는 마크업 예시 보기</summary>

      ```tsx
      // src/components/main/gnb/Gnb.stories.tsx

      import preview from '@sb-config/preview';
      import Gnb from './Gnb';
      import styles from './Gnb.stories.module.scss';

      const meta = preview.meta({
        title: 'Components/Gnb',
        component: Gnb,
        parameters: { layout: 'centered' },
        decorators: [
          (Story) => (
            <div className={styles.container}>
              <Story />
            </div>
          ),
        ],
      });

      export const Default = meta.story();
      ```

      - 용도: 너비, 배경 등 컴포넌트 바깥 스타일이 필요한 스토리
      - `<Story />`: `component`에 지정한 컴포넌트 출력 위치
      - 스타일: `[컴포넌트명].stories.module.scss`에 작성

    </details>

    <details>
    <summary>8.14.4.3. Controls 연동 예시 보기</summary>

      ```tsx
      // src/components/tab/Tab.stories.tsx

      import type { ComponentProps } from 'react';
      import { useArgs } from 'storybook/preview-api';
      import preview from '@sb-config/preview';
      import Tab from './Tab';
      import styles from './Tab.stories.module.scss';

      // 탭 선택과 Controls의 value 연동, 패널에 선택한 탭 이름 표시
      function TabExample(args: ComponentProps<typeof Tab>) {
        const [, updateArgs] = useArgs<ComponentProps<typeof Tab>>();
        const selected = args.items.find((item) => item.value === args.value);

        return (
          <Tab {...args} onChange={(value) => updateArgs({ value })}>
            {selected?.label}
          </Tab>
        );
      }

      const meta = preview.meta({
        title: 'Components/Tab',
        component: Tab,
        parameters: { layout: 'centered' },
        args: {
          items: [
            { value: 'gas', label: '주유소' },
            { value: 'ev', label: '전기' },
          ],
          value: 'gas',
          'aria-label': '찾을 곳',
          onChange: () => {},
          children: null,
        },
        decorators: [
          (Story) => (
            <div className={styles.container}>
              <Story />
            </div>
          ),
        ],
        render: (args) => TabExample(args),
      });

      export const Default = meta.story();
      ```

      - 용도: 클릭, 선택으로 args 값이 바뀌는 스토리
      - `[컴포넌트명]Example`: 스토리 파일 안에 작성하는 함수, `render`에서 호출
      - `useArgs`: 바뀐 값을 Controls에 반영
      - `<Story />`: `render`가 출력하는 내용의 출력 위치
      - 스토리별 `render`: meta의 `render` 대신 적용, 예: Map의 Panel, Pc
      - 조합 출력: 여러 컴포넌트를 함께 출력할 때 Example에서 Fragment로 작성, 예: Map의 PanelExample

    </details>

</details>

---

## 9. 동작 명세

<details>
<summary><b>9.1. 위치 값</b></summary>

  - 최초 진입 시 동일한 GPS 값, 기준 값 2개 관리
  - 내 위치 버튼 선택 시 기준 값을 GPS 값으로 재설정

</details>

<details>
<summary><b>9.2. 거리, 타이틀</b></summary>

  - 거리 기준: GPS 위치
  - 반경: 1, 2, 3km 중 기본 3km
  - 타이틀: 기본 "내 주변 3km", 기준 위치 변경 시 "이 주변 3km"

</details>

<details>
<summary><b>9.3. 목록 갱신</b></summary>

  - 검색 위치 선택, 새로고침 버튼 선택 시 갱신
  - 주유소, 충전소 목록 조회 시각부터 10분 동안 새로고침 버튼 비활성, 버튼에 남은 시간 표시
  - 1시간 단위 자동 갱신
  - 지도 이동 후 주소 대신 "이 위치에서 다시 찾기" 표시, 선택 시 주소 변경
  - 지도 이동 후 목록은 "이 위치에서 다시 찾기" 선택 시 갱신

</details>

<details>
<summary><b>9.4. 필터</b></summary>

  - 주유소: 브랜드
  - 전기: DC콤보, NACS, AC완속, 차데모 충전 타입

</details>

<details>
<summary><b>9.5. 위치 검색</b></summary>

  - 카카오 키워드, 주소 검색
  - 이름이 일치하는 결과 우선, 내 위치 기준 가까운 순 정렬, 내 위치가 없으면 정확도순
  - 도로명, 지번 주소 함께 표시
  - 더보기 선택 시 15개 단위 추가
  - 마지막 페이지에서 더보기 버튼 숨김

</details>

<details>
<summary><b>9.6. 지도 말풍선</b></summary>

  - 겹침 여부와 관계없이 전체 표시
  - 선택한 말풍선 최상단 표시

</details>

<details>
<summary><b>9.7. 길찾기</b></summary>

  - 카카오맵 링크 연결
  - 출발지 GPS 위치, 도착지 선택 주유소

</details>

<details>
<summary><b>9.8. 위치 권한</b></summary>

  - 권한 차단 상태로 진입 시 안내 팝업
  - 차단 상태에서 현재 위치로 이동, 새로고침 버튼 선택 시 안내 팝업
  - 팝업 닫은 뒤 안내 문구, 주소 검색 버튼 표시

</details>

---

## 10. 코딩 컨벤션

<details>
<summary><b>10.1. 코딩 컨벤션 보기</b></summary>

  - CSS 변수: `--컴포넌트-상태-대상-속성`, 예: `--button-hover-border-color`
  - 옵션: data 속성, 예: `data-size="s"`
  - 상태: `is-` 클래스, 예: `is-selected`
  - CSS layer 순서: reset, ui, components

</details>

---

## 11. 커밋 컨벤션

<details>
<summary><b>11.1. 커밋 컨벤션 보기</b></summary>

  - 형식: [Conventional Commits](https://www.conventionalcommits.org/ko/v1.0.0/) 기준 `타입: 제목`

  | 타입 | 용도 | 예시 |
  |------|------|------|
  | `feat` | 새 기능 | `feat: 주유소 목록 카드 추가` |
  | `fix` | 버그 수정 | `fix: 말풍선 겹침 수정` |
  | `docs` | 문서 | `docs: SCSS 설정 방법 추가` |
  | `style` | 동작 변화 없는 코드 포맷 | `style: SCSS 속성 정렬` |
  | `refactor` | 기능 변화 없는 리팩터링 | `refactor: 거리 계산 함수 분리` |
  | `chore` | 패키지, 설정 | `chore: sass 설치` |

</details>

---

## 12. 배포

- 작성 예정

---

## 13. 검수 기기

- 작성 예정

---

## 14. 트러블슈팅

<details>
<summary><b>14.1. pnpm 빌드 스크립트 차단</b></summary>

  - 문제: 패키지 설치 시 `Ignored build scripts` 경고, pnpm이 패키지의 설치 스크립트 실행을 기본 차단
  - 해결: `pnpm approve-builds` 실행 후 필요한 패키지만 선택해 허용, 결과는 `pnpm-workspace.yaml`에 자동 저장

</details>

<details>
<summary><b>14.2. Sass 값 tsx 전달</b></summary>

  - 문제: Next.js 16 기본 번들러 Turbopack에서 CSS Modules의 `:export` 미지원
  - 해결: `guide.scss`에서 Sass 맵을 CSS 변수로 출력, tsx에서 `getComputedStyle`로 조회

</details>

<details>
<summary><b>14.3. Foundation 컬러 값 표기</b></summary>

  - 문제: 프로덕션 빌드의 CSS 압축으로 컬러 값이 `_color.scss`와 다르게 표시, `rgba(0, 0, 0, 0.4)` → `#0006`
  - 해결: `guide.scss`에서 값을 `'#{$value}'` 문자열로 출력해 압축 제외, `useGuideTokens.ts`에서 `slice(1, -1)`로 따옴표 제거

</details>

<details>
<summary><b>14.4. Storybook svg 변환</b></summary>

  - 문제: `@storybook/nextjs-vite` 11.1.0에서 `image.exclude` 옵션 미적용으로 아이콘 svg가 `next/image`로 처리
  - 해결: `main.ts`에서 플러그인 내부 옵션명 `excludeFiles` 사용

</details>
