import localFont from "next/font/local";

export const pretendard = localFont({
  src: [
    { path: "../assets/fonts/Pretendard-Thin.otf", weight: "100" },
    { path: "../assets/fonts/Pretendard-ExtraLight.otf", weight: "200" },
    { path: "../assets/fonts/Pretendard-Light.otf", weight: "300" },
    { path: "../assets/fonts/Pretendard-Regular.otf", weight: "400" },
    { path: "../assets/fonts/Pretendard-Medium.otf", weight: "500" },
    { path: "../assets/fonts/Pretendard-SemiBold.otf", weight: "600" },
    { path: "../assets/fonts/Pretendard-Bold.otf", weight: "700" },
    { path: "../assets/fonts/Pretendard-ExtraBold.otf", weight: "800" },
    { path: "../assets/fonts/Pretendard-Black.otf", weight: "900" },
  ],
  variable: "--font-pretendard",
  // 사용 굵기만 다운로드
  preload: false,
});

export const aggro = localFont({
  src: [
    { path: "../assets/fonts/SB_AggroOTF_L.otf", weight: "300" },
    { path: "../assets/fonts/SB_AggroOTF_M.otf", weight: "500" },
    { path: "../assets/fonts/SB_AggroOTF_B.otf", weight: "700" },
  ],
  variable: "--font-aggro",
  preload: false,
});
