// Creative Showcase — the non-ATS "Showcase" visual mode for the Creative
// template. Rendered by CVPreview.jsx instead of the shared generic renderer
// whenever variant === 'creative' && !atsFriendlyMode. Shares the exact same
// CvData shape as every other template — this file only differs in
// presentation. ATS mode (the app's existing global toggle) bypasses this
// component entirely and falls back to the shared flat renderer (creative.js).
//
// Reworked 2026-09-10 to the house design system (docs/template-design-system.md):
//   - Section headings moved onto the §4 `numbered` treatment (a two-digit
//     ordinal in the accent, running once through the whole document, main
//     column then sidebar) — replacing the previous off-menu bold
//     sentence-case title + italic subtitle, which scored 0 on structural
//     clarity.
//   - Colour collapsed to §3: one ink (+ two muted steps), one accent read
//     from `--tpl-accent` (with a JS-computed soft fill in `--tpl-accent-soft`),
//     and the cream page / tan sidebar as the single neutral tint. The old
//     five-colour accent system (coral / teal / violet / gold + five pastel
//     tag tints + a four-colour stripe + alternating card borders) is gone.
//   - Type sizes read the shared `--tpl-*` ramp via the `tpl-density-roomy`
//     class on the root; the name is no longer two-tone.
//   - Accent is user-customizable via the Settings swatch (`accentColor`
//     prop, warmCoral swatch set — see cvTemplates.js / templateAccents.js).
// Structure (right-rail + main), the decorative export-ignored blobs, the
// bordered entry cards and the section order are unchanged.

import { useMemo } from 'react'
import CvHeading from '../CvHeading'

import { createCvSnapshot } from '../../utils/cvSnapshot'
import { createSectionVisibility, normalizeSectionOrder, isPhotoVisibleForTemplate } from '../../utils/cvForm'
import { parseSkillCategories, formatDateRange, formatLinkDisplayValue, createSectionRouter, kickerText } from './shared'
import { accentSoftFill, accentInkMix } from '../../utils/templateAccents'
import { withCertificateExpiry } from '../../utils/certificateExpiry'
import { CREATIVE_DEFAULT_ACCENT_COLOR } from './creative'
import EditableField from '../EditableField'
import EditableList, { EditableChip } from '../EditableList'
import { getExperienceBullets, getExperienceAchievements, getExperienceTechnologies } from './directEditExperienceEntry'
import { cv } from '../../i18n/cv'

// Creative's own Experience-entry renderer — deliberately NOT
// directEditExperienceEntry.jsx (the shared module for Classic
// Professional/Editorial/Portrait). Creative's read-only shape nests role
// AND the company/location meta line together inside one `min-w-0` div,
// with dates as a sibling of THAT div (not of role directly) — the same
// structural shape Executive (Round 6) has, genuinely different from the
// shared module's flat two-children entry-row. Only role and company are
// independently editable, matching the shared module's own precedent —
// location stays read-only-appended text. `index` is always
// formData.experience-relative (only ever read inside
// directEditDispatch-gated branches below) — never assume it lines up
// with snapshot.experience's own (filtered) indices in the read-only
// call site.
function renderExperienceEntry(item, index, { directEditDispatch, copy, sourceIndex = index }) {
  const dateRange = formatDateRange(item.startDate, item.endDate)
  const bullets = getExperienceBullets(item)
  const achievements = getExperienceAchievements(item)
  const technologies = getExperienceTechnologies(item)

  return (
    <div
      key={`${item.role}-${item.company}-${index}`}
      className="creative-showcase__exp-card"
      data-export-card="true"
      data-direct-edit-index={sourceIndex}
    >
      <div className="creative-showcase__exp-row">
        <div className="min-w-0">
          <p className="creative-showcase__exp-role">
            {directEditDispatch ? (
              <EditableField
                as="span"
                path={{ kind: 'arrayItem', section: 'experience', index, field: 'role' }}
                value={item.role}
                placeholder={copy.untitledRole}
              />
            ) : item.role || copy.untitledRole}
          </p>
          {directEditDispatch || item.company || item.location ? (
            <p className="creative-showcase__exp-company">
              {directEditDispatch ? (
                <EditableField
                  as="span"
                  path={{ kind: 'arrayItem', section: 'experience', index, field: 'company' }}
                  value={item.company}
                  placeholder={copy.company}
                />
              ) : item.company}
              {item.company && item.location ? ` · ${item.location}` : item.location || null}
            </p>
          ) : null}
        </div>
        <p className="creative-showcase__exp-dates">{dateRange || copy.datesPending}</p>
      </div>
      {directEditDispatch ? (
        <>
          <p className="creative-showcase__exp-desc creative-showcase__exp-desc--editing">
            <EditableField
              as="span"
              path={{ kind: 'arrayItem', section: 'experience', index, field: 'description' }}
              value={item.description}
              placeholder={copy.descriptionPlaceholder}
              multiline
            />
          </p>
          {achievements.length > 0 ? (
            <ul className="creative-showcase__exp-desc">
              {achievements.map((line, lineIndex) => (
                <li key={lineIndex}>{line}</li>
              ))}
            </ul>
          ) : null}
        </>
      ) : bullets.length > 0 ? (
        <ul className="creative-showcase__exp-desc">
          {bullets.map((line, lineIndex) => (
            <li key={lineIndex}>{line}</li>
          ))}
        </ul>
      ) : null}
      {technologies.length > 0 ? (
        <p className="creative-showcase__exp-technologies">{technologies.join(' · ')}</p>
      ) : null}
    </div>
  )
}

