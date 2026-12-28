// Single source of truth for per-route <head> metadata (title, description,
// article schema). Shared by src/App.jsx (client-side patching after
// hydration) and worker/index.js (edge-side HTML rewriting for crawlers
// that never run JS) — the two exist to solve the same problem in the two
// places a page's HTML actually gets read, so importing one object into
// both keeps them from drifting apart.
import { ROUTES, ROUTES_FI, templatePath } from './routes.js'
import { cvTemplates, getCvTemplate, getTemplateSlug, templateHasPhotoSlot } from './cvTemplates.js'
import { TEMPLATE_META_DESCRIPTIONS } from './templateMetaDescriptions.js'
import { TEMPLATE_META_DESCRIPTIONS_FI } from './templateMetaDescriptionsFi.js'

export const SITE_ORIGIN = 'https://portifycv.app'

// The share image of every page without one of its own.
export const DEFAULT_OG_IMAGE = '/PortifyCV.jpg'

// Views served without the AdSense script (the worker removes it; 404s
// too, separately). The builder is an app screen, where ads aren't allowed
// (1.6.48); About and the privacy policy carry no content of their own for
// ads to sit beside (1.6.67). The read-only share page (1.7.12) is
// someone's CV, not site content. App.jsx crosses this edge with a full
// page load, so a script loaded on one side never carries over to the other.
export const AD_FREE_VIEWS = new Set(['builder', 'shareView', 'about', 'privacy'])

// App screens rather than content pages (1.7.12): no Finnish address (the
// language comes from the visitor, or the shared CV), no pre-render and no
// no-JavaScript copy of their own. /view is also noindex and stays out of
// the sitemap.
export const APP_VIEWS = new Set(['builder', 'shareView'])

// Read off the template registry instead of a hardcoded number in the
// freeTemplates description below — this previously drifted out of sync
// with cvTemplates.js after a template was added without this file being
// updated to match (same issue LandingPage.jsx had).
const TEMPLATE_COUNT = cvTemplates.length
const PHOTO_TEMPLATE_COUNT = cvTemplates.filter((template) => templateHasPhotoSlot(template.id)).length

