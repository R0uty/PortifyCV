# Best Saved CV for a Job Ad Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rank the on-screen CV and every saved CV against the pasted job ad, and open the winner in one step.

**Architecture:** `jobMatch.js` splits requirement-finding from scoring and gains `rankCvsForJobAd`. A new hook, `useJobAdRanking`, reads the saved CVs on request and ranks them in memory. `ATSScorePanel` shows the ranking in both Classic and Direct Edit.

**Tech Stack:** React 19, IndexedDB (`cvLibrary.js`), framework-free check scripts, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-06-best-cv-for-job-design.md`

## Global Constraints

- **Version.** The work ships as 1.7.23 on `v1.7.0`. The last commit bumps the version on its own: `npm version 1.7.23 --no-git-tag-version`, with the message "Bump version to 1.7.23".
- **Commit messages.** Write them in the repo's style. Never add a Co-Authored-By line.
- **Single-CV output.** `matchJobAd(formData, ad)` keeps its exact current output. Every existing `check:job-match` case must still pass.
- **Shared requirements.** All CVs are scored against one requirement list, built from the ad plus every entry's skills. The cap stays `MAX_REQUIREMENTS` (30), in ad order.
- **Sort order.** Rows are sorted by `found`, highest first, then by name (`localeCompare`).
- **Reading.** Saved CVs are read only when the visitor presses the Compare button. Each one is read with `getSavedCv`, then passed through `parseImportedCvData`.
- **No new database.** Reading never creates a database. Use the existing read functions, which pass `ifAbsent`.
- **Opening a CV.** Open uses `handleOpenSavedCv`. When `savedCvsUnsaved` is true, it needs two clicks, like My CVs' armed buttons.
- **Translations.** New text goes in the `feedback` namespace, under `atsPanel.rank.*`, in `en.js`, `fi.js` and `sv.js`. Every plural gets a `pluralCases` entry in `scripts/check-i18n.mjs`.
- **Checks.** `npm run check:job-match`, `check:i18n` and `lint` pass after every task.

## Rulings

- **When the loaded data is dropped.** The spec says "when the ATS dialog closes". Classic's ATS panel is an inline `<details>`, not a dialog, so the data is dropped on two other events instead:
  - the ad is cleared;
  - the saved-CV list changes in a way that matters.

  The list "changes" when the key below changes. It is built from the ids of all saved CVs, plus `updatedAt` for every saved CV **except the active one**:

  ```
  savedCvs
    .map((cv) => cv.id === activeId ? cv.id : `${cv.id}:${cv.updatedAt}`)
    .sort()
    .join('|')
  ```

  The active CV's `updatedAt` is left out because its auto-save would otherwise reset the ranking on every edit. That CV is scored from live form data anyway.

## Review Focus

1. **The active saved CV auto-saves while a ranking is shown.** The ranking must stay, and that CV's row must follow the edits. Task 2 tests this.
2. **A saved CV that is missing or fails to parse.** It is skipped, and the note counts it. Task 2 tests this.
3. **The ad is edited after Compare.** The rows re-score without a new read. Task 3's e2e checks this.
4. **The on-screen CV is unsaved and has no name.** Its row shows the "This CV (not saved)" label. Task 3's e2e checks this.
5. **Two CVs tie on `found`.** They sort by name. Task 1's check covers this.

---

### Task 1: Shared-requirement ranking in the matcher

**Files:**
- Modify: `src/utils/jobMatch.js` (`matchJobAd`, around lines 257–325)
- Test: `scripts/check-job-match.mjs`

**Interfaces:**
- Produces:
  - `rankCvsForJobAd(entries: { id: string, name: string, formData: CvData, onScreen?: boolean }[], ad: string)`
  - It returns `{ total: number, rows: { id, name, onScreen: boolean, found: number, missing: string[] }[] }`.
  - With an empty ad it returns `{ total: 0, rows: [] }`.

- [ ] **Step 1: Write the failing cases.** Add them to `check-job-match.mjs`, using the script's `cv()` helper:
  - **`rank: shared requirements`**
    - Setup: CV A has skills `['React', 'Figma']` and CV B has `['React']`. The ad mentions React and Figma.
    - Expect `total` to be 2.
    - Expect A's row to be `found` 2 with `missing` `[]`, and B's row to be `found` 1 with `missing` `['Figma']`.
    - Expect A first.
  - **`rank: ties by name`**
    - Setup: two CVs with the same skills, named `'Beta'` and `'Alpha'`.
    - Expect the rows in the order `['Alpha', 'Beta']`.
  - **`rank: empty ad`**
    - Expect `rankCvsForJobAd([...], '  ')` to deep-equal `{ total: 0, rows: [] }`.
  - **`rank: onScreen passes through`**
    - Expect an entry with `onScreen: true` to give a row with `onScreen` true, and every other row `false`.
  - **`rank: Finnish ad`**
    - Setup: CV A has the skill `React`; the ad is `'Etsimme kehittäjää, jolla on kokemusta Reactista ja TypeScriptistä.'`.
    - Expect A's row to be `found` 1 with `missing` `['TypeScript']`.
  - **`rank: single entry matches matchJobAd`**
    - Expect, for the script's existing English sample CV and ad, `rows[0].found === matchJobAd(...).found.length` and `total === matchJobAd(...).total`.

- [ ] **Step 2: Run it.** Run `npm run check:job-match` and expect `FAIL` lines, or an import error for `rankCvsForJobAd`.

- [ ] **Step 3: Implement.** Split `matchJobAd` into two internal functions:
  - `findRequirements(adWords, skillLists)` covers the dictionary, the CV-skill and the tech-shape passes. It sorts the requirements and caps them at `MAX_REQUIREMENTS`, then returns the ordered terms. The skill terms come from the union of every list, deduplicated, longest first.
  - `scoreAgainst(formData, ordered)` returns `{ found, missing }`, with `found` as `{ label, where }`, as today.

  `matchJobAd` then calls both with its one CV, and its output must not change. `rankCvsForJobAd` builds one requirement list from every entry's skills, calls `scoreAgainst` for each entry, then sorts.

  Each label is spelled as that CV writes the skill, as `matchJobAd` does today. For a term no CV has, use the existing capitalisation rule.

- [ ] **Step 4: Run the checks.** Run `npm run check:job-match && npm run check:feedback` and expect all `ok`.

- [ ] **Step 5: Commit** with the message "Rank CVs against a job ad on one shared requirement list".

### Task 2: `useJobAdRanking` hook

**Files:**
- Create: `src/hooks/useJobAdRanking.js`
- Modify: `src/pages/ResumeBuilderPage.jsx` (call the hook beside `jobDescriptionAnalysis`, around line 643)
- Test: in Task 3's e2e. This hook has no unit runner; the repo tests hooks through e2e.

**Interfaces:**
- Consumes:
  - `rankCvsForJobAd` from Task 1;
  - `getSavedCv` from `cvLibrary.js`;
  - `parseImportedCvData` from `cvForm.js`.
- Produces:
  - `useJobAdRanking({ savedCvs, activeCv, formData, jobAd })`
  - It returns `{ status: 'idle' | 'loading' | 'ready', ranking: { total, rows } | null, skippedCount: number, compare: () => Promise<void> }`.

- [ ] **Step 1: Implement the hook.**
  - **`compare()`**
    - Sets `status` to `'loading'`.
    - Reads every summary in `savedCvs` with `getSavedCv` (`Promise.all`), except `activeCv?.id`.
    - A read that rejects, or returns `null`, adds 1 to `skippedCount`.
    - Each CV it reads goes through `parseImportedCvData`, and the loaded entries `{ id, name, formData }` are kept in state.
    - Then `status` becomes `'ready'`.
  - **`ranking`**
    - It is a `useMemo` over the loaded entries plus the on-screen entry `{ id: activeCv?.id ?? '', name: activeCv?.name ?? '', formData, onScreen: true }`, and `jobAd`.
    - It is `null` unless `status` is `'ready'`.
  - **Reset to idle.** The hook resets to `'idle'`, dropping the entries, when the list key from Rulings changes or `jobAd.trim()` becomes empty.
  - **Stale reads.** A `compare` that finishes after a reset is ignored. Use a request counter ref for this.

- [ ] **Step 2: Wire the hook.** In `ResumeBuilderPage.jsx`, pass `cvLibrary.savedCvs`, `cvLibrary.activeCv`, `formData` and `jobDescription`, and keep the result as `jobAdRanking`.

- [ ] **Step 3: Run the checks.** Run `npm run lint` and expect it clean. (The UI comes in Task 3.)

- [ ] **Step 4: Commit** with the message "Read saved CVs on request and rank them against the job ad".

### Task 3: Ranking UI in the ATS panel, text and e2e

**Files:**
- Modify:
  - `src/components/ATSScorePanel.jsx`
  - both `ATSScorePanel` call sites in `ResumeBuilderPage.jsx`: Classic around line 2407, and the Direct Edit ATS dialog around line 3030, which forwards the props
  - the ATS dialog component, if its props are listed explicitly
- Modify: `src/i18n/feedback/{en,fi,sv}.js` and `scripts/check-i18n.mjs` (`pluralCases`)
- Create: `e2e/job-match-rank.spec.js`

**Interfaces:**
- Consumes: `jobAdRanking` from Task 2, `handleOpenSavedCv(id)`, `savedCvsUnsaved`, `cvLibrary.isAvailable` and `cvLibrary.savedCvs.length`.
- Produces these new `ATSScorePanel` props, all with safe defaults so old callers still work:
  - `jobAdRanking = null`
  - `onOpenSavedCv = null`
  - `hasUnsavedChanges = false`
  - `canCompareSavedCvs = false`
- Pass `canCompareSavedCvs` as `cvLibrary.isAvailable && cvLibrary.savedCvs.length > 0`.

- [ ] **Step 1: Write the e2e** as `e2e/job-match-rank.spec.js`. Base it on `e2e/job-match.spec.js`: its `AD`, `openClassicAtsPanel`, and its way of saving a CV through the toolbar Save. Tests:
  - **`no compare button when nothing is saved, and no database is created`**
    - Paste `AD`.
    - Expect no button named /Compare with my saved CVs/.
    - Expect `indexedDB.databases()` not to include `portifycv`.
  - **`ranks saved CVs and the on-screen CV against the ad`**
    - Save CV "Frontend" with skills React, TypeScript, Playwright.
    - Start a new CV.
    - Save CV "Generic" with skill Excel.
    - Paste `AD` and click Compare.
    - Expect the rows (`[data-job-rank-row]`) in the order Frontend, then Generic. Generic is on screen and carries `data-on-screen`.
    - Expect the Frontend row's text to match /3 of \d+ found/.
  - **`editing the ad re-scores without a new read`**
    - After Compare, append " Excel" to the ad.
    - Expect Generic's found count to go up by 1.
    - Expect the Compare button not to reappear.
  - **`Open keeps the ad and asks first when there are unsaved changes`**
    - Edit the full name of the on-screen CV without saving it, so it's unsaved.
    - Click Frontend's Open once. Expect the button text to change to the armed label and the name to be unchanged.
    - Click again. Expect the full name to be Frontend's, and the ad box to still contain `AD`.
  - **`an unnamed unsaved on-screen CV is labelled`**
    - Start a new CV, paste `AD`, have one saved CV, and Compare.
    - Expect a row with the text "This CV (not saved)".

- [ ] **Step 2: Run it.** Run `npx playwright test e2e/job-match-rank.spec.js` and expect it to FAIL: there is no Compare button yet.

- [ ] **Step 3: Implement the UI.** Put it under the match result, before "Save a copy for this job".
  - **When `jobAdRanking.status` is `'idle'`** and `canCompareSavedCvs` is true and the ad has text, show the button `atsPanel.rank.compare`.
  - **When the status is `'loading'`**, the button is disabled, with the text `atsPanel.rank.loading`.
  - **When the status is `'ready'`**, show a list:
    - The heading is `atsPanel.rank.title`.
    - Each row carries `data-job-rank-row`, and the on-screen row also carries `data-on-screen`.
    - A row shows its name, or `atsPanel.rank.onScreenUnsaved` when the name is empty, and `atsPanel.rank.found` with `{ found, total }`.
    - The on-screen row shows `atsPanel.rank.onScreen`. Every other row has an Open button: `atsPanel.rank.open`, or `atsPanel.rank.openConfirm` once armed.
    - Each row has a `<details>` with the summary `atsPanel.rank.missing` (`{ count }`) and the missing terms as the panel's existing chip spans. Skip it when `missing` is empty.
  - **Skipped CVs.** When `skippedCount > 0`, add a note: `atsPanel.rank.skipped` (`{ count }`).
  - **Armed Open.** When `hasUnsavedChanges` is true, the first click arms that row and the second calls `onOpenSavedCv(id)`. Keep the armed id in local state, and reset it when the rows change.

- [ ] **Step 4: Add the text.** Put the English below in `en.js`, and natural Finnish and Swedish in `fi.js` and `sv.js`, with the same keys and placeholders.

  | Key | English |
  |---|---|
  | `atsPanel.rank.compare` | Compare with my saved CVs |
  | `atsPanel.rank.loading` | Reading your saved CVs… |
  | `atsPanel.rank.title` | Your CVs for this ad |
  | `atsPanel.rank.found` | {found} of {total} found |
  | `atsPanel.rank.onScreen` | On screen |
  | `atsPanel.rank.onScreenUnsaved` | This CV (not saved) |
  | `atsPanel.rank.open` | Open |
  | `atsPanel.rank.openConfirm` | Discard changes and open |
  | `atsPanel.rank.missing` | `{ one: '{count} missing', other: '{count} missing' }` |
  | `atsPanel.rank.skipped` | `{ one: '{count} saved CV could not be read.', other: '{count} saved CVs could not be read.' }` |

  Add `pluralCases` for both plurals in all three languages.

- [ ] **Step 5: Run the tests.** Run `npx playwright test e2e/job-match-rank.spec.js e2e/job-match.spec.js e2e/saved-cvs.spec.js && npm run check:i18n && npm run lint` and expect them all to pass.

- [ ] **Step 6: Commit** with the message "Show which saved CV best fits the job ad in the ATS check".

- [ ] **Step 7: Update the docs and bump the version.**
  - Add a sentence to `CLAUDE.md`'s job-ad match paragraph: "The ATS panel's 'Compare with my saved CVs' (1.7.23) reads every saved CV on request and ranks them on one shared requirement list (`rankCvsForJobAd`, `useJobAdRanking`)."
  - Commit it.
  - Then run `npm version 1.7.23 --no-git-tag-version` and commit "Bump version to 1.7.23".
