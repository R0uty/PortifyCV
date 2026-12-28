import { createNamespace } from '../../index.js'
import en from './en.js'
import fi from './fi.js'

// Read whole with copy(locale); imported only by CustomerServiceCvExamplesPage.jsx, so it stays in
// that page's chunk. Facts come from
// docs/superpowers/notes/2026-12-26-content-sources.md.
export const customerServiceCvPage = createNamespace('pages/customerServiceCv', { en, fi }, { kind: 'page', locales: ['en', 'fi'] })
