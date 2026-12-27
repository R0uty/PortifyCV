import GuideLayout from '../components/GuideLayout'
import { referencesPage } from '../i18n/pages/references'

function ReferencesPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = referencesPage.copy(locale)

  return (
    <GuideLayout
      view="references"
      locale={locale}
      kicker={copy.kicker}
      title={copy.title}
      intro={copy.intro}
      sections={copy.sections}
      cta={{ label: copy.ctaLabel, note: copy.ctaNote }}
      sources={copy.sources}
      related={copy.seeAlso.map((link) => ({ view: link.view, search: link.search, title: link.text }))}
      onGetStarted={onGetStarted}
      onNavigateToView={onNavigateToView}
    />
  )
}

export default ReferencesPage
