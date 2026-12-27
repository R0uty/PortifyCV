import { test, expect } from './fixtures/base.js'
import { ROUTES, ROUTES_FI } from '../src/utils/routes.js'
import { VIEW_HEAD } from '../src/utils/pageMeta.js'

// 1.6.35: every content page also lives under /fi/…, in Finnish. The address
// decides the language; the header switch moves to the twin page; links on
// a Finnish page stay Finnish; each page names its twin with hreflang.
const alternates = (page) => page.evaluate(() => Object.fromEntries(
  [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [link.hreflang, new URL(link.href).pathname]),
))

for (const [view, path] of Object.entries(ROUTES_FI)) {
  test(`${path} is the Finnish ${view} page`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page).toHaveTitle(VIEW_HEAD[view].titleFi)
    expect(await page.evaluate(() => document.documentElement.lang)).toBe('fi')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://portifycv.app${path}`)
    expect(await alternates(page)).toEqual({ en: ROUTES[view], fi: path, 'x-default': ROUTES[view] })
  })
}

test('a Finnish page links only to Finnish pages (and the builder)', async ({ page }) => {
  await page.goto('/fi/nain-kirjoitat-cvn')
  const hrefs = await page.locator('a[href^="/"]').evaluateAll((links) => links.map((a) => a.getAttribute('href')))
  const english = hrefs.filter((href) => !href.startsWith('/fi') && !href.startsWith('/cv') && !href.startsWith('/thumbnails'))
  expect(english).toEqual([])
  expect(hrefs).toContain('/fi/ilmaiset-cv-pohjat/developer')
})

test('the Finnish About page links to the Finnish privacy policy', async ({ page }) => {
  await page.goto('/fi/tietoa')
  const links = page.locator('.legal-page a[href^="/"]')
  await expect(links).toHaveCount(2)
  for (const link of await links.all()) await expect(link).toHaveAttribute('href', ROUTES_FI.privacy)
  await links.first().click()
  await expect(page).toHaveURL(new RegExp(`${ROUTES_FI.privacy}$`))
})

test('the language switch moves to the twin page and back, keeping the query', async ({ page }) => {
  await page.goto('/free-cv-templates?field=tech')
  await page.getByRole('button', { name: 'Switch language' }).click()
  await expect(page).toHaveURL(/\/fi\/ilmaiset-cv-pohjat\?field=tech$/)
  await expect(page.locator('h1')).toHaveText('Ilmaiset CV-pohjat')
  await page.getByRole('button', { name: 'Vaihda kieli' }).click()
  await expect(page).toHaveURL(/\/free-cv-templates\?field=tech$/)
  await page.goBack()
  await expect(page).toHaveURL(/\/fi\/ilmaiset-cv-pohjat\?field=tech$/)
  await expect(page.locator('h1')).toHaveText('Ilmaiset CV-pohjat')
})

test('a Finnish template page has Finnish metadata and opens the builder in Finnish', async ({ page }) => {
  await page.goto('/fi/ilmaiset-cv-pohjat/developer')
  await expect(page).toHaveTitle('Kehittäjä – CV-pohja - PortifyCV')
  expect(await alternates(page)).toEqual({
    en: '/free-cv-templates/developer', fi: '/fi/ilmaiset-cv-pohjat/developer', 'x-default': '/free-cv-templates/developer',
  })
  await page.getByRole('banner').getByRole('button', { name: 'Tee CV' }).click()
  await expect(page).toHaveURL(/\/cv$/)
  await expect(page.getByRole('tab', { name: 'Suora muokkaus' })).toBeVisible()
})

test('the address wins over a saved language', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem('ui-locale', 'fi'))
  await page.goto('/about')
  await expect(page.locator('h1')).toHaveText('About PortifyCV')
  expect(await page.evaluate(() => document.documentElement.lang)).toBe('en')
})

test('the FAQ link on a Finnish page goes to the Finnish FAQ', async ({ page }) => {
  await page.goto('/fi/tietoa')
  await page.getByRole('navigation', { name: 'Sivuston valikko' }).getByRole('link', { name: 'UKK' }).click()
  await expect(page).toHaveURL(/\/fi#faq$/)
  await expect(page.locator('#faq h2')).toHaveText('Usein kysytyt kysymykset')
})

// 1.6.47: each template page shares its own image, in its language; other
// pages share the default, including after an in-app navigation away.
test('template pages set their own share image, and it loads', async ({ page, request }) => {
  for (const [path, image] of [
    ['/free-cv-templates/developer', '/thumbnails/og/developer-en.jpg'],
    ['/fi/ilmaiset-cv-pohjat/developer', '/thumbnails/og/developer-fi.jpg'],
  ]) {
    await page.goto(path)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `https://portifycv.app${image}`)
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', `https://portifycv.app${image}`)
    const response = await request.get(image)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('image/jpeg')
  }
  await page.locator('.template-page__breadcrumb a').first().click()
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://portifycv.app/PortifyCV.jpg')
})

// 1.7.15: the Finnish free-templates page answers what its searches ask
// ("cv pohja kuvalla", "ilmainen cv:n lataus"): which templates take a
// photo, and how the free PDF download works, in Finnish alt text too.
test('the Finnish free-templates page covers photo templates and the free PDF download', async ({ page }) => {
  await page.goto('/fi/ilmaiset-cv-pohjat')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', VIEW_HEAD.freeTemplates.descriptionFi)
  await expect(page.getByRole('heading', { level: 2, name: 'CV-pohja kuvalla' })).toBeVisible()
  await expect(page.getByText('Minimalisti ja Klassinen ammattilainen ovat pelkkää typografiaa ilman kuvaa.', { exact: false })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Näin lataat CV:n ilmaiseksi PDF:nä' })).toBeVisible()
  await expect(page.locator('.templates-page-guide__steps li')).toHaveCount(3)

  const card = (name) => page.locator('.templates-page-card').filter({ has: page.locator('a.templates-page-card__name', { hasText: new RegExp(`^${name}$`) }) })
  await expect(card('Kehittäjä').locator('.templates-page-card__badge')).toHaveText('Kuvalla')
  await expect(card('Minimalisti').locator('.templates-page-card__badge')).toHaveCount(0)
  await expect(page.locator('.templates-page-card__badge')).toHaveCount(16)
  await expect(card('Kehittäjä').locator('.templates-page-card__thumb img')).toHaveAttribute('alt', /^Kehittäjä – CV-pohja kuvalla, tyyli /)
  await expect(card('Minimalisti').locator('.templates-page-card__thumb img')).toHaveAttribute('alt', /^Minimalisti – CV-pohja, tyyli /)

  await page.getByRole('link', { name: 'Katso Muotokuva-pohja, jossa kuva on asettelun keskiössä' }).click()
  await expect(page).toHaveURL(/\/fi\/ilmaiset-cv-pohjat\/portrait$/)
  await page.goBack()
  await page.getByRole('link', { name: 'Lue koko CV-editorin käyttöopas' }).click()
  await expect(page).toHaveURL(/\/fi\/cv-editorin-kayttoopas$/)
})
