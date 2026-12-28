# 컴포넌트 공통 기준

## 기준 문서
- 시안: docs/design/near-fuel-design.zip
- 토큰: src/styles/ 아래 color, typography, variables
- 규칙: .claude/rules/
- 새 컴포넌트의 기본 상태는 시안 값 그대로, 이미 만든 컴포넌트는 현재 코드 값 우선, 지시문에 따로 적은 값은 지시문 기준 적용

## 최소 지원 브라우저
- 대상: package.json browserslist, 버전과 출시 연월은 README 8.6 기준
- Firefox는 지원 대상과 확인 대상에서 제외, 문서에 Firefox 기록 금지, 작성 시 Firefox에서 화면이 깨지지 않는 범위로 작성
- 대조 대상: 새로 쓰거나 바꾼 CSS 속성과 값, HTML 요소와 속성, JS API 전체
- 근거: MDN 호환성 표 또는 caniuse 링크
- 미지원 시 대체 방법 적용, 대체 불가 시 작성하지 않고 완료 보고에 포함
- 표 열: 항목, 최소 지원 버전, 판정, 근거
- 항목 이름: 기능 이름, 기능 기본 지원 버전과 다른 값이나 조건만 값이나 조건까지 적어 별도 행, 사용 위치 기록 금지, SVG 요소와 SVG 속성만 이름 앞에 SVG 표기
- 최소 지원 버전 형식: 브라우저 이름, 버전, 출시 연월, 예: Chrome 49 2016.03 출시
- 브라우저 순서: Chrome, Edge, Safari, iOS Safari, 삼성 인터넷
- outline: 최소 지원 버전은 outline 기본 지원 버전, 포커스 링이 border-radius 모서리를 따르는 버전은 판정에 함께 기록, Chrome 94 2021.09 출시, Edge 94 2021.09 출시, Safari 16.4 2023.03 출시, iOS Safari 16.4 2023.03 출시, 삼성 인터넷 17.0 2022.05 출시
- gap: 항목 이름은 gap, 최소 지원 버전은 flex 레이아웃의 gap 지원 버전, 판정에 flex 레이아웃 기준 버전임을 기록
- 기록: 아래 표에 있는 항목은 표를 참고, 표에 없는 항목만 대조 후 표에 추가, 컴포넌트 문서에 기록 금지

