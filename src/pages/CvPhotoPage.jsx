import GuideLayout from '../components/GuideLayout'
import { cvPhotoPage } from '../i18n/pages/cvPhoto'

function CvPhotoPage({ locale = 'en', onGetStarted = () => {}, onNavigateToView = () => {} }) {
  const copy = cvPhotoPage.copy(locale)

  return (
    <GuideLayout
      view="cvPhoto"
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

export default CvPhotoPage
