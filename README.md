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
<summary>작업 순서 보기</summary>

### 준비
- [x] 시안 확정
- [x] 개발 환경 확정
- [x] 카카오, 오피넷, 공공데이터포털 API 키 발급
- [x] 카카오 JavaScript SDK 도메인에 localhost 등록

### 세팅
- [x] Next.js 프로젝트 생성
- [x] GitHub 저장소 연결
- [x] `.env.local` 환경 변수 등록
- [x] SCSS 설치, `styles/` 폴더 구성
- [x] Pretendard, 어그로 폰트 설정
- [x] Stylelint, Prettier, VS Code 설정
- [x] SVG 컴포넌트 설정

### 화면
- [ ] Mock 데이터 기반 컴포넌트 마크업
- [ ] 로딩, 빈 화면, 위치 권한, 검색 결과 없음 상태 화면
- [ ] PC 화면
- [ ] 시안 대비 확인

### 기능
- [ ] 오피넷, 환경공단 데이터 연결
- [ ] 카카오맵, 말풍선, 주소 자동 변경
- [ ] 위치 검색, 더보기

### 마무리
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
<summary>폴더 구조 보기</summary>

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
    ├── hooks/                공통, 위치, 지도 훅
    ├── lib/                  ← 예정, API 호출 함수, 좌표 변환
    ├── types/                ← 예정, API 응답 타입
    ├── styles/               SCSS 전체
    │   ├── abstracts/        변수, 함수, mixin
    │   ├── base/             color, fonts, typography
    │   ├── components/       ← 예정, 공통 컴포넌트 mixin
    │   └── global.scss       리셋, base 진입점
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

### 오피넷 요청, 응답

- 작성 예정

### 한국환경공단 요청, 응답

- 작성 예정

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
<summary><b>개발 환경</b></summary>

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
<summary><b>Node, pnpm 설치</b></summary>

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
<summary><b>프로젝트 생성</b></summary>

```
pnpm create next-app@16 . --ts --eslint --no-tailwind --app --src-dir --import-alias "@/*" --use-pnpm --yes
```

- `--no-tailwind`: SCSS Modules 사용
- `--src-dir`: 작업 코드를 `src/`로 분리

<details>
<summary><code>tsconfig.json</code> 소스 보기</summary>

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```

</details>

<details>
<summary><code>.gitignore</code> 소스 보기</summary>

```gitignore
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# claude code
/.claude/

# typescript
*.tsbuildinfo
next-env.d.ts

*storybook.log
storybook-static
```

</details>

</details>

<details>
<summary><b>패키지 설치</b></summary>

```
pnpm install              # 전체 의존성 설치
pnpm add <패키지>         # 패키지 추가
pnpm add -D <패키지>      # 개발 의존성 추가
```

<details>
<summary><code>package.json</code> 소스 보기</summary>

```json
{
  "name": "near-fuel",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "lint:css": "stylelint \"src/**/*.scss\"",
    "lint:css:fix": "stylelint \"src/**/*.scss\" --fix",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build"
  },
  "dependencies": {
    "next": "16.5.3",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@storybook/addon-a11y": "^11.1.0",
    "@storybook/nextjs-vite": "^11.1.0",
    "@svgr/plugin-svgo": "^8.1.0",
    "@svgr/webpack": "^8.1.0",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^10",
    "eslint-config-next": "16.5.3",
    "eslint-config-prettier": "^10.2.0",
    "prettier": "^3.10.3",
    "sass": "^1.109.0",
    "storybook": "^11.1.0",
    "storybook-addon-pseudo-states": "^11.1.0",
    "stylelint": "^17.16.0",
    "stylelint-config-recess-order": "^7.10.2",
    "stylelint-config-standard-scss": "^17.0.0",
    "stylelint-order": "^9.0.0",
    "typescript": "^5",
    "vite": "^8.4.5",
    "vite-plugin-svgr": "^5.2.0"
  },
  "packageManager": "pnpm@10.27.0",
  "browserslist": [
    "chrome 111",
    "edge 111",
    "firefox 111",
    "safari 16.4",
    "ios_saf 16.4",
    "samsung 22"
  ]
}
```

</details>

<details>
<summary><code>pnpm-workspace.yaml</code> 소스 보기</summary>

```yaml
ignoredBuiltDependencies:
  - sharp
  - unrs-resolver
allowBuilds:
  esbuild: true
```

</details>

</details>

<details>
<summary><b>명령어</b></summary>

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
<summary><b>브라우저 지원</b></summary>

Next.js 16 공식 최소 버전 기준, `package.json`의 `browserslist`에 적용

| 구분 | 최소 버전 | 비고 |
|------|------|------|
| PC | Chrome 111, Edge 111, Firefox 111, Safari 16.4 | 2023.03 출시, macOS Ventura 13.3 기본 탑재 |
| Android | Chrome 111 | 2023.03 출시, Galaxy S23 이상, 2023.02 Android 13으로 출시 |
| Android | 삼성 인터넷 22 | 2023.07 출시, Galaxy S23 이상, 2023.02 Android 13으로 출시 |
| iOS | Safari 16.4 | 2023.03 출시, iPhone 14 이상, 2022.09 iOS 16으로 출시 |

```jsonc
// package.json
"browserslist": [
  "chrome 111",
  "edge 111",
  "firefox 111",
  "safari 16.4",
  "ios_saf 16.4",
  "samsung 22"
]
```

</details>

<details>
<summary><b>Next 설정</b></summary>

```ts
// next.config.ts

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
```

```ts
// src/app/layout.tsx
export const metadata: Metadata = {
  // iOS 자동 링크 방지
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
    url: false,
  },
};
```

| 설정 | 내용 |
|------|------|
| `cacheComponents` | `use cache`를 지정한 데이터만 캐시 |
| `partialPrefetching` | 링크 이동 전 정적 영역만 프리페치 |
| `formatDetection` | iOS에서 전화번호, 날짜, 주소, 이메일, URL 자동 링크 방지 |

<details>
<summary><code>src/app/layout.tsx</code> 소스 보기</summary>

```tsx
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

