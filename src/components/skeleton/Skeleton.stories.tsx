// src/components/skeleton/Skeleton.stories.tsx

import preview from '@sb-config/preview';
import StationItem from '@/components/station-item/StationItem';
import Skeleton from './Skeleton';
import styles from './Skeleton.stories.module.scss';

const STATIONS = [
  { name: '한빛주유소', distance: 0.5, value: 1650 },
  { name: '한빛셀프주유소', distance: 0.8, value: 1665 },
  { name: '한빛에너지주유소', distance: 1.2, value: 1672 },
];

const meta = preview.meta({
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
    controls: { exclude: ['fallback', 'children'] },
  },
  args: {
    loading: true,
    fallback: (
      <div className={styles.list}>
        {STATIONS.map(({ name }) => (
          <StationItem key={name} loading />
        ))}
      </div>
    ),
    children: (
      <div className={styles.list}>
        {STATIONS.map((station) => (
          <StationItem
            key={station.name}
            {...station}
            target="gas"
            address="서울 구로구 디지털로 127"
            href="https://map.kakao.com/"
            onSelect={() => {}}
          />
        ))}
      </div>
    ),
  },
  render: (args) => (
    <div className={styles.container}>
      <Skeleton {...args} />
    </div>
  ),
});

// Controls의 loading을 false로 바꿔 스켈레톤 해제 확인
export const Default = meta.story();
