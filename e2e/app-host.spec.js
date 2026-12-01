import { test, expect } from './fixtures/base.js'
import { siteUrl } from '../src/utils/routes.js'

// 1.7.20: the builder and the share page live on app.portifycv.app, the
// content pages on portifycv.app. Locally (and here) it is one origin, so
// the address rules are checked directly and the language hand-off through
// the builder's ?lang=.

test('addresses go to the host that serves them', () => {
  expect(siteUrl('/cv?template=modern', 'portifycv.app')).toBe('https://app.portifycv.app/cv?template=modern')
  expect(siteUrl('/view#data=abc', 'portifycv.app')).toBe('https://app.portifycv.app/view#data=abc')
  expect(siteUrl('/fi/tietoa', 'app.portifycv.app')).toBe('https://portifycv.app/fi/tietoa')
  expect(siteUrl('/', 'app.portifycv.app')).toBe('https://portifycv.app/')
  expect(siteUrl('/cv', 'app.portifycv.app')).toBe('/cv')
  expect(siteUrl('/about', 'portifycv.app')).toBe('/about')
  expect(siteUrl('/cv', 'localhost')).toBe('/cv')
})

test('?lang= sets the builder\'s language and leaves the address', async ({ page }) => {
  await page.goto('/cv?lang=fi')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fi')
  await expect(page).toHaveURL(/\/cv$/)
  expect(await page.evaluate(() => localStorage.getItem('ui-locale'))).toBe('fi')
})

test('?lang=en from an English page keeps a Swedish builder', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      localStorage.setItem('ui-locale', 'sv')
      sessionStorage.setItem('seeded', '1')
    }
  })
  await page.goto('/cv?lang=en')
  await expect(page.locator('html')).toHaveAttribute('lang', 'sv')
})

test('an unknown ?lang= changes nothing and is removed', async ({ page }) => {
  await page.goto('/cv?lang=de')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page).toHaveURL(/\/cv$/)
})