</details>

</details>

<details>
<summary><b>SCSS</b></summary>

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
<summary><code>src/styles/global.scss</code> 소스 보기</summary>

```scss
// src/styles/global.scss
// 전역 스타일

@use 'base';
@use 'sass:map';
@use 'base/color' as color;
@use 'base/fonts' as fonts;
@use 'base/typography' as typo;
@use 'abstracts/mixins' as mx;

$-field-tags: 'button', 'input', 'select', 'textarea';

*,
*::before,
*::after {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html {
  text-size-adjust: 100%;
  font-family: fonts.$family;
  line-height: 1.5;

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

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

ul,
ol {
  list-style: none;
}

a {
  color: inherit;
  text-decoration: none;
}

// iOS 자동 링크 스타일 초기화, 인라인 스타일 우선 적용 방지
a[x-apple-data-detectors] {
  font: inherit !important;
  color: inherit !important;
  text-decoration: none !important;
}

img,
svg,
video,
canvas {
  display: block;
  max-width: 100%;
}

img,
video {
  height: auto;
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
  cursor: pointer;
}

button:disabled {
  cursor: default;
}

textarea {
  resize: vertical;
}

// 자동완성 노란 배경 제거
input:autofill,
select:autofill,
textarea:autofill {
  -webkit-text-fill-color: map.get(color.$text, 'default');
  transition: background-color 100000s;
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

// body 스크롤 고정
.scroll-lock {
  position: fixed;
  top: calc(var(--scroll-y, 0px) * -1);
  width: 100%;
  padding-right: var(--scrollbar-w, 0);
  overflow: hidden;
}
```

</details>

<details>
<summary><code>src/styles/abstracts/index.scss</code> 소스 보기</summary>

```scss
// src/styles/abstracts/index.scss

@forward './variables';
@forward './functions';
@forward './mixins';
```

</details>

<details>
<summary><code>src/styles/abstracts/_functions.scss</code> 소스 보기</summary>

```scss
// src/styles/abstracts/_functions.scss

@use 'sass:map';
@use 'sass:math';
@use '../base/color' as color;

// ---- px → rem — 루트 16px 기준 ----
@function rem($px, $root: 16) {
  @return math.div($px, $root) * 1rem;
}

// ---- 안전영역 인셋 — safe('bottom') → env(safe-area-inset-bottom) ----
@function safe($side) {
  @return env(safe-area-inset-#{$side});
}

// ---- 딤/오버레이 — dim(40) → gray-100 40% ----
@function dim($level, $base: map.get(color.$gray, '100')) {
  @return rgba($base, math.div($level, 100));
}
```

</details>

<details>
<summary><code>src/styles/abstracts/_mixins.scss</code> 소스 보기</summary>

