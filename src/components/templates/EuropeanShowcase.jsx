// European Showcase — the non-ATS visual mode for the European template.
// Rendered by CVPreview.jsx instead of the shared generic renderer whenever
// variant === 'european' && !atsFriendlyMode. Shares the exact same CvData
// shape as every other template — this file only differs in presentation.
// ATS mode (the app's existing global toggle) bypasses this component
// entirely and falls back to the shared flat renderer (european.js).
//
// Design language (docs/template-design-system.md §5): opens a new
// `label-grid` family — a Europass-adjacent, genuinely minimal one-page
// layout where every section reads as a label/value table (a narrow left
// column carrying a date, category, link type or level; a wider right
// column carrying the content) instead of flowing prose. Distinct from
// every other `single-column-flow` member (Minimalist, Classic
// Professional, Compact, Editorial), which all read top-to-bottom as
// prose paragraphs and bordered entries — nothing else in the app uses a
// persistent label/value table as its reading pattern. `left-tick`
// heading treatment (§4, until now only Colorful Compact — a very
// different colorful template) — a small solid accent mark before each
// section label.
//
// One-page fit reuses Compact's proven measure-and-step technique (same
// mechanism, not its visual identity): a useLayoutEffect measures the
// rendered height against the standard one-page floor and steps from
// `standard` density down to `compact` if it overflows, with a quiet
// warning at the floor — see CompactShowcase.jsx for the original. Also
// watches its own box with a ResizeObserver (same fix as
// AutoGrowTextarea.jsx's mount-time race) and re-measures on every real
// resize, not just on mount — this template is reached by selecting it
// from the gallery modal, whose close transition can still be settling
// the preview panel's width at the exact moment the one-shot
// useLayoutEffect fires, measuring a transient zero-width box and never
// re-checking once the layout actually stabilizes.

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import CvHeading from '../CvHeading'

import { createCvSnapshot } from '../../utils/cvSnapshot'
import { createSectionVisibility, normalizeSectionOrder, isPhotoVisibleForTemplate } from '../../utils/cvForm'
import { formatDateRange, formatLinkLabel, formatLinkDisplayValue, parseSkillCategories, buildEditableSkillCategories, kickerText } from './shared'
import EditableField from '../EditableField'
import EditableList, { EditableCategorizedChip } from '../EditableList'
import { accentSoftFill } from '../../utils/templateAccents'
import { withCertificateExpiry } from '../../utils/certificateExpiry'
import { EUROPEAN_DEFAULT_ACCENT_COLOR } from './european'
import { getExperienceBullets, getExperienceAchievements, getExperienceTechnologies } from './directEditExperienceEntry'
import { cv } from '../../i18n/cv'

const DENSITY_STEPS = ['standard', 'compact']

function SectionHead({ title }) {
  return (
    <div className="european-showcase__section-head">
      <span className="european-showcase__section-tick" aria-hidden="true" />
      <CvHeading as="h2" className="european-showcase__section-title">{title}</CvHeading>
    </div>
  )
}

function Row({ label, entryIndex, children }) {
  return (
    <div className="european-showcase__row" data-direct-edit-index={entryIndex}>
      <div className="european-showcase__row-label">{label}</div>
      <div className="european-showcase__row-value">{children}</div>
    </div>
  )
}

