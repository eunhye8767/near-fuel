// src/stories/iconNames.ts

// Controls 아이콘 선택 목록, icon 폴더 파일명
export const ICON_NAMES = Object.keys(
  import.meta.glob('../assets/images/icon/*.svg'),
).map((path) => path.replace(/^.*\/|\.svg$/g, ''));