```scss
// src/styles/abstracts/_mixins.scss

@use 'sass:list';
@use 'sass:map';
@use 'sass:string';
@use './functions' as fn;
@use './variables' as v;
@use '../base/color' as color;

// ---- media query ----
// 기본 media query
@mixin mq($max: null, $min: null) {
  @if $max and $min {
    @media screen and (min-width: $min) and (max-width: $max) {
      @content;
    }
  } @else if $max {
    @media screen and (max-width: $max) {
      @content;
    }
  } @else if $min {
    @media screen and (min-width: $min) {
      @content;
    }
  }
}

@mixin mq-height($max: null, $min: null) {
  @if $max and $min {
    @media screen and (min-height: $min) and (max-height: $max) {
      @content;
    }
  } @else if $max {
    @media screen and (max-height: $max) {
      @content;
    }
  } @else if $min {
    @media screen and (min-height: $min) {
      @content;
    }
  }
}

// ---- 스크린 리더 전용 숨김 처리 ----
@mixin sr-only {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  white-space: nowrap !important;
  border: 0 !important;
  opacity: 0 !important;
}

// ---- flex ----
@mixin flex(
  $flex: flex,
  $direction: row,
  $align: stretch,
  $justify: flex-start,
  $wrap: nowrap,
  $important: false
) {
  @if $important {
    display: $flex !important;
    flex-flow: $direction $wrap !important;
    align-items: $align !important;
    justify-content: $justify !important;
  } @else {
    display: $flex;
    flex-flow: $direction $wrap;
    align-items: $align;
    justify-content: $justify;
  }
}

// ---- size ----
@mixin size($width, $height: $width) {
  width: $width;
  height: $height;
}

// 요소 border-radius 기준 외곽선
@mixin focus-ring(
  $color: map.get(color.$theme, 'blue'),
  $offset: 2px,
  $width: fn.rem(2)
) {
  &:focus-visible {
    outline: $width solid $color;
    outline-offset: $offset;

    @content;
  }
}

// ---- hover-only (호버 가능 장치에서만 적용) ----
@mixin hover-only {
  @media (any-hover: hover) and (any-pointer: fine) {
    &:hover:not(:disabled) {
      @content;
    }
  }
}

@mixin focus-active {
  &:focus-visible,
  &:active {
    @content;
  }
}

// ---- common-mouse-event (hover/focus-visible/active 공통 적용) ----
@mixin common-mouse-event {
  @include hover-only {
    @content;
  }

  @include focus-active {
    @content;
  }
}

// ---- scrollbar-hidden ----
// 스크롤 기능은 유지, 스크롤바만 숨김.
@mixin scrollbar-hidden {
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

// ---- scrollbar (webkit) ----
// $gap - 콘텐츠와 스크롤바 사이 간격
// $side - $gap 위치, left 세로 스크롤 | top 가로 스크롤
@mixin scrollbar(
  $size: fn.rem(10),
  $thumb-color: map.get(color.$gray, '40'),
  $track-color: map.get(color.$gray, '10'),
  $thumb-min: fn.rem(30),
  $gap: 0,
  $side: left
) {
  // 스크롤 끝 튕김 방지
  overscroll-behavior: none;

  &::-webkit-scrollbar {
    @include size($size + $gap);
  }

  &::-webkit-scrollbar-thumb {
    min-width: $thumb-min;
    min-height: $thumb-min;
    background: $thumb-color;
    border-radius: map.get(v.$radius, 'full');
  }

  &::-webkit-scrollbar-track {
    background: $track-color;
    border-radius: map.get(v.$radius, 'full');
  }

  @if $gap > 0 {
    $-half: $size * 0.5;
    $-corner: $-half + $gap;
    $-radius: #{$-corner} #{$-half} #{$-half} #{$-corner} / #{$-half};

    @if $side == top {
      $-radius: #{$-half} / #{$-corner} #{$-corner} #{$-half} #{$-half};
    } @else if $side != left {
      @error 'Invalid scrollbar side: #{$side}';
    }

    &::-webkit-scrollbar-thumb,
    &::-webkit-scrollbar-track {
      background-clip: padding-box;
      border-#{$side}: $gap solid transparent;
      border-radius: $-radius;
    }
  }

  @supports not selector(::-webkit-scrollbar) {
    scrollbar-color: $thumb-color $track-color;
    scrollbar-width: thin;
  }
}

// --- ellipsis (1줄 말줄임) ---
@mixin ellipsis-single {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// --- ellipsis (2줄 이상 말줄임) ---
@mixin ellipsis-multi($ea: 2) {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: $ea;
  -webkit-box-orient: vertical;
}

// --- text-break — 입력 텍스트 줄바꿈 ---
@mixin text-break {
  overflow-wrap: anywhere;
  white-space: pre-line;
}

// --- img-fit ---
@mixin img-fit($fit: contain, $pos: center) {
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: $fit;
    object-position: $pos;
  }
}

// ---- bg-image — assets/images 하위 경로만 전달 ----
@mixin bg-image(
  $path,
  $repeat: no-repeat,
  $pos: center,
  $size: 100% auto,
  $color: null
) {
  background-color: $color;
  background-image: url('../../assets/images/#{$path}');
  background-repeat: $repeat;
  background-position: $pos;
  background-size: $size;
}

// ---- clip-reveal — 그림자 포함 clip 펼침, 접힘 keyframes ----
// $from - bottom 아래에서 위 | right 오른쪽에서 왼쪽
@mixin clip-reveal($open, $close, $from, $shadow) {
  $-blur: list.nth($shadow, 3);
  $-x: -(list.nth($shadow, 1) + $-blur);
  $-y: -(list.nth($shadow, 2) + $-blur);
  $-shown: inset(0 $-x $-y 0);
  $-hidden: inset(100% $-x 0 0);

  @if $from == 'right' {
    $-hidden: inset(0 $-x $-y 100%);
  }

  @keyframes #{$open} {
    from {
      clip-path: $-hidden;
    }

    to {
      clip-path: $-shown;
    }
  }

  @keyframes #{$close} {
    from {
      clip-path: $-shown;
    }

    to {
      clip-path: $-hidden;
    }
  }
}

// ---- mask-icon — assets/images 하위 경로만 전달. 색은 $color ----
@mixin mask-icon(
  $path,
  $size,
  $color: currentcolor,
  $repeat: no-repeat,
  $pos: center
) {
  width: $size;
  height: $size;
  background-color: $color;
  mask-image: url('../../assets/images/#{$path}');
  mask-repeat: $repeat;
  mask-position: $pos;
  mask-size: 100% 100%;
}

// ---- safe-area — 노치, 홈 인디케이터 영역 확보 ----
@mixin safe-area($sides: bottom, $base: 0px, $prop: padding) {
  @each $side in $sides {
    #{$prop}-#{$side}: calc(#{$base} + env(safe-area-inset-#{$side}, 0px));
  }
}

// 기준 셀렉터 앞 조상 상태 셀렉터 삽입
@mixin ancestor($anchor, $state) {
  $sel: #{&};
  $i: string.index($sel, $anchor);

  @at-root #{string.insert($sel, '#{$state} ', $i)} {
    @content;
  }
}
```

</details>

<details>
<summary><code>src/styles/abstracts/_variables.scss</code> 소스 보기</summary>

```scss
// src/styles/abstracts/_variables.scss

@use './functions' as fn;

// ---- radius ----
$radius: (
  'xs': fn.rem(4),
  's': fn.rem(6),
  'm': fn.rem(8),
  'l': fn.rem(12),
  'xl': fn.rem(16),
  'full': fn.rem(1000),
);
```

</details>

<details>
<summary><code>src/styles/base/index.scss</code> 소스 보기</summary>

