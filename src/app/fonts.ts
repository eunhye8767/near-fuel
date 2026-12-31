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
