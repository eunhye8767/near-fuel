// src/app/guide/typography/page.tsx

import type { Metadata } from 'next';
import GuideDoc from '../_components/GuideDoc';
import TypographyTabs from './TypographyTabs';

export const metadata: Metadata = {
  title: '타이포그래피 | 내 주변 주유소 화면산출물',
};

export default function TypographyGuidePage() {
  return (
    <GuideDoc title="타이포그래피">
      <TypographyTabs />
    </GuideDoc>
  );
}
