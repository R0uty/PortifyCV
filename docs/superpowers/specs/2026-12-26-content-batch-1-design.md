# Content batch 1: six new topics

Status: approved and built 2026-12-26 (1.8.0).

## Why

AdSense has refused the site twice for low-value content. The audit in
`docs/audit-adsense-1.6.65.md` found that the existing text is unique, but
there are only 11 editorial topics and Google had indexed about 2 pages (late October
2026). This batch adds editorial topics that people search for and that the
site can support with real material.

## Goals

- Six new topics in English and Finnish (12 pages).
- Each page answers questions the existing guides don't.
- Every factual claim about licences, qualifications, permits or law is
  checked against an official source and linked on the page.

## Not in this batch

- Accountant, chef and project manager pages. Decide after this batch.
- Changes to the template pages, the builder or the example person's name
  (John Doe stays, decided 2026-10-25).
- Swedish. Content pages stay English and Finnish.

What would make this a failure: pages that repeat one text with the
profession swapped, invented statistics, or invented experts or quotes.

## Approaches considered

1. **Profession pages plus a few guides (chosen, 2026-12-26).** Uses the
   example CVs already in the repo and covers real searches.
2. Guides only. Quicker, but mostly crowded general CV advice.
3. More text on the template pages. Adds least; they already differ.

## The pages

Addresses are permanent once live.

| Topic | English | Finnish |
|---|---|---|
| Nurse | `/nurse-cv-examples` | `/fi/sairaanhoitajan-cv-esimerkit` |
| Teacher | `/teacher-cv-examples` | `/fi/opettajan-cv-esimerkit` |
| Sales manager | `/sales-manager-cv-examples` | `/fi/myyntipaallikon-cv-esimerkit` |
| No work experience | `/cv-with-no-experience` | `/fi/cv-ilman-tyokokemusta` |
| Employment gaps | `/employment-gaps-on-a-cv` | `/fi/aukko-cvssa` |
| Finland from abroad | `/applying-for-jobs-in-finland` | `/fi/toihin-suomeen-ulkomailta` |

### What makes each one different

- **Nurse:** the right to practise and how to write it, units and patient
  load, medication and specialist training, shift work, nurses trained
  abroad, writing about care without identifying a patient.
- **Teacher:** qualification by type (class, subject, special needs),
  pedagogical studies, subjects and grade levels, substitute and fixed-term
  posts, results without blaming or exposing pupils, foreign qualifications.
- **Sales manager:** targets and how to give them context, own sales versus
  the team's, deal size and sales cycle, confidential figures, CRM, moving
  from seller to manager.
- **No work experience:** what counts instead (studies, hobbies, voluntary
  work, short jobs), which section goes first, a full worked example, what
  not to pad with.
- **Employment gaps:** when a gap needs a line and when it doesn't, wording
  for parental leave, study, illness, unemployment and care of a relative,
  what an employer in Finland may ask, what to say in the interview.
- **Finland from abroad:** order of steps, where jobs are listed, language
  of the application, regulated professions, right to work for EU and non-EU
  citizens. CV layout stays on the existing Finnish CV page, which it links
  to. The Finnish version is written for returning Finns and Finnish speakers
  abroad, and isn't a translation.

Profession pages use the full example CV from `src/utils/examples/`. "No
work experience" uses the junior developer and business graduate examples.

Length follows the topic, roughly 900 to 1,400 words. No padding to reach it.

## Sources to check while writing

| Subject | Source |
|---|---|
| Nurse licensing, language proof | suomi.fi and the supervisory agency's own pages |
| Teacher qualifications | Finnish National Agency for Education (oph.fi) |
| First job, gaps | Job Market Finland (tyomarkkinatori.fi), EURES |
| Right to work | Finnish Immigration Service (migri.fi), InfoFinland |
| What employers may ask | Act on the Protection of Privacy in Working Life (759/2004), Finlex |

Known trap: suomi.fi describes nurse licensing under both Valvira and the
"Finnish Supervisory Agency". Confirm the current authority before naming it.
Amounts and processing times change, so link to them instead of printing them.

## Changes to the site

- One namespace and one page component per topic, on the shared
  `GuideLayout`, like the current profession pages.
- `GuideLayout` gets an optional **Sources** list with outside links and the
  date they were checked. It has no support for outside links today.
- Register each page in `routes.js`, `pageMeta.js`, `App.jsx`,
  `exampleCvs.js` (where it shows examples), the sitemap, the site map in the
  footer, and `check-i18n.mjs`. Add cards on the CV examples page and links
  from related guides, so each page can be reached from at least two others.
- Fix the nurse example, which would sit beside the advice: its licence is
  issued by "Example Oy" and its ACLS certificate expired in 2025.

## Done when

- `check:i18n`, `check:template-pages`, `check:bullet-ideas`,
  `check:feedback`, lint, build and the fast e2e suite pass. If the nurse
  change affects thumbnails, they are regenerated.
- All 12 pages are read in a browser, at desktop and phone width.
- You have read the Finnish text. It gets no other native review.

Committing, pushing and deploying each wait for your word.

## After release

Submit the sitemap and request indexing in Search Console. Reapply to AdSense
once the pages have been live for 3 to 4 weeks and most of the site is indexed.
