// "Applying for jobs in Finland from abroad" in English: for people moving
// to Finland. The Finnish page is for returning Finns, with its own text
// in the same shape.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'Applying for Jobs in Finland From Abroad',
  intro:
    'From abroad you have to convince an employer of two things: that you can do the job, and that hiring you is simple. This guide goes through the steps in the order they matter and shows where on your application each answer belongs.',
  sections: [
    {
      heading: 'The order to do things in',
      list: [
        'Check whether you need a residence permit to work.',
        'Check whether your profession is regulated in Finland.',
        'Prepare a CV and a letter in the language of the job advertisement.',
        'Apply, and say in the application when you can start.',
        'Once you have an offer: the permit or registration, then the tax card.',
      ],
      paragraphsAfter: [
        'The first two decide which jobs are realistic, so do them before you write anything.',
      ],
    },
    {
      heading: 'Do you have the right to work?',
      paragraphs: [
        'Citizens of EU and EEA countries and Switzerland can start work without a residence permit. If you stay more than three months, you register your right of residence with the Finnish Immigration Service. Nordic citizens register with the Digital and Population Data Services Agency instead.',
        'Everyone else needs a residence permit that allows work. For a permit based on a job, you find the job first and normally apply before you come to Finland. The employer gives its part of the information, and you can’t start before the permit has been granted. Some permits, for example ones based on family ties, also give a right to work.',
        'Fees, salary limits and processing times change, so check them on the Finnish Immigration Service’s own pages listed below.',
      ],
    },
    {
      heading: 'Is your profession regulated?',
      paragraphs: [
        'Teachers, doctors, nurses and some other professions need a decision from a Finnish authority before they can work with that title. Some public-sector posts require a degree by law, and a foreign degree then needs recognition too. This can take months, so start early.',
        'For most other jobs there’s no official step. The employer decides what your degree is worth, so make that easy: give the original name, a short English explanation and the length of the programme.',
      ],
      linkParagraphs: [
        {
          before: 'For health care, see ',
          linkText: 'Nurse CV Examples',
          linkTo: ROUTES.nurseCv,
          view: 'nurseCv',
          after: '.',
        },
        {
          before: 'For schools, see ',
          linkText: 'Teacher CV Examples',
          linkTo: ROUTES.teacherCv,
          view: 'teacherCv',
          after: '.',
        },
      ],
    },
    {
      heading: 'Where the jobs are',
      list: [
        'Job Market Finland (tyomarkkinatori.fi), the public employment service’s site.',
        'Jobs in Finland (jobsinfinland.fi), for international applicants.',
        'Work in Finland (workinfinland.com), information and openings for people moving here.',
        'EURES (eures.europa.eu), the European job network, whose advisers help with moving between countries.',
        'The careers pages of companies you know, and LinkedIn.',
      ],
      paragraphsAfter: [
        'You can also write to a company that isn’t advertising. In Finland this is called an open application (avoin hakemus). Name the kind of work you’re looking for, so that it can be passed to the right person.',
      ],
    },
    {
      heading: 'Which language to apply in',
      paragraphs: [
        'Use the language of the advertisement. If it’s in English, apply in English; the workplace has already decided it can manage with you. If it’s in Finnish, the job usually needs Finnish.',
        'Don’t send a machine-translated Finnish application if you can’t hold the interview in Finnish. A better way is an English application with one honest line: "I’m studying Finnish and can follow everyday conversation (A2)."',
      ],
    },
    {
      heading: 'Say how simple it is to hire you',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Willing to relocate."',
        strongLabel: 'Strong',
        strong: '"EU citizen, no work permit needed. Moving to Tampere in March and can start on 1 April. Available for video interviews at any time."',
      },
      paragraphsAfter: [
        'Put this in your summary or beside your contact details. If you need a permit, say so just as plainly: "Needs a residence permit for work; I have the documents ready to apply." An employer who finds out in the final interview feels misled.',
        'Write your phone number with the country code, and name the city you’re moving to if you know it.',
      ],
    },
    {
      heading: 'Make your experience readable from here',
      paragraphs: [
        'A Finnish reader may not know your former employers, however large they are at home. Add a few words after the name: "Example Bank, a retail bank with 3,000 employees".',
        'Explain job titles that don’t travel, and convert money into euros. Leave out grades unless you explain the scale. References abroad are fine; give their language and an email address.',
      ],
    },
    {
      heading: 'What a Finnish CV looks like',
      paragraphs: [
        'One or two pages, latest job first, sent as a PDF. A photo is optional, and some employers recruit anonymously, so read the advertisement. Personal details such as marital status, religion or an ID number don’t belong on it.',
        'The letter is under a page and written anew for each job. Finnish applications are usually direct and modest: say what you’ve done and leave out the superlatives.',
      ],
      linkParagraph: {
        before: 'The details are in ',
        linkText: 'Finnish CV Examples',
        linkTo: ROUTES.finnishCv,
        view: 'finnishCv',
        after: '.',
      },
    },
    {
      heading: 'After you get the job',
      paragraphs: [
        'Ask for the contract in writing. Then deal with the permit or registration, the personal identity code and the tax card. Give the tax card to your employer before the first salary is paid. Suomi.fi has a checklist for the whole move.',
        'Never pay anyone for a job offer or an interview. If a "recruiter" asks for money or a copy of your passport before you’ve spoken to the employer, stop and check with the company itself.',
      ],
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'Sending the same CV to fifty companies. Ten that match the advertisement will do more.',
        'Leaving the permit question for the employer to ask.',
        'Giving your Finnish level as "basic" with no explanation. Say what you can do with it.',
        'Applying for a regulated job before you’ve looked up the requirements.',
      ],
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'EU citizens', publisher: 'InfoFinland', url: 'https://www.infofinland.fi/moving-to-finland/eu-citizens', lang: 'en' },
      { title: 'Work in Finland: non-EU citizens', publisher: 'InfoFinland', url: 'https://infofinland.fi/moving-to-finland/non-eu-citizens/work-in-finland', lang: 'en' },
      { title: 'Residence permit for an employed person', publisher: 'Finnish Immigration Service', url: 'https://migri.fi/en/residence-permit-for-an-employed-person', lang: 'en' },
      { title: 'Foreign diploma or degree in Finland', publisher: 'InfoFinland', url: 'https://infofinland.fi/work-and-enterprise/finnish-working-life/foreign-diploma-or-degree-in-finland', lang: 'en' },
      { title: 'Job application and CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'en' },
      { title: 'Coming to Finland from abroad', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/en/personal-customers/information-about-working-life/internationality/coming-to-finland-from-abroad', lang: 'en' },
      { title: 'Work in Finland: checklist', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/guides/work-in-finland/checklist', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Finnish CV Examples' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Cover Letter Examples' },
    { to: ROUTES.nurseCv, view: 'nurseCv', text: 'Nurse CV Examples' },
    { to: ROUTES.teacherCv, view: 'teacherCv', text: 'Teacher CV Examples' },
    { to: ROUTES.chefCv, view: 'chefCv', text: 'Chef CV Examples' },
    { to: ROUTES.references, view: 'references', text: 'References on a CV' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
    { to: ROUTES.openApplication, view: 'openApplication', text: 'How to Write an Open Job Application' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Job Offer and Contract in Finland' },
    { to: ROUTES.warehouseCv, view: 'warehouseCv', text: 'Warehouse and Driver CV Examples' },
    { to: ROUTES.practicalNurseCv, view: 'practicalNurseCv', text: 'Practical Nurse CV Examples' },
  ],
}
