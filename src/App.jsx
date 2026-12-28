import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu } from 'lucide-react'

import LandingPage from './pages/LandingPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import Toolbar from './components/Toolbar'
import LocaleFlagIcon from './components/LocaleFlagIcon'
import Modal from './components/Modal'
import { UI_LOCALE_STORAGE_KEY } from './utils/designSystem'
import { safeStorageGet, safeStorageSet } from './utils/cvForm'
import { SHARE_QUERY_PARAM } from './utils/shareLinks'
import { APP_ORIGIN, ROUTES, localizePath, pathLocale, siteUrl, templatePath } from './utils/routes'
import { getCvTemplates } from './utils/cvTemplates'
import { VIEW_HEAD, SITE_ORIGIN, DEFAULT_OG_IMAGE, buildViewSchema, localizedHead, PATH_TO_VIEW, TEMPLATE_VIEW_PREFIX, AD_FREE_VIEWS, APP_VIEWS } from './utils/pageMeta'
import { LocaleContext } from './components/localeContext'
import { APP_VERSION } from './utils/appVersion'
import { allowUnload, hasUnsavedChanges, leaveBack, leavePage } from './utils/leaveGuard'
import LeaveConfirmDialog from './components/LeaveConfirmDialog'
import { common } from './i18n/common'
import { normalizeLocale } from './i18n/index.js'

const CONTACT_MAILTO = 'mailto:portifycv@gmail.com'

