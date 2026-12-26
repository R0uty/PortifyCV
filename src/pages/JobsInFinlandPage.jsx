import GuideLayout from '../components/GuideLayout'
import { jobsInFinlandPage } from '../i18n/pages/jobsInFinland'

function JobsInFinlandPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = jobsInFinlandPage.copy(locale)

  return (
    <GuideLayout
      view="jobsInFinland"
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

export default JobsInFinlandPage
