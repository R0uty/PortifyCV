import { test, expect } from './fixtures/base.js'

// Guides that state facts about licences, law or permits list the official
// pages they were checked against, as plain links to the outside site.
for (const path of ['/nurse-cv-examples', '/fi/sairaanhoitajan-cv-esimerkit', '/fi/toihin-suomeen-ulkomailta',
  '/finnish-cv-examples', '/fi/tietoturva-alan-cv-esimerkit']) {
  test(`${path} lists its sources`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(path)
    const links = page.locator('.guide__sources a')
    await expect(links.first()).toBeVisible()
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', /^https:\/\//)
      await expect(link).toHaveAttribute('rel', /noopener/)
      await expect(link).toHaveAttribute('hreflang', /^(en|fi)$/)
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('a guide without sources has no Sources heading', async ({ page }) => {
  await page.goto('/cv-skills-examples')
  await expect(page.locator('.guide__content')).toBeVisible()
  await expect(page.locator('.guide__sources')).toHaveCount(0)
})
