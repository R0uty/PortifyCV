// The Finnish CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'
import { cvTemplates } from '../../../utils/cvTemplates.js'

// Read off the template registry instead of a hardcoded number.
const TEMPLATE_COUNT = cvTemplates.length

// The understated templates the "safe choice" section links, as
// ExampleCvLinks pairs with no example (each links its template page).
const SAFE_TEMPLATES = [['minimal', null], ['classicProfessional', null], ['navyProfessional', null]]

export default {
  kicker: 'Examples',
  title: 'Finnish CV Examples',
  intro:
    'A Finnish CV differs from a lot of international practice in a few concrete ways. Here’s what to include, what to leave out, and how PortifyCV supports a bilingual application.',
  sections: [
    {
      heading: 'What to leave out',
      paragraphs: [
        'A national ID number, marital status, or other sensitive personal details don’t belong on a CV. In Finland an employer may only process personal data that is directly necessary for the job, and your consent doesn’t change that, so these details don’t help either of you. PortifyCV’s Personal Information section only asks for name, title, and contact details — there’s no field where this kind of data could accidentally end up.',
      ],
    },
    {
      heading: 'A summary in the Finnish tone',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"World-class marketing guru with an outstanding track record of phenomenal results."',
        strongLabel: 'Strong',
        strong: '"Marketing specialist with six years in consumer brands. I ran campaigns for three product lines and halved the cost of a new customer in two years."',
      },
      paragraphsAfter: [
        'Finnish applications tend to be matter-of-fact. That doesn’t mean hiding what you’ve achieved: state it plainly, with the facts, and let the reader supply the adjectives.',
      ],
    },
    {
      heading: 'Length and structure',
      paragraphs: [
        'One or two pages is enough for most people — a longer CV doesn’t read as more experienced, it reads as unedited. The structure is close to the rest of Europe: contact details, a short summary, work experience, education, skills, and often a dedicated languages section.',
      ],
    },
    {
      heading: "Photo and personal details",
      paragraphs: [
        "A photo is optional. If you add one, use a plain, recent headshot. Some employers recruit anonymously and ask you to leave out your photo and other details, so read the advertisement first. Older Finnish CVs often listed a date of birth, family and hobbies in detail; today the convention is name, title, phone, email, city and a LinkedIn link.",
      ],
      linkParagraph: {
        before: 'What to do about age, address, hobbies and the identity code: ',
        linkText: 'Photo and Personal Details on a CV',
        linkTo: ROUTES.cvPhoto,
        view: 'cvPhoto',
        after: '.',
      },
    },
    {
      heading: "Dates, job titles and degrees",
      list: [
        "Finnish dates usually look like \"1/2022–3/2024\". Pick one format and keep it.",
        "Keep job titles in the language of the CV, and add the original in brackets when a Finnish title has no clear English equivalent.",
        "Name degrees the way they’re officially translated, such as \"Bachelor of Engineering (AMK)\" or \"Master of Science (Technology)\", so a reader abroad knows the level.",
      ],
    },
    {
      heading: 'The languages section matters more than usual',
      paragraphs: [
        'Finnish employers often ask about both Finnish and Swedish proficiency in addition to English. PortifyCV’s Languages section lets you mark a proficiency level for each — worth filling in carefully, since it’s one of the first things many recruiters in Finland check.',
      ],
    },
    {
      heading: "Language certificates: YKI and civil-service Swedish",
      paragraphs: [
        "If you’ve taken the National Certificate of Language Proficiency (YKI), name the language and level, such as \"Finnish, YKI level 4\". It tells an employer more than \"good\". Public-sector posts can require proof of Finnish or Swedish.",
        "The separate civil service language certificate (valtionhallinnon kielitutkinto) is being phased out by the end of 2028, and its last tests were due by 30 June 2026. If you have one, list it with the year and the grade. If you still need proof, the Finnish National Agency for Education points to YKI instead.",
      ],
    },
    {
      heading: 'Build it in Finnish — or both languages',
      paragraphs: [
        'PortifyCV runs entirely in Finnish through the language toggle: the whole builder, preview, and exports switch, so you can write a CV directly in the language your target employer expects instead of writing it in English and translating afterward. The CV’s own language can also differ from the app’s: Settings › CV language sets the CV’s headings, dates and exports, so you can use the builder in English and still get a Finnish CV, or the other way round.',
      ],
    },
    {
      heading: 'The same content in both languages',
      examplePair: {
        weakLabel: 'English',
        weak: '"Led end-to-end design for a B2B collaboration suite, improving activation by 21%."',
        strongLabel: 'Finnish',
        strong: '"Johdin B2B-yhteistyöalustan päästä päähän -suunnittelun, parantaen aktivointia 21 %."',
      },
      paragraphsAfter: [
        'The structure and numbers stay the same — only the language changes. Avoid a direct word-for-word translation, which often reads awkwardly; rewrite the sentence naturally in the target language instead.',
      ],
    },
    {
      heading: "References",
      paragraphs: [
        "Finnish employers do contact references, often near the end of the process. Listing one or two names with their role and phone number is common; \"references on request\" works too. Ask each person before you list them. An employer needs your consent before contacting them, so if your current manager doesn’t know you’re applying, say so in the application.",
      ],
      linkParagraph: {
        before: 'More on choosing and asking them, and on the certificate of employment: ',
        linkText: 'References on a CV',
        linkTo: ROUTES.references,
        view: 'references',
        after: '.',
      },
    },
    {
      heading: "Conscription, civil service and voluntary work",
      paragraphs: [
        "Completed military or civilian service can be listed briefly, and it’s worth a line when it’s relevant: leader training, a specialist role, or skills the job needs. Schools and universities may also give study credits for leadership training. Voluntary work and positions of trust (luottamustehtävät) in associations are valued in Finland; give them a short entry with what you did.",
      ],
    },
    {
      heading: 'Cards, permits and short courses',
      paragraphs: [
        'Finnish job advertisements often ask for a specific card: a hygiene passport for food work, an occupational safety card for building sites and industry, a first-aid certificate or a driving licence class. Give them their own short section with the expiry date where there is one. For many shift and summer jobs, this is the first thing a reader checks.',
      ],
    },
    {
      heading: "Applying: a CV plus a hakemus, often through a form",
      paragraphs: [
        "Most Finnish employers expect a CV and a separate application letter, the hakemus. Many use an online form where you upload the CV and paste the letter or answer a few questions. Write both in the language of the job posting.",
      ],
    },
    {
      heading: 'A safe, professional template choice',
      paragraphs: [
        `These three read clean and understated, matching the generally restrained expectations of Finnish employers — but any of the ${TEMPLATE_COUNT} templates works, and switching never touches your text:`,
      ],
      templateLinks: SAFE_TEMPLATES,
      linkParagraphs: [
        {
          before: 'See all ',
          linkText: `${TEMPLATE_COUNT} free templates`,
          linkTo: ROUTES.freeTemplates,
          view: 'freeTemplates',
          after: '.',
        },
      ],
    },
  ],
  ctaLabel: 'Start building your CV',
  fullExamples: {
    heading: 'Full CV examples in the European template',
    intro: 'The European template follows the Europass-style layout common across the EU. Each example opens as a complete CV in the language you have selected (switch to FI for Finnish), and "Use this example" loads it into the builder to edit.',
  },
  ctaNote: 'No login. Available in Finnish and English.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Act on the Protection of Privacy in Working Life (759/2004), section 3', publisher: 'Finlex', url: 'https://www.finlex.fi/en/legislation/translations/2004/eng/759', lang: 'en' },
      { title: 'Job application and CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'en' },
      { title: 'National Certificates of Language Proficiency (YKI)', publisher: 'Finnish National Agency for Education', url: 'https://www.oph.fi/en/national-certificates-language-proficiency-yki', lang: 'en' },
      { title: 'Civil service language certificates (VKT)', publisher: 'Finnish National Agency for Education', url: 'https://www.oph.fi/fi/valtionhallinnon-kielitutkinnot-vkt', lang: 'fi' },
      { title: 'Leadership training', publisher: 'Finnish Defence Forces', url: 'https://intti.fi/en/leadership-training1', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV Skills Examples' },
    { to: ROUTES.atsGuide, view: 'atsGuide', text: 'ATS-Friendly CV Guide' },
    { to: ROUTES.freeTemplates, view: 'freeTemplates', text: 'Free CV Templates' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.references, view: 'references', text: 'References on a CV' },
    { to: ROUTES.cvPhoto, view: 'cvPhoto', text: 'Photo and Personal Details on a CV' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
  ],
}
