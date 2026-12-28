import { readFile } from 'node:fs/promises'
import { test, expect } from './fixtures/base.js'
import { pdfText } from './helpers/pdfFile.js'
import { downloadFromPdfPreview } from './helpers/pdfPreview.js'
import { waitForStableLayout } from './helpers/layoutAudit.js'
import { cvTemplates } from '../src/utils/cvTemplates.js'
import { createInitialCvData } from '../src/utils/cvForm.js'
import { cv as cvText } from '../src/i18n/cv/index.js'

// A certificate's end date shows in every template that lists certificates,
// in the CV's own language, and only when it is filled in (1.8.8). Only
// Graduate and the flat renderer showed it before.

const templates = cvTemplates.filter((template) =>
  [...template.primarySections, ...template.secondarySections].includes('certificates'))
// Timeline, Navy and Modern Orange keep their own markup in ATS mode and
// already print the date there, so it must not appear twice.
const OWN_ATS_LAYOUT = ['timeline', 'navyProfessional', 'modernOrange']

const PREVIEW = '.app-shell__preview [data-export-variant]'
const certificate = (fields) => ({ name: '', issuer: '', year: '', credentialUrl: '', expiry: '', ...fields })

function createCv(cvLanguage) {
  return {
    ...createInitialCvData(),
    fullName: 'Test Person',
    title: 'Warehouse worker',
    cvLanguage,
    certificates: [
      certificate({ name: 'Forklift licence', issuer: 'Finnish Institute of Occupational Safety Training', year: '2021', expiry: '31.12.2087' }),
      certificate({ name: 'Hygiene passport', expiry: '2088' }),
      certificate({ name: 'First aid course', issuer: 'Red Cross', year: '2024' }),
    ],
  }
}

async function openCv(page, templateId, data) {
  await page.goto(`/cv?template=${templateId}`)
  await page.getByRole('tab', { name: 'Classic' }).click()
  await page.locator('input[type="file"][accept=".json,application/json"]').setInputFiles({
    name: 'cv.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(data)),
  })
  await expect(page.locator(PREVIEW).first()).toContainText('First aid course')
  await waitForStableLayout(page)
}

const count = (text, needle) => text.split(needle).length - 1

async function expectDatesOnce(page, locale) {
  const text = (await page.locator(PREVIEW).first().textContent()).replace(/\s+/g, ' ')
  const expires = (date) => cvText.t(locale, 'certificate.expires', { date })
  expect(count(text, expires('31.12.2087')), expires('31.12.2087')).toBe(1)
  expect(count(text, expires('2088')), expires('2088')).toBe(1)
  // The certificate without a date gets no label. The label's first word
  // stands for it, since the date can sit mid-phrase ("Voimassa 2088 asti").
  expect(count(text, expires('').trim().split(/\s+/)[0]), 'labels').toBe(2)
}

test('only Minimal and Colorful Compact have no certificates section', () => {
  const without = cvTemplates.filter((template) => !templates.includes(template)).map(({ id }) => id)
  expect(without.sort()).toEqual(['colorfulCompact', 'minimal'])
})

for (const template of templates) {
  for (const locale of ['en', 'fi', 'sv']) {
    test(`certificate expiry / ${template.id} / ${locale}`, async ({ page }) => {
      await openCv(page, template.id, createCv(locale))
      await expectDatesOnce(page, locale)

      // The longer line stays inside its certificate's section.
      const overflow = await page.locator(`${PREVIEW} [data-export-section="certificates"]`).first()
        .evaluate((section) => section.scrollWidth - section.clientWidth)
      expect(overflow, 'horizontal overflow').toBeLessThanOrEqual(1)
    })
  }

  test(`certificate expiry / ${template.id} / designer PDF @slow`, async ({ page }, testInfo) => {
    test.setTimeout(90_000)
    await openCv(page, template.id, createCv('en'))
    await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click()
    await page.getByRole('menuitem', { name: 'PDF' }).click()
    const path = testInfo.outputPath('cv.pdf')
    await (await downloadFromPdfPreview(page)).saveAs(path)
    const text = pdfText(new TextDecoder('windows-1252').decode(await readFile(path)))
    expect(text).toContain('31.12.2087')
    expect(text).toContain('2088')
  })
}

for (const templateId of OWN_ATS_LAYOUT) {
  test(`certificate expiry / ${templateId} / once in ATS mode`, async ({ page }) => {
    await openCv(page, templateId, createCv('en'))
    await page.getByRole('banner').getByRole('button', { name: 'More actions' }).click()
    await page.getByRole('menuitem', { name: 'Settings' }).click()
    await page.getByRole('dialog', { name: 'Settings' }).locator('.toggle-switch').first().click()
    await page.keyboard.press('Escape')
    await expectDatesOnce(page, 'en')
  })
}
