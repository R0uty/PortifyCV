import { test, expect } from './fixtures/base.js'
import { ROUTES, ROUTES_FI } from '../src/utils/routes.js'

// 1.7.16: the ATS guide's and the skills guide's closing buttons open the
// builder on the tool they name (?open=ats / ?open=skills), and the builder
// strips the parameter so a reload doesn't reopen it. playwright.config.js
// stores Classic as the builder mode; the Direct Edit case sets it back.

test('the ATS guide\'s button opens the builder on the ATS check', async ({ page }) => {
  await page.goto(ROUTES.atsGuide)
  await page.locator('.legal-page__cta').getByRole('button', { name: 'Check your ATS score' }).click()
  await expect(page).toHaveURL(/\/cv$/)
  await expect(page.getByRole('dialog', { name: 'ATS score & suggestions' })).toBeVisible()
})

test('the skills guide\'s button opens the Skills section in Direct Edit', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem('portifycv-builder-mode', 'direct'))
  await page.goto(ROUTES.cvSkills)
  await page.locator('.legal-page__cta').getByRole('button', { name: 'Add your skills now' }).click()
  await expect(page).toHaveURL(/\/cv$/)
  const popup = page.locator('.direct-edit-popup')
  await expect(popup).toBeVisible()
  await expect(popup.locator('.direct-edit-popup__title')).toContainText('Skills')
  await expect(page.getByRole('navigation', { name: 'Section navigation' }).getByRole('button', { name: 'Skills' }))
    .toHaveAttribute('aria-current', 'true')
})

test('the Finnish skills guide\'s button opens the Skills form in Classic', async ({ page }) => {
  await page.goto(ROUTES_FI.cvSkills)
  await page.locator('.legal-page__cta').getByRole('button').click()
  await expect(page).toHaveURL(/\/cv$/)
  await expect(page.locator('#section-skills')).toBeInViewport()
})

test('in Classic, ?open=skills scrolls to the Skills form and focuses it', async ({ page }) => {
  await page.goto('/cv?open=skills')
  await expect(page).toHaveURL(/\/cv$/)
  const section = page.locator('#section-skills')
  await expect(section).toBeInViewport()
  await expect.poll(() => section.evaluate((el) => el.contains(document.activeElement))).toBe(true)
})

test('an unknown ?open= value opens nothing and is stripped', async ({ page }) => {
  await page.goto('/cv?open=settings')
  await expect(page).toHaveURL(/\/cv$/)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('.direct-edit-popup')).toHaveCount(0)
})
