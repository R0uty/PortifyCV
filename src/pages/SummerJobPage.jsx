import GuideLayout from '../components/GuideLayout'
import { summerJobPage } from '../i18n/pages/summerJob'

function SummerJobPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = summerJobPage.copy(locale)

  return (
    <GuideLayout
      view="summerJob"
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

export default SummerJobPage
