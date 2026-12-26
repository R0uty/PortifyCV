import { createNamespace } from '../../index.js'
import en from './en.js'
import fi from './fi.js'

// Read whole with copy(locale); imported only by SalesManagerCvExamplesPage.jsx, so it stays in
// that page's chunk. Facts come from
// docs/superpowers/notes/2026-12-26-content-sources.md.
export const salesManagerCvPage = createNamespace('pages/salesManagerCv', { en, fi }, { kind: 'page', locales: ['en', 'fi'] })
