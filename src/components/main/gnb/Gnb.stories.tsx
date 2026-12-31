// src/components/main/gnb/Gnb.stories.tsx

import preview from '@sb-config/preview';
import Gnb from './Gnb';
import styles from './Gnb.stories.module.scss';

const meta = preview.meta({
  title: 'Components/Gnb',
  component: Gnb,
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div className={styles.container}>
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story();

export const Hover = meta.story({ parameters: { pseudo: { hover: true } } });

export const Active = meta.story({ parameters: { pseudo: { active: true } } });

export const FocusVisible = meta.story({
  parameters: { pseudo: { focusVisible: true } },
});
