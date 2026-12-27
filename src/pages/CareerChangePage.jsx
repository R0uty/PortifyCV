import GuideLayout from '../components/GuideLayout'
import { careerChangePage } from '../i18n/pages/careerChange'

function CareerChangePage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = careerChangePage.copy(locale)

  return (
    <GuideLayout
      view="careerChange"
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

export default CareerChangePage
