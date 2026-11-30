import { expect, test } from '@playwright/test'

test('home renders docs overview', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('about page is reachable', async ({ page }) => {
  await page.goto('/about')
  await expect(page).toHaveURL(/\/about/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})