const ResumeBuilderPage = lazy(() => import('./pages/ResumeBuilderPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const FreeCvTemplatesPage = lazy(() => import('./pages/FreeCvTemplatesPage'))
const AtsFriendlyCvGuidePage = lazy(() => import('./pages/AtsFriendlyCvGuidePage'))
const HowToWriteACvPage = lazy(() => import('./pages/HowToWriteACvPage'))
const HowToUseTheBuilderPage = lazy(() => import('./pages/HowToUseTheBuilderPage'))
const CoverLetterExamplesPage = lazy(() => import('./pages/CoverLetterExamplesPage'))
const CvSkillsExamplesPage = lazy(() => import('./pages/CvSkillsExamplesPage'))
const CvExamplesHubPage = lazy(() => import('./pages/CvExamplesHubPage'))
const DeveloperCvExamplesPage = lazy(() => import('./pages/DeveloperCvExamplesPage'))
const ItCvExamplesPage = lazy(() => import('./pages/ItCvExamplesPage'))
const CybersecurityCvExamplesPage = lazy(() => import('./pages/CybersecurityCvExamplesPage'))
const FinnishCvExamplesPage = lazy(() => import('./pages/FinnishCvExamplesPage'))
const NurseCvExamplesPage = lazy(() => import('./pages/NurseCvExamplesPage'))
const TeacherCvExamplesPage = lazy(() => import('./pages/TeacherCvExamplesPage'))
const SalesManagerCvExamplesPage = lazy(() => import('./pages/SalesManagerCvExamplesPage'))
const AccountantCvExamplesPage = lazy(() => import('./pages/AccountantCvExamplesPage'))
const ChefCvExamplesPage = lazy(() => import('./pages/ChefCvExamplesPage'))
const ProjectManagerCvExamplesPage = lazy(() => import('./pages/ProjectManagerCvExamplesPage'))
const CustomerServiceCvExamplesPage = lazy(() => import('./pages/CustomerServiceCvExamplesPage'))
const PracticalNurseCvExamplesPage = lazy(() => import('./pages/PracticalNurseCvExamplesPage'))
const WarehouseCvExamplesPage = lazy(() => import('./pages/WarehouseCvExamplesPage'))
const NoExperienceCvPage = lazy(() => import('./pages/NoExperienceCvPage'))
const EmploymentGapsPage = lazy(() => import('./pages/EmploymentGapsPage'))
const JobsInFinlandPage = lazy(() => import('./pages/JobsInFinlandPage'))
const SummerJobPage = lazy(() => import('./pages/SummerJobPage'))
const ReferencesPage = lazy(() => import('./pages/ReferencesPage'))
const CareerChangePage = lazy(() => import('./pages/CareerChangePage'))
const JobInterviewPage = lazy(() => import('./pages/JobInterviewPage'))
const OpenApplicationPage = lazy(() => import('./pages/OpenApplicationPage'))
const CvPhotoPage = lazy(() => import('./pages/CvPhotoPage'))
const JobOfferPage = lazy(() => import('./pages/JobOfferPage'))
const TemplateDetailPage = lazy(() => import('./pages/TemplateDetailPage'))
const SharedCvPage = lazy(() => import('./pages/SharedCvPage'))

function NotFoundView({ locale, onNavigateToView }) {
  const isFinnish = locale === 'fi'
  const t = (key) => common.t(locale, key)

  return (
    <div className="landing-section" style={{ textAlign: 'center' }}>
      <h1 className="landing-section__title">
        {t('notFound.title')}
      </h1>
      <p className="landing-section__subtitle">
        {t('notFound.body')}
      </p>
      <a
        href={isFinnish ? localizePath(ROUTES.landing, 'fi') : ROUTES.landing}
        onClick={(event) => {
          event.preventDefault()
          onNavigateToView('landing')
        }}
      >
        {t('notFound.back')}
      </a>
    </div>
  )
}

// Static content pages (everything except the builder) share one shell:
// header with logo + locale toggle, the page itself, then the footer.
// Keyed the same as VIEW_HEAD so adding a new page is one map entry plus one
// VIEW_HEAD entry, not a new copy of the shell.
const STATIC_PAGES = {
  landing: LandingPage,
  privacy: PrivacyPolicyPage,
  about: AboutPage,
  freeTemplates: FreeCvTemplatesPage,
  atsGuide: AtsFriendlyCvGuidePage,
  howToWrite: HowToWriteACvPage,
  howToUse: HowToUseTheBuilderPage,
  coverLetterExamples: CoverLetterExamplesPage,
  cvSkills: CvSkillsExamplesPage,
  cvExamples: CvExamplesHubPage,
  developerCv: DeveloperCvExamplesPage,
  itCv: ItCvExamplesPage,
  cybersecurityCv: CybersecurityCvExamplesPage,
  finnishCv: FinnishCvExamplesPage,
  nurseCv: NurseCvExamplesPage,
  teacherCv: TeacherCvExamplesPage,
  salesManagerCv: SalesManagerCvExamplesPage,
  accountantCv: AccountantCvExamplesPage,
  chefCv: ChefCvExamplesPage,
  projectManagerCv: ProjectManagerCvExamplesPage,
  customerServiceCv: CustomerServiceCvExamplesPage,
  practicalNurseCv: PracticalNurseCvExamplesPage,
  warehouseCv: WarehouseCvExamplesPage,
  noExperienceCv: NoExperienceCvPage,
  employmentGaps: EmploymentGapsPage,
  jobsInFinland: JobsInFinlandPage,
  summerJob: SummerJobPage,
  references: ReferencesPage,
  careerChange: CareerChangePage,
  jobInterview: JobInterviewPage,
  openApplication: OpenApplicationPage,
  cvPhoto: CvPhotoPage,
  jobOffer: JobOfferPage,
  notFound: NotFoundView,
}

// A share link made before 1.7.12 (/cv#data=…, no edit=1) opened from
// outside: it moves to the read-only page a link opens now (/view). A
// reload or Back/Forward of a builder tab with such an address stays in
// the builder, where the visitor may have been editing it. The fragment's
// edit flag is read the way shareLinks.js's readCvStateFromLocation reads
// it, without decoding the CV twice (the builder decodes it again).
function isOldShareLinkOpenedFresh(currentUrl) {
  if (currentUrl.pathname !== ROUTES.builder) return false
  const hashParams = new URLSearchParams(currentUrl.hash.replace(/^#/, ''))
  if (!hashParams.get(SHARE_QUERY_PARAM) || hashParams.get('edit') === '1') return false
  const navigationType = window.performance?.getEntriesByType?.('navigation')?.[0]?.type
  return navigationType === undefined || navigationType === 'navigate'
}

// The view and language the address asks for (1.6.35: /fi/… is Finnish,
// other content addresses English; the builder's /cv has no language of
// its own, `locale: null`).
function readRoute({ initial = false } = {}) {
  if (typeof window === 'undefined') {
    return { view: 'landing', locale: 'en' }
  }
  const currentUrl = new URL(window.location.href)
  if (currentUrl.searchParams.has(SHARE_QUERY_PARAM)) {
    return { view: 'builder', locale: null }
  }
  if (initial && isOldShareLinkOpenedFresh(currentUrl)) {
    window.history.replaceState(null, '', `${ROUTES.shareView}${currentUrl.hash}`)
    return { view: 'shareView', locale: null }
  }
  const matched = PATH_TO_VIEW.get(currentUrl.pathname)
  if (matched) {
    return matched
  }
  return { view: 'notFound', locale: pathLocale(currentUrl.pathname) }
}

// Between a page with ads and one without (the builder, About, the privacy
// policy, a 404) is a full page load (1.6.67): the worker serves each side
// with or without the AdSense script, which can't be unloaded in place.
// The builder's Back guard (1.6.70): the builder's own history entry is
// marked as its base, with a copy of it on top, so the browser's Back
// button lands on the base inside the same page (a popstate the app can
// answer with its own dialog) instead of unloading straight away, which
// only the browser's plain "Leave site?" prompt could stop.
const BUILDER_BASE_STATE = 'portifycv-builder-base'
const BUILDER_GUARD_STATE = 'portifycv-builder-guard'
// LeaveConfirmDialog's target when the visitor pressed Back.
const LEAVE_BACK = 'back'

const isAdFree = (view) => view === 'notFound' || AD_FREE_VIEWS.has(view)
const crossesAdEdge = (fromView, toView) => isAdFree(fromView) !== isAdFree(toView)

// A view's address in `locale`, e.g. '/fi/tietoa' for about in Finnish.
function viewPath(view, locale) {
  return localizedHead(VIEW_HEAD[view], locale)?.path ?? (locale === 'fi' ? '/fi' : '/')
}

function setMetaContent(selector, content) {
  const element = document.querySelector(selector)
  if (element) {
    element.setAttribute('content', content)
  }
}

// Not a real route (no ROUTES/VIEW_HEAD entry) — worker/index.js already
// serves this path with a real 404 status and a noindex robots meta before
// React ever mounts; this is only reached client-side, e.g. via an in-app
// link that itself points at a stale/typo'd path.
const NOT_FOUND_HEAD = {
  title: 'Page Not Found - PortifyCV',
  description: "The page you're looking for doesn't exist or has moved.",
  robots: 'noindex, follow',
}

const VIEW_STRUCTURED_DATA_SCRIPT_ID = 'view-structured-data'

// The <link rel="alternate" hreflang> trio for a page that exists in both
// languages (1.6.35); removed on a page that doesn't.
function setLanguageAlternates(alternates) {
  for (const hreflang of ['en', 'fi', 'x-default']) {
    const selector = `link[rel="alternate"][hreflang="${hreflang}"]`
    const existing = document.head.querySelector(selector)
    if (!alternates) {
      existing?.remove()
      continue
    }
    const link = existing ?? document.createElement('link')
    link.rel = 'alternate'
    link.hreflang = hreflang
    link.href = `${SITE_ORIGIN}${hreflang === 'fi' ? alternates.fi : alternates.en}`
    if (!existing) {
      document.head.appendChild(link)
    }
  }
}

// og:locale per language ('sv' only in the builder, which has no head of its own).
const OG_LOCALES = { en: 'en_US', fi: 'fi_FI', sv: 'sv_SE' }

function useDocumentHead(view, locale) {
  useEffect(() => {
    const head = view === 'notFound' ? NOT_FOUND_HEAD : localizedHead(VIEW_HEAD[view] ?? VIEW_HEAD.landing, locale)
    const url = head.path ? `${APP_VIEWS.has(view) ? APP_ORIGIN : SITE_ORIGIN}${head.path}` : window.location.href

    document.title = head.title
    setLanguageAlternates(head.alternates ?? null)
    setMetaContent('meta[property="og:locale"]', OG_LOCALES[normalizeLocale(locale)])

    const canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalLink) {
      canonicalLink.setAttribute('href', url)
    }

    setMetaContent('meta[name="description"]', head.description)
    setMetaContent('meta[name="robots"]', head.robots ?? 'index, follow')

    // Open Graph / Twitter previously stayed frozen on the homepage's
    // values for every route (only title/canonical/description were
    // patched), so a share-preview crawler hitting /cv or /privacy saw
    // homepage copy and the homepage URL for a page it didn't request.
    setMetaContent('meta[property="og:url"]', url)
    setMetaContent('meta[property="og:title"]', head.title)
    setMetaContent('meta[property="og:description"]', head.description)
    setMetaContent('meta[name="twitter:title"]', head.title)
    setMetaContent('meta[name="twitter:description"]', head.description)
    const image = `${SITE_ORIGIN}${head.ogImage ?? DEFAULT_OG_IMAGE}`
    setMetaContent('meta[property="og:image"]', image)
    setMetaContent('meta[name="twitter:image"]', image)

    const existingScript = document.getElementById(VIEW_STRUCTURED_DATA_SCRIPT_ID)
    const schema = buildViewSchema(head)
    if (schema) {
      const script = existingScript ?? document.createElement('script')
      script.type = 'application/ld+json'
      script.id = VIEW_STRUCTURED_DATA_SCRIPT_ID
      script.textContent = JSON.stringify(schema)
      if (!existingScript) {
        document.head.appendChild(script)
      }
    } else if (existingScript) {
      existingScript.remove()
    }
  }, [view, locale])
}

// Pushes a new history entry for the given view so the address bar, the
// canonical link (see useDocumentHead), and browser back/forward all agree
// with what's on screen. Previously view switches only called setView(),
// leaving the URL frozen at whatever it was on first load — the canonical
// tag would claim /cv while the address bar still read /, and the back
// button had nothing to go back to.
// `search` (Phase 4) carries a query string into the new view, e.g. a
// template page's ?style=; without it the view opens at its bare path.
// A navigation without `search` compares paths only, as before, so
// clicking the current view's own link from e.g. `?utm_source=` doesn't
// push a duplicate entry.
function pushViewUrl(nextView, search = '', locale = 'en') {
  if (typeof window === 'undefined') {
    return
  }

  const url = `${viewPath(nextView, locale)}${search}`
  const current = search
    ? `${window.location.pathname}${window.location.search}`
    : window.location.pathname

  if (current !== url) {
    window.history.pushState({ view: nextView }, '', url)
  }
}

function readStoredLocale() {
  const storedLocale = safeStorageGet(UI_LOCALE_STORAGE_KEY).value
  return normalizeLocale(storedLocale)
}

// The language a content page sent to the builder on the other host
// (1.7.20, goToBuilder's ?lang=): stored, and taken out of the address.
// An English content page can't see a Swedish choice made in the builder,
// so 'en' keeps a stored 'sv', as within one host (1.7.14).
function takeLocaleParam() {
  if (typeof window === 'undefined') return null
  const url = new URL(window.location.href)
  const value = url.searchParams.get('lang')
  if (value === null) return null
  url.searchParams.delete('lang')
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
  if (normalizeLocale(value) !== value) return null
  const keepSwedish = value === 'en' && readStoredLocale() === 'sv'
  const next = keepSwedish ? readStoredLocale() : value
  safeStorageSet(UI_LOCALE_STORAGE_KEY, next)
  return next
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// The header nav on every static page (landing included); the builder's
// Toolbar is a different, task-focused header. Two top-level links, the
// guides in one menu, and FAQ (the landing page's #faq section), 1.6.31.
// Template pages count as Templates, the field example pages as Examples.
const PRIMARY_LINKS = [
  { view: 'freeTemplates', label: 'links.templates', activeFor: (view) => view === 'freeTemplates' || view.startsWith(TEMPLATE_VIEW_PREFIX) },
  { view: 'cvExamples', label: 'links.examples', activeFor: (view) => ['cvExamples', 'developerCv', 'itCv', 'cybersecurityCv', 'finnishCv', 'nurseCv', 'teacherCv', 'salesManagerCv', 'accountantCv', 'chefCv', 'projectManagerCv', 'customerServiceCv', 'practicalNurseCv', 'warehouseCv'].includes(view) },
]

const GUIDE_LINKS = [
  { view: 'howToUse', label: 'links.howToUse' },
  { view: 'howToWrite', label: 'links.howToWrite' },
  { view: 'atsGuide', label: 'links.atsGuide' },
  { view: 'cvSkills', label: 'links.cvSkills' },
  { view: 'coverLetterExamples', label: 'links.coverLetterExamples' },
  { view: 'noExperienceCv', label: 'links.noExperienceCv' },
  { view: 'employmentGaps', label: 'links.employmentGaps' },
  { view: 'jobsInFinland', label: 'links.jobsInFinland' },
  { view: 'summerJob', label: 'links.summerJob' },
  { view: 'references', label: 'links.references' },
  { view: 'careerChange', label: 'links.careerChange' },
  { view: 'jobInterview', label: 'links.jobInterview' },
  { view: 'openApplication', label: 'links.openApplication' },
  { view: 'cvPhoto', label: 'links.cvPhoto' },
  { view: 'jobOffer', label: 'links.jobOffer' },
]

// The landing page's FAQ: scroll there, from the landing page or after
// navigating to it (LandingPage scrolls to #faq on mount).
function goToFaq(event, activeView, onNavigate, locale) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return
  }
  event.preventDefault()
  const faqUrl = localizePath('/#faq', locale)
  if (activeView === 'landing') {
    window.history.replaceState(window.history.state, '', faqUrl)
    document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return
  }
  // From About or the privacy policy it's a full page load (crossesAdEdge),
  // which keeps the hash only when it's in the address being loaded.
  if (crossesAdEdge(activeView, 'landing')) {
    window.location.assign(siteUrl(faqUrl))
    return
  }
  onNavigate('landing')
  window.history.replaceState(window.history.state, '', faqUrl)
}

function handleInAppLinkClick(event, view, onNavigate) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return
  }
  event.preventDefault()
  onNavigate(view)
}

