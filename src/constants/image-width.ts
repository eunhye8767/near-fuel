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
    maxScreen: 640,
    // 사진 너비의 화면 너비 비율 vw
    viewport: 50,
  },
  phone: {
    // 폰 최대 너비 px
    max: 390,
    // 768 이상 1023 이하 폰 너비의 화면 너비 비율 vw
    tabletViewport: 62,
    // 768 미만 폰 너비의 화면 너비 비율 vw
    mobileViewport: 92,
  },
  archive: {
    // 1024 이상 카드 너비 px
    pc: 380,
    // 1023 이하 카드 너비 vw
    viewport: 80,
  },
});
