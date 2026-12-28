// Regression checks for the per-template pages (/free-cv-templates/<slug>):
// slugs, routes, metadata, example CVs, and page copy. Framework-free,
// run directly:
//
//   node scripts/check-template-pages.mjs

import { registerHooks } from 'node:module'
import { readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve as resolvePath } from 'node:path'

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context)
    } catch (error) {
      if (specifier.startsWith('.') && !/\.[a-z]+$/i.test(specifier)) {
        return nextResolve(`${specifier}.js`, context)
      }
      throw error
    }
  },
})

const rootDir = resolvePath(dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = resolvePath(rootDir, 'src')
const importSrc = (relativePath) => import(pathToFileURL(resolvePath(srcDir, relativePath)).href)

let failures = 0
function check(label, passed, detail = '') {
  if (!passed) failures += 1
  console.log(`${passed ? 'ok  ' : 'FAIL'}  ${label}`)
  if (!passed && detail) console.log(`        ${detail}`)
}

const { cvTemplates, getTemplateSlug } = await importSrc('utils/cvTemplates.js')
const { templatePath } = await importSrc('utils/routes.js')

// --- Slugs -----------------------------------------------------------------
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const slugs = cvTemplates.map((template) => template.slug)
const badSlugs = cvTemplates.filter((template) => !SLUG_RE.test(template.slug ?? ''))
check('every template has a kebab-case slug', badSlugs.length === 0, badSlugs.map((t) => t.id).join(', '))
check('slugs are unique', new Set(slugs).size === slugs.length)
check(
  'getTemplateSlug resolves every template id',
  cvTemplates.every((template) => getTemplateSlug(template.id) === template.slug),
)
check('getTemplateSlug returns null for an unknown id', getTemplateSlug('nope') === null)
check(
  'templatePath nests under /free-cv-templates',
  templatePath('developer') === '/free-cv-templates/developer',
)

// --- Metadata -----------------------------------------------------------------
const { VIEW_HEAD, buildTemplatePageSchema, TEMPLATE_VIEW_PREFIX } = await importSrc('utils/pageMeta.js')
const { TEMPLATE_PAGE_COPY } = await importSrc('utils/templatePageCopy.js')
const { TEMPLATE_META_DESCRIPTIONS } = await importSrc('utils/templateMetaDescriptions.js')

for (const template of cvTemplates) {
  const head = VIEW_HEAD[`${TEMPLATE_VIEW_PREFIX}${template.id}`]
  check(`${template.id}: has a VIEW_HEAD entry`, Boolean(head))
  if (!head) continue
  check(`${template.id}: path is templatePath(slug)`, head.path === templatePath(template.slug), head.path)
  check(
    `${template.id}: description is 50–160 chars`,
    head.description.length >= 50 && head.description.length <= 160,
    `${head.description.length} chars`,
  )
  const schema = buildTemplatePageSchema(head)
  check(
    `${template.id}: breadcrumb ends at its own page`,
    schema['@type'] === 'BreadcrumbList'
      && schema.itemListElement.length === 3
      && schema.itemListElement[2].item === `https://portifycv.app${head.path}`,
  )
}

const titles = Object.values(VIEW_HEAD).map((head) => head.title)
check('every VIEW_HEAD title is unique', new Set(titles).size === titles.length)

// --- Page copy ------------------------------------------------------------------
for (const template of cvTemplates) {
  const copy = TEMPLATE_PAGE_COPY[template.id]
  check(`${template.id}: has a templatePageCopy entry`, Boolean(copy))
  for (const locale of ['en', 'fi']) {
    const localized = copy?.[locale]
    check(
      `${template.id}/${locale}: bestFor and exactly 3 non-empty tips`,
      Boolean(localized?.bestFor?.trim())
        && Array.isArray(localized.tips)
        && localized.tips.length === 3
        && localized.tips.every((tip) => tip.trim().length > 0),
    )
    // 1.6.57: two paragraphs about the template and three questions with
    // answers, written for it, so its page isn't thin.
    check(
      `${template.id}/${locale}: 2 intro paragraphs and 3 questions with answers`,
      Array.isArray(localized?.intro) && localized.intro.length === 2 && localized.intro.every((p) => p.trim().length > 80)
        && Array.isArray(localized?.faq) && localized.faq.length === 3
        && localized.faq.every((qa) => Array.isArray(qa) && qa.length === 2 && qa[0].trim().endsWith('?') && qa[1].trim().length > 60),
    )
  }

  const metaDescription = TEMPLATE_META_DESCRIPTIONS[template.id]
  check(`${template.id}: has a templateMetaDescriptions entry`, Boolean(metaDescription))
  check(
    `${template.id}: metaDescription is 50–160 chars`,
    typeof metaDescription === 'string' && metaDescription.length >= 50 && metaDescription.length <= 160,
    `${metaDescription?.length ?? 0} chars`,
  )
  check(
    `${template.id}: metaDescription starts with "Free ${template.label} CV template:" and ends with "no login"`,
    (metaDescription ?? '').startsWith(`Free ${template.label} CV template:`)
      && /no login\.?$/.test((metaDescription ?? '').trim()),
    metaDescription,
  )
}
const allTips = Object.values(TEMPLATE_PAGE_COPY).flatMap((copy) => copy.en.tips)
check('no English tip is copy-pasted between templates', new Set(allTips).size === allTips.length)
for (const locale of ['en', 'fi']) {
  const written = Object.values(TEMPLATE_PAGE_COPY).flatMap((copy) => [...(copy[locale].intro ?? []), ...(copy[locale].faq ?? []).map((qa) => qa[1])])
  check(`no ${locale} intro paragraph or answer is copy-pasted between templates`, new Set(written).size === written.length)
}

// --- Sitemap ------------------------------------------------------------------
const sitemap = readFileSync(resolvePath(rootDir, 'public/sitemap.xml'), 'utf8')
const missingFromSitemap = cvTemplates.filter(
  (template) => !sitemap.includes(`<loc>https://portifycv.app${templatePath(template.slug)}</loc>`),
)
check('every template page is in sitemap.xml', missingFromSitemap.length === 0, missingFromSitemap.map((t) => t.slug).join(', '))

// --- Example CVs -------------------------------------------------------------
const { EXAMPLES, TEMPLATE_EXAMPLES, CONTENT_PAGE_EXAMPLES, isTemplateExample, loadExampleCv } = await importSrc('utils/exampleCvs.js')
const { parseImportedCvData, createInitialCvData, CV_SECTION_ORDER_KEYS, demoCvData } = await importSrc('utils/cvForm.js')

// Example and demo CVs must contain no real information: one placeholder
// identity, placeholder organisations, and links that can only ever resolve
// to the reserved example.com domain — never a real person's profile, a real
// company or school, or a real open-source project.
const PLACEHOLDER = {
  fullName: 'John Doe',
  email: 'john.doe@example.com',
  phone: '0123456789',
  organisation: 'Example Oy',
  school: 'Example University',
  openSource: 'Example project',
}
const ORGANISATION_FIELDS = ['company', 'organization', 'publisher', 'issuer']
// The only real names allowed: who granted a qualification that an example
// page tells readers to write out. First, the nurse's licence.
// Only Valvira granted them in 2015, and /nurse-cv-examples tells readers to
// name the authority, so its own example has to.
const LICENCE_ISSUERS = new Map([
  ['Registered Nurse License', 'Valvira'],
  ['Sairaanhoitajan ammatinharjoittamisoikeus', 'Valvira'],
  // /accountant-cv-examples and /project-manager-cv-examples (1.8.3).
  ['KLT-accountant (Finnish accounting qualification)', 'Tili-instituuttisäätiö'],
  ['KLT-pätevyys', 'Tili-instituuttisäätiö'],
  ['Certified Project Manager (IPMA Level C)', 'Projektiammattilaiset ry'],
  ['Sertifioitu projektipäällikkö (IPMA C-taso)', 'Projektiammattilaiset ry'],
  // /practical-nurse-cv-examples and /warehouse-and-driver-cv-examples (1.8.7).
  ['Protected occupational title, practical nurse (Terhikki and Suosikki)', 'Valvira'],
  ['Nimikesuojattu lähihoitaja (Terhikki ja Suosikki)', 'Valvira'],
  ['Professional competence, goods transport, valid until September 2029', 'Traficom'],
  ['Tavaraliikenteen ammattipätevyys, voimassa 9/2029 asti', 'Traficom'],
])

function collectStrings(value, out = []) {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((item) => collectStrings(item, out))
  return out
}

function checkNoRealInformation(tag, cv) {
  check(`${tag}: placeholder name`, cv.fullName === PLACEHOLDER.fullName, cv.fullName)
  check(`${tag}: placeholder email`, cv.email === PLACEHOLDER.email, cv.email)
  check(`${tag}: placeholder phone`, cv.phone === PLACEHOLDER.phone, cv.phone)

  const realHosts = collectStrings(cv)
    .flatMap((text) => [...text.matchAll(/https?:\/\/([^/\s'")]+)/g)].map((match) => match[1].toLowerCase()))
    .filter((host) => host !== 'example.com' && !host.endsWith('.example.com'))
  check(`${tag}: every link is on example.com`, realHosts.length === 0, realHosts.join(', '))

  const entries = Object.values(cv).filter(Array.isArray).flat().filter((item) => item && typeof item === 'object')
  const realOrganisations = entries
    .flatMap((item) => ORGANISATION_FIELDS
      .filter((field) => !(field === 'issuer' && item.issuer && LICENCE_ISSUERS.get(item.name) === item.issuer))
      .map((field) => item[field]))
    .filter((value) => typeof value === 'string' && value.trim() && value !== PLACEHOLDER.organisation)
  check(`${tag}: every organisation is ${PLACEHOLDER.organisation}`, realOrganisations.length === 0, realOrganisations.join(', '))
  const realSchools = entries
    .map((item) => item.school)
    .filter((value) => typeof value === 'string' && value.trim() && value !== PLACEHOLDER.school)
  check(`${tag}: every school is ${PLACEHOLDER.school}`, realSchools.length === 0, realSchools.join(', '))
  const realProjects = (cv.openSource ?? []).map((item) => item.name).filter((name) => name && name !== PLACEHOLDER.openSource)
  check(`${tag}: every open-source project is ${PLACEHOLDER.openSource}`, realProjects.length === 0, realProjects.join(', '))
}

checkNoRealInformation('demo CV', demoCvData)
const { hasSectionContent, hideEmptySections } = await importSrc('utils/sectionContent.js')

for (const template of cvTemplates) {
  const ids = TEMPLATE_EXAMPLES[template.id] ?? []
  check(`${template.id}: lists 2–4 examples`, ids.length >= 2 && ids.length <= 4, `${ids.length}`)
  check(`${template.id}: every listed example is registered`, ids.every((id) => EXAMPLES[id]), ids.filter((id) => !EXAMPLES[id]).join(', '))
}

// Content pages link [templateId, exampleId] pairs; each must be one the
// template page actually lists, or the link silently opens its default.
for (const [page, pairs] of Object.entries(CONTENT_PAGE_EXAMPLES)) {
  const bad = pairs.filter(([templateId, exampleId]) => !isTemplateExample(templateId, exampleId))
  check(`content page ${page}: every example link is listed by its template`, bad.length === 0,
    bad.map((pair) => pair.join(':')).join(', '))
}

// 1.6.54: a template page opens on its first example and is pre-rendered
// with it, so no two templates may open on the same person.
const firstExamples = cvTemplates.map((template) => TEMPLATE_EXAMPLES[template.id]?.[0]).filter(Boolean)
const repeatedFirsts = firstExamples.filter((id, index) => firstExamples.indexOf(id) !== index)
check('every template page opens on a different example', repeatedFirsts.length === 0, repeatedFirsts.join(', '))

const usedIds = new Set(Object.values(TEMPLATE_EXAMPLES).flat())
const unused = Object.keys(EXAMPLES).filter((id) => !usedIds.has(id))
check('every registered example is used by a template', unused.length === 0, unused.join(', '))

for (const [exampleId, entry] of Object.entries(EXAMPLES)) {
  check(`${exampleId}: has en and fi role labels`, Boolean(entry.role?.en && entry.role?.fi))

  const templatesUsingIt = cvTemplates.filter((template) => (TEMPLATE_EXAMPLES[template.id] ?? []).includes(exampleId))
  const requiredSections = [...new Set(templatesUsingIt.flatMap((template) => template.primarySections))]

  for (const locale of ['en', 'fi']) {
    const cv = await loadExampleCv(exampleId, locale)
    const tag = `${exampleId}/${locale}`
    check(`${tag}: loads`, Boolean(cv))
    if (!cv) continue

    let parsed = null
    try { parsed = parseImportedCvData(JSON.parse(JSON.stringify(cv))) } catch (error) {
      check(`${tag}: accepted by parseImportedCvData`, false, error.message)
    }
    if (parsed) {
      const changed = CV_SECTION_ORDER_KEYS.filter((key) => Array.isArray(cv[key]) && cv[key].length !== parsed[key]?.length)
      check(`${tag}: parsing keeps every entry`, changed.length === 0, changed.join(', '))
    }

    check(`${tag}: has fullName and title`, Boolean(cv.fullName?.trim() && cv.title?.trim()))
    check(`${tag}: email is @example.com`, /@example\.com$/.test(cv.email ?? ''), cv.email)
    checkNoRealInformation(tag, cv)
    check(`${tag}: no photo baked in`, !cv.photo)
    const missing = requiredSections.filter((key) => !hasSectionContent(cv, key))
    check(`${tag}: fills every primary section of ${templatesUsingIt.map((t) => t.id).join(', ')}`, missing.length === 0, `missing: ${missing.join(', ')}`)
  }
}

// --- sectionContent (template-page-only empty-section hiding) --------------
const blankCv = createInitialCvData()
check(
  'hasSectionContent is false for every section of a blank CV',
  CV_SECTION_ORDER_KEYS.every((key) => !hasSectionContent(blankCv, key)),
  CV_SECTION_ORDER_KEYS.filter((key) => hasSectionContent(blankCv, key)).join(', '),
)

const blankCvJson = JSON.stringify(blankCv)
const hiddenBlank = hideEmptySections(blankCv)
check(
  'hideEmptySections hides every section on a blank CV',
  CV_SECTION_ORDER_KEYS.every((key) => hiddenBlank.sectionVisibility[key] === false),
)
check('hideEmptySections does not mutate its input', JSON.stringify(blankCv) === blankCvJson)

const frontendDeveloperEn = await loadExampleCv('frontend-developer', 'en')
const hiddenFrontendDeveloper = hideEmptySections(frontendDeveloperEn)
check(
  'hideEmptySections keeps about/experience visible for frontend-developer/en',
  hiddenFrontendDeveloper.sectionVisibility.about === true
    && hiddenFrontendDeveloper.sectionVisibility.experience === true,
)
check(
  'hideEmptySections hides languages for frontend-developer/en',
  hiddenFrontendDeveloper.sectionVisibility.languages === false,
)

// --- Field filters (1.6.12) -------------------------------------------------
const { TEMPLATE_FIELDS, ALL_FIELDS_LABEL, parseFieldParam, filterTemplatesByField, fieldSearch } =
  await importSrc('utils/templateFields.js')

const fieldIds = TEMPLATE_FIELDS.map((field) => field.id)
check('field ids are unique', new Set(fieldIds).size === fieldIds.length, fieldIds.join(', '))
const badFields = cvTemplates.filter((template) => !Array.isArray(template.fields)
  || template.fields.length === 0
  || new Set(template.fields).size !== template.fields.length
  || template.fields.some((field) => !fieldIds.includes(field)))
check('every template has known, non-duplicate fields', badFields.length === 0, badFields.map((t) => t.id).join(', '))
const mixedAny = cvTemplates.filter((template) => template.fields?.includes('any') && template.fields.length !== 1)
check("an 'any' template has no other field", mixedAny.length === 0, mixedAny.map((t) => t.id).join(', '))
for (const field of TEMPLATE_FIELDS) {
  const count = cvTemplates.filter((template) => template.fields?.includes(field.id)).length
  check(`field ${field.id} has at least two templates`, count >= 2, `has ${count}`)
}
for (const lang of ['en', 'fi', 'sv']) {
  const labels = [ALL_FIELDS_LABEL, ...TEMPLATE_FIELDS.map((field) => field.label)].map((label) => label?.[lang])
  check(`field labels are non-empty and unique in ${lang}`,
    labels.every((label) => typeof label === 'string' && label.trim()) && new Set(labels).size === labels.length,
    labels.join(' | '))
}
// The builder's gallery shows each template in the app's language, Swedish
// included (1.7.14); content pages stay English and Finnish.
{
  const { getCvTemplates } = await importSrc('utils/cvTemplates.js')
  const sv = getCvTemplates('sv')
  const en = new Map(cvTemplates.map((template) => [template.id, template]))
  const filled = (value) => typeof value === 'string' && value.trim() !== ''
  const incomplete = sv.filter((template) => !filled(template.label) || !filled(template.description)
    || !filled(template.summaryBadgeLabel)
    || !Array.isArray(template.thumbnail?.chips) || template.thumbnail.chips.length !== en.get(template.id).thumbnail.chips.length
    || !template.thumbnail.chips.every(filled))
  check('every template has a Swedish label, description, badge and chips', incomplete.length === 0, incomplete.map((t) => t.id).join(', '))
  const untranslated = sv.filter((template) => template.description === en.get(template.id).description)
  check('every Swedish template description differs from the English one', untranslated.length === 0, untranslated.map((t) => t.id).join(', '))
  check('Swedish template labels differ from English for at least one template', sv.some((template) => template.label !== en.get(template.id).label))
  check('Swedish template labels are unique', new Set(sv.map((template) => template.label)).size === sv.length)
}
check('parseFieldParam accepts a known id', parseFieldParam('tech') === 'tech')
check('parseFieldParam: unknown, empty, missing or wrong-case → null',
  ['nope', '', null, undefined, 'Tech'].every((raw) => parseFieldParam(raw) === null))
const techIds = filterTemplatesByField(cvTemplates, 'tech').map((template) => template.id)
check('filterTemplatesByField keeps gallery order',
  techIds.length > 0
    && JSON.stringify(techIds) === JSON.stringify(cvTemplates.map((t) => t.id).filter((id) => techIds.includes(id))))
check('filterTemplatesByField(null) returns every template',
  filterTemplatesByField(cvTemplates, null).length === cvTemplates.length)
check('fieldSearch writes ?field= for a field and nothing for All',
  fieldSearch('tech') === '?field=tech' && fieldSearch(null) === '')

// --- index.html's static template count -------------------------------------
// index.html (the crawler-visible fallback copy and FAQ JSON-LD) can't read
// cvTemplates, so its hard-coded count drifted before (13 vs 14+).
{
  const html = readFileSync(resolvePath(rootDir, 'index.html'), 'utf8')
  const counts = [...html.matchAll(/(\d+) templates/g)].map((match) => Number(match[1]))
  check(`index.html's template counts all equal ${cvTemplates.length}`,
    counts.length > 0 && counts.every((count) => count === cvTemplates.length),
    `found: ${counts.join(', ')}`)
}

// --- The front page FAQ vs index.html's FAQPage JSON-LD ----------------------
// Search engines expect FAQ markup to match the visible FAQ (1.6.34).
{
  const { LANDING_FAQ, faqAnswerText } = await importSrc('utils/landingFaq.js')
  const { VIEW_HEAD } = await importSrc('utils/pageMeta.js')
  const html = readFileSync(resolvePath(rootDir, 'index.html'), 'utf8')
  const ldMatch = html.match(/<script type="application\/ld\+json" id="ld-faq">([\s\S]*?)<\/script>/)
  const ld = ldMatch ? JSON.parse(ldMatch[1]) : { mainEntity: [] }
  const expected = LANDING_FAQ.en.map((item) => [item.q, faqAnswerText(item)])
  const actual = ld.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer?.text])
  check('index.html FAQPage JSON-LD matches the landing FAQ (en)',
    JSON.stringify(actual) === JSON.stringify(expected),
    'regenerate the #ld-faq block from src/utils/landingFaq.js')
  check('the landing FAQ has as many Finnish as English entries', LANDING_FAQ.fi.length === LANDING_FAQ.en.length)
  const badLinks = [...LANDING_FAQ.en, ...LANDING_FAQ.fi].filter((item) => item.link && !VIEW_HEAD[item.link.view])
  check('every landing FAQ link points to a real page', badLinks.length === 0, badLinks.map((item) => item.q).join(', '))
}

// --- Finnish addresses (1.6.35) ----------------------------------------------
// Every content page has a Finnish path, title and description; paths are
// unique across both languages; and the sitemap lists every path with its
// hreflang alternates.
{
  const { VIEW_HEAD, PATH_TO_VIEW, APP_VIEWS, AD_FREE_VIEWS } = await importSrc('utils/pageMeta.js')
  const heads = Object.entries(VIEW_HEAD).filter(([view]) => !APP_VIEWS.has(view))
  const missing = heads.filter(([, head]) => !head.pathFi || !head.titleFi || !head.descriptionFi).map(([view]) => view)
  check('every content page has a Finnish path, title and description', missing.length === 0, missing.join(', '))
  const allPaths = Object.values(VIEW_HEAD).flatMap((head) => [head.path, head.pathFi].filter(Boolean))
  check('page paths are unique across English and Finnish', new Set(allPaths).size === allPaths.length && PATH_TO_VIEW.size === allPaths.length)
  check('every Finnish path is under /fi', heads.every(([, head]) => head.pathFi === '/fi' || head.pathFi.startsWith('/fi/')))
  const longTitles = heads.filter(([, head]) => head.titleFi.length > 60).map(([view]) => view)
  check('Finnish titles fit in 60 characters', longTitles.length === 0, longTitles.join(', '))

  const sitemap = readFileSync(resolvePath(rootDir, 'public/sitemap.xml'), 'utf8')
  const locs = new Set([...sitemap.matchAll(/<loc>https:\/\/portifycv\.app([^<]*)<\/loc>/g)].map((m) => m[1] || '/'))
  // A noindex page (the share page's /view, 1.7.12) stays out of it.
  const noindexPaths = new Set(Object.values(VIEW_HEAD).filter((head) => head.robots?.startsWith('noindex')).map((head) => head.path))
  // The builder lives on its own host (1.7.20, routes.js's APP_HOST).
  const appLocs = new Set([...sitemap.matchAll(/<loc>https:\/\/app\.portifycv\.app([^<]*)<\/loc>/g)].map((m) => m[1] || '/'))
  const appPaths = new Set(Object.entries(VIEW_HEAD).filter(([view]) => APP_VIEWS.has(view)).map(([, head]) => head.path))
  const notInSitemap = allPaths.filter((path) => !noindexPaths.has(path) && !(appPaths.has(path) ? appLocs : locs).has(path))
  check('the builder is listed on its own host only', appLocs.has('/cv') && !locs.has('/cv'))
  check('the sitemap lists every page in both languages', notInSitemap.length === 0, notInSitemap.join(', '))
  const noindexInSitemap = [...noindexPaths].filter((path) => locs.has(path))
  check('the sitemap leaves out noindex pages', noindexInSitemap.length === 0, noindexInSitemap.join(', '))

  // The read-only share page (1.7.12): an app view, ad-free, never indexed,
  // not in the sitemap.
  check('the share page is an ad-free app view at /view',
    APP_VIEWS.has('shareView') && AD_FREE_VIEWS.has('shareView') && VIEW_HEAD.shareView?.path === '/view'
      && PATH_TO_VIEW.get('/view')?.view === 'shareView' && PATH_TO_VIEW.get('/view')?.locale === null)
  check('the share page is noindex', Boolean(VIEW_HEAD.shareView?.robots?.startsWith('noindex')))
  check('the share page is not in the sitemap', !locs.has('/view') && !appLocs.has('/view'))
  const missingAlternates = heads.filter(([, head]) => !sitemap.includes(`hreflang="fi" href="https://portifycv.app${head.pathFi}"`)).map(([view]) => view)
  check('the sitemap gives every bilingual page its hreflang alternates', missingAlternates.length === 0, missingAlternates.join(', '))
}

// --- The worker's no-JavaScript body (1.6.46, audit item O4) ------------------
// Every route but the English front page gets its own heading, description
// and same-language links instead of the front page's copy.
{
  globalThis.HTMLRewriter ??= class {}
  const { fallbackBody } = await import(pathToFileURL(resolvePath(rootDir, 'worker/index.js')).href)
  const { VIEW_HEAD, localizedHead } = await importSrc('utils/pageMeta.js')
  const problems = []
  for (const [view, rawHead] of Object.entries(VIEW_HEAD)) {
    for (const locale of rawHead.pathFi ? ['en', 'fi'] : ['en']) {
      if (view === 'landing' && locale === 'en') continue
      const head = localizedHead(rawHead, locale)
      const body = fallbackBody(view, head)
      const h1 = body.match(/<h1>([^<]*)<\/h1>/)?.[1] ?? ''
      const hrefs = [...body.matchAll(/href="([^"]+)"/g)].map((m) => m[1])
      if (!h1 || !head.title.includes(h1.replace(/&amp;/g, '&'))) problems.push(`${view}/${locale}: heading "${h1}"`)
      if (body.includes('Build it, take it, done')) problems.push(`${view}/${locale}: front page copy`)
      if (hrefs.length < 4) problems.push(`${view}/${locale}: ${hrefs.length} links`)
      if (locale === 'fi' && hrefs.some((href) => !href.startsWith('/fi'))) problems.push(`${view}/fi: English link`)
    }
  }
  check('the worker gives every route its own no-JavaScript body', problems.length === 0, problems.slice(0, 5).join('; '))

  // 1.6.48: the worker strips index.html's AdSense tag from the builder and
  // 404s by a selector; if the tag changes, the selector must still match.
  const { ADSENSE_SCRIPT } = await import(pathToFileURL(resolvePath(rootDir, 'worker/adsense.js')).href)
  const adsenseSrcPart = ADSENSE_SCRIPT.match(/\*="([^"]+)"/)?.[1]
  const indexHtml = readFileSync(resolvePath(rootDir, 'index.html'), 'utf8')
  check("the worker's AdSense selector matches index.html's AdSense tag",
    Boolean(adsenseSrcPart) && new RegExp(`<script[^>]*src="[^"]*${adsenseSrcPart.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}`).test(indexHtml))

  // 1.6.67: a renamed view would silently put ads back on About/privacy.
  const { AD_FREE_VIEWS } = await importSrc('utils/pageMeta.js')
  const unknownAdFree = [...AD_FREE_VIEWS].filter((view) => !VIEW_HEAD[view])
  check('every ad-free view is a real route', unknownAdFree.length === 0, unknownAdFree.join(', '))
}

if (failures > 0) {
  console.log(`\n${failures} template-page check(s) failed.`)
  process.exit(1)
}
console.log('\nAll template-page checks passed.')
