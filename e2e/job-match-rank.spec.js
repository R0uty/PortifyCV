import { test, expect } from './fixtures/base.js'

// The ATS panel's "Compare with my saved CVs" (1.7.23,
// src/hooks/useJobAdRanking.js, src/utils/jobMatch.js's rankCvsForJobAd):
// every saved CV and the one on screen scored against the pasted ad on one
// shared requirement list. Saved CVs are read only when Compare is pressed.
// The ranking rules are checked by scripts/check-job-match.mjs; this is the
// panel around them. The suite opens the builder in Classic mode
// (playwright.config.js).

const AD = `Senior Frontend Developer
We are looking for a developer to join our team in Helsinki. Requirements: React,
TypeScript, CSS and accessibility (WCAG), testing with Playwright, CI/CD pipelines.
Nice to have: design systems and Figma.`

const fullName = (page) => page.getByRole('textbox', { name: /Full name/ })
const savedCvsDialog = (page) => page.getByRole('dialog', { name: 'My CVs' })
const compareButton = (panel) => panel.getByRole('button', { name: /Compare with my saved CVs/ })
const rows = (panel) => panel.locator('[data-job-rank-row]')
// A row's attribute holds the saved CV's name ('' for an unsaved CV).
const rankRow = (panel, name) => panel.locator(`[data-job-rank-row="${name}"]`)

async function openClassicAtsPanel(page) {
  const panel = page.locator('details.editor-tools', { has: page.locator('.editor-tools__stat') })
  await panel.locator('summary').click()
  return panel
}

// Replaces the CV on screen (and leaves any saved CV, as every whole-CV
// replacement does), so the fixtures hold exactly these skills.
async function importCv(page, cv) {
  await page.locator('input[type="file"][accept=".json,application/json"]').setInputFiles({
    name: 'cv.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(cv)),
  })
  await expect(fullName(page)).toHaveValue(cv.fullName)
}

async function saveAs(page, name) {
  await page.getByRole('banner').getByRole('button', { name: 'Save on this device' }).click()
  const dialog = page.getByRole('dialog', { name: 'Save on this device' })
  await dialog.getByLabel('Name for this CV').fill(name)
  await dialog.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.getByText(`Saved on this device as "${name}".`)).toBeVisible()
  await expect(page.getByRole('banner').getByRole('button', { name: `Saved on this device: ${name}` })).toBeVisible()
}

async function startNewCv(page) {
  await page.getByRole('banner').getByRole('button', { name: 'More actions' }).click()
  await page.getByRole('menuitem', { name: /^My CVs/ }).click()
  await savedCvsDialog(page).getByRole('button', { name: 'New CV' }).click()
  await expect(page.getByText('Started a new, empty CV.')).toBeVisible()
}

async function saveFrontendAndGeneric(page) {
  await importCv(page, { fullName: 'Fran Front', skills: ['React', 'TypeScript', 'Playwright'] })
  await saveAs(page, 'Frontend')
  await importCv(page, { fullName: 'Gene Ric', skills: ['Excel'] })
  await saveAs(page, 'Generic')
}

const foundCount = async (row) => Number((await row.textContent()).match(/(\d+) of \d+ found/)[1])

