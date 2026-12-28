// src/components/empty/Empty.stories.tsx

import { fn } from 'storybook/test';
import preview from '@sb-config/preview';
import Empty from './Empty';

const meta = preview.meta({
  title: 'Components/Empty',
  component: Empty,
  parameters: { layout: 'centered' },
  args: {
    type: 'empty',
    title: '현재 3km 안에\n현대오일뱅크 주유소가 없습니다.',
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['empty', 'error'] },
  },
});

// 목록 빈 화면
export const Default = meta.story({
  args: { icon: 'location-radius', highlight: '3km' },
});

// 위치 권한 없음
export const NoLocation = meta.story({
  args: {
    title: '현재 위치를 확인할 수 없습니다.',
    message: '위치 권한을 허용하거나\n주소를 검색해 주세요.',
    button: {
      label: '주소 검색',
      icon: 'search-status',
      motion: true,
      onClick: fn(),
    },
  },
});

// 검색 결과 없음
export const NoResult = meta.story({
  args: {
    keyword: '○○○',
    title: '검색 결과가 없습니다.',
    message: '동, 도로명, 건물명을\n다시 확인해 주세요.',
  },
});

// 오류, 문구 확정 전, map-route 아이콘 표시 확인
export const ApiError = meta.story({
  args: {
    type: 'error',
    title: '정보를 불러오지 못했습니다.',
  },
});