function SectionHead({ number, title }) {
  return (
    <div className="creative-showcase__section-head">
      <span className="creative-showcase__section-num" aria-hidden="true">
        {String(number).padStart(2, '0')}
      </span>
      <CvHeading as="h2" className="creative-showcase__section-title">{title}</CvHeading>
    </div>
  )
}

function Section({ id, placement, movedFrom = null, number, title, children }) {
  return (
    <section
      className="creative-showcase__section"
      data-export-section={id}
      data-export-placement={placement}
      data-moved-from={movedFrom ?? undefined}
    >
      <SectionHead number={number} title={title} />
      {children}
    </section>
  )
}

export default function CreativeShowcase({
  formData,
  locale = 'en',
  previewRef,
  paletteStyle = {},
  templateConfig,
  headingColor = null,
  accentColor = CREATIVE_DEFAULT_ACCENT_COLOR,
  directEditDispatch = null,
}) {
  const snapshot = useMemo(() => createCvSnapshot(formData), [formData])

  const fullName = snapshot.fullName || cv.t(locale, 'placeholders.name')
  const title = snapshot.title || cv.t(locale, 'titleFallbacks.creative')
  const tagline = snapshot.tagline
  const photo = snapshot.photo
  const showPhoto = Boolean(photo) && isPhotoVisibleForTemplate(
    formData.photoVisibilityByTemplate,
    templateConfig.id,
  )
  const aboutPlaceholder = cv.t(locale, 'placeholders.summary')
  // In the read-only export/preview render (no directEditDispatch), never
  // fall back to the "will appear here" placeholder when About's own text
  // is blank but coreStrengths pills are present — those pills render
  // inside this same section (I-1), so an otherwise-empty About still has
  // real content and must not show editing-affordance copy in an export.
  const hasAboutPills = snapshot.coreStrengths.some((item) => item.title)
  const about = snapshot.about || (hasAboutPills ? '' : aboutPlaceholder)

  const personalContactItems = [
    ['email', snapshot.email],
    ['phone', snapshot.phone],
    ['location', snapshot.location],
  ].filter(([, value]) => value)
  const directEditContactFields = [
    ['email', formData.email, cv.t(locale, 'contact.email')],
    ['phone', formData.phone, cv.t(locale, 'contact.phone')],
    ['location', formData.location, cv.t(locale, 'contact.location')],
  ]

  const linkEntries = Object.entries(snapshot.links)
  // Flattened, not grouped by category — the "Toolkit" pill row has no
  // category labels above it.
  const flatSkills = useMemo(
    () => parseSkillCategories(snapshot.skills, locale).flatMap((cat) => cat.items),
    [snapshot.skills, locale],
  )

  const sectionVisibility = {
    ...createSectionVisibility(),
    ...(formData.sectionVisibility ?? {}),
  }
  const templateSectionOrder = [
    ...templateConfig.primarySections,
    ...templateConfig.secondarySections,
  ]
  const orderedSections = normalizeSectionOrder(formData.sectionOrder, templateSectionOrder)
  const primarySet = new Set(templateConfig.primarySections)
  const secondarySet = new Set(templateConfig.secondarySections)
  const mainSectionKeys = orderedSections.filter((key) => primarySet.has(key) && sectionVisibility[key])
  const sidebarSectionKeys = orderedSections.filter((key) => secondarySet.has(key) && sectionVisibility[key])

  // One running ordinal for the `numbered` heading treatment — main column
  // first, then sidebar, so it reads as a single editorial index of the
  // whole document rather than restarting per column.
  const numberedKeys = [...mainSectionKeys, ...sidebarSectionKeys]
  const sectionNumber = (key) => numberedKeys.indexOf(key) + 1

  const copy = {
    untitledRole: cv.t(locale, 'placeholders.untitledRole'),
    company: cv.t(locale, 'placeholders.company'),
    descriptionPlaceholder: cv.t(locale, 'placeholders.description'),
    datesPending: cv.t(locale, 'placeholders.datesPending'),
    about: cv.t(locale, 'templates.creative.about'),
    experience: cv.t(locale, 'templates.creative.experience'),
    projects: cv.t(locale, 'sections.projects'),
    education: cv.t(locale, 'templates.creative.education'),
    skills: cv.t(locale, 'templates.creative.skills'),
    certificates: cv.t(locale, 'sections.certificates'),
    links: cv.t(locale, 'templates.creative.links'),
    languages: cv.t(locale, 'sections.languages'),
    interests: cv.t(locale, 'sections.interests'),
  }

  const renderMainSection = (key, placement = 'main', movedFrom = null) => {
    if (key === 'about') {
      return (
        <Section key={key} id="about" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.about}>
          {about || directEditDispatch ? (
            <p className="creative-showcase__intro">
              {directEditDispatch ? (
                <EditableField
                  as="span"
                  path={{ kind: 'root', field: 'about' }}
                  value={formData.about}
                  placeholder={aboutPlaceholder}
                  multiline
                />
              ) : about}
            </p>
          ) : null}
          {snapshot.coreStrengths.length > 0 ? (
            <div className="creative-showcase__pill-row">
              {snapshot.coreStrengths.slice(0, 3).map((item, index) => (
                item.title ? (
                  <span key={`${item.title}-${index}`} className="creative-showcase__pill tpl-chip-wrappable" data-direct-edit-index={snapshot.sourceIndices.coreStrengths[index]}>
                    {item.title}
                  </span>
                ) : null
              ))}
            </div>
          ) : null}
        </Section>
      )
    }

    if (key === 'experience') {
      return (
        <Section key={key} id="experience" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.experience}>
          <div className="creative-showcase__exp-list">
            {directEditDispatch ? (
              <EditableList
                section="experience"
                items={formData.experience}
                addLabel={cv.t(locale, 'add.experience')}
              >
                {(item, index) => renderExperienceEntry(item, index, { directEditDispatch, copy })}
              </EditableList>
            ) : snapshot.experience.length > 0 ? (
              snapshot.experience.map((item, index) =>
                renderExperienceEntry(item, index, {
                  directEditDispatch,
                  copy,
                  sourceIndex: snapshot.sourceIndices.experience[index],
                }),
              )
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.experience')}
              </p>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'projects') {
      return (
        <Section key={key} id="projects" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.projects}>
          <div className="creative-showcase__project-grid">
            {snapshot.projects.length > 0 ? (
              snapshot.projects.map((item, index) => {
                const tags = item.stack
                  ? item.stack.split(',').map((tag) => tag.trim()).filter(Boolean)
                  : []

                return (
                  <div key={`${item.name}-${index}`} className="creative-showcase__project-card" data-export-card="true" data-direct-edit-index={snapshot.sourceIndices.projects[index]}>
                    {item.name ? <p className="creative-showcase__project-name">{item.name}</p> : null}
                    {item.description ? <p className="creative-showcase__project-desc">{item.description}</p> : null}
                    {tags.length > 0 ? (
                      <div className="creative-showcase__tag-row">
                        {tags.map((tag) => (
                          <span key={tag} className="creative-showcase__tag tpl-chip-wrappable">{tag}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                )
              })
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.projects')}
              </p>
            )}
          </div>
        </Section>
      )
    }

    return null
  }

  const renderSidebarSection = (key, placement = 'side', movedFrom = null) => {
    if (key === 'skills') {
      return (
        <Section key={key} id="skills" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.skills}>
          <div className="creative-showcase__pill-row">
            {directEditDispatch ? null : flatSkills.length > 0 ? (
              flatSkills.map((skill) => (
                <span key={skill} data-export-skill="true" className="creative-showcase__pill tpl-chip-wrappable">
                  {skill}
                </span>
              ))
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.skills')}
              </p>
            )}
            {directEditDispatch ? (
              <EditableChip skills={formData.skills} addLabel={cv.t(locale, 'add.item')} />
            ) : null}
          </div>
        </Section>
      )
    }

    if (key === 'education') {
      return (
        <Section key={key} id="education" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.education}>
          <div className="creative-showcase__plain-list">
            {snapshot.education.length > 0 ? (
              snapshot.education.map((item, index) => (
                <div key={`${item.school}-${index}`} className="creative-showcase__plain-item" data-export-card="true" data-direct-edit-index={snapshot.sourceIndices.education[index]}>
                  <p className="creative-showcase__plain-title">{item.degree}</p>
                  {item.school || item.location ? (
                    <p className="creative-showcase__plain-meta">
                      {[item.school, item.location].filter(Boolean).join(' · ')}
                      {formatDateRange(item.startDate, item.endDate) ? ` · ${formatDateRange(item.startDate, item.endDate)}` : ''}
                    </p>
                  ) : null}
                </div>
              ))
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.education')}
              </p>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'certificates') {
      return (
        <Section key={key} id="certificates" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.certificates}>
          <div className="creative-showcase__plain-list">
            {snapshot.certificates.length > 0 ? (
              snapshot.certificates.map((item, index) => (
                <div key={`${item.name}-${index}`} className="creative-showcase__plain-item" data-export-card="true" data-direct-edit-index={snapshot.sourceIndices.certificates[index]}>
                  {item.name ? <p className="creative-showcase__plain-title">{item.name}</p> : null}
                  {item.issuer || item.year || item.expiry ? (
                    <p className="creative-showcase__plain-meta">
                      {withCertificateExpiry([item.issuer, item.year].filter(Boolean).join(', '), item, locale)}
                    </p>
                  ) : null}
                </div>
              ))
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.certificates')}
              </p>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'links') {
      return (
        <Section key={key} id="links" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.links}>
          <div className="creative-showcase__arrow-list">
            {linkEntries.length > 0 ? (
              linkEntries.map(([linkKey, value]) => (
                <p key={linkKey} className="creative-showcase__arrow-item tpl-value-breakable" data-export-card="true" title={value}>
                  <span className="creative-showcase__arrow" aria-hidden="true">&rarr;</span>
                  {formatLinkDisplayValue(value)}
                </p>
              ))
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.links')}
              </p>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'languages') {
      return (
        <Section key={key} id="languages" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.languages}>
          <div className="creative-showcase__plain-list">
            {snapshot.languages.length > 0 ? (
              snapshot.languages.map((item, index) => (
                <p key={`${item.language}-${index}`} className="creative-showcase__lang-row" data-direct-edit-index={snapshot.sourceIndices.languages[index]}>
                  {item.language}
                  {item.level ? <span className="creative-showcase__lang-level"> {item.level}</span> : null}
                </p>
              ))
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.languages')}
              </p>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'interests') {
      return (
        <Section key={key} id="interests" placement={placement} movedFrom={movedFrom} number={sectionNumber(key)} title={copy.interests}>
          <div className="creative-showcase__pill-row">
            {snapshot.interests.length > 0 ? (
              snapshot.interests.map((item, index) => (
                <span key={`${item.name}-${index}`} className="creative-showcase__tag tpl-chip-wrappable" data-direct-edit-index={snapshot.sourceIndices.interests[index]}>
                  {item.name}
                </span>
              ))
            ) : (
              <p className="creative-showcase__empty">
                {cv.t(locale, 'empty.interests')}
              </p>
            )}
          </div>
        </Section>
      )
    }

    return null
  }


  // Each section renders through its home renderer in whichever column the
  // user put it — see createSectionRouter in ./shared.
  const renderSection = createSectionRouter(templateConfig, renderMainSection, renderSidebarSection)

  return (
    <article
      ref={previewRef}
      data-export-root="true"
      data-export-variant="creative"
      className="creative-showcase preview-document--designer tpl-density-roomy"
      style={{
        ...paletteStyle,
        '--tpl-accent': accentColor,
        '--tpl-accent-soft': accentSoftFill(accentColor, 0.12, CREATIVE_DEFAULT_ACCENT_COLOR),
        // The kicker's accent, darkened 25% toward the variant's `--cr-ink` (#1a1a1a for variant #1) so every
        // swatch clears 4.5:1 on the peach page — see creative.css.
        '--cr-kicker': accentInkMix(accentColor, paletteStyle['--cr-ink'] ?? '#1a1a1a', 0.25, CREATIVE_DEFAULT_ACCENT_COLOR),
        ...(headingColor ? { '--cv-heading-color': headingColor } : null),
      }}
    >
      <div className="creative-showcase__bg" data-export-ignore="true" data-decorative aria-hidden="true">
        <span className="creative-showcase__blob creative-showcase__blob--top" />
        <span className="creative-showcase__blob creative-showcase__blob--bottom" />
      </div>

      <header className="creative-showcase__header" data-export-header="true">
        <div className="min-w-0">
          <p className="creative-showcase__kicker" data-export-ignore="true">
            {kickerText(locale, templateConfig.label)}
          </p>
          <CvHeading as="h1" className="creative-showcase__name" data-cv-name>
            {directEditDispatch ? (
              <EditableField
                as="span"
                path={{ kind: 'root', field: 'fullName' }}
                value={formData.fullName}
                placeholder={cv.t(locale, 'placeholders.name')}
              />
            ) : fullName}
          </CvHeading>
          <p className="creative-showcase__role">
            {directEditDispatch ? (
              <EditableField
                as="span"
                path={{ kind: 'root', field: 'title' }}
                value={formData.title}
                placeholder={cv.t(locale, 'placeholders.title')}
              />
            ) : title}
          </p>
          {tagline ? <p className="creative-showcase__tagline">{tagline}</p> : null}
          {directEditDispatch || personalContactItems.length > 0 ? (
            <div className="creative-showcase__contact">
              {(directEditDispatch ? directEditContactFields : personalContactItems).map(([key, value, placeholderLabel]) => (
                <span key={key} className="creative-showcase__contact-item">
                  {directEditDispatch ? (
                    <EditableField
                      as="span"
                      path={{ kind: 'root', field: key }}
                      value={value}
                      placeholder={placeholderLabel}
                    />
                  ) : value}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {showPhoto ? (
          <div className="creative-showcase__photo-wrap">
            <img
              src={photo}
              alt={`${fullName} profile`}
              data-export-photo="true"
              className="creative-showcase__photo"
            />
          </div>
        ) : null}
      </header>

      {/* Single accent rule under the header — a real brand element the
          exported PDF keeps (a solid background colour rasterizes fine,
          unlike the repeating-linear-gradient an earlier version used). */}
      <div className="creative-showcase__stripe" aria-hidden="true" />

      <div className="creative-showcase__body" data-export-content="true">
        <main className="creative-showcase__main" data-export-primary="true">
          {mainSectionKeys.map((key) => renderSection(key, 'main'))}
        </main>

        <aside className="creative-showcase__sidebar" data-export-secondary="true">
          {sidebarSectionKeys.map((key) => renderSection(key, 'side'))}
        </aside>
      </div>
    </article>
  )
}