test.describe('Job ad ranking', () => {
  test('no compare button when nothing is saved, and no database is created', async ({ page }) => {
    await page.goto('/cv')
    const panel = await openClassicAtsPanel(page)
    await panel.getByRole('textbox', { name: 'Job description' }).fill(AD)
    await expect(panel.locator('[data-job-match]')).toBeVisible()

    await expect(compareButton(panel)).toHaveCount(0)
    await page.waitForTimeout(500)
    const names = await page.evaluate(async () => (await indexedDB.databases()).map((database) => database.name))
    expect(names).not.toContain('portifycv')
  })

  test('ranks saved CVs and the on-screen CV against the ad', async ({ page }) => {
    await page.goto('/cv')
    await saveFrontendAndGeneric(page)

    const panel = await openClassicAtsPanel(page)
    await panel.getByRole('textbox', { name: 'Job description' }).fill(AD)
    await compareButton(panel).click()

    await expect(rows(panel)).toHaveCount(2)
    await expect(rows(panel).nth(0)).toHaveAttribute('data-job-rank-row', 'Frontend')
    await expect(rows(panel).nth(1)).toHaveAttribute('data-job-rank-row', 'Generic')
    await expect(rows(panel).nth(1)).toHaveAttribute('data-on-screen', '')
    await expect(rows(panel).nth(0)).not.toHaveAttribute('data-on-screen')
    await expect(rows(panel).nth(1)).toContainText('On screen')
    await expect(rows(panel).nth(0)).toContainText(/3 of \d+ found/)
  })

  test('editing the ad re-scores without a new read', async ({ page }) => {
    await page.goto('/cv')
    await saveFrontendAndGeneric(page)

    const panel = await openClassicAtsPanel(page)
    const ad = panel.getByRole('textbox', { name: 'Job description' })
    await ad.fill(AD)
    await compareButton(panel).click()
    const generic = rankRow(panel, 'Generic')
    await expect(generic).toContainText(/\d+ of \d+ found/)
    const before = await foundCount(generic)

    await ad.fill(`${AD} Excel`)
    await expect.poll(() => foundCount(generic)).toBe(before + 1)
    await expect(compareButton(panel)).toHaveCount(0)
  })

  test('Open keeps the ad and asks first when there are unsaved changes', async ({ page }) => {
    await page.goto('/cv')
    await saveFrontendAndGeneric(page)
    // A CV that isn't saved, so its edits stay unsaved (a saved one would
    // save itself).
    await startNewCv(page)
    await fullName(page).fill('Unsaved Person')

    const panel = await openClassicAtsPanel(page)
    const ad = panel.getByRole('textbox', { name: 'Job description' })
    await ad.fill(AD)
    await compareButton(panel).click()

    const frontend = rankRow(panel, 'Frontend')
    await frontend.getByRole('button', { name: 'Open', exact: true }).click()
    await expect(frontend.getByRole('button', { name: 'Discard changes and open' })).toBeVisible()
    await expect(fullName(page)).toHaveValue('Unsaved Person')

    await frontend.getByRole('button', { name: 'Discard changes and open' }).click()
    await expect(fullName(page)).toHaveValue('Fran Front')
    await expect(ad).toHaveValue(AD)
  })

  test('an unnamed unsaved on-screen CV is labelled', async ({ page }) => {
    await page.goto('/cv')
    await importCv(page, { fullName: 'Fran Front', skills: ['React', 'TypeScript', 'Playwright'] })
    await saveAs(page, 'Frontend')

    // The only saved CV is the one on screen: nothing to compare it with.
    const onlyOne = await openClassicAtsPanel(page)
    await onlyOne.getByRole('textbox', { name: 'Job description' }).fill(AD)
    await expect(onlyOne.locator('[data-job-match]')).toBeVisible()
    await expect(compareButton(onlyOne)).toHaveCount(0)
    await onlyOne.locator('summary').click()

    await startNewCv(page)

    const panel = await openClassicAtsPanel(page)
    await panel.getByRole('textbox', { name: 'Job description' }).fill(AD)
    await compareButton(panel).click()

    await expect(rows(panel)).toHaveCount(2)
    await expect(rankRow(panel, '')).toContainText('This CV (not saved)')
    await expect(rankRow(panel, '')).toHaveAttribute('data-on-screen', '')
  })

  // Compare and Open unmount the button pressed; focus must stay in the
  // dialog, or the next Tab leaves it.
  test('in Direct Edit, focus stays in the ATS dialog after Compare and Open', async ({ page }) => {
    await page.goto('/cv')
    await saveFrontendAndGeneric(page)
    await startNewCv(page)

    await page.getByRole('tab', { name: 'Direct Edit' }).click()
    await page.locator('.direct-edit-actions').getByRole('button', { name: /^ATS score/ }).click()
    const dialog = page.getByRole('dialog', { name: 'ATS score & suggestions' })
    await dialog.getByRole('textbox', { name: 'Job description' }).fill(AD)
    const focusInDialog = () => page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]')))

    await compareButton(dialog).click()
    await expect(rows(dialog)).toHaveCount(3)
    await expect(dialog.getByText('Your CVs for this ad')).toBeFocused()
    expect(await focusInDialog()).toBe(true)

    await rankRow(dialog, 'Frontend').getByRole('button', { name: 'Open', exact: true }).click()
    await expect(page.getByText('Opened Frontend.')).toBeVisible()
    await expect(compareButton(dialog)).toBeFocused()
    expect(await focusInDialog()).toBe(true)
    await page.keyboard.press('Tab')
    expect(await focusInDialog()).toBe(true)
  })
})