// The Guides menu: a disclosure button and a short list of links. Closes
// on a link, Escape (focus back to the button), or a click outside.
function GuidesMenu({ locale, activeView, onNavigate }) {
  const t = (key) => common.t(locale, key)
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const isActive = GUIDE_LINKS.some((link) => link.view === activeView)

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }
    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false)
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className="project-header__menu" ref={rootRef}>
      <button
        type="button"
        ref={buttonRef}
        className={`project-header__link project-header__menu-button${isActive ? ' project-header__link--active' : ''}`}
        aria-expanded={isOpen}
        aria-controls="header-guides-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        {t('header.guides')}
        <ChevronDown size={12} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <div id="header-guides-menu" className="project-header__menu-panel" hidden={!isOpen}>
        {GUIDE_LINKS.map((link) => (
          <a
            key={link.view}
            href={localizePath(VIEW_HEAD[link.view].path, locale)}
            className="project-header__menu-link"
            aria-current={link.view === activeView ? 'page' : undefined}
            onClick={(event) => {
              setIsOpen(false)
              handleInAppLinkClick(event, link.view, onNavigate)
            }}
          >
            {t(link.label)}
          </a>
        ))}
      </div>
    </div>
  )
}

// Below 640px the pill is hidden by CSS and this hamburger button takes its
// place, opening the same links as a plain vertical list in the shared
// Modal component instead of building a bespoke drawer.
function HeaderNav({ locale = 'en', activeView, onNavigate = () => {}, onGetStarted = () => {} }) {
  const t = (key) => common.t(locale, key)
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const navLabel = t('header.siteMenu')
  const faqLabel = t('header.faq')

  function handleMobileNavigate(event, view) {
    handleInAppLinkClick(event, view, onNavigate)
    setIsMobileNavOpen(false)
  }

  return (
    <>
      <nav className="project-header__nav" aria-label={navLabel}>
        {PRIMARY_LINKS.map((link) => (
          <a
            key={link.view}
            href={localizePath(VIEW_HEAD[link.view].path, locale)}
            className={`project-header__link${link.activeFor(activeView) ? ' project-header__link--active' : ''}`}
            aria-current={link.view === activeView ? 'page' : undefined}
            onClick={(event) => handleInAppLinkClick(event, link.view, onNavigate)}
          >
            {t(link.label)}
          </a>
        ))}
        <GuidesMenu locale={locale} activeView={activeView} onNavigate={onNavigate} />
        <a href={localizePath('/#faq', locale)} className="project-header__link" onClick={(event) => goToFaq(event, activeView, onNavigate, locale)}>
          {faqLabel}
        </a>
      </nav>

      <button
        type="button"
        className="project-header__nav-toggle"
        onClick={() => setIsMobileNavOpen(true)}
        aria-label={navLabel}
        title={navLabel}
      >
        <Menu size={18} strokeWidth={2} aria-hidden="true" />
      </button>

      <Modal closeLabel={t('header.close')} isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} title={navLabel}>
        <nav className="project-header__mobile-nav" aria-label={navLabel}>
          <button
            type="button"
            className="landing-cta project-header__mobile-cta"
            onClick={() => {
              setIsMobileNavOpen(false)
              onGetStarted()
            }}
          >
            {t('header.buildCv')}
          </button>
          {PRIMARY_LINKS.map((link) => (
            <a
              key={link.view}
              href={localizePath(VIEW_HEAD[link.view].path, locale)}
              className="project-header__mobile-nav-link"
              aria-current={link.view === activeView ? 'page' : undefined}
              onClick={(event) => handleMobileNavigate(event, link.view)}
            >
              {t(link.label)}
            </a>
          ))}
          <a
            href={localizePath('/#faq', locale)}
            className="project-header__mobile-nav-link"
            onClick={(event) => {
              setIsMobileNavOpen(false)
              goToFaq(event, activeView, onNavigate, locale)
            }}
          >
            {faqLabel}
          </a>
          <p className="project-header__mobile-nav-group">{t('header.guides')}</p>
          {GUIDE_LINKS.map((link) => (
            <a
              key={link.view}
              href={localizePath(VIEW_HEAD[link.view].path, locale)}
              className="project-header__mobile-nav-link"
              aria-current={link.view === activeView ? 'page' : undefined}
              onClick={(event) => handleMobileNavigate(event, link.view)}
            >
              {t(link.label)}
            </a>
          ))}
        </nav>
      </Modal>
    </>
  )
}

