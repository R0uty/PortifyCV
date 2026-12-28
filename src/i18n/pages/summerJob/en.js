// The summer job guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'How to Apply for a Summer Job in Finland',
  intro:
    'A shop or a hospital hires dozens of summer workers at once, and the person choosing them reads quickly. They need to see when you can work, what you can do and why you applied there. This guide covers when to apply, what to write, and what the rules say if you’re under 18.',
  sections: [
    {
      heading: 'Apply early, then keep going',
      paragraphs: [
        'Job Market Finland says most summer jobs are advertised in January and February, though new ones still appear later in the spring. Have your CV ready before the first advertisement you like, because some employers start interviewing before the deadline.',
        'Missed the busiest weeks? Small employers often decide late, when they know who is taking holiday and when. April is a good time to call a café, a garden centre or a campsite.',
      ],
    },
    {
      heading: 'Where the jobs are',
      list: [
        'Job Market Finland and the other job sites. Search for "kesätyö" as well as "summer job".',
        'Your town or city. Many hire young people themselves, and some give a summer job voucher that helps a local employer pay you. The rules and dates differ, so check your own municipality’s site.',
        'Companies’ own pages: shops, hotels, amusement parks, factories, care homes.',
        'Places that haven’t advertised. Ask whether they need someone for the holidays.',
        'People you know. Tell relatives, neighbours and your coach that you’re looking.',
      ],
      paragraphsAfter: [
        'If you’re under 30, you can also get help with applications from Ohjaamo, a free guidance service for young people.',
      ],
    },
    {
      heading: 'Put your dates near the top',
      paragraphs: [
        'A summer worker is hired to cover other people’s holidays, so your dates matter as much as your skills. Write them in the summary of your CV and again in the application.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"I can work in the summer. Please ask for more details."',
        strongLabel: 'Strong',
        strong: '"Available 1 June to 9 August, also evenings and weekends. One week away: 6–12 July."',
      },
      paragraphsAfter: [
        'Tell them about a trip or a camp now. Hearing about it in June, when the rota is done, is much worse for everyone.',
      ],
    },
    {
      heading: 'The CV: one page, aimed at the job',
      list: [
        'Summary: what you study, what job you want and your dates.',
        'Experience: earlier summer jobs first. Add work placements, club duties and babysitting if you have few jobs.',
        'Cards and licences: hygiene passport, occupational safety card, first aid, driving licence. Give the year.',
        'Languages: say what you can do with them, such as "can serve customers in Swedish".',
        'Someone who can recommend you, if they’ve agreed to it.',
      ],
      linkParagraph: {
        before: 'If you’ve never had a job, ',
        linkText: 'CV With No Work Experience',
        linkTo: ROUTES.noExperienceCv,
        view: 'noExperienceCv',
        after: ' shows what counts instead and has a complete example.',
      },
    },
    {
      heading: 'Describe last summer properly',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Summer worker, grocery shop, 2026."',
        strongLabel: 'Strong',
        strong: '"Summer worker, grocery shop, June–August 2026. Till and shelves, then the evening closing on my own from July. Asked back for the Christmas rush."',
      },
      paragraphsAfter: [
        'Being asked back is the best thing a summer worker can write. If you were trusted with keys, cash or a new colleague, say that too.',
      ],
    },
    {
      heading: 'An application you can adapt',
      letter: true,
      paragraphs: [
        'Hello,',
        'I’m applying for summer work at your garden centre in Lempäälä. I’m 17 and in my second year of upper secondary school, and I can work from 1 June to 9 August, weekends included.',
        'Last summer I looked after the watering and the lawns for our housing company, about ten hours a week. I learned to start early on hot days and to tell the caretaker straight away when a pump broke. I’ve also sold coffee at my football club’s matches, so I’m used to customers and a till.',
        'I’d like to work with you because I’ve bought plants from you with my grandmother for years, and your staff always know the answer. I’d like to be one of those people.',
        'I’m happy to come and meet you after school on any weekday.',
        'John Doe, 0123456789',
      ],
      paragraphsAfter: [
        'It has the dates, two things John has done and one reason that fits only this workplace. Change the reason for every application. The middle paragraph can often stay as it is.',
      ],
    },
    {
      heading: 'Many applications without copy and paste mistakes',
      paragraphs: [
        'Job Market Finland advises being open to all kinds of work and sending plenty of applications. The risk is a letter that greets the wrong company. Before you send one, read the first and last lines and the file name.',
        'Keep a list: where you applied, when, and who to contact. If they call three weeks later, you’ll know which job it’s about. PortifyCV’s "Mark as applied" keeps such a list in your browser, along with the PDF you sent.',
      ],
    },
    {
      heading: 'If you’re under 18',
      paragraphs: [
        'These are the main rules for young workers from the occupational safety and health authority:',
      ],
      list: [
        'From the age of 15 you can sign your own employment contract. If you’re younger, you need your guardian’s consent.',
        'You can work if you turn 14 during the calendar year, with your guardian’s permission. The work has to be light.',
        'While you’re still in comprehensive school, you may work for at most half of the school holidays.',
        'On holiday the limit is 7 hours a day and 35 a week for a 14-year-old, and 8 hours a day and 40 a week from the age of 15.',
        'Night work isn’t allowed. At 14 the working day ends by 20:00, and from 15 by 22:00.',
        'Some dangerous jobs are closed to you or restricted, however willing you are.',
      ],
      paragraphsAfter: [
        'There are exceptions, for example for shift work that belongs to vocational training. The authority’s pages, linked below, have the full list.',
      ],
    },
    {
      heading: 'When you get the job',
      list: [
        'Ask for a written contract. A spoken one is binding too, but it’s hard to prove. It should cover at least the dates, the hours, the pay and the tasks.',
        'Ask how to give them your tax card. You need one even if your tax rate is 0%, and without it the employer has to withhold far more.',
        'Check every payslip. Evening and Sunday extras are shown separately from the basic pay.',
        'On your last day, ask for a certificate of employment. You only get one if you ask.',
      ],
      linkParagraph: {
        before: 'That certificate and a manager who will speak for you make next summer’s application easier. See ',
        linkText: 'References and Certificates of Employment',
        linkTo: ROUTES.references,
        view: 'references',
        after: '.',
      },
    },
    {
      heading: 'If nobody answers',
      paragraphs: [
        'Silence is common when one advertisement brings in a pile of applications. A week after the deadline you can call or write once and ask how things stand. Be brief: your name, the job, and that you’re still available.',
        'If the summer goes by without a job, a week of voluntary work or a few short shifts still gives you something to write next January.',
      ],
    },
  ],
  ctaLabel: 'Start your summer job CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Start applying for summer jobs early in the year', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/uutiset/kesatyon-hakeminen-kannattaa-aloittaa-heti-alkuvuodesta', lang: 'fi' },
      { title: 'Young worker', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/young-worker', lang: 'en' },
      { title: 'Young worker’s working hours', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/young-worker/working-hours', lang: 'en' },
      { title: 'Summer jobs and taxes', publisher: 'Finnish Tax Administration', url: 'https://www.vero.fi/en/individuals/tax-cards-and-tax-returns/tax_card/wage-earners/summer-jobs-and-taxes/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV With No Work Experience' },
    { to: ROUTES.references, view: 'references', text: 'References on a CV' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Cover Letter Examples' },
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Finnish CV Examples' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Job Offer and Contract in Finland' },
    { to: ROUTES.customerServiceCv, view: 'customerServiceCv', text: 'Customer Service CV Examples' },
  ],
}
