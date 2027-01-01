// src/app/sitemap.ts

import type { MetadataRoute } from 'next';
import site from '@/data/site.json';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }];
}
