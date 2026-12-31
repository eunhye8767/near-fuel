// src/constants/image-width.ts

// 이미지 sizes 계산용 너비
export const IMAGE_WIDTH = Object.freeze({
  editor: {
    // 코드 창 최대 너비 px
    max: 1280,
    // 코드 창 너비의 화면 너비 비율 vw
    viewport: 90,
  },
  photo: {
    // 사진 최대 너비 px
    max: 320,
    // 사진이 최대 너비에 도달하는 화면 너비 px
    maxScreen: 1024,
    // 사진 너비의 화면 너비 비율 vw
    viewport: 44,
  },
  phone: {
    // 폰 최대 너비 px
    max: 520,
    // 폰이 최대 너비에 도달하는 화면 너비 px
    maxScreen: 1280,
    // 768 이상 폰 너비의 화면 너비 비율 vw
    tabletViewport: 50,
    // 768 미만 폰 너비의 화면 너비 비율 vw
    mobileViewport: 74,
  },
  archive: {
    // 1024 이상 카드 너비 px
    pc: 380,
    // 1023 이하 카드 너비 vw
    viewport: 80,
  },
});