```scss
// src/styles/base/index.scss

@forward './color';
@forward './fonts';
@forward './typography';
```

</details>

<details>
<summary><code>src/styles/base/_color.scss</code> 소스 보기</summary>

```scss
// src/styles/base/_color.scss

@use 'sass:map';

// ---- gray ----
$gray: (
  '0': #fff,
  '10': #edeef3,
  '20': #e9ecf1,
  '30': #ced3de,
  '40': #abb3c4,
  '50': #8a94aa,
  '60': #6a7690,
  '70': #5a6b87,
  '80': #455368,
  '90': #1d232b,
  '100': #000,
);

// ---- blue ----
$blue: (
  '10': #e8f0fe,
  '20': #c9dcfc,
  '30': #a9c8fa,
  '40': #89b3f7,
  '50': #699ef3,
  '60': #4789ee,
  '70': #1a73e8,
  '80': #1662c6,
  '90': #1351a4,
  '100': #0f4184,
);

// ---- green ----
$green: (
  '10': #e3f5e5,
  '20': #bfe7c3,
  '30': #9dd7a4,
  '40': #7cc787,
  '50': #5cb56c,
  '60': #3ba353,
  '70': #13913c,
  '80': #127b32,
  '90': #106629,
  '100': #0d5121,
);

// ---- border ----
$border: (
  'default': map.get($gray, '30'),
  'light': map.get($gray, '10'),
);

// ---- text ----
$text: (
  'default': map.get($gray, '90'),
  'sub': map.get($gray, '80'),
  'muted': map.get($gray, '70'),
  'caption': map.get($gray, '60'),
  'white': map.get($gray, '0'),
);

// ---- surface ----
$surface: (
  'white': map.get($gray, '0'),
  'page': map.get($gray, '20'),
  'input': map.get($gray, '10'),
  'dim': rgba(map.get($gray, '100'), 0.4),
);

// ---- marker ----
$marker: (
  'background': map.get($gray, '30'),
  'text': map.get($gray, '80'),
  'border': map.get($gray, '0'),
  'selected-background': map.get($gray, '0'),
  'selected-text': map.get($blue, '70'),
  'selected-border': map.get($blue, '70'),
  'logo-border': map.get($gray, '30'),
  'location': map.get($blue, '70'),
  'location-halo': radial-gradient(
      circle,
      rgba(map.get($blue, '70'), 0.3) 0%,
      rgba(map.get($blue, '70'), 0.12) 50%,
      rgba(map.get($blue, '70'), 0) 70%
    ),
  'location-heading': rgba(map.get($blue, '70'), 0.35),
);

// ---- theme ----
$theme: (
  'blue': map.get($blue, '70'),
  'blue-light': map.get($blue, '10'),
);
```

</details>

<details>
<summary><code>src/styles/base/_fonts.scss</code> 소스 보기</summary>

```scss
// src/styles/base/_fonts.scss

// @font-face 는 app/fonts.ts 에서 생성
$family: var(--font-pretendard);
$family-aggro: var(--font-aggro);
```

</details>

<details>
<summary><code>src/styles/base/_typography.scss</code> 소스 보기</summary>

```scss
// src/styles/base/_typography.scss
// 타이포 단일 기준

@use 'sass:map';
@use 'sass:math';
@use 'sass:meta';
@use '../abstracts/functions' as fn;
@use './fonts' as fonts;

@mixin style(
  $size: 16,
  $weight: 'regular',
  $line-height: 1.5,
  $tracking: -0.04em,
  $color: null,
  $family: fonts.$family
) {
  $font-size: $size;

  @if meta.type-of($size) == 'number' and math.is-unitless($size) {
    $font-size: fn.rem($size);
  }

  font-family: $family, system-ui, sans-serif;
  font-size: $font-size;
  font-weight: -token($font-weight, $weight);
  line-height: $line-height;
  color: $color;
  letter-spacing: $tracking;
}

// ---- body ----
$body: (
  'xs': 12,
  's': 14,
  'm': 16,
  'l': 18,
  'xl': 20,
  'xxl': 22,
);

// ---- title ----
$title: (
  'xs': 22,
  's': 26,
  'm': 30,
  'l': 34,
  'xl': 38,
);

// ---- weight ----
// Pretendard 기준
$font-weight: (
  'regular': 400,
  'medium': 500,
  'semibold': 600,
  'bold': 700,
);

// 없는 토큰 이름 빌드 오류 처리
@function -token($scale, $name) {
  @if not map.has-key($scale, $name) {
    @error 'Unknown typography token: #{$name}';
  }

  @return map.get($scale, $name);
}

// Pretendard 고정
@mixin body($size: 'm', $weight: 'regular', $color: null) {
  @include style(-token($body, $size), $weight, $color: $color);
}

// 어그로 고정
@mixin title($size: 'm', $weight: 'bold', $color: null) {
  @include style(
    -token($title, $size),
    $weight,
    1.22,
    -0.017em,
    $color,
    fonts.$family-aggro
  );
}
```

</details>

<details>
<summary><code>src/components/ViewportHeight.tsx</code> 소스 보기</summary>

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
<summary><b>폰트</b></summary>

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
<summary><code>src/app/fonts.ts</code> 소스 보기</summary>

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
<summary><b>CSS 처리</b></summary>

- `browserslist` 기준 Lightning CSS 자동 변환, 별도 설정 없음

</details>

<details>
<summary><b>Stylelint, Prettier</b></summary>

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
<summary><code>stylelint.config.mjs</code> 소스 보기</summary>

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
<summary><code>.prettierrc</code> 소스 보기</summary>