// Every content page in one place, below each static page (not the
// builder): the footer bar itself only links About and Privacy, and on
// phones the guides were otherwise reachable only through the menu.
const SITE_MAP_COLUMNS = [
  {
    title: 'siteMap.build',
    links: [
      { view: 'builder', label: 'links.builder' },
      { view: 'howToUse', label: 'links.howToUse' },
      { view: 'freeTemplates', label: 'links.freeTemplates' },
    ],
  },
  { title: 'siteMap.templates', templates: true },
  {
    title: 'header.guides',
    links: [
      { view: 'howToWrite', label: 'links.howToWrite' },
      { view: 'atsGuide', label: 'links.atsGuide' },
      { view: 'cvSkills', label: 'links.cvSkills' },
      { view: 'coverLetterExamples', label: 'links.coverLetterExamples' },
      { view: 'noExperienceCv', label: 'links.noExperienceCv' },
      { view: 'employmentGaps', label: 'links.employmentGaps' },
      { view: 'jobsInFinland', label: 'links.jobsInFinland' },
      { view: 'summerJob', label: 'links.summerJob' },
      { view: 'references', label: 'links.references' },
      { view: 'careerChange', label: 'links.careerChange' },
      { view: 'jobInterview', label: 'links.jobInterview' },
      { view: 'openApplication', label: 'links.openApplication' },
      { view: 'cvPhoto', label: 'links.cvPhoto' },
      { view: 'jobOffer', label: 'links.jobOffer' },
    ],
  },
  {
    title: 'links.examples',
    links: [
      { view: 'cvExamples', label: 'links.cvExamples' },
      { view: 'developerCv', label: 'links.developerCv' },
      { view: 'itCv', label: 'links.itCv' },
      { view: 'cybersecurityCv', label: 'links.cybersecurityCv' },
      { view: 'finnishCv', label: 'links.finnishCv' },
      { view: 'nurseCv', label: 'links.nurseCv' },
      { view: 'teacherCv', label: 'links.teacherCv' },
      { view: 'salesManagerCv', label: 'links.salesManagerCv' },
      { view: 'accountantCv', label: 'links.accountantCv' },
      { view: 'chefCv', label: 'links.chefCv' },
      { view: 'projectManagerCv', label: 'links.projectManagerCv' },
      { view: 'customerServiceCv', label: 'links.customerServiceCv' },
      { view: 'practicalNurseCv', label: 'links.practicalNurseCv' },
      { view: 'warehouseCv', label: 'links.warehouseCv' },
    ],
  },
  {
    title: 'siteMap.portifycv',
    links: [
      { view: 'about', label: 'links.about' },
      { view: 'privacy', label: 'links.privacy' },
      { href: CONTACT_MAILTO, label: 'links.contact' },
    ],
  },
]