### 최소 지원 브라우저 표
| 항목 | 최소 지원 버전 | 판정 | 근거 |
| --- | --- | --- | --- |
| CSS 변수 선언 | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/--* |
| var() | Chrome 49 2016.03 출시, Edge 15 2017.04 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/var |
| rem | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Safari 5 2010.06 출시, iOS Safari 4 2010.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| @layer | Chrome 99 2022.03 출시, Edge 99 2022.03 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 18.0 2022.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer |
| display: flex | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex-flow | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow |
| align-items | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/align-items |
| justify-content | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/justify-content |
| height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height |
| background-color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color |
| border-radius | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Safari 5 2010.06 출시, iOS Safari 4.2 2010.11 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius |
| color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/color |
| font-family | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-family |
| font-size | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size |
| font-weight | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight |
| letter-spacing | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing |
| line-height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-height |
| :not() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:not |
| class | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class |
| animation | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation |
| animation-name | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-name |
| appearance | Chrome 84 2020.07 출시, Edge 84 2020.07 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance |
| background | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background |
| border | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border |
| border-collapse | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.1 2003.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-collapse |
| border-color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-color |
| box-sizing | Chrome 10 2011.03 출시, Edge 12 2015.07 출시, Safari 5.1 2011.07 출시, iOS Safari 6 2012.09 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-sizing |
| cursor | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 13.4 2020.03 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor |
| flex | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex |
| flex-shrink | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-shrink |
| font | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font |
| gap | Chrome 84 2020.07 출시, Edge 84 2020.07 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원, flex 레이아웃 기준 버전 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap |
| inset | Chrome 87 2020.11 출시, Edge 87 2020.11 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset |
| list-style | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style |
| margin | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin |
| margin-right | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-right |
| margin-top | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-top |
| max-height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.3 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height |
| max-width | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width |
| min-height | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.3 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height |
| min-width | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-width |
| opacity | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 2 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/opacity |
| outline | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원, 포커스 링이 border-radius 모서리를 따르는 버전은 Chrome 94 2021.09 출시, Edge 94 2021.09 출시, Safari 16.4 2023.03 출시, iOS Safari 16.4 2023.03 출시, 삼성 인터넷 17.0 2022.05 출시 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline |
| outline-offset | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline-offset |
| overflow | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow |
| overflow 값 2개 | Chrome 68 2018.07 출시, Edge 79 2020.01 출시, Safari 13.1 2020.03 출시, iOS Safari 13.4 2020.03 출시, 삼성 인터넷 10.0 2019.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow |
| overflow-wrap: anywhere | Chrome 80 2020.02 출시, Edge 80 2020.02 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 13.0 2020.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap |
| overscroll-behavior | Chrome 63 2017.12 출시 부분 지원, Edge 18 2018.10 출시, Safari 16 2022.09 출시 부분 지원, iOS Safari 16 2022.09 출시 부분 지원, 삼성 인터넷 8.0 2018.07 출시 부분 지원 | 부분 지원, Edge 외 대상 버전은 스크롤할 내용이 없는 스크롤 영역에 적용 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior |
| overscroll-behavior: contain, none | Chrome 63 2017.12 출시 부분 지원, Edge 79 2020.01 출시, Safari 16 2022.09 출시 부분 지원, iOS Safari 16 2022.09 출시 부분 지원, 삼성 인터넷 8.0 2018.07 출시 부분 지원 | 부분 지원, Edge 외 대상 버전은 스크롤할 내용이 없는 스크롤 영역에 적용 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior |
| padding | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding |
| padding-right | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/padding-right |
| pointer-events | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events |
| position | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position |
| resize | Chrome 1 2008.12 출시, Edge 79 2020.01 출시, Safari 3 2007.10 출시, iOS Safari 미지원, 삼성 인터넷 1.0 2013.04 출시 | iOS Safari 미지원, 속성은 인식하나 동작 안 함 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize |
| scrollbar-color | Chrome 121 2024.01 출시, Edge 121 2024.01 출시, Safari 26.2 2025.12 출시, iOS Safari 26.2 2025.12 출시, 삼성 인터넷 25.0 2024.04 출시 | 대상 버전 모두 미지원, ::-webkit-scrollbar로 대체 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color |
| scrollbar-width | Chrome 121 2024.01 출시, Edge 121 2024.01 출시, Safari 18.2 2024.12 출시, iOS Safari 18.2 2024.12 출시, 삼성 인터넷 25.0 2024.04 출시 | 대상 버전 모두 미지원, ::-webkit-scrollbar로 대체 적용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width |
| text-align | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align |
| text-decoration | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration |
| text-overflow | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.3 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow |
| text-size-adjust | Chrome 54 2016.10 출시, Edge 79 2020.01 출시, Safari 미지원, iOS Safari 1 2007.06 출시 -webkit- 필요, 삼성 인터넷 6.0 2017.08 출시 | Safari 미지원, iOS Safari -webkit- 접두사는 빌드에서 추가 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust |
| top | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top |
| touch-action | Chrome 36 2014.07 출시, Edge 12 2015.07 출시, Safari 13 2019.09 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action |
| transform | Chrome 36 2014.07 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform |
| transition | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition |
| user-select | Chrome 54 2016.10 출시, Edge 79 2020.01 출시, Safari 3 2007.10 출시 -webkit- 필요, iOS Safari 3 2009.06 출시 -webkit- 필요, 삼성 인터넷 6.0 2017.08 출시 | 지원, Safari와 iOS Safari -webkit- 접두사는 빌드에서 추가 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-select |
| white-space | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space |
| white-space: pre-line | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space |
| width | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width |
| width: fit-content | Chrome 46 2015.10 출시, Edge 79 2020.01 출시, Safari 11 2017.09 출시, iOS Safari 11 2017.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/width |
| word-break: keep-all | Chrome 44 2015.07 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break |
| z-index | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/z-index |
| -webkit-tap-highlight-color | Chrome 16 2011.12 출시, Edge 12 2015.07 출시, Safari 미지원, iOS Safari 4 2010.06 출시, 삼성 인터넷 1.0 2013.04 출시 | Safari 미지원, 미지원 브라우저는 선언 무시 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-tap-highlight-color |
| -webkit-text-fill-color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-text-fill-color |
| -webkit-touch-callout | Chrome 미지원, Edge 미지원, Safari 미지원, iOS Safari 2 2008.07 출시, 삼성 인터넷 미지원 | iOS Safari 전용, @supports 조건으로만 사용 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/-webkit-touch-callout |
| 전체 셀렉터 * | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Universal_selectors |
| 속성 셀렉터 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Attribute_selectors |
| ::before | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::before |
| ::after | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::after |
| :hover | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 2 2005.04 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:hover |
| :active | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:active |
| :disabled | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:disabled |
| :focus-visible | Chrome 86 2020.10 출시, Edge 86 2020.10 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:focus-visible |
| :autofill | Chrome 110 2023.02 출시, Edge 110 2023.02 출시, Safari 15 2021.09 출시, iOS Safari 15 2021.09 출시, 삼성 인터넷 21.0 2023.05 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:autofill |
| :any-link | Chrome 65 2018.03 출시, Edge 79 2020.01 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 9.0 2018.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:any-link |
| ::-webkit-scrollbar | Chrome 2 2009.05 출시, Edge 79 2020.01 출시, Safari 4 2009.06 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar |
| @keyframes | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes |
| @media | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media |
| prefers-reduced-motion | Chrome 74 2019.04 출시, Edge 79 2020.01 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 11.0 2019.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| any-hover | Chrome 41 2015.03 출시, Edge 16 2017.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-hover |
| any-pointer | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-pointer |
| @supports | Chrome 28 2013.07 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports |
| @supports selector() | Chrome 83 2020.05 출시, Edge 83 2020.05 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 13.0 2020.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports |
| calc() | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc |
| min() | Chrome 79 2019.12 출시, Edge 79 2020.01 출시, Safari 11.1 2018.04 출시, iOS Safari 11.3 2018.03 출시, 삼성 인터넷 12.0 2020.06 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/min |
| max() | Chrome 79 2019.12 출시, Edge 79 2020.01 출시, Safari 11.1 2018.04 출시, iOS Safari 11.3 2018.03 출시, 삼성 인터넷 12.0 2020.06 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/max |
| rgba() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/rgb |
| currentcolor | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value |
| cubic-bezier() | Chrome 16 2011.12 출시, Edge 12 2015.07 출시, Safari 6 2012.07 출시, iOS Safari 6 2012.09 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/cubic-bezier |
| scale() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/scale |
| rotate() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/rotate |
| vw, vh | Chrome 20 2012.06 출시, Edge 12 2015.07 출시, Safari 6 2012.07 출시, iOS Safari 6 2012.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| dvh | Chrome 108 2022.11 출시, Edge 108 2022.12 출시, Safari 15.4 2022.03 출시, iOS Safari 15.4 2022.03 출시, 삼성 인터넷 21.0 2023.05 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| inert | Chrome 102 2022.05 출시, Edge 102 2022.05 출시, Safari 15.5 2022.05 출시, iOS Safari 15.5 2022.05 출시, 삼성 인터넷 19.0 2022.11 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inert |
| role, aria-* 속성 | Chrome 4 2010.01 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 4.0 2016.03 출시 | caniuse 기준 대상 버전 모두 부분 지원 | https://caniuse.com/wai-aria |
| tabindex | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/tabindex |
| id | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/id |
| button type | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/button |
| disabled | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Attributes/disabled |
| ResizeObserver | Chrome 64 2018.01 출시, Edge 79 2020.01 출시, Safari 13.1 2020.03 출시, iOS Safari 13.4 2020.03 출시, 삼성 인터넷 9.0 2018.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/ResizeObserver |
| ResizeObserver.observe() | Chrome 64 2018.01 출시, Edge 79 2020.01 출시, Safari 13.1 2020.03 출시, iOS Safari 13.4 2020.03 출시, 삼성 인터넷 9.0 2018.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/ResizeObserver/observe |
| ResizeObserver.disconnect() | Chrome 64 2018.01 출시, Edge 79 2020.01 출시, Safari 13.1 2020.03 출시, iOS Safari 13.4 2020.03 출시, 삼성 인터넷 9.0 2018.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/ResizeObserver/disconnect |
| Element.scrollHeight | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/scrollHeight |
| Element.clientHeight | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/clientHeight |
| Element.clientWidth | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/clientWidth |
| Document.body | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/body |
| Document.documentElement | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/documentElement |
| Document.activeElement | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/activeElement |
| animationend 이벤트 | Chrome 79 2019.12 출시, Edge 18 2018.10 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 12.0 2020.06 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/animationend_event |
| mousedown 이벤트 | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/mousedown_event |
| click 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/click_event |
| keydown 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/keydown_event |
| Event.target | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/target |
| Event.currentTarget | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/currentTarget |
| Event.preventDefault() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/preventDefault |
| Element.querySelectorAll() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/querySelectorAll |
| NodeList 펼침 연산 | Chrome 51 2016.05 출시, Edge 79 2020.01 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/NodeList |
| HTMLElement.tabIndex | Chrome 1 2008.12 출시, Edge 18 2018.10 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex |
| Element.getClientRects() | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/getClientRects |
| Node.contains() | Chrome 16 2011.12 출시, Edge 12 2015.07 출시, Safari 1.1 2003.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Node/contains |
| HTMLElement.focus() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/HTMLElement/focus |
| focus() preventScroll 옵션 | Chrome 64 2018.01 출시, Edge 17 2018.04 출시, Safari 15 2021.09 출시, iOS Safari 15.5 2022.05 출시, 삼성 인터넷 미지원 | 삼성 인터넷 미지원, 옵션 무시 후 포커스 이동은 실행 | https://developer.mozilla.org/docs/Web/API/HTMLElement/focus |
| addEventListener() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener |
| removeEventListener() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener |
| KeyboardEvent.key | Chrome 51 2016.05 출시, Edge 12 2015.07 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/key |
| KeyboardEvent.shiftKey | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/shiftKey |
| KeyboardEvent.isComposing | Chrome 56 2017.01 출시, Edge 79 2020.01 출시, Safari 10.1 2017.03 출시 부분 지원, iOS Safari 10.3 2017.03 출시 부분 지원, 삼성 인터넷 6.0 2017.08 출시 | Safari, iOS Safari 부분 지원, IME 조합을 끝내는 키 입력에서 false 반환 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/isComposing |
| Window.innerWidth | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/innerWidth |
| Window.scrollY | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/scrollY |
| Window.scrollTo() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/scrollTo |
| CSSStyleDeclaration.setProperty() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 6 2012.07 출시, iOS Safari 6 2012.09 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/CSSStyleDeclaration/setProperty |
| CSSStyleDeclaration.removeProperty() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/CSSStyleDeclaration/removeProperty |
| Element.classList | Chrome 22 2012.09 출시, Edge 16 2017.10 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/classList |
| DOMTokenList.add(), DOMTokenList.remove() | Chrome 8 2010.12 출시, Edge 12 2015.07 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/DOMTokenList/add, https://developer.mozilla.org/docs/Web/API/DOMTokenList/remove |
| p | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/p |
| br | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/br |
| span | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/span |
| div | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/div |
| data-* | Chrome 7 2010.10 출시, Edge 12 2015.07 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/data-* |
| SVG svg viewBox | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/svg |
| SVG path | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/path |
| SVG circle | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/circle |
| fill | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill |
| stroke | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke |
| stroke-width | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-width |
| stroke-linecap | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linecap |
| stroke-linejoin | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-linejoin |
| stroke-dasharray | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dasharray |
| stroke-dashoffset | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stroke-dashoffset |
| SVG pathLength | Chrome 50 2016.04 출시, Edge 79 2020.01 출시, Safari 14 2020.09 출시, iOS Safari 14 2020.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/pathLength |
| SVG style | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/style |
| SVG g | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/g |
| translateX() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/translateX |
| translateY() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/transform-function/translateY |
| animation-delay | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-delay |
| Object.freeze() | Chrome 6 2010.09 출시, Edge 12 2015.07 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze |
| Array.prototype.filter() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/filter |
| Array.prototype.join() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/join |
| String.prototype.indexOf() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf |
| String.prototype.slice() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/slice |
| 템플릿 리터럴 | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals |
| box-shadow | Chrome 10 2011.03 출시, Edge 12 2015.07 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-shadow |
| overflow-x: auto | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-x |
| overscroll-behavior-x | Chrome 63 2017.12 출시 부분 지원, Edge 18 2018.10 출시, Safari 16 2022.09 출시 부분 지원, iOS Safari 16 2022.09 출시 부분 지원, 삼성 인터넷 8.0 2018.07 출시 부분 지원 | 부분 지원, Edge 외 대상 버전은 스크롤할 내용이 없는 스크롤 영역에 적용 안 됨 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x |
| scroll-padding-inline | Chrome 69 2018.09 출시, Edge 79 2020.01 출시, Safari 15 2021.09 출시, iOS Safari 15 2021.09 출시, 삼성 인터넷 10.0 2019.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline |
| width 미디어 특성 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/width |
| SVG defs | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/defs |
| SVG rect | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/rect |
| SVG linearGradient | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/linearGradient |
| SVG gradientTransform | Chrome 1 2008.12 출시, Edge 79 2020.01 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/gradientTransform |
| SVG gradientUnits | Chrome 1 2008.12 출시, Edge 79 2020.01 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/gradientUnits |
| SVG href | Chrome 50 2016.04 출시, Edge 12 2015.07 출시, Safari 12.1 2019.03 출시, iOS Safari 12.2 2019.03 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/href |
| SVG radialGradient | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/radialGradient |
| SVG stop | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 3 2009.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Element/stop |
| stop-color | Chrome 1 2008.12 출시, Edge 15 2017.04 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/stop-color |
| SVG transform | Chrome 36 2014.07 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/transform |
| SVG id | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/SVG/Reference/Attribute/id |
| pointerdown 이벤트 | Chrome 55 2016.12 출시, Edge 12 2015.07 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event |
| pointermove 이벤트 | Chrome 55 2016.12 출시, Edge 12 2015.07 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/pointermove_event |
| pointerup 이벤트 | Chrome 55 2016.12 출시, Edge 12 2015.07 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/pointerup_event |
| PointerEvent.pointerId | Chrome 55 2016.12 출시, Edge 12 2015.07 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/PointerEvent/pointerId |
| PointerEvent.pointerType | Chrome 55 2016.12 출시, Edge 12 2015.07 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/PointerEvent/pointerType |
| MouseEvent.button | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/MouseEvent/button |
| MouseEvent.buttons | Chrome 43 2015.05 출시, Edge 12 2015.07 출시, Safari 11.1 2018.04 출시, iOS Safari 11.3 2018.03 출시, 삼성 인터넷 4.0 2016.03 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/MouseEvent/buttons |
| MouseEvent.clientX | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/MouseEvent/clientX |
| Element.setPointerCapture() | Chrome 55 2016.12 출시, Edge 12 2015.07 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/setPointerCapture |
| selectstart 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.3 2005.04 출시, iOS Safari 미지원, 삼성 인터넷 1.0 2013.04 출시 | iOS Safari 미지원, 글자 선택 방지는 user-select: none 적용 | https://developer.mozilla.org/docs/Web/API/Node/selectstart_event |
| focusin 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 5 2010.06 출시, iOS Safari 4.2 2010.11 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/focusin_event |
| requestAnimationFrame() | Chrome 24 2013.01 출시, Edge 12 2015.07 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/requestAnimationFrame |
| cancelAnimationFrame() | Chrome 24 2013.01 출시, Edge 12 2015.07 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/cancelAnimationFrame |
| Event.stopPropagation() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Event/stopPropagation |
| Element.scrollLeft | Chrome 86 2020.10 출시, Edge 86 2020.10 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/scrollLeft |
| Element.scrollTo() behavior 옵션 | Chrome 61 2017.09 출시, Edge 79 2020.01 출시, Safari 14 2020.09 출시, iOS Safari 14 2020.09 출시, 삼성 인터넷 8.0 2018.07 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/scrollTo |
| Element.getBoundingClientRect() | Chrome 2 2009.05 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/getBoundingClientRect |
| getComputedStyle() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/getComputedStyle |
| scroll-padding-left, scroll-padding-right | Chrome 69 2018.09 출시, Edge 79 2020.01 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 10.0 2019.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-left, https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-right |
| Element.matches() | Chrome 33 2014.02 출시, Edge 15 2017.04 출시, Safari 8 2014.10 출시, iOS Safari 8 2014.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원, :focus-visible 선택자는 :focus-visible 행 기준 | https://developer.mozilla.org/docs/Web/API/Element/matches |
| Window.matchMedia() | Chrome 9 2011.02 출시, Edge 12 2015.07 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Window/matchMedia |
| MediaQueryList.matches | Chrome 9 2011.02 출시, Edge 12 2015.07 출시, Safari 5.1 2011.07 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/MediaQueryList/matches |
| Document.fonts | Chrome 35 2014.05 출시, Edge 79 2020.01 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Document/fonts |
| FontFaceSet.ready | Chrome 35 2014.05 출시, Edge 79 2020.01 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/FontFaceSet/ready |
| Promise.prototype.then() | Chrome 32 2014.01 출시, Edge 12 2015.07 출시, Safari 8 2014.10 출시, iOS Safari 8 2014.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise/then |
| Array.prototype.includes() | Chrome 47 2015.12 출시, Edge 14 2016.08 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/includes |
| Array.prototype.findIndex() | Chrome 45 2015.09 출시, Edge 12 2015.07 출시, Safari 8 2014.10 출시, iOS Safari 8 2014.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex |
| Array.prototype.map() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/map |
| Object.keys() | Chrome 5 2010.05 출시, Edge 12 2015.07 출시, Safari 5 2010.06 출시, iOS Safari 5 2011.10 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/keys |
| String.prototype.replace() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/replace |
| 배열 전개 구문 | Chrome 46 2015.10 출시, Edge 12 2015.07 출시, Safari 8 2014.10 출시, iOS Safari 8 2014.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Spread_syntax#spread_in_array_literals |
| Math.abs() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math/abs |
| parseFloat() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/parseFloat |
| em | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/length |
| display | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display |
| flex-wrap | Chrome 29 2013.08 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 2.0 2014.10 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap |
| left | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/left |
| vertical-align | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vertical-align |
| visibility | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/visibility |
| border-top | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-top |
| clip-path | Chrome 55 2016.12 출시, Edge 79 2020.01 출시, Safari 9.1 2016.03 출시, iOS Safari 9.3 2016.03 출시, 삼성 인터넷 6.0 2017.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path |
| inset() | Chrome 37 2014.08 출시, Edge 79 2020.01 출시, Safari 10.1 2017.03 출시, iOS Safari 10.3 2017.03 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/inset |
| transition-property | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-property |
| transition-duration | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-duration |
| content | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content |
| 다음 형제 결합자 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator |
| header | Chrome 5 2010.05 출시, Edge 12 2015.07 출시, Safari 5 2010.06 출시, iOS Safari 4.2 2010.11 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/header |
| ul | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/ul |
| li | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3 2007.10 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/li |
| String.prototype.startsWith() | Chrome 41 2015.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 3.0 2015.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith |
| String.prototype.toLowerCase() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase |
| Math.max() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math/max |
| Math.min() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Math/min |
| KeyboardEvent.altKey | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/altKey |
| KeyboardEvent.ctrlKey | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/ctrlKey |
| KeyboardEvent.metaKey | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/KeyboardEvent/metaKey |
| keyup 이벤트 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1.2 2004.02 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/API/Element/keyup_event |
| right | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/right |
| transition-timing-function | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function |
| transition-delay | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-delay |
| calc() 중첩 | Chrome 51 2016.05 출시, Edge 16 2017.10 출시, Safari 11 2017.09 출시, iOS Safari 11 2017.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/calc |
| hex-color | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/hex-color |
| style | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/style |
| Array.prototype.find() | Chrome 45 2015.09 출시, Edge 12 2015.07 출시, Safari 8 2014.10 출시, iOS Safari 8 2014.09 출시, 삼성 인터넷 5.0 2016.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/find |
| margin-inline | Chrome 87 2020.11 출시, Edge 87 2020.11 출시, Safari 14.1 2021.04 출시, iOS Safari 14.5 2021.04 출시, 삼성 인터넷 14.0 2021.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/margin-inline |
| :last-of-type | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 3.1 2008.03 출시, iOS Safari 2 2008.07 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:last-of-type |
| h2 | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/Heading_Elements |
| time | Chrome 62 2017.10 출시, Edge 14 2016.08 출시, Safari 7 2013.10 출시, iOS Safari 4 2010.06 출시, 삼성 인터넷 8.0 2018.07 출시 | 지원 | https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/time |
| Intl.DateTimeFormat() | Chrome 24 2013.01 출시, Edge 12 2015.07 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat |
| Intl.DateTimeFormat() hourCycle 옵션 | Chrome 73 2019.03 출시, Edge 18 2018.10 출시, Safari 13 2019.09 출시, iOS Safari 13 2019.09 출시, 삼성 인터넷 11.0 2019.12 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat |
| Intl.DateTimeFormat() IANA 시간대 이름 | Chrome 24 2013.01 출시, Edge 14 2016.08 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat |
| Intl.DateTimeFormat.prototype.format() | Chrome 24 2013.01 출시, Edge 12 2015.07 출시, Safari 10 2016.09 출시, iOS Safari 10 2016.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format |
| Date.prototype.getTime() | Chrome 1 2008.12 출시, Edge 12 2015.07 출시, Safari 1 2003.06 출시, iOS Safari 1 2007.06 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime |
| Date.prototype.toISOString() | Chrome 3 2009.09 출시, Edge 12 2015.07 출시, Safari 4 2009.06 출시, iOS Safari 3.2 2010.04 출시, 삼성 인터넷 1.0 2013.04 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString |
| Number.isNaN() | Chrome 25 2013.02 출시, Edge 12 2015.07 출시, Safari 9 2015.09 출시, iOS Safari 9 2015.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN |
| radial-gradient() | Chrome 26 2013.03 출시, Edge 12 2015.07 출시, Safari 7 2013.10 출시, iOS Safari 7 2013.09 출시, 삼성 인터넷 1.5 2013.09 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/gradient/radial-gradient |
| env() | Chrome 69 2018.09 출시, Edge 79 2020.01 출시, Safari 11.1 2018.04 출시, iOS Safari 11.3 2018.03 출시, 삼성 인터넷 10.0 2019.08 출시 | 지원 | https://developer.mozilla.org/docs/Web/CSS/Reference/Values/env |

