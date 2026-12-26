# Content Batch 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Publish six new content topics in English and Finnish, each with checked sources.

**Architecture:** Each topic is a `kind: 'page'` namespace plus a small page component on `GuideLayout`. `GuideLayout` gains one optional prop, `sources`. Everything else is registration in existing tables.

**Tech Stack:** Vite, React 19, plain JS, Playwright, the repo's `check:*` scripts.

**Spec:** `docs/superpowers/specs/2026-12-26-content-batch-1-design.md`

## Global Constraints

- English and Finnish only (`locales: ['en', 'fi']`); no Swedish page text.
- Claims about licences, qualifications, permits or law need an official source listed on the page. Amounts and processing times are linked, not printed.
- No invented statistics, experts or quotes. Example CVs stay John Doe.
- No commit, push or deploy without the user's word. Commits never credit Claude.

## Review Focus

- A Finnish page listing an English-only source: the link must still open and be marked with its language.
- A visitor following a source link: it opens the outside site and never goes through the app's own router.
- An old page without sources: no empty Sources heading.
- A phone-width page with long source titles: no sideways scrolling.
- Finnish and English pages drifting apart in structure: `check:i18n` must fail on it.

## Names shared by all tasks

| View key | Namespace export | Page component | Parent |
|---|---|---|---|
| `nurseCv` | `nurseCvPage` | `NurseCvExamplesPage` | `cvExamples` |
| `teacherCv` | `teacherCvPage` | `TeacherCvExamplesPage` | `cvExamples` |
| `salesManagerCv` | `salesManagerCvPage` | `SalesManagerCvExamplesPage` | `cvExamples` |
| `noExperienceCv` | `noExperienceCvPage` | `NoExperienceCvPage` | none |
| `employmentGaps` | `employmentGapsPage` | `EmploymentGapsPage` | none |
| `jobsInFinland` | `jobsInFinlandPage` | `JobsInFinlandPage` | none |

Addresses are in the spec's table.

### Task 1: Check the facts

- [ ] Open the official page for each subject in the spec's source table. Record the address and what it says. A claim with no official page is left out.

### Task 2: Sources list

**Files:** `src/components/GuideLayout.jsx`, `src/i18n/pages/guideLayout/{en,fi}.js`, `src/styles/app-shell.css`, `e2e/guide-sources.spec.js`

**Produces:** `GuideLayout` prop `sources: { checked: 'YYYY-MM-DD', items: [{ title, publisher, url, lang? }] } | null`, drawn in `.guide__sources` before Related.

- [ ] Test: `/nurse-cv-examples` and its Finnish twin show `.guide__sources` with every link `https://`, `rel` containing `noopener`, and no sideways scroll at 375 px; `/it-cv-examples` has no `.guide__sources`.
- [ ] Implement with plain `<a>` elements.

### Task 3: Profession pages

**Files:** `src/i18n/pages/{nurseCv,teacherCv,salesManagerCv}/{index,en,fi}.js`, three page components, and the registration points: `routes.js`, `pageMeta.js`, `App.jsx`, `exampleCvs.js`, `sitemap.xml`, `src/i18n/common/{en,fi,sv}.js`, `check-i18n.mjs`, `e2e/{site-map,guide-layout}.spec.js`

- [ ] Add the view keys to the two e2e lists first, then register and write the pages.
- [ ] `CONTENT_PAGE_EXAMPLES`: nurse with `minimal` and `european`; teacher with `timeline` and `european`; sales manager with `navyProfessional` and `quadrant`.
- [ ] `check:i18n` and `check:template-pages` pass.

### Task 4: Guides

**Files:** same pattern for `noExperienceCv`, `employmentGaps`, `jobsInFinland`

- [ ] `noExperienceCv` shows `['graduate', 'junior-developer']` and `['graduate', 'business-graduate']`; the other two show no example CV.
- [ ] Add the three to the Guides menu and footer column.
- [ ] `check:i18n` and `check:template-pages` pass.

### Task 5: Nurse example and cross-links

**Files:** `src/utils/examples/nurse.js`, `src/i18n/pages/cvExamples/{en,fi}.js`, related lists of existing guides

- [ ] Licence issuer becomes the authority confirmed in Task 1; the ACLS certificate is no longer expired.
- [ ] Every new page is linked from at least two pages outside the menu and footer.
- [ ] `check:bullet-ideas`, `check:feedback` and `check:thumbnails` pass.

### Task 6: Verify

- [ ] Lint, build, all `check:*` scripts and `npm run test:e2e:fast` pass.
- [ ] Read all 12 pages in a browser at desktop and phone width.