```json
{
  "tabWidth": 2,
  "useTabs": false,
  "singleQuote": true
}
```

</details>

<details>
<summary><code>eslint.config.mjs</code> 소스 보기</summary>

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
  ]),
]);

export default eslintConfig;
```

</details>

</details>

<details>
<summary><b>VS Code</b></summary>

- 권장 확장: `.vscode/extensions.json`에 등록
- 저장 시 자동 적용: `.vscode/settings.json`에서 설정

| 파일 | 저장 시 적용 |
|------|------|
| `ts`, `tsx`, `mjs` | ESLint 자동 수정, Prettier 정리 |
| `scss` | Stylelint 속성 정렬, Prettier 정리 |

- `somesass.workspace.loadPaths`: `src/styles` 기준 `@use` 경로 자동 완성
- `liveSassCompile.settings.excludeList`: `src/` 하위 css, map 파일 생성 방지

<details>
<summary><code>.vscode/extensions.json</code> 소스 보기</summary>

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
<summary><code>.vscode/settings.json</code> 소스 보기</summary>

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
<summary><b>SVG 컴포넌트</b></summary>

### 1. 패키지 설치

```
pnpm add -D @svgr/webpack@^8
```

- 선행 조건: SCSS 항목의 `sass` 설치, `src/styles/abstracts`의 mixin, 함수
- `@svgr/webpack`: svg 파일을 React 컴포넌트로 변환

### 2. svg 파일 위치

| 위치 | 용도 | svg 처리 |
|------|------|------|
| `src/assets/images/icon/` | 단색 아이콘 | 원본 그대로 이동, 너비와 높이 제거, svg 태그의 class와 style 제거, 색을 `currentColor`로 변환, CSS `url()` 사용 불가 |
| `src/assets/images/motion/` | 애니메이션 | 원본 유지, 파일 내부 `<style>`에 애니메이션 선언, CSS `url()` 사용 불가 |

### 3. Next 설정

<details>
<summary><code>next.config.ts</code> 소스 보기</summary>

```ts
// next.config.ts

import type { NextConfig } from 'next';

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
      // 아이콘 초기화, 크기와 색은 CSS로 제어
      '**/images/icon/*.svg': {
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
                        convertColors: { currentColor: true },
                        // 아이콘 간 id 충돌 방지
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
      },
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

### 4. 컴포넌트 생성

<details>
<summary><code>src/components/icon/SvgIcon.tsx</code> 소스 보기</summary>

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

interface SvgIconProps extends HTMLAttributes<HTMLSpanElement> {
  // 파일명
  name: string;
  // 너비, 높이 px, 없으면 상속받은 --svg-icon-size
  size?: number;
  // motion 폴더 사용
  motion?: boolean;
  // flex 부모 안 크기 유지
  noShrink?: boolean;
  // 추가 클래스
  className?: string;
}

export default function SvgIcon({
  name,
  size,
  motion = false,
  noShrink = false,
  className,
  style,
  ...props
}: SvgIconProps) {
  const Svg = (motion ? MOTIONS : ICONS)[`./${name}.svg`];

  if (!Svg) {
    // 파일명 오타 확인용
    if (process.env.NODE_ENV === 'development') {
      console.warn(`없는 아이콘: ${motion ? 'motion' : 'icon'}/${name}`);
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
              '--svg-icon-size': `${size / REM_ROOT}rem`,
            } as CSSProperties)
      }
      data-no-shrink={noShrink ? '' : undefined}
    >
      <Svg />
    </span>
  );
}
```

</details>

<details>
<summary><code>src/components/icon/SvgIcon.module.scss</code> 소스 보기</summary>

```scss
// src/components/icon/SvgIcon.module.scss

@use 'abstracts/functions' as fn;
@use 'abstracts/mixins' as mx;