// European's own Experience-entry renderer: the date range sits in the
// row's label column, role/company/description in its value column. Only
// role and company are editable inline; location stays read-only-appended
// text, and the dates stay popup-only. `index` is formData-relative in the
// directEditDispatch branch (EditableList's own index); the read-only call
// site passes the snapshot's `sourceIndex`.
function renderExperienceEntry(item, index, { directEditDispatch, copy, sourceIndex = index }) {
  const dateRange = formatDateRange(item.startDate, item.endDate)
  const bullets = getExperienceBullets(item)
  const achievements = getExperienceAchievements(item)
  const technologies = getExperienceTechnologies(item)
  const metaLine = [item.company, item.location].filter(Boolean).join(' · ')

  return (
    <div key={`${item.role}-${item.company}-${index}`} data-export-card="true" data-direct-edit-index={sourceIndex}>
      <Row label={dateRange || copy.datesPending}>
        <p className="european-showcase__entry-role">
          {directEditDispatch ? (
            <EditableField
              as="span"
              path={{ kind: 'arrayItem', section: 'experience', index, field: 'role' }}
              value={item.role}
              placeholder={copy.untitledRole}
            />
          ) : item.role || copy.untitledRole}
        </p>
        {directEditDispatch ? (
          <p className="european-showcase__entry-meta">
            <EditableField
              as="span"
              path={{ kind: 'arrayItem', section: 'experience', index, field: 'company' }}
              value={item.company}
              placeholder={copy.company}
            />
            {item.location ? ` · ${item.location}` : null}
          </p>
        ) : metaLine ? <p className="european-showcase__entry-meta">{metaLine}</p> : null}
        {directEditDispatch ? (
          <>
            <p className="european-showcase__bullets european-showcase__bullets--editing">
              <EditableField
                as="span"
                path={{ kind: 'arrayItem', section: 'experience', index, field: 'description' }}
                value={item.description}
                placeholder={copy.descriptionPlaceholder}
                multiline
              />
            </p>
            {achievements.length > 0 ? (
              <ul className="european-showcase__bullets">
                {achievements.map((line, lineIndex) => (
                  <li key={lineIndex}>{line}</li>
                ))}
              </ul>
            ) : null}
          </>
        ) : bullets.length > 0 ? (
          <ul className="european-showcase__bullets">
            {bullets.map((line, lineIndex) => (
              <li key={lineIndex}>{line}</li>
            ))}
          </ul>
        ) : null}
        {technologies.length > 0 ? (
          <p className="european-showcase__entry-technologies">{technologies.join(' · ')}</p>
        ) : null}
      </Row>
    </div>
  )
}

function Section({ id, title, children }) {
  return (
    <section className="european-showcase__section" data-export-section={id} data-export-placement="main">
      <SectionHead title={title} />
      {children}
    </section>
  )
}

