import GuideLayout from '../components/GuideLayout'
import { jobOfferPage } from '../i18n/pages/jobOffer'

function JobOfferPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = jobOfferPage.copy(locale)

  return (
    <GuideLayout
      view="jobOffer"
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

export default JobOfferPage
