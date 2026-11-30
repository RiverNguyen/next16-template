import type { MetadataRoute } from 'next'

import { env } from '@/configs/env'
import ROUTES from '@/configs/routes'

const STATIC_PATHS = [ROUTES.home, ROUTES.about] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.NEXT_PUBLIC_DOMAIN.replace(/\/$/, '')

  return STATIC_PATHS.map((path) => ({
    url: `${base}${path === '/' ? '' : path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '/' ? 1 : 0.7,
  }))
}
