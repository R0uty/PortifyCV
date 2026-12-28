// The customer service and shop CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Examples',
  title: 'Customer Service CV Examples',
  intro:
    'Almost everyone who applies for a customer service job writes that they are friendly and good with people. A CV that gets a call says where you served customers, how many, through which channels, and what you did when something went wrong. This page is for shops, checkouts, phone and chat support, and reception desks.',
  sections: [
    {
      heading: 'Say what kind of service it was',
      paragraphs: [
        '"Customer service representative" can mean a perfume counter or a night shift on an insurance line. Put one line under each job so that the reader knows which:',
        '"Phone and chat support for a chain of 12 home stores. About 50 contacts a day, team of nine."',
      ],
      list: [
        'The channel: face to face, checkout, phone, email, chat, social media.',
        'The volume: customers or contacts a day, or how many tills were open on your shift.',
        'The customers: consumers, companies, tourists, patients, residents.',
        'The subject: orders, invoices, returns, bookings, technical faults.',
      ],
      paragraphsAfter: [
        'If you never counted, estimate one ordinary day and write "about". You’ll be able to explain the figure in an interview, and that’s enough.',
      ],
    },
    {
      heading: 'Replace the adjectives',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Cheerful, flexible and service-minded team player who is not afraid of challenges."',
        strongLabel: 'Strong',
        strong: '"Customer service agent with four years in home retail, first at the checkout and then on phone and chat. I handle returns and late deliveries on my own, in Finnish and English."',
      },
      paragraphsAfter: [
        'The reader can’t check "cheerful". They can picture someone who has dealt with late deliveries for two years and still wants to do this work.',
      ],
    },
    {
      heading: 'Bullets that show a customer was helped',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Answered customer questions and handled complaints."',
        strongLabel: 'Strong',
        strong: '"Wrote reply templates for the 10 most common delivery questions, so that a new colleague could answer them in the first week."',
      },
      list: [
        'Something you made easier: a sign, a template, a better place for a product people kept asking for.',
        'Something you were trusted with: opening, closing, counting the till, approving refunds, the keys.',
        'Someone you taught: how many new people, and in what.',
        'A figure the workplace already followed: answer times, customer ratings, stock loss, extra sales.',
      ],
    },
    {
      heading: 'Use team figures honestly',
      paragraphs: [
        'Support teams measure nearly everything, and most of the figures belong to the team. Say which is which: "Team answered 85% of calls within a minute. My own customer rating averaged 4.6 out of 5 in 2025." Add the scale, because 4.6 means nothing without the "out of 5".',
        'Leave out internal figures your employer wouldn’t want a competitor to see. "Halved the queue of open cases in a month" works without the exact number.',
      ],
    },
    {
      heading: 'One difficult customer, in two lines',
      paragraphs: [
        'You’ll be asked about an angry customer in the interview, so your CV can start the story. Choose one where you solved something, and don’t describe the customer as impossible.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Able to handle difficult customers."',
        strongLabel: 'Strong',
        strong: '"Took over complaints about late furniture deliveries. Called each customer before they called us, and agreed on a new date in the first call."',
      },
    },
    {
      heading: 'Systems and tills by name',
      paragraphs: [
        'Name the software you used: the till, the ticketing system, the booking system, the order system. If the advertisement mentions one you don’t know, name the closest you do. Someone who has learned two ticketing systems will learn a third.',
        'Languages belong here too, with what you do in them: "Swedish: I can serve a customer at the till, but not write a complaint reply". That’s more useful than "intermediate", and it saves both of you a surprise.',
      ],
    },
    {
      heading: 'Selling alcohol, and the age limit',
      paragraphs: [
        'If you’re under 18 and applying to a grocery store or a kiosk in Finland, know the rule before the interview. The Alcohol Act doesn’t let anyone under 18 sell alcohol on their own. From the age of 16 you can sell it in a shop when the licence holder’s representative is there directly supervising you.',
        'So age affects which shifts a shop can give you. If you’ve turned 18, one line helps a young applicant: "18 years old, can work alone at the till". It’s one of the few cases where telling your age on a CV is useful.',
      ],
    },
    {
      heading: 'The Hygiene Passport at a service counter',
      paragraphs: [
        'You need a Hygiene Passport if you handle unpackaged perishable food, for example at a meat, fish or salad counter or in a café. You must have it by the time you’ve done three months of such work in total. Scanning packaged food at a till doesn’t require one.',
        'If you have it, put it in your certificates with the year: "Hygiene Passport, 2024". It lets the shop move you between the till and the counter, and that’s worth a line even when the advertisement doesn’t mention it.',
      ],
    },
    {
      heading: 'Many part-time jobs at once',
      paragraphs: [
        'Customer service CVs often have overlapping jobs, short contracts and studies. That’s normal, as long as the reader can follow it. Write "part-time, 15 h a week" next to the title, and group short contracts for the same agency under one heading with the client companies on one line.',
        'Say what you can work now, near the top: "Available from 1 February, also evenings and weekends." For many shops that decides who gets called first.',
      ],
    },
    {
      heading: 'Moving on from customer service',
      paragraphs: [
        'The work teaches things other jobs ask for under other names. Refund decisions are judgement within limits. Explaining a bill to an upset person is communication. Noticing that the same fault comes up ten times a day, and telling the product team, is quality work.',
        'If you’re applying for an office job, write those bullets first and shorten the rest.',
      ],
      linkParagraph: {
        before: 'More about using old experience in a new field: ',
        linkText: 'Career Change CV',
        linkTo: ROUTES.careerChange,
        view: 'careerChange',
        after: '.',
      },
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        '"Good customer service skills" in the skills list. It’s the whole job, so say which part you’re good at.',
        'The same three duties copied under every job. Put the shared ones under the newest and one new thing under each of the others.',
        'Names of customers, or details someone could recognise them by.',
        'An unfriendly or abrupt application email. For this job it’s the first work sample they see.',
      ],
    },
  ],
  fullExamples: {
    heading: 'A full customer service CV',
    intro: 'A fictional customer service agent who started at a checkout and moved to phone and chat support. Open it to read, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Alcohol Act 1102/2017, section 38', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/2017/1102', lang: 'fi' },
      { title: 'Who is required to have a Hygiene Passport?', publisher: 'Finnish Food Authority', url: 'https://www.ruokavirasto.fi/en/foodstuffs/hygiene-passport/who-is-required-to-have-a-hygiene-passport/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV With No Work Experience' },
    { to: ROUTES.summerJob, view: 'summerJob', text: 'Summer Job Application and CV' },
    { to: ROUTES.salesManagerCv, view: 'salesManagerCv', text: 'Sales Manager CV Examples' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
  ],
}