## 변수
- 이름: README 11.1 CSS 변수 이름 기준, -- 뒤 하이픈으로 나뉜 단어는 최대 4개, 예: --a-b-c-d, 공통 mixin을 쓰는 묶음은 묶음 공통 이름 사용
- Sass 값: 각 컴포넌트 .module.scss 안에 내부 변수 $-base map 하나만 선언, 개별 Sass 변수와 지역 변수 작성 금지, 작성할 키가 없으면 $-base 생략
- $-base 키: 두 곳 이상에서 쓰는 값과 상태, 옵션에 따라 바뀌는 값만 작성, 한 곳에서만 쓰는 값은 그 속성에 직접 작성, 직접 작성하는 값도 색, 모서리, z-index처럼 토큰이 있는 값은 토큰 사용
- 상태, 옵션에 따라 바뀌는 값: 속성 이름 키 아래 'default'와 상태, 옵션 이름의 하위 map으로 작성, 예: 'track-color': ('default': transparent, 'scrollable': map.get(color.$gray, '10')), 하위 map에는 'default'와 다른 값만 작성, 같은 값 중복 금지
- CSS 변수로 출력하는 키는 CSS 변수 이름에서 컴포넌트 이름을 뺀 부분, 예: 키 border-color는 변수 --{컴포넌트}-border-color
- CSS 변수: 상태, 옵션에 따라 바뀌는 값만 출력, 최상위 클래스에서 'default' 값으로 선언, 상태, 옵션 규칙에서 같은 이름의 변수만 해당 값으로 다시 선언
- CSS 변수 값에 map.get을 쓸 때 #{}로 감싸서 출력
- 다른 값에서 나오는 값은 숫자로 풀어 쓰지 않고 $-base 키나 mixin 인자로 계산식 작성
- 한 컴포넌트에서만 쓰는 값으로 _variables.scss 전역 변수 작성 금지
- 여러 컴포넌트에서 함께 바뀌어야 하는 값은 src/styles/의 공통 변수 하나로 작성, 예: typo.$page-title-line-height
- 부모 요소에 선언한 속성을 자식이 상속받는 방식과 currentcolor로 다른 요소의 색을 따라가는 방식 금지, global.scss의 html, body 기본값은 예외로 상속 적용, 컴포넌트에서 같은 값 다시 선언 금지
- var() 대체값은 공통 mixin에서 공통 기본값을 지정할 때만 사용, 미지원 단위의 같은 속성 2줄 선언은 대상 아님
- 공통 mixin: 묶음 전체가 쓰는 값만 작성, 일부 컴포넌트만 쓰는 값은 그 컴포넌트에서 선언, global.scss 초기화에 있는 선언 다시 작성 금지
- transition은 속성이 바뀌는 그 요소에 선언

## 색
- 시안 색상 코드는 src/styles/base/_color.scss의 같은 값 토큰으로 변환, 직접 쓴 색상 코드 금지

## 그림자
- 효과용 box-shadow 금지, 테두리 대체용 inset만 허용

## 바깥 여백
- 화면 좌우, 위아래 여백은 화면 작업 때 사용하는 곳에서 지정

## layer
- 위치와 작성 방식은 README 11.3 기준

## README 동기화
- README에 소스가 실린 파일을 수정하면 README 소스도 같은 내용으로 변경
- 새 컴포넌트 추가 시 README 폴더 구조, 11.1 변수 표, 11.3 layer 표 갱신