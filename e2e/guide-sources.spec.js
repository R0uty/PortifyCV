import { test, expect } from './fixtures/base.js'

// Guides that state facts about licences, law or permits list the official
// pages they were checked against, as plain links to the outside site.
for (const path of ['/nurse-cv-examples', '/fi/sairaanhoitajan-cv-esimerkit', '/fi/toihin-suomeen-ulkomailta',
  '/accountant-cv-examples', '/fi/kokin-cv-esimerkit', '/project-manager-cv-examples',
  '/finnish-cv-examples', '/fi/tietoturva-alan-cv-esimerkit',
  '/summer-job-application-finland', '/fi/kesatyohakemus-ja-cv', '/fi/suosittelijat-ja-tyotodistus', '/career-change-cv',
  '/job-interview-questions-finland', '/fi/tyohaastattelun-kysymykset', '/fi/avoin-hakemus', '/photo-and-personal-details-on-a-cv',
  '/job-offer-and-contract-finland', '/fi/tyotarjous-ja-tyosopimus', '/fi/asiakaspalvelijan-cv-esimerkit', '/practical-nurse-cv-examples', '/fi/varastotyontekijan-ja-kuljettajan-cv-esimerkit']) {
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

// Every guide links to About's section on how the guides are written, and
// the page opens on that section, not at its top.
for (const [path, address, heading] of [
  ['/cv-skills-examples', '/about#how-we-write', 'How we write our guides'],
  ['/fi/suomalainen-cv', '/fi/tietoa#how-we-write', 'Miten oppaat kirjoitetaan'],
]) {
  test(`${path} links to how the guides are written`, async ({ page }) => {
    await page.goto(path)
    const link = page.locator('.guide__method a')
    await expect(link).toHaveAttribute('href', address)
    await link.click()
    await expect(page).toHaveURL((url) => `${url.pathname}${url.hash}` === address)
    await expect(page.getByRole('heading', { name: heading })).toBeInViewport()
  })
}
