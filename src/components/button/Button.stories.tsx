// src/components/button/Button.stories.tsx

import preview from '@sb-config/preview';
import { ICON_NAMES } from '@/components/icon/SvgIcon';
import Button from './Button';
import storyStyles from './Button.stories.module.scss';

// 말줄임 확인용 너비
const ELLIPSIS_WIDTH = '10rem';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  args: {
    variant: 'default',
    size: 'm',
    capsule: false,
    spinOnClick: false,
    disabled: false,
    children: '닫기',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'primary', 'primaryText'],
    },
    size: { control: 'inline-radio', options: ['s', 'm'] },
    capsule: { control: 'boolean' },
    spinOnClick: { control: 'boolean' },
    iconLeft: { control: 'select', options: ICON_NAMES },
    iconRight: { control: 'select', options: ICON_NAMES },
    target: { control: 'inline-radio', options: ['_self', '_blank'] },
    children: { control: 'text' },
  },
});

// 얼럿 닫기
export const Default = meta.story();

// 얼럿 주소 검색
export const Primary = meta.story({
  args: { variant: 'primary', children: '주소 검색' },
});

// 권한 없음 주소 검색, 아이콘 색은 스토리 전용 클래스
export const PermissionSearch = meta.story({
  args: {
    iconLeft: 'search-line',
    children: '주소 검색',
    className: storyStyles['permission-search'],
  },
});

// 더보기, 간격 4와 누름 시 크기 0.98은 스토리 전용 클래스
export const More = meta.story({
  args: {
    iconRight: 'chevron-down-line',
    children: '더보기',
    className: storyStyles.more,
  },
});

// 서울 구로구 ○○동, 너비 제한 없이 시안 모양 확인
export const CurrentAddress = meta.story({
  args: {
    size: 's',
    capsule: true,
    iconLeft: 'map-pin-line',
    iconRight: 'chevron-down-line',
    children: '서울 구로구 ○○동',
  },
});

// 이 위치에서 다시 찾기, 클릭 시 아이콘 회전
export const SearchAgain = meta.story({
  args: {
    variant: 'primaryText',
    size: 's',
    capsule: true,
    iconLeft: 'refresh-line',
    spinOnClick: true,
    children: '이 위치에서 다시 찾기',
  },
});

export const Disabled = meta.story({ args: { disabled: true } });

export const Ellipsis = meta.story({
  args: {
    iconRight: 'chevron-down-line',
    children: '검색 결과 주소 목록 전체 더보기',
  },
  decorators: [
    (Story) => (
      <div style={{ width: ELLIPSIS_WIDTH }}>
        <Story />
      </div>
    ),
  ],
});

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
