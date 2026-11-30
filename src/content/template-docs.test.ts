import { describe, expect, it } from 'vitest'

import { FOLDERS, STACK } from './template-docs'

describe('template-docs', () => {
  it('lists core stack without next-intl', () => {
    expect(STACK).toContain('Next.js 16')
    expect(STACK).not.toContain('next-intl')
  })

  it('documents app and configs folders', () => {
    const paths = FOLDERS.map((folder) => folder.path)
    expect(paths).toContain('src/app/')
    expect(paths).toContain('src/configs/')
    expect(paths).not.toContain('src/i18n/')
    expect(paths).not.toContain('messages/')
  })
})