.svg {
  @include mx.flex;

  // 부모에서 상속, 없으면 16px
  @include mx.size(var(--svg-icon-size, #{fn.rem(16)}));

  &[data-no-shrink] {
    flex-shrink: 0;
  }

  svg {
    @include mx.size(100%);

    display: block;
  }
}
```

</details>

### 5. 사용법

| props | 기본값 | 설명 |
|------|------|------|
| `name` | 필수 | 확장자를 제외한 svg 파일명 |
| `size` | 없음 | 너비, 높이 px, 지정하지 않으면 상속받은 `--svg-icon-size` 또는 16px |
| `motion` | `false` | `motion/` 폴더의 svg 사용 |
| `noShrink` | `false` | flex 부모 안에서 크기 유지 |
| `className` | 없음 | 추가 클래스 |

<details>
<summary>사용 예시 보기</summary>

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

      {/* 부모 CSS에 선언한 --svg-icon-size 상속 */}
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
<summary><b>훅</b></summary>

- 용도: 모달이 열린 동안 body 스크롤 고정, 닫힘 시 기존 스크롤 위치 복원
- 고정 스타일: `global.scss`의 `.scroll-lock`
- 모달 중첩: 열린 모달 수를 기준으로 마지막 모달이 닫힐 때 해제
- 사용법: 모달 컴포넌트에서 열림 상태 값을 인수로 전달

```tsx
import { useScrollLock } from '@/hooks/useScrollLock';

useScrollLock(open);
```

<details>
<summary><code>src/hooks/useScrollLock.ts</code> 소스 보기</summary>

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

</details>

<details>
<summary><b>Storybook</b></summary>

### 1. 설치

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

### 2. 패키지 추가

```
pnpm exec storybook add storybook-addon-pseudo-states
pnpm add -D vite@^8.4.5 vite-plugin-svgr @svgr/plugin-svgo
```

- `storybook-addon-pseudo-states`: hover, focus 상태 확인
- `vite`: `latest` 대신 `^8.4.5`로 버전 고정
- `vite-plugin-svgr`: svg를 React 컴포넌트로 변환
- `@svgr/plugin-svgo`: 아이콘 svg 최적화

### 3. 설정

<details>
<summary><code>.storybook/main.ts</code> 소스 보기</summary>

```ts
// .storybook/main.ts

import { defineMain } from '@storybook/nextjs-vite/node';
import { mergeConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

export default defineMain({
  stories: ['../src/**/*.stories.tsx'],
  addons: ['storybook-addon-pseudo-states', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/nextjs-vite',
    // icon, motion 폴더 svg는 이미지 처리에서 제외, svgr로 변환
    // 11.1.0 버그로 문서의 exclude 대신 excludeFiles 사용
    options: { image: { excludeFiles: ['**/images/{icon,motion}/*.svg'] } },
  },
  viteFinal(config) {
    return mergeConfig(config, {
      // tsconfig.json @/ 경로
      resolve: { tsconfigPaths: true },
      // next.config.ts sassOptions와 동일한 @use 경로 기준
      css: { preprocessorOptions: { scss: { loadPaths: ['src/styles'] } } },
      // next.config.ts turbopack.rules와 동일한 폴더별 svg 변환
      plugins: [
        // 아이콘 초기화, 크기와 색은 CSS로 제어
        svgr({
          include: '**/images/icon/*.svg',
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
                      convertColors: { currentColor: true },
                      // 아이콘 간 id 충돌 방지
                      cleanupIds: false,
                    },
                  },
                },
                // svg 태그의 class, style 제거
                { name: 'removeAttrs', params: { attrs: 'svg:(class|style)' } },
              ],
            },
          },
        }),
        // 모션 svg, 초기화 제외
        svgr({ include: '**/images/motion/*.svg' }),
      ],
    });
  },
});
```

- SVG, Sass 경로: `next.config.ts` 값이 적용되지 않아 같은 값 작성, 변경 시 함께 수정
- `resolve.tsconfigPaths`: Storybook에서 경로 별칭 `@/` 사용

</details>

<a id="storybook-preview"></a>
<details>
<summary><code>.storybook/preview.ts</code> 소스 보기</summary>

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
    options: {
      // 사이드바 분류 순서
      storySort: { order: ['Foundation', 'Components', 'Pages'] },
    },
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
<summary><code>.storybook/manager.ts</code> 소스 보기</summary>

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

### 4. 스토리 작성

- 위치: 컴포넌트 파일 옆 `[컴포넌트명].stories.tsx`
- Foundation 위치: 컴포넌트가 없어 `src/stories/foundation/`에 작성
- 사이드바 분류: `Foundation`, `Components`, `Pages`
- boolean 옵션은 모두 `meta.args` 기본값 `false`

<details>
<summary><code>src/stories/foundation/guide.scss</code> 소스 보기</summary>

```scss
// src/stories/foundation/guide.scss

@use 'sass:map';
@use 'abstracts/functions' as fn;
@use 'base/color' as color;
@use 'base/typography' as typo;

$tokens: (
  'primitive': (
    'gray': color.$gray,
    'blue': color.$blue,
    'green': color.$green,
  ),
  'semantic': (
    'border': color.$border,
    'text': color.$text,
    'surface': color.$surface,
    'marker': color.$marker,
    'theme': color.$theme,
  ),
  'typo': (
    'body': typo.$body,
    'title': typo.$title,
    'weight': typo.$font-weight,
  ),
);

:root {
  --guide-spacing: #{fn.rem(16)};

  @each $group, $maps in $tokens {
    --guide-#{$group}: #{map.keys($maps)};

    @each $name, $map in $maps {
      --guide-#{$group}-#{$name}: #{map.keys($map)};

      @if $group != 'typo' {
        @each $key, $value in $map {
          --guide-#{$group}-#{$name}-#{$key}: '#{$value}';
        }
      }
    }
  }
}
```

</details>

<details>
<summary><code>src/stories/foundation/useGuideTokens.ts</code> 소스 보기</summary>

```ts
// src/stories/foundation/useGuideTokens.ts

import { useSyncExternalStore } from 'react';

type Tokens = Record<string, [string, string][]>;

const EMPTY: Tokens = {};

// 토큰 목록 캐시
const cache = new Map<string, Tokens>();

