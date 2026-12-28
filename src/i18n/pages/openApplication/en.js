// The open application guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'How to Write an Open Job Application',
  intro:
    'An open application (avoin hakemus) goes to an employer who hasn’t advertised a job. There’s no list of requirements to answer, so you have to work out what they need and say how you’d help. Here is how to choose the employers, find the right person and write a message that gets read, with a full sample.',
  sections: [
    {
      heading: 'Why it can work',
      paragraphs: [
        'Not every job is advertised. An article on Job Market Finland gives the reasons: hiring takes time and money, and many employers want to avoid a flood of applications. The need for a new person can still be real.',
        'An open application suits you when you know which employers you’d like to work for, when your field is small, or when you live somewhere with few advertisements. If good jobs are being advertised right now, answer those first.',
      ],
    },
    {
      heading: 'Choose ten employers, not a hundred',
      paragraphs: [
        'Open a map and look at who works in your field within a distance you’d travel every day. Then cut the list down to the ones where you can finish this sentence: "They could use me because…"',
      ],
      list: [
        'They’re growing: a new site, a new shop, a big order in the local paper.',
        'They have a busy season you could cover.',
        'You’ve been their customer, supplier or trainee and know how they work.',
        'You have a card, a language or a skill that’s hard to find in the area.',
      ],
    },
    {
      heading: 'Find the person who decides',
      paragraphs: [
        'The same article advises against writing to the general address. Find out who might handle hiring and approach them directly. In a small company it’s often the owner, and in a bigger one the manager of the department you’d work in.',
        'Look at the contact page and LinkedIn, or call the switchboard and ask: "Who is in charge of the kitchen staff?" For many workplaces, such as shops and restaurants, you can also walk in at a quiet hour and ask.',
      ],
    },
    {
      heading: 'Call first if you can',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Hi, do you have any jobs?"',
        strongLabel: 'Strong',
        strong: '"Hi, this is John Doe. I’m a baker with five years behind me, and I’m moving to Porvoo in March. Is this a good moment? I’d like to send you my CV, in case you need someone for the early shift."',
      },
      paragraphsAfter: [
        'The first question is easy to answer with a no. The second tells who you are, when you’re available and what you’d do, and it only asks for permission to send a CV. Your email then starts with "Thank you for the call earlier".',
      ],
    },
    {
      heading: 'Open with what you’d do for them',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"I am looking for new challenges and would be interested in any open positions in your company."',
        strongLabel: 'Strong',
        strong: '"You opened a second bakery in October. I’ve run an early shift alone for three years, and I could take the mornings at either shop from March."',
      },
      paragraphsAfter: [
        '"Any position" sounds flexible, but it leaves the reader to work out where you’d fit. Name one or two kinds of work. InfoFinland gives the same advice: describe your skills and the tasks you’d be interested in.',
      ],
    },
    {
      heading: 'A sample open application',
      letter: true,
      paragraphs: [
        'Subject: Baker for early shifts from March',
        'Hi Anna,',
        'Thank you for the call this morning. As I said, I’m a baker and I’m moving to Porvoo at the beginning of March.',
        'For three years I’ve run the early shift alone at Example Oy: 400 loaves and the pastries ready by six. I also trained two apprentices and changed our dough schedule so that we threw away less at the end of the day.',
        'I read that you opened a second shop in October. I could take the mornings at either one, weekends included. I’m also interested in rye bread, which you’re known for.',
        'My CV is attached. May I come by one afternoon in the week of 15 February? I’ll be in Porvoo then anyway.',
        'John Doe, 0123456789',
      ],
      paragraphsAfter: [
        'The message fits on one phone screen. It says why them, what John can do, from when, and what should happen next. The proposed week gives the reader something easy to say yes to.',
      ],
    },
    {
      heading: 'The CV that goes with it',
      paragraphs: [
        'Without an advertisement, the summary at the top matters more. Write it for this employer: the work you want, your best proof and when you can start. Move the experience closest to their work to the front of each job’s list.',
        'In PortifyCV you can save a base CV and duplicate it in My CVs for each kind of employer. The cover letter tool can draft a letter from your CV, but its first sentence assumes there’s an advertised position, so rewrite that line for an open application.',
      ],
      linkParagraph: {
        before: 'More openings and closings to borrow from: ',
        linkText: 'Cover Letter Examples',
        linkTo: ROUTES.coverLetterExamples,
        view: 'coverLetterExamples',
        after: '.',
      },
    },
    {
      heading: 'When the employer has an open application form',
      paragraphs: [
        'Large employers often collect open applications through a form on their site. Fill it in, but don’t rely on it alone, since nobody may be looking at it until there’s a need.',
      ],
      list: [
        'Use the words the employer uses for the job. Recruiters may search the applications by keyword.',
        'Write your answers in a separate file first, so a timeout doesn’t take them.',
        'Come back and update it regularly, which Job Market Finland also recommends. Put a date in your calendar.',
      ],
    },
    {
      heading: 'If the answer is "not right now"',
      paragraphs: [
        'That’s a common answer, and it isn’t a final one. InfoFinland suggests asking the employer to keep your application for later. Ask also when it would make sense to get in touch again, and then do it on that week.',
        'If you’re an unemployed jobseeker, you can ask about a work try-out (työkokeilu). It lets both sides see how the work goes. It isn’t an employment relationship and no wage is paid, so agree on it with your employment services before you start, and be clear about how long it lasts.',
      ],
    },
    {
      heading: 'Keep track and follow up once',
      paragraphs: [
        'Write down who you contacted, when and what they said. If you hear nothing in a week or two, one short message is fine: "Hi Anna, I wrote to you on 3 February about the early shifts. Is it still worth keeping in touch?" After that, leave it for a few months.',
        'In PortifyCV, "Mark as applied" keeps the PDFs you sent, with a status and a note for each application. The information stays in your own browser.',
      ],
    },
    {
      heading: 'Mistakes that get it deleted',
      list: [
        'The same text to everyone, with the company’s name as the only change. Or worse, unchanged.',
        'Several employers in the same "To" field.',
        'Two pages about you and not a word about them.',
        'A CV as an editable Word file, when a PDF looks the same on every device.',
        'No phone number, or no date when you could start.',
      ],
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Tips for finding hidden jobs (8 April 2026)', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/uutiset/2026_4_8_vinkkeja_piilotyopaikkojen_etsintaan', lang: 'fi' },
      { title: 'Tips for finding a job', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/en/personal-customers/information-about-working-life/search-for-work/tips-for-finding-a-job', lang: 'en' },
      { title: 'Job application and CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'en' },
      { title: 'Search for an employee: work try-out', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/guides/recruiting-an-employee/find-a-suitable-employee/search-for-an-employee', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Cover Letter Examples' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Career Change CV' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Job Offer and Contract in Finland' },
  ],
}
