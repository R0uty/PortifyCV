import GuideLayout from '../components/GuideLayout'
import { employmentGapsPage } from '../i18n/pages/employmentGaps'

function EmploymentGapsPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = employmentGapsPage.copy(locale)

  return (
    <GuideLayout
      view="employmentGaps"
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

export default EmploymentGapsPage
