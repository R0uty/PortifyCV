import { createNamespace } from '../../index.js'
import en from './en.js'
import fi from './fi.js'

// Read whole with copy(locale); imported only by EmploymentGapsPage.jsx, so it stays in
// that page's chunk. Facts come from
// docs/superpowers/notes/2026-12-26-content-sources.md.
export const employmentGapsPage = createNamespace('pages/employmentGaps', { en, fi }, { kind: 'page', locales: ['en', 'fi'] })