function readList(style: CSSStyleDeclaration, name: string) {
  return style
    .getPropertyValue(name)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

// 출처 stories/foundation/guide.scss
function readTokens(prefix: string): Tokens {
  const style = getComputedStyle(document.documentElement);

  return Object.fromEntries(
    readList(style, prefix).map((name) => [
      name,
      readList(style, `${prefix}-${name}`).map((key): [string, string] => [
        key,
        // 따옴표 제거
        style.getPropertyValue(`${prefix}-${name}-${key}`).trim().slice(1, -1),
      ]),
    ]),
  );
}

// 런타임 변경 없음
const subscribe = () => () => {};

export default function useGuideTokens(prefix: string) {
  const getSnapshot = () => {
    if (!cache.has(prefix)) cache.set(prefix, readTokens(prefix));

    return cache.get(prefix) ?? EMPTY;
  };

  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
```

</details>

<details>
<summary><code>src/stories/foundation/color/Color.stories.tsx</code> 소스 보기</summary>

```tsx
// src/stories/foundation/color/Color.stories.tsx

import preview from '../../../../.storybook/preview';
import '@/stories/foundation/guide.scss';
import useGuideTokens from '@/stories/foundation/useGuideTokens';
import styles from './Color.module.scss';

function ColorList({ prefix }: { prefix: string }) {
  const colors = useGuideTokens(prefix);

  return (
    <div className={styles.sections}>
      {Object.entries(colors).map(([name, keys]) => (
        <section key={name} className={styles.section}>
          <h2 className={styles['sub-title']}>{name}</h2>
          <ul className={styles.swatches} data-color={name}>
            {keys.map(([key, value]) => (
              <li key={key} className={styles.swatch}>
                <span className={styles.chip} aria-hidden="true" />
                <strong className={styles.key}>{key}</strong>
                <code className={styles.value}>{value}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const meta = preview.meta({
  title: 'Foundation/Color',
});

export const Primitive = meta.story({
  render: () => <ColorList prefix="--guide-primitive" />,
});

export const Semantic = meta.story({
  render: () => <ColorList prefix="--guide-semantic" />,
});
```

</details>

<details>
<summary><code>src/stories/foundation/color/Color.module.scss</code> 소스 보기</summary>

```scss
// src/stories/foundation/color/Color.module.scss

@use 'sass:list';
@use 'sass:map';
@use 'sass:meta';
@use 'abstracts/functions' as fn;
@use 'abstracts/mixins' as mx;
@use 'abstracts/variables' as v;
@use 'base/color' as color;
@use 'base/typography' as typo;

$-swatch-size: fn.rem(96);

.sections {
  @include mx.flex($direction: column);

  gap: var(--guide-spacing);
}

.section {
  @include mx.flex($direction: column);

  gap: var(--guide-spacing);
}

.sub-title {
  @include mx.flex($align: center);
  @include typo.body('l', 'bold');

  gap: fn.rem(12);
  text-transform: capitalize;

  &::before {
    @include mx.size(fn.rem(16), fn.rem(2));

    flex-shrink: 0;
    content: '';
    background: currentcolor;
  }
}

.swatches {
  @include mx.flex;
  @include mx.scrollbar($gap: fn.rem(8), $side: top);

  gap: fn.rem(12);
  overflow-x: auto;
}

.swatch {
  @include mx.flex($direction: column);

  flex-shrink: 0;
  gap: fn.rem(4);
  width: $-swatch-size;
}

.chip {
  @include mx.size($-swatch-size);

  margin-bottom: fn.rem(4);
  border: 1px solid map.get(color.$border, 'default');
  border-radius: map.get(v.$radius, 'm');
}

@each $name, $map in meta.module-variables('color') {
  $values: map.values($map);

  @for $index from 1 through list.length($values) {
    [data-color='#{$name}'] > :nth-child(#{$index}) > .chip {
      background: list.nth($values, $index);
    }
  }
}

.key {
  @include typo.body('s', 'bold');

  overflow-wrap: anywhere;
}

.value {
  @include typo.body('xs', $color: map.get(color.$text, 'caption'));

  overflow-wrap: anywhere;
}
```

</details>

<details>
<summary><code>src/stories/foundation/typography/Typography.stories.tsx</code> 소스 보기</summary>

```tsx
// src/stories/foundation/typography/Typography.stories.tsx

import preview from '../../../../.storybook/preview';
import '@/stories/foundation/guide.scss';
import useGuideTokens from '@/stories/foundation/useGuideTokens';
import styles from './Typography.module.scss';

const SAMPLES = [
  '가나다라마바사아자차카타파하',
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  '1234567890',
];

function TypoList({ id }: { id: string }) {
  const scale = useGuideTokens('--guide-typo');

  return (
    <ul data-typo={id}>
      {/* 큰 크기부터 노출 */}
      {[...(scale[id] ?? [])].reverse().map(([size]) => (
        <li key={size} className={styles.item}>
          <p className={styles.label}>
            <code>{`typo.${id}('${size}')`}</code>
          </p>
          <div className={styles.sample}>
            {SAMPLES.map((sample) => (
              <p key={sample}>{sample}</p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function WeightList() {
  const scale = useGuideTokens('--guide-typo');

  return (
    <ul>
      {(scale.weight ?? []).map(([weight]) => (
        <li key={weight} className={styles.item}>
          <p className={styles.label}>
            <code>{`typo.body('m', '${weight}')`}</code>
          </p>
          <div className={styles.sample} data-weight={weight}>
            {SAMPLES.map((sample) => (
              <p key={sample}>{sample}</p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

const meta = preview.meta({
  title: 'Foundation/Typography',
});

export const Body = meta.story({
  render: () => <TypoList id="body" />,
});

export const Title = meta.story({
  render: () => <TypoList id="title" />,
});

export const Weight = meta.story({
  render: () => <WeightList />,
});
```

</details>

<details>
<summary><code>src/stories/foundation/typography/Typography.module.scss</code> 소스 보기</summary>

```scss
// src/stories/foundation/typography/Typography.module.scss

@use 'sass:list';
@use 'sass:map';
@use 'sass:meta';
@use 'abstracts/functions' as fn;
@use 'abstracts/mixins' as mx;
@use 'base/color' as color;
@use 'base/typography' as typo;

.item {
  @include mx.flex($align: center);

  gap: fn.rem(24);
  padding: fn.rem(16) 0;
  border-bottom: 1px solid map.get(color.$border, 'light');
}

.label {
  @include mx.flex($direction: column);
  @include typo.body('s', 'bold');

  flex-shrink: 0;
  gap: fn.rem(4);
  width: fn.rem(200);
}

// 크기 토큰, 같은 이름의 mixin이 있는 map만
@each $name, $map in meta.module-variables('typo') {
  @if meta.mixin-exists($name, 'typo') {
    $sizes: map.keys($map);

    @for $index from 1 through list.length($sizes) {
      [data-typo='#{$name}'] > :nth-last-child(#{$index}) > .sample {
        @include meta.apply(
          meta.get-mixin($name, 'typo'),
          list.nth($sizes, $index)
        );
      }
    }
  }
}

// 굵기 토큰
@each $name, $value in typo.$font-weight {
  [data-weight='#{$name}'] {
    @include typo.body('m', $name);
  }
}
```

</details>

</details>

---

## 9. 화면 목록

<details>
<summary>화면 21개 보기</summary>

### 주유소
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

### 전기
- [ ] 기본
- [ ] 충전 타입 선택
- [ ] 빈 화면

### 위치 권한
- [ ] 안내
- [ ] 권한 없음

### 위치 검색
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
<summary>동작 명세 보기</summary>

### 위치 값
- 최초 진입 시 동일한 GPS 값, 기준 값 2개 관리
- 내 위치 버튼 선택 시 기준 값을 GPS 값으로 재설정

### 거리, 타이틀
- 거리 기준: GPS 위치
- 반경: 1, 2, 3km 중 기본 3km
- 타이틀: 기본 "내 주변 3km", 기준 위치 변경 시 "이 주변 3km"

### 목록 갱신
- 검색 위치 선택, 새로고침 버튼 선택 시 갱신
- 1시간 단위 자동 갱신
- 지도 이동 후 주소는 정지 시 자동 변경
- 지도 이동 후 목록은 "이 위치에서 다시 찾기" 선택 시 갱신

### 필터
- 주유소: 브랜드
- 전기: DC콤보, NACS, AC완속, 차데모 충전 타입

### 위치 검색
- 카카오 키워드, 주소 검색
- 가까운 순 정렬
- 도로명, 지번 주소 함께 표시
- 더보기 선택 시 15개 단위 추가
- 마지막 페이지에서 더보기 버튼 숨김

### 지도 말풍선
- 겹침 여부와 관계없이 전체 표시
- 선택한 말풍선 최상단 표시

### 길찾기
- 카카오맵 링크 연결
- 출발지 GPS 위치, 도착지 선택 주유소

### 위치 권한
- 차단 상태 최초 진입 시 안내 팝업
- 팝업 닫은 뒤 안내 문구, 주소 검색 버튼 표시

</details>

---

## 11. 코딩 컨벤션

### CSS 변수 이름
- 형식: --컴포넌트-상태-대상-속성, 최대 4단어
- 컴포넌트: 컴포넌트 이름을 소문자로 붙여 한 단어
- 상태: hover, active, disabled, selected 등, 없으면 생략
- 대상: text, icon, bg, border 등, 컴포넌트 자체면 생략
- 속성: color, size, gap, radius 등
- 선언 위치: 컴포넌트 최상위
- 커스텀: 추가 클래스에서 변수 값만 변경

| 컴포넌트 | 첫 칸 | 컴포넌트 | 첫 칸 |
|---|---|---|---|
| Button | button | StationItem | stationitem |
| TextButton | textbutton | Skeleton | skeleton |
| CircleButton | circlebutton | Empty | empty |
| TileButton | tilebutton | Error | error |
| Tab | tab | Alert | alert |
| FilterChip | filterchip | ListPanel | listpanel |
| RadiusSelect | radiusselect | Search | search |
| PageTitle | pagetitle | Map | map |
| UpdateInfo | updateinfo | | |

| 종류 | 예시 |
|---|---|
| 크기 | --button-height, --button-icon-size |
| 간격 | --button-gap, --button-padding-x |
| 모양 | --button-radius |
| 색 | --button-text-color, --button-border-color |
| 상태 색 | --button-hover-border-color, --button-disabled-text-color |
| 동작 | --button-active-scale |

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

### Sass 값 tsx 전달
- 문제: Next.js 16 기본 번들러 Turbopack에서 CSS Modules의 `:export` 미지원
- 해결: `guide.scss`에서 Sass 맵을 CSS 변수로 출력, tsx에서 `getComputedStyle`로 조회

### Foundation 컬러 값 표기
- 문제: 프로덕션 빌드의 CSS 압축으로 컬러 값이 `_color.scss`와 다르게 표시, `rgba(0, 0, 0, 0.4)` → `#0006`
- 해결: `guide.scss`에서 값을 `'#{$value}'` 문자열로 출력해 압축 제외, `useGuideTokens.ts`에서 `slice(1, -1)`로 따옴표 제거

### Storybook svg 변환
- 문제: `@storybook/nextjs-vite` 11.1.0에서 `image.exclude` 옵션 미적용으로 아이콘 svg가 `next/image`로 처리
- 해결: `main.ts`에서 플러그인 내부 옵션명 `excludeFiles` 사용

---

## 16. 확인 필요

- [ ] 휘발유, 경유 등 유종 선택
- [ ] 위치 권한이 없을 때 거리 기준, 길찾기 출발지
- [ ] 오피넷 반경 검색 응답에 주소 포함 여부
- [ ] 검색어 최소 글자 수
- [ ] 검색 결과 없음 문구 위치
- [ ] GS칼텍스 로고 이미지
