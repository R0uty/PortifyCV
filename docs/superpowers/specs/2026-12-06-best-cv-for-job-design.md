# Best saved CV for a job ad — design (1.7.23)

Short design: a small change, about the size of 1.7.2's job match.

## Intent

A visitor with several saved CVs pastes a job ad and wants to know which
of them to start from. Today the ATS check's job-ad match covers only the
CV on screen, so they open each CV in turn or guess. This ranks every
saved CV against the ad, shows why the winner wins, and opens it in one
step. From there the existing path continues: fill the missing terms,
then "Save a copy for this job".

**Goals**

- One ranking of the on-screen CV and every saved CV against the pasted ad.
- A fair ranking: every CV is scored against the same requirements.
- Open the chosen CV without losing the pasted ad.

**Non-goals**

- Side-by-side comparison.
- Merging parts of two CVs.
- Saving the ad with a CV or an application (that belongs to the
  tracker follow-ups idea).
- A paste box in My CVs.

**Anti-goals**

- Reading saved CVs without the visitor asking. The library's rule is
  that nothing runs unasked except the list count.
- A ranking where a CV wins because its own skills list added
  requirements the others were never tested on.
- Replacing an unsaved on-screen CV without the existing two-click
  warning.

## Approaches

1. **Read on request, then score in memory (chosen).** A button reads
   every saved CV once. Edits to the ad re-score the loaded data at
   once. The data is re-read after a save, or when the list changes.
2. **Read automatically whenever the ad box has text.** Rejected: it does
   unasked work on every visit, and is slow with many CVs with photos.
3. **Precomputed match text in the `summaries` store.** Rejected: it
   needs database version 3 and a backfill upgrade, and an old open tab
   would be locked out, all to fix a speed problem nobody has.

The user picked 1 on 2026-12-06.

## Design

**Matcher (`src/utils/jobMatch.js`)**

- Split `matchJobAd` into two steps:
  1. find the ad's requirements, given the skill lists of one or more CVs;
  2. score one CV against a given requirement list.
- `matchJobAd(formData, ad)` keeps its exact current output: it calls
  both steps with one CV. Its cases in `check:job-match` must still pass.
- Add `rankCvsForJobAd(entries, ad)`:
  - `entries` are `{ id, name, formData }`;
  - it builds **one** requirement list from the ad and every entry's
    skills, then scores each entry against it;
  - it returns `{ total, rows }`, where each row is
    `{ id, name, found, missing }` with `found` as a count;
  - rows are sorted by `found` (highest first), then by name;
  - the cap stays `MAX_REQUIREMENTS` (30), in ad order.
- Cases in `check:job-match`:
  - shared requirements: a CV whose skills add a term still counts that
    term against the other CVs;
  - ties break by name;
  - an empty ad gives no rows;
  - English and Finnish ads.

**Where it shows (`ATSScorePanel.jsx`)**

- A "Compare with my saved CVs" button under the job-ad match result.
- It appears only when the ad box has text, saved CVs are available
  (`cvLibrary.isAvailable`) and at least one CV is saved.

**Reading (`ResumeBuilderPage.jsx` / `useCvLibrary.js`)**

- The button reads each saved CV with `getSavedCv`, through
  `parseImportedCvData`, the one gate for loading stored data.
- The loaded data is held in builder state, and the ranking is
  recomputed with `useMemo` from that data, the current form data and
  the ad.
- The data is dropped and the button comes back when:
  - the saved-CV list changes (a save, rename, delete, or another tab's
    save);
  - the ATS dialog closes.
- A CV that fails to load is left out of the ranking, and a note gives
  the count.

**The on-screen CV**

- It is always a row, scored from the live form data and marked "on
  screen".
- When it is a saved CV, its stored copy is not listed separately.

**Rows**

- Each row shows the CV name, "{found} of {total} found", and either an
  Open button or the "on screen" mark.
- A disclosure lists that CV's missing terms.

**Open**

- Uses the same `handleOpenSavedCv` as My CVs.
- When the on-screen CV has unsaved changes, it uses the same two-click
  armed confirmation that My CVs has (`hasUnsavedChanges`).
- The ad is UI state (`jobDescription`), so it survives the open. The
  match result immediately shows the opened CV.
- Opening resets undo history, as every saved-CV open does.

**Text**

- New keys in the `feedback` namespace (where the ATS panel's text
  lives), in English, Finnish and Swedish.
- The "found" count needs `pluralCases` entries.
- `check:i18n` must pass.

**Tests**

- `check:job-match` cases for the ranking.
- A new `e2e/job-match-rank.spec.js`:
  1. save two CVs that differ in fit, paste an ad, compare, and check
     the order and counts;
  2. open the better CV and check that the ad is kept;
  3. with unsaved edits, Open needs two clicks;
  4. with nothing saved, there is no button;
  5. with nothing saved, no database is created (the 1.7.21 rule).

## Left to the builder

- Exact copy wording, within the rules above.
- Styling, reusing the ATS panel's list classes.
- Whether the missing list reuses the panel's existing chip markup.
