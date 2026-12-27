import { useEffect } from 'react'
import InternalNavLink from '../components/InternalNavLink'
import { aboutPage } from '../i18n/pages/about'

function RichParagraph({ parts, onNavigateToView }) {
  return (
    <p>
      {parts.map((part, index) => {
        if (typeof part === 'string') {
          return <span key={index}>{part}</span>
        }

        // A page of our own: InternalNavLink puts it in the page's language.
        if (part.view) {
          return (
            <InternalNavLink key={index} to={part.link} onNavigate={() => onNavigateToView(part.view)}>
              {part.text}
            </InternalNavLink>
          )
        }

        if (part.link) {
          const isExternal = part.link.startsWith('http')

          return (
            <a
              key={index}
              href={part.link}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noreferrer' : undefined}
            >
              {part.text}
            </a>
          )
        }

        return null
      })}
    </p>
  )
}

function AboutPage({ locale = 'en', onNavigateToView = () => {} }) {
  const copy = aboutPage.copy(locale)

  // The guides link to a section here (#how-we-write). The page is lazy, so
  // the browser's own jump to it runs before the section exists.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }, [])

  return (
    <section className="legal-page">
      <div className="legal-page__inner">
        <p className="legal-page__kicker">{copy.kicker}</p>
        <h1 className="legal-page__title">{copy.title}</h1>

        <p>{copy.intro}</p>

        {copy.sections.map((section) => (
          <div key={section.heading} id={section.id}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph, index) =>
              typeof paragraph === 'string' ? (
                <p key={index}>{paragraph}</p>
              ) : (
                <RichParagraph key={index} parts={paragraph.parts} onNavigateToView={onNavigateToView} />
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default AboutPage