const STATIC_VIEW_HEAD = {
  landing: {
    title: 'Free CV Builder, No Sign-Up - PortifyCV',
    path: ROUTES.landing,
    pathFi: ROUTES_FI.landing,
    titleFi: 'Ilmainen CV-työkalu ilman kirjautumista - PortifyCV',
    descriptionFi:
      'Tee CV ilmaiseksi muutamassa minuutissa. Ei kirjautumista, mitään ei tallenneta, ellet itse tallenna. 18 pohjaa, ATS-näkymä sekä vienti PDF-, Word-, HTML- ja JSON-muotoon.',
    description:
      'Build a free CV in minutes. No login, nothing saved unless you choose to. Live preview, ATS-friendly mode, and PDF/Word/HTML/JSON export.',
  },
  builder: {
    title: 'PortifyCV - Build Your CV Online',
    path: ROUTES.builder,
    titleFi: 'Tee CV verkossa ilmaiseksi - PortifyCV',
    descriptionFi:
      'Muokkaa CV:tä suoraan sivulla, valitse pohja ja vie se PDF- tai Word-tiedostoksi. Ilmainen, ei kirjautumista.',
    description:
      'Build and edit your CV online for free. Live preview, ATS-friendly mode, and PDF/Word/HTML/JSON export — no login required.',
  },
  // The read-only page a share link opens (1.7.12). The CV travels in the
  // #data= fragment, so the page itself is the same for every link: never
  // indexed.
  shareView: {
    title: 'Shared CV - PortifyCV',
    titleFi: 'Jaettu CV - PortifyCV',
    description: 'A CV shared with PortifyCV.',
    descriptionFi: 'PortifyCV:llä jaettu CV.',
    path: ROUTES.shareView,
    robots: 'noindex, nofollow',
  },
  privacy: {
    title: 'Privacy Policy - PortifyCV',
    path: ROUTES.privacy,
    pathFi: ROUTES_FI.privacy,
    titleFi: 'Tietosuojaseloste - PortifyCV',
    descriptionFi:
      'Miten PortifyCV käsittelee tietojasi: ei palvelinta, ei tiliä, ja mitä evästeitä mainonta käyttää.',
    description:
      'How PortifyCV handles your data: no server, no account, and what cookies apply if advertising is enabled.',
  },
  about: {
    title: 'About PortifyCV',
    path: ROUTES.about,
    pathFi: ROUTES_FI.about,
    titleFi: 'Tietoa PortifyCV:stä',
    descriptionFi:
      'Mikä PortifyCV on, miten se toimii, kuka sen tekee, miten oppaat kirjoitetaan ja tarkistetaan, miten se rahoitetaan ja miten saat yhteyden.',
    description:
      'What PortifyCV is, how it works, who makes it, how its guides are written and checked, how it is funded, and how to get in touch.',
  },
  freeTemplates: {
    title: 'Free CV Templates - PortifyCV',
    path: ROUTES.freeTemplates,
    pathFi: ROUTES_FI.freeTemplates,
    titleFi: 'Ilmaiset CV-pohjat, myös kuvalla – lataa PDF:nä - PortifyCV',
    descriptionFi:
      `${TEMPLATE_COUNT} ilmaista CV-pohjaa, ${PHOTO_TEMPLATE_COUNT} niistä kuvalla. Muokkaa selaimessa ja lataa CV ilmaiseksi PDF- tai Word-tiedostona, ilman vesileimaa ja tiliä.`,
    description:
      `${TEMPLATE_COUNT} free CV templates, no watermark and no account required. Preview each one with your own content and swap between them any time.`,
  },
  atsGuide: {
    title: 'ATS-Friendly CV Guide - PortifyCV',
    path: ROUTES.atsGuide,
    pathFi: ROUTES_FI.atsGuide,
    titleFi: 'ATS-ystävällinen CV-opas - PortifyCV',
    descriptionFi:
      'Miten hakijaseurantajärjestelmät lukevat CV:n, mitkä muotoiluvirheet rikkovat jäsentämisen ja miten tarkistat oman CV:si avainsanat.',
    description:
      'How applicant tracking systems actually read a CV, the formatting mistakes that break parsing, and how to check your own CV against real keyword scoring.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-11-09',
  },
  howToWrite: {
    title: 'How to Write a CV - PortifyCV',
    path: ROUTES.howToWrite,
    pathFi: ROUTES_FI.howToWrite,
    titleFi: 'Näin kirjoitat CV:n - PortifyCV',
    descriptionFi:
      'Käytännön opas CV:n kirjoittamiseen: mitkä osiot ottaa mukaan, miten kirjoitat tuloksia näyttävät kokemuskohdat ja mitä välttää.',
    description:
      'A practical, structural guide to writing a CV: what sections to include, how to write experience bullets that show impact, and mistakes to avoid.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-10-22',
  },
  howToUse: {
    title: 'How to Use the CV Builder - PortifyCV',
    path: ROUTES.howToUse,
    pathFi: ROUTES_FI.howToUse,
    titleFi: 'CV-editorin käyttöopas - PortifyCV',
    descriptionFi:
      'Vaihe vaiheelta PortifyCV:n käyttöön: muokkaus suoraan CV:ssä, lomaketila, pohjat ja tyylit, ATS-tarkistus sekä vienti ja jakaminen.',
    description:
      'A step-by-step walkthrough of PortifyCV: editing right on the CV, the Classic form, templates and looks, ATS keyword checks, and exporting or sharing your CV.',
    isArticle: true,
    datePublished: '2026-09-01',
    dateModified: '2026-11-11',
  },
  coverLetterExamples: {
    title: 'Cover Letter Examples - PortifyCV',
    path: ROUTES.coverLetterExamples,
    pathFi: ROUTES_FI.coverLetterExamples,
    titleFi: 'Hakemuskirje-esimerkit - PortifyCV',
    descriptionFi:
      'Heikot ja vahvat esimerkit hakemuskirjeen aloitukseen, kokemuskappaleeseen ja lopetukseen sekä miten PortifyCV luo ensimmäisen version CV:stäsi.',
    description:
      'Real weak-vs-strong cover letter examples for the opening, experience paragraph, and closing, plus how PortifyCV drafts the first version from your CV.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-10-22',
  },
  cvSkills: {
    title: 'CV Skills Examples - PortifyCV',
    path: ROUTES.cvSkills,
    pathFi: ROUTES_FI.cvSkills,
    titleFi: 'Taito-osion esimerkit CV:hen - PortifyCV',
    descriptionFi:
      'Miten valitset, ryhmittelet ja muotoilet CV:n taito-osion, esimerkkiryhmittelyt ja kuinka monta taitoa on sopiva määrä.',
    description:
      'How to choose, group, and phrase the skills section of your CV, with example groupings and how many skills is actually the right number.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-10-22',
  },
  cvExamples: {
    title: 'CV Examples by Field - PortifyCV',
    path: ROUTES.cvExamples,
    pathFi: ROUTES_FI.cvExamples,
    titleFi: 'CV-esimerkit aloittain - PortifyCV',
    descriptionFi:
      'CV-esimerkkejä aloittain: kehittäjä, IT, tietoturva, sairaanhoitaja, opettaja, myynti ja suomalainen CV, kukin heikkojen ja vahvojen kohtien esimerkein.',
    description:
      'CV examples by field: developer, IT, cybersecurity, nurse, teacher, sales and Finnish CVs, each with real weak-vs-strong bullet examples and field-specific advice.',
  },
  developerCv: {
    title: 'Developer CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.developerCv,
    pathFi: ROUTES_FI.developerCv,
    titleFi: 'Kehittäjän CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat kehittäjän CV:n: projektit, tuloksia näyttävät kokemuskohdat ja tekniset taidot, jotka eivät kuulosta yleisiltä.',
    description:
      'How to write a developer CV: project entries, experience bullets that show impact, and skills that read as technical rather than generic.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-12-26',
  },
  itCv: {
    title: 'IT CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.itCv,
    pathFi: ROUTES_FI.itCv,
    titleFi: 'IT-alan CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat IT-alan CV:n: sertifikaatit, tarkasti nimetyt järjestelmät ja työkalut, ja miksi ATS-ystävällinen muotoilu on tärkeää.',
    description:
      'How to write an IT CV: certifications, systems and tools worth naming precisely, and why IT applications need ATS-friendly formatting.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-12-26',
  },
  cybersecurityCv: {
    title: 'Cybersecurity CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.cybersecurityCv,
    pathFi: ROUTES_FI.cybersecurityCv,
    titleFi: 'Tietoturva-alan CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat tietoturva-alan CV:n: sertifikaatit, oikeat työkalut kuten SIEM-alustat ja mihin Hack The Box- tai TryHackMe-profiili kuuluu.',
    description:
      'How to write a cybersecurity CV: certifications, real tools like SIEM platforms, and where a Hack The Box or TryHackMe profile belongs.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-12-26',
  },
  finnishCv: {
    title: 'Finnish CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.finnishCv,
    pathFi: ROUTES_FI.finnishCv,
    titleFi: 'Suomalaisen CV:n esimerkit - PortifyCV',
    descriptionFi:
      'Miten suomalainen CV eroaa kansainvälisestä: mitä jättää pois, kielitaito-osion merkitys ja kaksikielinen esimerkki samasta sisällöstä.',
    description:
      'How a Finnish CV differs from international norms: what to leave out, the languages section, and a bilingual example of the same content.',
    isArticle: true,
    datePublished: '2026-08-20',
    dateModified: '2026-12-26',
  },
  nurseCv: {
    title: 'Nurse CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.nurseCv,
    pathFi: ROUTES_FI.nurseCv,
    titleFi: 'Sairaanhoitajan CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat sairaanhoitajan CV:n: ammattioikeus, yksiköt ja potilasmäärät, lääkehoidon osaaminen, vuorotyö ja potilaan yksityisyys.',
    description:
      'How to write a nurse CV: your right to practise, units and patient load, medication training, shift work, and bullets that protect patient privacy.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  teacherCv: {
    title: 'Teacher CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.teacherCv,
    pathFi: ROUTES_FI.teacherCv,
    titleFi: 'Opettajan CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat opettajan CV:n: kelpoisuus, aineet ja luokka-asteet, määräaikaisuudet, tulokset oppilaita paljastamatta ja rikosrekisteriote.',
    description:
      'How to write a teacher CV: qualification, subjects and grade levels, fixed-term posts, results without exposing pupils, and the criminal record extract.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  salesManagerCv: {
    title: 'Sales Manager CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.salesManagerCv,
    pathFi: ROUTES_FI.salesManagerCv,
    titleFi: 'Myyntipäällikön CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat myyntipäällikön CV:n: tavoitteet taustoineen, oma ja tiimin myynti, luottamukselliset luvut ja askel myyjästä esihenkilöksi.',
    description:
      'How to write a sales manager CV: targets with context, your own sales and the team’s, confidential figures, and the step from seller to manager.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  accountantCv: {
    title: 'Accountant CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.accountantCv,
    pathFi: ROUTES_FI.accountantCv,
    titleFi: 'Kirjanpitäjän CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat kirjanpitäjän CV:n: mitä kirjanpitoja hoidat, ohjelmat, kuukausikatkot, KLT-pätevyys ja asiakkaiden luottamuksellisuus.',
    description:
      'How to write an accountant CV: the books you keep and for whom, software, month-end results, the KLT qualification and client confidentiality.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  chefCv: {
    title: 'Chef CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.chefCv,
    pathFi: ROUTES_FI.chefCv,
    titleFi: 'Kokin CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat kokin CV:n: keittiö yhdellä rivillä, asiakasmäärät ja pisteet, raaka-ainekustannukset, hygieniapassi ja lyhyet sesonkityöt.',
    description:
      'How to write a chef or cook CV: the kitchen in one line, covers and sections, food cost, the Finnish Hygiene Passport, and many short seasonal jobs.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  projectManagerCv: {
    title: 'Project Manager CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.projectManagerCv,
    pathFi: ROUTES_FI.projectManagerCv,
    titleFi: 'Projektipäällikön CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat projektipäällikön CV:n: projektien budjetti, tiimi ja tulos, omat valtuudet, keskeytetyt projektit ja IPMA-sertifikaatit.',
    description:
      'How to write a project manager CV: budget, team and outcome for each project, what you decided yourself, stopped projects, and IPMA certificates.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  customerServiceCv: {
    title: 'Customer Service CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.customerServiceCv,
    pathFi: ROUTES_FI.customerServiceCv,
    titleFi: 'Asiakaspalvelijan CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat asiakaspalvelijan tai myyjän CV:n: kanavat ja asiakasmäärät, reklamaatiot, omat ja tiimin luvut, hygieniapassi ja ikäraja.',
    description:
      'How to write a customer service or shop CV: channels and volumes, complaints you solved, team and personal figures, the Hygiene Passport and age limits.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  practicalNurseCv: {
    title: 'Practical Nurse CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.practicalNurseCv,
    pathFi: ROUTES_FI.practicalNurseCv,
    titleFi: 'Lähihoitajan CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat lähihoitajan CV:n: Terhikki ja Suosikki, lääkeluvat, yksikön kuvaus, vuorot, vaitiolo ja rikosrekisteriote.',
    description:
      'How to write a practical nurse (lähihoitaja) CV in Finland: registration, medication permits, the unit in one line, shifts and confidentiality.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  warehouseCv: {
    title: 'Warehouse Worker and Driver CV Examples - PortifyCV',
    parent: 'cvExamples',
    path: ROUTES.warehouseCv,
    pathFi: ROUTES_FI.warehouseCv,
    titleFi: 'Varastotyöntekijän ja kuljettajan CV-esimerkit - PortifyCV',
    descriptionFi:
      'Näin kirjoitat varasto- tai kuljetusalan CV:n: ajokortti ja ammattipätevyys, trukkilupa, työturvallisuuskortti, keräilyteho ja reitit.',
    description:
      'How to write a warehouse or driver CV in Finland: licences and professional competence, forklift permits, safety card, pick rates and routes.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  noExperienceCv: {
    title: 'How to Write a CV With No Work Experience - PortifyCV',
    path: ROUTES.noExperienceCv,
    pathFi: ROUTES_FI.noExperienceCv,
    titleFi: 'CV ilman työkokemusta - PortifyCV',
    descriptionFi:
      'Mitä CV:hen kirjoitetaan ilman työkokemusta: opinnot, projektit, harrastukset ja lyhyet työt, missä järjestyksessä, ja kokonainen esimerkki.',
    description:
      'What to put on a CV when you have never had a job: studies, projects, hobbies and short jobs, in what order, with a complete worked example.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  employmentGaps: {
    title: 'How to Explain Employment Gaps on a CV - PortifyCV',
    path: ROUTES.employmentGaps,
    pathFi: ROUTES_FI.employmentGaps,
    titleFi: 'Aukko CV:ssä: näin selität sen - PortifyCV',
    descriptionFi:
      'Milloin CV:n aukko kannattaa selittää ja milloin ei, valmiit muotoilut perhevapaalle, sairaudelle ja työttömyydelle, ja mitä työnantaja saa kysyä.',
    description:
      'When a gap on your CV needs a line and when it doesn’t, wording for leave, study, illness and unemployment, and what an employer in Finland may ask.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  jobsInFinland: {
    title: 'Applying for Jobs in Finland From Abroad - PortifyCV',
    path: ROUTES.jobsInFinland,
    pathFi: ROUTES_FI.jobsInFinland,
    titleFi: 'Töihin Suomeen ulkomailta - PortifyCV',
    descriptionFi:
      'Paluu Suomeen ja työnhaku ulkomailta: missä järjestyksessä edetä, miten ulkomainen työkokemus kerrotaan CV:ssä ja mitä muutosta ilmoitetaan.',
    description:
      'Applying for a job in Finland from abroad, step by step: right to work, regulated professions, where jobs are listed, and the language to apply in.',
    isArticle: true,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
  },
  summerJob: {
    title: 'How to Apply for a Summer Job in Finland - PortifyCV',
    path: ROUTES.summerJob,
    pathFi: ROUTES_FI.summerJob,
    titleFi: 'Kesätyöhakemus ja CV - PortifyCV',
    descriptionFi:
      'Milloin kesätöitä haetaan, mitä CV:hen ja hakemukseen kirjoitetaan, valmis kesätyöhakemuksen malli ja alle 18-vuotiaan työntekijän säännöt.',
    description:
      'Summer jobs in Finland: when to apply, what to put on the CV, a sample application, the rules for under-18s, and what to ask for when you get the job.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  references: {
    title: 'References on a CV and Certificates of Employment - PortifyCV',
    path: ROUTES.references,
    pathFi: ROUTES_FI.references,
    titleFi: 'Suosittelijat ja työtodistus - PortifyCV',
    descriptionFi:
      'Kenet kannattaa pyytää suosittelijaksi, milloin työnantaja tarvitsee suostumuksesi soittoon ja mitä oikeuksia sinulla on työtodistukseen.',
    description:
      'Who to ask as a referee and how, when an employer needs your consent to call, and your right to a certificate of employment (työtodistus) in Finland.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  careerChange: {
    title: 'How to Write a Career Change CV - PortifyCV',
    path: ROUTES.careerChange,
    pathFi: ROUTES_FI.careerChange,
    titleFi: 'Alanvaihtajan CV: ohjeet ja esimerkkejä - PortifyCV',
    descriptionFi:
      'Näin kirjoitat alanvaihtajan CV:n: esittely, joka nimeää uuden alan, vanha työ uusin sanoin, kesken olevat opinnot ja alanvaihdon syy.',
    description:
      'How to write a CV when you change fields: a summary that names the new job, old work in new terms, unfinished studies, and the reason for the change.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  jobInterview: {
    title: 'Job Interview in Finland: Questions and Answers - PortifyCV',
    path: ROUTES.jobInterview,
    pathFi: ROUTES_FI.jobInterview,
    titleFi: 'Työhaastattelun kysymykset ja vastaukset - PortifyCV',
    descriptionFi:
      'Tavallisimmat työhaastattelun kysymykset ja mallivastaukset, palkkasäännöt vuodesta 2027 alkaen ja kysymykset, joihin ei tarvitse vastata.',
    description:
      'Common job interview questions in Finland with sample answers, the pay rules from January 2027, and the questions you don’t have to answer.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  openApplication: {
    title: 'How to Write an Open Job Application - PortifyCV',
    path: ROUTES.openApplication,
    pathFi: ROUTES_FI.openApplication,
    titleFi: 'Avoin hakemus: ohjeet ja malli - PortifyCV',
    descriptionFi:
      'Näin kirjoitat avoimen hakemuksen: miten valitset työnantajat, löydät oikean ihmisen ja aloitat viestin. Mukana kokonainen malli.',
    description:
      'How to write an open application when no job is advertised: choosing employers, finding the right person, the first lines, and a full sample.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  cvPhoto: {
    title: 'Photo and Personal Details on a CV in Finland - PortifyCV',
    path: ROUTES.cvPhoto,
    pathFi: ROUTES_FI.cvPhoto,
    titleFi: 'Kuva ja henkilötiedot CV:ssä - PortifyCV',
    descriptionFi:
      'Tarvitaanko CV:hen kuva, syntymäaika tai osoite? Mitä henkilötietoja kannattaa kertoa, mitkä jättää pois ja mitä työnantaja saa pyytää.',
    description:
      'Does a CV in Finland need a photo, date of birth or address? Which personal details to include, which to leave out, and what an employer may ask for.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
  jobOffer: {
    title: 'Job Offer and Employment Contract in Finland - PortifyCV',
    path: ROUTES.jobOffer,
    pathFi: ROUTES_FI.jobOffer,
    titleFi: 'Työtarjous ja työsopimus - PortifyCV',
    descriptionFi:
      'Mitä työsopimuksesta kannattaa tarkistaa ennen allekirjoitusta: koeaika, määräaikaisuus kesäkuusta 2026, työehtosopimus ja irtisanomisajat.',
    description:
      'What to check before you sign an employment contract in Finland: trial period, the 2026 fixed-term rules, collective agreements and notice periods.',
    isArticle: true,
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
  },
}

// View key prefix for the per-template pages: `template:developer` etc.
// App.jsx maps every key with this prefix onto TemplateDetailPage.
export const TEMPLATE_VIEW_PREFIX = 'template:'

// A link to one template's page, for InternalNavLink + onNavigateToView:
// `{ to, view, search }`. `example` opens it on that example CV (the page
// reads ?example=; an id it doesn't list falls back to its default).
export function templatePageLink(templateId, { example } = {}) {
  const search = example ? `?example=${encodeURIComponent(example)}` : ''
  return {
    to: `${templatePath(getTemplateSlug(templateId))}${search}`,
    view: `${TEMPLATE_VIEW_PREFIX}${templateId}`,
    search,
  }
}

// One entry per template, generated from the registry so a new template
// gets its page, metadata, worker routing, and 404/redirect handling just
// by being added to cvTemplates.js (plus its copy in
// templateMetaDescriptions.js and templatePageCopy.js, which
// check:template-pages enforces).
const TEMPLATE_VIEW_HEAD = Object.fromEntries(
  cvTemplates.map((template) => [
    `${TEMPLATE_VIEW_PREFIX}${template.id}`,
    {
      // Under 60 characters for every label (search results cut longer
      // titles); "Classic Professional" is the longest at 51.
      title: `${template.label} CV Template (Free) - PortifyCV`,
      templateLabel: template.label,
      path: templatePath(template.slug),
      description: TEMPLATE_META_DESCRIPTIONS[template.id] ?? template.description,
      // Finnish (1.6.35): "Laivastonsininen ammattilainen", the longest
      // label, fits in 51 characters; "ilmainen" is in every description.
      pathFi: templatePath(template.slug, 'fi'),
      titleFi: `${getCvTemplate(template.id, 'fi').label} – CV-pohja - PortifyCV`,
      templateLabelFi: getCvTemplate(template.id, 'fi').label,
      descriptionFi: TEMPLATE_META_DESCRIPTIONS_FI[template.id] ?? getCvTemplate(template.id, 'fi').description,
      // The page's own share image (1.6.47, made by `npm run thumbnails`).
      ogImage: `/thumbnails/og/${template.id}-en.jpg`,
      ogImageFi: `/thumbnails/og/${template.id}-fi.jpg`,
      templateId: template.id,
      schema: 'template',
    },
  ]),
)

export const VIEW_HEAD = { ...STATIC_VIEW_HEAD, ...TEMPLATE_VIEW_HEAD }

// A view's head in one language (1.6.35): its title, description, path
// and (template pages) label in `locale`, which pages without a Finnish
// version fall back to English for, plus `alternates` ({ en, fi } paths)
// for the hreflang links when the page exists in both languages.
export function localizedHead(head, locale) {
  if (!head) {
    return head
  }
  const fi = locale === 'fi'
  return {
    ...head,
    locale: fi ? 'fi' : 'en',
    title: fi ? head.titleFi ?? head.title : head.title,
    description: fi ? head.descriptionFi ?? head.description : head.description,
    path: fi && head.pathFi ? head.pathFi : head.path,
    templateLabel: fi ? head.templateLabelFi ?? head.templateLabel : head.templateLabel,
    ogImage: (fi ? head.ogImageFi : head.ogImage) ?? DEFAULT_OG_IMAGE,
    alternates: head.pathFi ? { en: head.path, fi: head.pathFi } : null,
  }
}

// Every real path in either language → its view and language. The app
// views (the builder's /cv, the share page's /view) have no language of
// their own (`locale: null`): they open in the one the visitor last used.
export const PATH_TO_VIEW = new Map(Object.entries(VIEW_HEAD).flatMap(([view, head]) => [
  [head.path, { view, locale: APP_VIEWS.has(view) ? null : 'en' }],
  ...(head.pathFi ? [[head.pathFi, { view, locale: 'fi' }]] : []),
]))

// Where scripts/prerender.mjs writes a page's pre-rendered markup and the
// worker fetches it from (1.6.49), without the ".html" the asset server
// redirects away. Template views' "template:" colon becomes a dash.
export const prerenderedPath = (view, locale) => `/prerendered/${view.replace(/[^a-zA-Z0-9-]/g, '-')}-${locale}`

// Article schema for guide-type pages (VIEW_HEAD entries with isArticle:
// true) — index.html's own two JSON-LD blocks (SoftwareApplication, FAQPage)
// describe the app itself and stay static across every route; this is the
// per-page equivalent for the guide pages.
export function buildArticleSchema(head) {
  const url = `${SITE_ORIGIN}${head.path}`
  const fi = head.locale === 'fi'
  const article = {
    '@type': 'Article',
    inLanguage: fi ? 'fi' : 'en',
    headline: head.title.replace(/ - PortifyCV$/, ''),
    description: head.description,
    url,
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'PortifyCV', url: SITE_ORIGIN },
    publisher: { '@type': 'Organization', name: 'PortifyCV', url: SITE_ORIGIN },
    datePublished: head.datePublished,
    dateModified: head.dateModified ?? head.datePublished,
  }

  // Its breadcrumb trail, as the page shows it (1.6.38): home, the
  // examples hub for the field example pages, then the page itself.
  const parent = head.parent ? localizedHead(VIEW_HEAD[head.parent], head.locale) : null
  const crumbs = [
    { name: 'PortifyCV', path: fi ? ROUTES_FI.landing : ROUTES.landing },
    ...(parent ? [{ name: parent.title.replace(/ - PortifyCV$/, ''), path: parent.path }] : []),
    { name: article.headline, path: head.path },
  ]
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_ORIGIN}${crumb.path}`,
    })),
  }

  return { '@context': 'https://schema.org', '@graph': [article, breadcrumb] }
}

// BreadcrumbList for a per-template page: Home › Free CV templates › <Label>.
// The template pages aren't articles, so they don't get Article schema.
export function buildTemplatePageSchema(head) {
  const fi = head.locale === 'fi'
  const crumbs = [
    { name: 'PortifyCV', path: fi ? ROUTES_FI.landing : ROUTES.landing },
    { name: fi ? 'Ilmaiset CV-pohjat' : 'Free CV templates', path: fi ? ROUTES_FI.freeTemplates : ROUTES.freeTemplates },
    { name: head.templateLabel, path: head.path },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_ORIGIN}${crumb.path}`,
    })),
  }
}

// The per-view JSON-LD block, or null when a view has none. Shared by
// App.jsx (client) and worker/index.js (edge), like VIEW_HEAD itself.
export function buildViewSchema(head) {
  if (head.isArticle) return buildArticleSchema(head)
  if (head.schema === 'template') return buildTemplatePageSchema(head)
  return null
}