function SiteMap({ locale = 'en', onNavigate = () => {}, onGetStarted = () => {} }) {
  const lang = normalizeLocale(locale)
  const templates = getCvTemplates(lang)

  return (
    <nav className="site-map print:hidden" aria-label={common.t(lang, 'siteMap.label')}>
      <div className="site-map__inner">
        {SITE_MAP_COLUMNS.map((column) => (
          <div key={column.title} className={`site-map__column${column.templates ? ' site-map__column--templates' : ''}`}>
            <p className="site-map__title">{common.t(lang, column.title)}</p>
            <ul className="site-map__list">
              {column.templates
                ? templates.map((template) => (
                  <li key={template.id}>
                    <a
                      href={templatePath(template.slug, lang)}
                      onClick={(event) => handleInAppLinkClick(event, `${TEMPLATE_VIEW_PREFIX}${template.id}`, onNavigate)}
                    >
                      {template.label}
                    </a>
                  </li>
                ))
                : column.links.map((link) => (
                  <li key={link.view ?? link.href}>
                    {link.href ? (
                      <a href={link.href}>{common.t(lang, link.label)}</a>
                    ) : (
                      <a
                        href={localizePath(VIEW_HEAD[link.view].path, locale)}
                        onClick={(event) => (link.view === 'builder'
                          ? handleInAppLinkClick(event, link.view, () => onGetStarted())
                          : handleInAppLinkClick(event, link.view, onNavigate))}
                      >
                        {common.t(lang, link.label)}
                      </a>
                    )}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}

function SiteFooter({ locale = 'en', onNavigate = () => {} }) {
  const t = (key) => common.t(locale, key)

  return (
    <footer className="site-footer print:hidden">
      <div className="site-footer__inner">
        <span>
          {t('footer.tagline')}
          {' '}
          <span className="site-footer__version">{APP_VERSION}</span>
        </span>
        <nav className="site-footer__links" aria-label={t('footer.navLabel')}>
          <a
            href={localizePath(VIEW_HEAD.about.path, locale)}
            className="site-footer__link"
            onClick={(event) => handleInAppLinkClick(event, 'about', onNavigate)}
          >
            {t('links.about')}
          </a>
          <a
            href={localizePath(VIEW_HEAD.privacy.path, locale)}
            className="site-footer__link"
            onClick={(event) => handleInAppLinkClick(event, 'privacy', onNavigate)}
          >
            {t('links.privacy')}
          </a>
          {/* 1.6.56: the contact address, on every page, rather than only
              at the bottom of About and the privacy policy. */}
          <a href={CONTACT_MAILTO} className="site-footer__link">
            {t('links.contact')}
          </a>
        </nav>
      </div>
    </footer>
  )
}

// `route` is only passed by the build-time pre-render (src/prerender.jsx,
// 1.6.49), which has no address to read.
function App({ route = null }) {
  const [initialRoute] = useState(() => route ?? readRoute({ initial: true }))
  // The address decides the language (1.6.35); only the builder's /cv,
  // which has none, falls back to the visitor's last choice.
  const [locale, setLocale] = useState(() => initialRoute.locale ?? takeLocaleParam() ?? readStoredLocale())
  const [view, setView] = useState(initialRoute.view)
  // Read by the navigation callbacks at click time.
  const localeRef = useRef(locale)
  const viewRef = useRef(view)
  useEffect(() => {
    localeRef.current = locale
    viewRef.current = view
  }, [locale, view])
  const [headerProps, setHeaderProps] = useState(null)
  const headerPropsRef = useRef(null)
  // Where the visitor was going when the builder asked about unsaved
  // edits (1.6.68, LeaveConfirmDialog); null while it isn't asking.
  const [leaveTarget, setLeaveTarget] = useState(null)

  useDocumentHead(view, locale)

  // Previously only ResumeBuilderPage synced this, so toggling to Finnish
  // anywhere else (landing, the 10 content pages) left `lang="en"` on
  // `<html>` while Finnish text rendered — a screen reader would apply
  // English pronunciation rules to it. Owning this in App means it stays
  // correct regardless of which view is mounted.
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  // The header's language switch: the same page at the other language's
  // address (query kept), remembered for the builder.
  const handleToggleLocale = useCallback(() => {
    const next = localeRef.current === 'fi' ? 'en' : 'fi'
    safeStorageSet(UI_LOCALE_STORAGE_KEY, next)
    if (view !== 'builder' && view !== 'notFound') {
      pushViewUrl(view, window.location.search, next)
    }
    setLocale(next)
  }, [view])

  const handleEditorLocaleChange = useCallback((nextLocale) => {
    setLocale((prev) => (prev === nextLocale ? prev : nextLocale))
  }, [])

  const handleHeaderChange = useCallback((nextProps) => {
    headerPropsRef.current = nextProps
    setHeaderProps({ ...nextProps })
  }, [])

  // templateId is optional — passed when a link should open the builder with
  // a specific template already selected (e.g. "Use this template" on the
  // Free CV Templates page) instead of always landing on the default.
  // exampleId is also optional — passed by a template page's "Use this
  // example" button so the builder loads that example's CV instead of the
  // blank/demo default. uiReducer's createInitialUiState reads templateId
  // back off the URL on mount; ResumeBuilderPage reads exampleId.
  // options.blank is set by a template page's "Start blank with this
  // template" button: it must NOT fall into the onboarding-demo branch of
  // loadInitialCvSession just because this is a first-time visitor — the
  // visitor explicitly asked for blank, not a demo.
  // options.style is the look picked on a template page or Free CV Templates
  // card; the builder applies it to whatever CV it starts with, exactly like
  // ?example=.
  const goToBuilder = useCallback((templateId, exampleId, options = {}) => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams()
      if (typeof templateId === 'string' && templateId) params.set('template', templateId)
      if (typeof exampleId === 'string' && exampleId) params.set('example', exampleId)
      if (options.blank) params.set('blank', '1')
      // A template page's or grid card's look (Phase 4). 'default' is
      // variant #1's id and never goes into a URL; App deliberately doesn't
      // import the variant registry (it would join the entry chunk), so the
      // builder validates the id.
      if (typeof options.style === 'string' && options.style && options.style !== 'default') {
        params.set('style', options.style)
      }
      // A guide's button names the tool to start on (1.7.16); the builder
      // validates it against BUILDER_START_PANELS.
      if (typeof options.open === 'string' && options.open) params.set('open', options.open)
      const query = params.toString() ? `?${params}` : ''
      const nextPath = `${VIEW_HEAD.builder.path}${query}`

      // Into the builder is a full page load (1.6.48): the worker serves
      // /cv without the AdSense script, which a page the visitor came from
      // would otherwise have loaded already (ads aren't allowed on an app
      // screen like the builder). The language goes with it.
      if (viewRef.current !== 'builder') {
        // Content pages are English or Finnish only, so a stored Swedish
        // survives the move from an English page; a /fi/ page still
        // stores Finnish.
        const keepSwedish = localeRef.current === 'en' && readStoredLocale() === 'sv'
        if (!keepSwedish) safeStorageSet(UI_LOCALE_STORAGE_KEY, localeRef.current)
        const target = siteUrl(nextPath)
        if (target !== nextPath) {
          // The builder's host (1.7.20) can't read this host's storage:
          // the language goes in the address.
          const url = new URL(target)
          url.searchParams.set('lang', localeRef.current)
          window.location.assign(url.toString())
          return
        }
        window.location.assign(nextPath)
        return
      }

      if (`${window.location.pathname}${window.location.search}` !== nextPath) {
        window.history.pushState({ view: 'builder' }, '', nextPath)
      }
    }

    setView('builder')
    scrollToTop()
  }, [])

  // Out of the builder is a full page load too (1.6.48), so the page the
  // visitor goes to loads its ads again; so is any move across the ad edge
  // (1.6.67, crossesAdEdge). Unsaved edits ask first (1.6.68).
  const loadPage = useCallback((nextView, search = '') => {
    const url = `${viewPath(nextView, localeRef.current)}${search}`
    if (viewRef.current === 'builder' && hasUnsavedChanges()) {
      setLeaveTarget(url)
      return
    }
    allowUnload()
    window.location.assign(siteUrl(url))
  }, [])

  const leave = useCallback((target) => {
    if (target === LEAVE_BACK) {
      leaveBack(viewPath('landing', localeRef.current))
    } else if (target) {
      leavePage(target)
    }
  }, [])

  useEffect(() => {
    if (view !== 'builder') return
    if (window.history.state?.portifycv === BUILDER_GUARD_STATE) return
    window.history.replaceState({ portifycv: BUILDER_BASE_STATE }, '')
    window.history.pushState({ portifycv: BUILDER_GUARD_STATE }, '')
  }, [view])

  const handleStay = useCallback(() => setLeaveTarget(null), [])
  const handleLeave = useCallback(() => leave(leaveTarget), [leave, leaveTarget])
  // The download starts before the page goes; the short wait lets the
  // browser take the file before the page that made it unloads.
  const handleSaveAndLeave = useCallback(async () => {
    await headerPropsRef.current?.onExport?.('json')
    if (hasUnsavedChanges()) {
      throw new Error('JSON export did not finish')
    }
    await new Promise((resolve) => window.setTimeout(resolve, 400))
    leave(leaveTarget)
  }, [leave, leaveTarget])

  const goToLanding = useCallback(() => {
    if (viewRef.current === 'builder' || crossesAdEdge(viewRef.current, 'landing')) {
      loadPage('landing')
      return
    }
    setView('landing')
    pushViewUrl('landing', '', localeRef.current)
    scrollToTop()
  }, [loadPage])

  // Generic version of goToLanding for any non-builder static page (footer
  // guide links, etc.) — builder goes through goToBuilder since it also
  // supports the optional ?template= id.
  const goToView = useCallback((nextView, { search = '' } = {}) => {
    if ((viewRef.current === 'builder' && nextView !== 'builder') || crossesAdEdge(viewRef.current, nextView)) {
      loadPage(nextView, search)
      return
    }
    setView(nextView)
    pushViewUrl(nextView, search, localeRef.current)
    scrollToTop()
  }, [loadPage])

  // Keep view state in sync when the user navigates with the browser's
  // back/forward buttons rather than an in-app link — those change the URL
  // without going through goToBuilder/goToLanding.
  useEffect(() => {
    function handlePopState(event) {
      // Back from the builder's guard entry to its base (1.6.70): ask about
      // unsaved edits and put the guard back, or carry on back.
      if (viewRef.current === 'builder' && event.state?.portifycv === BUILDER_BASE_STATE) {
        if (hasUnsavedChanges()) {
          window.history.pushState({ portifycv: BUILDER_GUARD_STATE }, '')
          setLeaveTarget(LEAVE_BACK)
        } else {
          allowUnload()
          window.history.back()
        }
        return
      }
      const route = readRoute()
      // Back/forward across the builder's edge, or between pages with and
      // without ads, reloads, for the same reason the links do (1.6.48).
      if ((route.view === 'builder') !== (viewRef.current === 'builder')
        || crossesAdEdge(viewRef.current, route.view)) {
        // Leaving a CV with unsaved edits (1.6.66): put the builder's
        // address back and ask (1.6.68), so if the visitor keeps editing
        // the address still matches the builder they stayed on.
        if (viewRef.current === 'builder' && hasUnsavedChanges()) {
          const target = window.location.href
          window.history.pushState(null, '', viewPath('builder', localeRef.current))
          setLeaveTarget(target)
          return
        }
        allowUnload()
        window.location.reload()
        return
      }
      setView(route.view)
      if (route.locale) {
        setLocale(route.locale)
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  // The read-only share page (1.7.12): someone's CV, without the site's
  // header nav or footer around it (and, being ad-free, no ads).
  if (view === 'shareView') {
    return (
      <LocaleContext.Provider value={locale}>
        <Suspense fallback={null}>
          <SharedCvPage locale={locale} />
        </Suspense>
      </LocaleContext.Provider>
    )
  }

  if (view !== 'builder') {
    const templatePageId = view.startsWith(TEMPLATE_VIEW_PREFIX) ? VIEW_HEAD[view]?.templateId : null
    const PageComponent = templatePageId ? TemplateDetailPage : (STATIC_PAGES[view] ?? LandingPage)

    return (
      <LocaleContext.Provider value={locale}>
      <div className="one-pager">
        <header className="project-header print:hidden">
          <div className="project-header__container">
            <div className="project-header__content">
              {view === 'landing' ? (
                <img
                  src="/PortifyCV.jpg"
                  alt="PortifyCV"
                  className="project-header__logo"
                />
              ) : (
                <a
                  href={viewPath('landing', locale)}
                  onClick={(event) => {
                    event.preventDefault()
                    goToLanding()
                  }}
                >
                  <img
                    src="/PortifyCV.jpg"
                    alt="PortifyCV"
                    className="project-header__logo"
                  />
                </a>
              )}
              <HeaderNav locale={locale} activeView={view} onNavigate={goToView} onGetStarted={goToBuilder} />
              <div className="project-header__actions">
                <button
                  type="button"
                  className="action-button action-button--secondary flex items-center gap-1.5 border px-3 py-2 text-xs font-semibold uppercase tracking-[0.06em] transition"
                  onClick={handleToggleLocale}
                  aria-label={common.t(locale, 'header.switchLanguage')}
                  title={common.t(locale, 'header.switchLanguage')}
                >
                  <LocaleFlagIcon locale={locale} />
                  {common.t(locale, 'header.localeCode')}
                </button>
                <button type="button" className="project-header__cta" onClick={() => goToBuilder()}>
                  {common.t(locale, 'header.buildCv')}
                </button>
              </div>
            </div>
          </div>
        </header>

        <Suspense fallback={null}>
          <PageComponent
            key={view}
            locale={locale}
            templateId={templatePageId ?? undefined}
            onGetStarted={goToBuilder}
            onNavigateToView={goToView}
          />
        </Suspense>

        <SiteMap locale={locale} onNavigate={goToView} onGetStarted={goToBuilder} />
        <SiteFooter locale={locale} onNavigate={goToView} />
      </div>
      </LocaleContext.Provider>
    )
  }

  return (
    <LocaleContext.Provider value={locale}>
    <div
      className={`one-pager one-pager--builder${
        headerProps?.builderMode === 'direct' ? ' one-pager--direct-edit' : ''
      }`}
    >
      {headerProps && (
        <Toolbar
          locale={headerProps.locale}
          atsFriendlyMode={headerProps.atsFriendlyMode}
          onReturn={goToLanding}
          onLocaleChange={headerProps.onLocaleChange}
          canUndo={headerProps.canUndo}
          canRedo={headerProps.canRedo}
          onUndo={headerProps.onUndo}
          onRedo={headerProps.onRedo}
          templates={headerProps.templates}
          selectedTemplateId={headerProps.selectedTemplateId}
          onOpenTemplateGallery={headerProps.onOpenTemplateGallery}
          styleVariants={headerProps.styleVariants}
          styleVariantId={headerProps.styleVariantId}
          isStyleVariantModified={headerProps.isStyleVariantModified}
          onSelectStyleVariant={headerProps.onSelectStyleVariant}
          cvFontId={headerProps.cvFontId}
          onCvFontChange={headerProps.onCvFontChange}
          cvHeadingColor={headerProps.cvHeadingColor}
          onCvHeadingColorChange={headerProps.onCvHeadingColorChange}
          searchQuery={headerProps.searchQuery}
          onSearchChange={headerProps.onSearchChange}
          isFullscreenPreview={headerProps.isFullscreenPreview}
          onToggleFullscreenPreview={headerProps.onToggleFullscreenPreview}
          isResponsivePreview={headerProps.isResponsivePreview}
          onToggleResponsivePreview={headerProps.onToggleResponsivePreview}
          activeExport={headerProps.activeExport}
          isActionBusy={headerProps.isActionBusy}
          onExport={headerProps.onExport}
          onCopyShareLink={headerProps.onCopyShareLink}
          onOpenSettings={headerProps.onOpenSettings}
          onOpenCoverLetter={headerProps.onOpenCoverLetter}
          onOpenImport={headerProps.onOpenImport}
          savedCvStatus={headerProps.savedCvStatus}
          onSaveCv={headerProps.onSaveCv}
          onOpenSavedCvs={headerProps.onOpenSavedCvs}
          onMarkApplied={headerProps.onMarkApplied}
          onClearCv={headerProps.onClearCv}
          isClearArmed={headerProps.isClearArmed}
          builderMode={headerProps.builderMode}
          onSetBuilderMode={headerProps.onSetBuilderMode}
        />
      )}

      <section id="builder" className="builder-section">
        <Suspense fallback={null}>
          <ResumeBuilderPage
            initialLocale={locale}
            onLocaleChange={handleEditorLocaleChange}
            onHeaderChange={handleHeaderChange}
          />
        </Suspense>
      </section>

      <SiteFooter locale={locale} onNavigate={goToView} />

      {leaveTarget !== null && (
        <LeaveConfirmDialog
          locale={locale}
          onStay={handleStay}
          onLeave={handleLeave}
          onSaveAndLeave={handleSaveAndLeave}
        />
      )}
    </div>
    </LocaleContext.Provider>
  )
}

export default App
