import GuideLayout from '../components/GuideLayout'
import { openApplicationPage } from '../i18n/pages/openApplication'

function OpenApplicationPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = openApplicationPage.copy(locale)

  return (
    <GuideLayout
      view="openApplication"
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

export default OpenApplicationPage
