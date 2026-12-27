import GuideLayout from '../components/GuideLayout'
import { jobInterviewPage } from '../i18n/pages/jobInterview'

function JobInterviewPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = jobInterviewPage.copy(locale)

  return (
    <GuideLayout
      view="jobInterview"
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

export default JobInterviewPage
