// The job offer and employment contract guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'Job Offer and Employment Contract in Finland',
  intro:
    'You got the job. Before you sign, take one evening to read what you’re agreeing to. This guide goes through the contract point by point: what has to be in writing, how long a trial period can be, what changed for fixed-term contracts in June 2026, and how to ask for something different.',
  sections: [
    {
      heading: 'When the offer comes by phone',
      paragraphs: [
        'Say thank you, say you’re pleased, and ask for the contract by email. You don’t have to decide during the call. "Thank you, this is great news. Could you send me the contract? I’ll read it tonight and get back to you by noon tomorrow" is a normal answer.',
        'An agreement made by phone can be a binding contract in Finland, since a contract may also be made orally. So don’t say "yes, I’ll take it" if you still mean "probably".',
      ],
      list: [
        'What is the pay, and what is added to it for evenings, weekends or experience?',
        'Is the job permanent or fixed-term?',
        'How many hours a week, and at what times?',
        'When would I start, and where?',
        'When do you need my answer?',
      ],
    },
    {
      heading: 'What you should have in writing',
      paragraphs: [
        'Ask for a written contract, even for a short job. The occupational safety and health authority recommends one for both sides, because it settles later what was agreed. The employer may refuse to make one, but then they must give you the main terms in writing. The only exception is very little work: on average three hours a week or less over four weeks.',
        'These must reach you within seven days of starting:',
      ],
      list: [
        'who the employer and the employee are',
        'the start date',
        'the end date of a fixed-term job, and the grounds for it',
        'the trial period, if there is one',
        'the place of work',
        'your main tasks',
        'how your pay is worked out, and how often it’s paid',
        'working hours',
      ],
      paragraphsAfter: [
        'The rest may take up to a month: annual holiday, the notice period, which collective agreement applies, any right to training, and where the employer has its pension and accident insurance. A good contract has all of it on the same two pages.',
      ],
    },
    {
      heading: 'Find the collective agreement first',
      paragraphs: [
        'Finland has no minimum wage law. The lowest pay comes from the collective agreement for the field, if there is one. Some agreements are universally binding, which means that every employer in the field must follow them, also those that belong to no employers’ organisation. Retail is one example.',
        'So the first question isn’t "is this a good wage?" but "which agreement does this job come under, and which pay group am I in?" Ask the employer both. Then look the agreement up. The universally binding ones are free to read on Finlex, in Finnish and Swedish, and a union in the field can tell you what the table means in your case.',
        'If no agreement applies, your pay is only what your own contract says. Check it twice.',
      ],
    },
    {
      heading: 'The trial period',
      paragraphs: [
        'During a trial period either side can end the job without notice. It’s there for you too: if the work isn’t what you were told, you can leave.',
      ],
      list: [
        'It must be agreed. If the contract says nothing about it, ask, because the employer has to tell you if the collective agreement brings one.',
        'The longest it can be is six months.',
        'In a fixed-term job it can be at most half of the contract. A four-month job can have a two-month trial.',
        'If you’re off sick or on family leave, the employer may extend it by a month for every 30 days you were away. They have to tell you before the original period ends.',
      ],
      paragraphsAfter: [
        'The employer can’t end the job for a discriminatory or otherwise improper reason, even on trial. A short ordinary illness isn’t an acceptable reason.',
      ],
    },
    {
      heading: 'Permanent or fixed-term: what changed in June 2026',
      paragraphs: [
        'A contract is permanent unless there’s a reason to make it fixed-term, such as covering for someone or a project that ends. Since 1 June 2026 there’s an exception. The first contract between you and an employer can be fixed-term without any reason, for up to one year. The same goes if you last worked for them more than five years ago.',
        'Advice written before that summer often says that a reason is always needed. It no longer is, so read this part of your contract closely.',
      ],
      list: [
        'The contract must say which it is: the reason, or that it was made without one.',
        'Before a contract without a reason ends, the employer must explain whether you can stay on. Ask for the answer in writing, and they have a month to give it.',
        'Once it has lasted six months, either side can end it by giving notice.',
        'Any other fixed-term contract normally runs to its end date. You can resign early only if the contract says so or the employer agrees.',
      ],
      paragraphsAfter: [
        'That last point surprises people. If you might want to leave a one-year substitute job after five months, ask for a line that lets both sides give notice.',
      ],
    },
    {
      heading: 'Hours that vary',
      paragraphs: [
        'Some contracts give a range, such as 0–30 hours a week. Zero means that the employer doesn’t have to offer you any work. Before you agree, ask how many hours people in the same job got last month.',
        'The employer has to tell you in what situations and how much they need extra work, and on which days and at what times you can be given shifts without asking you each time. They also have to check at least once a year whether the minimum hours match the work you’ve really done, and offer more if they don’t.',
      ],
    },
    {
      heading: 'Notice periods',
      paragraphs: [
        'If neither the contract nor the collective agreement says anything else, the law sets these.',
      ],
      list: [
        'When you resign: 14 days if you’ve worked there for up to five years, and one month after that.',
        'When the employer gives notice: 14 days in the first year, one month up to four years, two months up to eight, four months up to twelve, and six months after that.',
      ],
      paragraphsAfter: [
        'You can agree on something else, but not on more than six months, and your notice can’t be longer than the employer’s. Look at this line with your next job in mind. Three months is a long time for a new employer to wait.',
      ],
    },
    {
      heading: 'A clause about working for competitors',
      paragraphs: [
        'A non-compete clause limits where you can work after you leave. It needs an especially weighty reason, such as trade secrets, so in most ordinary jobs there’s no ground for one.',
        'If it’s in your contract, the employer must also pay for it: 40% of your pay for a limit of up to six months, and 60% if it’s longer. A year is the most. For someone who earns 3,000 euros a month, six months means 1,200 euros each month. Ask why the clause is there. Often it came with the template and can be taken out. Different rules apply to people in top management.',
      ],
    },
    {
      heading: 'Asking for a change',
      paragraphs: [
        'You can ask before you sign, and it rarely costs you the job if you’re polite and ask for one or two things, not eight. Give a reason and a figure.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Is there any flexibility on the salary?"',
        strongLabel: 'Strong',
        strong: '"Thank you for the contract. I’d like to start on 1 March. One question about the pay: the offer is 2,700, and with five years in the same work I had 2,900 in mind. Could we meet there? Everything else looks good to me."',
      },
      paragraphsAfter: [
        'If the pay is fixed, ask about something else: the start date, one remote day, the summer holiday you’ve already booked, or a pay review after the trial period. Get the answer into the contract or at least into an email. A promise made in the hallway is hard to prove a year later.',
      ],
    },
    {
      heading: 'Don’t resign too early',
      paragraphs: [
        'Sign the new contract first and resign after that. Count your notice period before you promise a start date. If you’re waiting for another answer, tell the second employer that you have an offer and when you must reply. Many will hurry up.',
        'And if you change your mind before signing, say so the same day. The person who offered you the job may still be able to call the next one on the list.',
      ],
    },
    {
      heading: 'If the papers never come',
      paragraphs: [
        'Ask once by email, so that you have a date. If you still get nothing, contact the occupational safety and health department of the Finnish Supervisory Agency. They advise employees and supervise that employers give this information. For a dispute about pay, turn to your union or to a legal aid office.',
        'This page describes the general rules. A collective agreement can say something else on many points, and your own situation may have details that matter. When a lot is at stake, have someone who knows the field read the contract.',
      ],
      linkParagraph: {
        before: 'Not that far yet? What the employer must tell you about pay before the offer is in ',
        linkText: 'Job Interview in Finland',
        linkTo: ROUTES.jobInterview,
        view: 'jobInterview',
        after: '.',
      },
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Employment contract', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/employment-contract', lang: 'en' },
      { title: 'Duration of employment contract', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/employment-contract/duration-of-employment-contract', lang: 'en' },
      { title: 'Trial period', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/employment-contract/trial-period', lang: 'en' },
      { title: 'Periods of notice', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/termination/terminating-the-employment-contract/periods-of-notice', lang: 'en' },
      { title: 'Non-compete agreement', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/employment-contract/competing-activities-and-non-compete-agreement', lang: 'en' },
      { title: 'Pay', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/pay', lang: 'en' },
      { title: 'Employment Contracts Act 55/2001', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/2001/55', lang: 'fi' },
      { title: 'Agreements with the employee', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/guides/recruiting-an-employee/find-a-suitable-employee/make-the-necessary-contracts-with-the-employee', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
    { to: ROUTES.references, view: 'references', text: 'References on a CV' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.summerJob, view: 'summerJob', text: 'Summer Job Application and CV' },
  ],
}