export default function EuropeanShowcase({
  formData,
  locale = 'en',
  previewRef,
  paletteStyle = {},
  templateConfig,
  headingColor = null,
  accentColor = EUROPEAN_DEFAULT_ACCENT_COLOR,
  directEditDispatch = null,
}) {
  const snapshot = useMemo(() => createCvSnapshot(formData), [formData])

  const rootRef = useRef(null)
  const [density, setDensity] = useState('standard')
  const [stillOverflowing, setStillOverflowing] = useState(false)
  const [lastContentKey, setLastContentKey] = useState(null)
  const [resizeTick, setResizeTick] = useState(0)

  const fullName = snapshot.fullName || cv.t(locale, 'placeholders.name')
  const title = snapshot.title || cv.t(locale, 'placeholders.title')
  const about = snapshot.about
    || cv.t(locale, 'placeholders.summary')
  const photo = snapshot.photo
  const showPhoto = Boolean(photo) && isPhotoVisibleForTemplate(
    formData.photoVisibilityByTemplate,
    templateConfig.id,
  )

  const linkedinUrl = snapshot.links.linkedin
  const metaItems = [
    ['location', snapshot.location],
    ['email', snapshot.email],
    ['phone', snapshot.phone],
    ['linkedin', linkedinUrl ? formatLinkDisplayValue(linkedinUrl) : ''],
  ].filter(([, value]) => value)
  // Direct Edit shows every contact slot, empty or not, in the read-only
  // order. LinkedIn is a link field (links.linkedin), not a root one.
  const directEditMetaFields = [
    ['location', formData.location, cv.t(locale, 'contact.location'), 'root'],
    ['email', formData.email, cv.t(locale, 'contact.email'), 'root'],
    ['phone', formData.phone, cv.t(locale, 'contact.phone'), 'root'],
    ['linkedin', formData.links.linkedin, 'LinkedIn', 'link'],
  ]

  const skillCategories = useMemo(
    () => parseSkillCategories(snapshot.skills, locale),
    [snapshot.skills, locale],
  )
  // Editing branch only: the same grouping over formData.skills, each chip
  // carrying its ORIGINAL flat-array index so removal hits the right skill.
  const editableSkillCategories = useMemo(
    () => buildEditableSkillCategories(formData.skills, locale),
    [formData.skills, locale],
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
  const sectionKeys = orderedSections.filter((key) => primarySet.has(key) && sectionVisibility[key])

  const copy = {
    untitledRole: cv.t(locale, 'placeholders.untitledRole'),
    company: cv.t(locale, 'placeholders.company'),
    descriptionPlaceholder: cv.t(locale, 'placeholders.description'),
    datesPending: cv.t(locale, 'placeholders.datesPending'),
    about: cv.t(locale, 'sections.about'),
    experience: cv.t(locale, 'sections.experience'),
    education: cv.t(locale, 'sections.education'),
    skills: cv.t(locale, 'sections.skills'),
    projects: cv.t(locale, 'sections.projects'),
    links: cv.t(locale, 'sections.links'),
    languages: cv.t(locale, 'sections.languages'),
    certificates: cv.t(locale, 'sections.certificates'),
  }

  // ── One-page auto-fit ────────────────────────────────────────────────
  // Whenever the content changes, re-start from the loosest (standard)
  // tier — otherwise density could only ever tighten and would stay
  // compact forever even after the user removes content. Follows React's
  // "adjust state during render" pattern (a guarded setState call in the
  // render body), same as CompactShowcase.jsx — but keyed on a cheap
  // content fingerprint (string) rather than the `snapshot` object's own
  // identity, which isn't stable across every re-render here the way
  // Compact's copy of this pattern assumes; comparing content instead of
  // reference is what actually makes the guard fire only when the
  // rendered content itself changes.
  const contentKey = `${JSON.stringify(snapshot).length}:${sectionKeys.join(',')}`
  if (lastContentKey !== contentKey) {
    setLastContentKey(contentKey)
    if (density !== 'standard') {
      setDensity('standard')
    }
  }

  // Steps down to `compact` if the rendered content overflows the
  // standard one-page floor; shows a quiet warning if it still overflows
  // at that tightest shared tier. Same measure-and-step technique as
  // CompactShowcase.jsx. `resizeTick` is bumped by the ResizeObserver
  // below whenever the root's actual box size changes, so a measurement
  // taken against a transient zero-width box (see the file header
  // comment) gets corrected once the surrounding panel settles, instead
  // of the one-shot version this effect started as.
  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return

    const targetPx = parseFloat(getComputedStyle(el).minHeight)
    if (!targetPx) return

    const overflowing = el.scrollHeight > targetPx + 2
    const stepIndex = DENSITY_STEPS.indexOf(density)

    if (overflowing && stepIndex < DENSITY_STEPS.length - 1) {
      setDensity(DENSITY_STEPS[stepIndex + 1])
      setStillOverflowing(false)
    } else {
      setStillOverflowing(overflowing)
    }
  }, [density, contentKey, resizeTick])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof ResizeObserver === 'undefined') {
      return
    }

    const observer = new ResizeObserver(() => setResizeTick((tick) => tick + 1))
    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  const renderSection = (key) => {
    if (key === 'about') {
      return (
        <Section key={key} id="about" title={copy.about}>
          <Row label="">
            <p className="european-showcase__intro">
              {directEditDispatch ? (
                <EditableField
                  as="span"
                  path={{ kind: 'root', field: 'about' }}
                  value={formData.about}
                  placeholder={cv.t(locale, 'placeholders.summary')}
                  multiline
                />
              ) : about}
            </p>
          </Row>
        </Section>
      )
    }

    if (key === 'experience') {
      return (
        <Section key={key} id="experience" title={copy.experience}>
          <div className="european-showcase__entry-list">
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
              <Row label="">
                <p className="european-showcase__empty">
                  {cv.t(locale, 'empty.experience')}
                </p>
              </Row>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'education') {
      return (
        <Section key={key} id="education" title={copy.education}>
          <div className="european-showcase__entry-list">
            {snapshot.education.length > 0 ? (
              snapshot.education.map((item, index) => {
                const metaLine = [item.school, item.location].filter(Boolean).join(' · ')

                return (
                  <div key={`${item.school}-${index}`} data-export-card="true" data-direct-edit-index={snapshot.sourceIndices.education[index]}>
                    <Row label={formatDateRange(item.startDate, item.endDate) || copy.datesPending}>
                      <p className="european-showcase__entry-role">{item.degree || copy.untitledRole}</p>
                      {metaLine ? <p className="european-showcase__entry-meta">{metaLine}</p> : null}
                    </Row>
                  </div>
                )
              })
            ) : (
              <Row label="">
                <p className="european-showcase__empty">
                  {cv.t(locale, 'empty.education')}
                </p>
              </Row>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'skills') {
      return (
        <Section key={key} id="skills" title={copy.skills}>
          {directEditDispatch ? (
            // The read-only look is one label/value row per category with
            // the skills comma-joined, which no chip reproduces. While
            // editing, one row holds the shared grouped chips instead (they
            // carry their own category labels, so the row's label column
            // stays empty); the comma rows return as soon as editing ends.
            <Row label="">
              <EditableCategorizedChip
                categories={editableSkillCategories}
                addLabel={cv.t(locale, 'add.item')}
              />
            </Row>
          ) : skillCategories.length > 0 ? (
            skillCategories.map((cat) => (
              <Row key={cat.key} label={cat.label}>
                <p className="european-showcase__skill-items" data-export-skill="true">{cat.items.join(', ')}</p>
              </Row>
            ))
          ) : (
            <Row label="">
              <p className="european-showcase__empty">
                {cv.t(locale, 'empty.skills')}
              </p>
            </Row>
          )}
        </Section>
      )
    }

    if (key === 'projects') {
      return (
        <Section key={key} id="projects" title={copy.projects}>
          <div className="european-showcase__entry-list">
            {snapshot.projects.length > 0 ? (
              snapshot.projects.map((item, index) => {
                const tags = item.stack
                  ? item.stack.split(',').map((tag) => tag.trim()).filter(Boolean)
                  : []

                return (
                  <div key={`${item.name}-${index}`} data-export-card="true" data-direct-edit-index={snapshot.sourceIndices.projects[index]}>
                    <Row label={item.date || ''}>
                      {item.name ? <p className="european-showcase__entry-role">{item.name}</p> : null}
                      {item.description ? <p className="european-showcase__project-desc">{item.description}</p> : null}
                      {tags.length > 0 ? (
                        <p className="european-showcase__tag-line">{tags.join(', ')}</p>
                      ) : null}
                    </Row>
                  </div>
                )
              })
            ) : (
              <Row label="">
                <p className="european-showcase__empty">
                  {cv.t(locale, 'empty.projects')}
                </p>
              </Row>
            )}
          </div>
        </Section>
      )
    }

    if (key === 'links') {
      const linkEntries = Object.entries(snapshot.links)

      return (
        <Section key={key} id="links" title={copy.links}>
          {linkEntries.length > 0 ? (
            linkEntries.map(([linkKey, value]) => (
              <Row key={linkKey} label={formatLinkLabel(linkKey)}>
                <p className="european-showcase__link-value tpl-value-breakable" data-export-card="true" title={value}>
                  {formatLinkDisplayValue(value)}
                </p>
              </Row>
            ))
          ) : (
            <Row label="">
              <p className="european-showcase__empty">
                {cv.t(locale, 'empty.links')}
              </p>
            </Row>
          )}
        </Section>
      )
    }

    if (key === 'languages') {
      return (
        <Section key={key} id="languages" title={copy.languages}>
          {snapshot.languages.length > 0 ? (
            snapshot.languages.map((item, index) => (
              <Row key={`${item.language}-${index}`} label={item.level || ''} entryIndex={snapshot.sourceIndices.languages[index]}>
                <p className="european-showcase__language-value">{item.language}</p>
              </Row>
            ))
          ) : (
            <Row label="">
              <p className="european-showcase__empty">
                {cv.t(locale, 'empty.languages')}
              </p>
            </Row>
          )}
        </Section>
      )
    }

    if (key === 'certificates') {
      return (
        <Section key={key} id="certificates" title={copy.certificates}>
          {snapshot.certificates.length > 0 ? (
            snapshot.certificates.map((item, index) => (
              <Row key={`${item.name}-${index}`} label={item.year || ''} entryIndex={snapshot.sourceIndices.certificates[index]}>
                <p className="european-showcase__cert-value">
                  {withCertificateExpiry([item.name, item.issuer].filter(Boolean).join(' – '), item, locale)}
                </p>
              </Row>
            ))
          ) : (
            <Row label="">
              <p className="european-showcase__empty">
                {cv.t(locale, 'empty.certificates')}
              </p>
            </Row>
          )}
        </Section>
      )
    }

    return null
  }

  return (
    <article
      ref={(node) => {
        rootRef.current = node
        if (previewRef) previewRef.current = node
      }}
      data-export-root="true"
      data-export-variant="european"
      // "preview-document--designer" is a pure marker class (no styling
      // rules of its own — see index.css) that ResumeBuilderPage's export
      // handler polls for via waitForPreviewModeSync before starting a PDF
      // export. This Showcase only ever renders in non-ATS mode, so it's
      // always "designer", never "ats". Without this class the export
      // handler polls forever waiting for a class that can never appear,
      // hanging the export.
      className={`european-showcase preview-document--designer tpl-density-${density}`}
      style={{
        ...paletteStyle,
        '--tpl-accent': accentColor,
        '--tpl-accent-soft': accentSoftFill(accentColor, 0.12, EUROPEAN_DEFAULT_ACCENT_COLOR),
        ...(headingColor ? { '--cv-heading-color': headingColor } : null),
      }}
    >
      <header className="european-showcase__header" data-export-header="true">
        <div className="min-w-0">
          <p className="european-showcase__kicker" data-export-ignore="true">
            {kickerText(locale, templateConfig.label)}
          </p>
          <CvHeading as="h1" className="european-showcase__name" data-cv-name>
            {directEditDispatch ? (
              <EditableField
                as="span"
                path={{ kind: 'root', field: 'fullName' }}
                value={formData.fullName}
                placeholder={cv.t(locale, 'placeholders.name')}
              />
            ) : fullName}
          </CvHeading>
          <p className="european-showcase__role">
            {directEditDispatch ? (
              <EditableField
                as="span"
                path={{ kind: 'root', field: 'title' }}
                value={formData.title}
                placeholder={cv.t(locale, 'placeholders.title')}
              />
            ) : title}
          </p>
          {directEditDispatch ? (
            // The template's separator is a `meta-item + meta-item::before`
            // rule, so the class stays on a wrapper span and never goes on
            // EditableField itself — whose own ::before draws the empty-field
            // placeholder (the Editorial collision).
            <div className="european-showcase__meta">
              {directEditMetaFields.map(([key, value, placeholderLabel, pathKind]) => (
                <span key={key} className="european-showcase__meta-item">
                  <EditableField
                    as="span"
                    path={{ kind: pathKind, field: key }}
                    value={value}
                    placeholder={placeholderLabel}
                  />
                </span>
              ))}
            </div>
          ) : metaItems.length > 0 ? (
            <div className="european-showcase__meta">
              {metaItems.map(([key, value]) => (
                <span key={key} className="european-showcase__meta-item">{value}</span>
              ))}
            </div>
          ) : null}
        </div>

        {showPhoto ? (
          <div className="european-showcase__photo-wrap">
            <img
              src={photo}
              alt={`${fullName} profile`}
              data-export-photo="true"
              className="european-showcase__photo"
            />
          </div>
        ) : null}
      </header>

      <div className="european-showcase__rule" aria-hidden="true" />

      <div className="european-showcase__body" data-export-content="true">
        {sectionKeys.map((key) => renderSection(key))}
      </div>

      {stillOverflowing ? (
        <p className="european-showcase__overflow-warning" data-export-ignore="true">
          {cv.t(locale, 'fitWarning')}
        </p>
      ) : null}
    </article>
  )
}
