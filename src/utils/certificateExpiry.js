// A certificate's end date as the CV shows it ("Expires 2027"), in the CV's
// language, and nothing when the date is empty. Shared by the designer
// templates (1.8.8) and the ATS lines in atsDetails.js.

import { cv } from '../i18n/cv/index.js'

export function getCertificateExpiry(item, locale) {
  return item.expiry ? cv.t(locale, 'certificate.expires', { date: item.expiry }) : ''
}

// `text` is the template's own issuer/year (or name/issuer) line.
export function withCertificateExpiry(text, item, locale) {
  return [text, getCertificateExpiry(item, locale)].filter(Boolean).join(' · ')
}
