// src/app/guide/color/page.tsx

import type { Metadata } from 'next';
import GuideDoc from '../_components/GuideDoc';
import ColorTabs from './ColorTabs';

export const metadata: Metadata = {
  title: '컬러 | 내 주변 주유소 화면산출물',
};

export default function ColorGuidePage() {
  return (
    <GuideDoc title="컬러">
      <ColorTabs />
    </GuideDoc>
  );
}
