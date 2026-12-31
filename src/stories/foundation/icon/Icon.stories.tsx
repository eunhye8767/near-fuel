// src/stories/foundation/icon/Icon.stories.tsx

import Image, { type StaticImageData } from 'next/image';
import preview from '@sb-config/preview';
import SvgIcon, { ICON_NAMES, LOGO_NAMES } from '@/components/icon/SvgIcon';
import '@/stories/foundation/guide.scss';
import styles from './Icon.module.scss';

interface Item {
  // 확장자를 뺀 파일명
  name: string;
  format: 'svg' | 'png';
  // png 이미지
  image?: StaticImageData;
}

// png 로고 폴더 일괄 로드
const LOGO_PNGS = import.meta.glob<StaticImageData>('./*.png', {
  base: '../../../assets/images/logo',
  import: 'default',
  eager: true,
});

// 파일명 오름차순 정렬
function sortByName(items: Item[]) {
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}

const GROUPS = [
  {
    title: 'Icon',
    logo: false,
    items: sortByName(
      ICON_NAMES.map((name): Item => ({ name, format: 'svg' })),
    ),
  },
  {
    title: 'Logo',
    logo: true,
    items: sortByName([
      ...LOGO_NAMES.map((name): Item => ({ name, format: 'svg' })),
      ...Object.entries(LOGO_PNGS).map(([path, image]): Item => ({
        name: path.replace(/^\.\/|\.png$/g, ''),
        format: 'png',
        image,
      })),
    ]),
  },
];

function AssetList() {
  return (
    <div className={styles.sections}>
      {GROUPS.map((group) => (
        <section key={group.title} className={styles.section}>
          <h2 className={styles['sub-title']}>{group.title}</h2>
          <ul className={styles.items}>
            {group.items.map((item) => (
              <li key={`${item.name}.${item.format}`} className={styles.item}>
                <span className={styles.frame}>
                  {item.image ? (
                    <Image className={styles.image} src={item.image} alt="" />
                  ) : (
                    <SvgIcon
                      name={item.name}
                      logo={group.logo}
                      className={group.logo ? styles.logo : styles.icon}
                    />
                  )}
                </span>
                <strong className={styles.name}>{item.name}</strong>
                <code className={styles.format}>{item.format}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const meta = preview.meta({
  title: 'Foundation/Icon',
});

export const Default = meta.story({
  render: () => <AssetList />,
});
