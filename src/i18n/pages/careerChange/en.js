// The career change CV guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'How to Write a Career Change CV',
  intro:
    'When you change fields, your CV describes a job you no longer want. The reader has two questions: what of this is useful here, and do you know what you’re getting into? This guide shows how to answer both without hiding your past, with one shop supervisor’s move into logistics as the example.',
  sections: [
    {
      heading: 'Read ten advertisements before you write a word',
      paragraphs: [
        'Collect about ten advertisements for the job you want and underline what they repeat. You’ll end up with a short list of tasks, tools and permits. That list decides what goes on the CV and what you leave out.',
        'Then mark each item: done it, done something similar, or never done it. The middle group is where a career changer’s CV is won, because the reader won’t spot the similarity unless you point it out.',
      ],
    },
    {
      heading: 'Check whether the job needs a qualification',
      paragraphs: [
        'EURES, the European job network, puts this first: find out whether the new work requires a specific qualification. In Finland, nurses and teachers, for example, work in fields where the requirements are set by law, and no CV can get round that.',
        'Other jobs need a card or a licence that takes days, not years. If the advertisements keep asking for one, getting it before you apply also shows that you’re serious.',
      ],
    },
    {
      heading: 'Say where you’re going in the summary',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Experienced shop supervisor looking for new challenges in a different field."',
        strongLabel: 'Strong',
        strong: '"Shop supervisor moving into logistics. Nine years of ordering stock, planning shifts for 14 people and running stocktakes. Completing a course in warehouse systems in May 2027."',
      },
      paragraphsAfter: [
        'The strong version names the new field, picks the parts of the old job that belong to it, and shows that the change has already begun. "New challenges" only tells the reader that you want to leave.',
      ],
    },
    {
      heading: 'Translate the work, not just the title',
      paragraphs: [
        'Keep your real job titles, since they can be checked. Change the words underneath. The same work in the language of the new field:',
      ],
      list: [
        '"Ordered goods for the shop" → "Managed replenishment for 6,000 products and kept waste under 2%."',
        '"Made the rotas" → "Planned staffing for 14 people around delivery days and peak hours."',
        '"Dealt with late deliveries" → "Agreed on replacement deliveries with three carriers."',
        '"Did the stocktake" → "Ran two stocktakes a year and traced the differences."',
      ],
      paragraphsAfter: [
        'Use a term only if you could explain it in an interview. If "replenishment" isn’t a word you’d say aloud, "kept the shelves stocked" is better.',
      ],
    },
    {
      heading: 'More examples from other fields',
      list: [
        'Teacher to training specialist: "Planned and taught 20 lessons a week and adapted the material for beginners and advanced learners."',
        'Nurse to medical device sales: "Used infusion pumps daily for six years and trained new colleagues to use them."',
        'Chef to purchasing: "Compared suppliers every month and negotiated prices for fish and vegetables."',
        'Journalist to communications: "Wrote to deadline every day and turned technical reports into plain language."',
      ],
      paragraphsAfter: [
        'Each one describes something the old job really included. None of them claims experience in the new field.',
      ],
    },
    {
      heading: 'Change the order, but keep the timeline',
      paragraphs: [
        'A CV built only around skills, with no dates, makes a reader wonder what’s missing. Keep your work history in order, latest first, and move other things above it: the summary, your key skills, and any study or project in the new field.',
        'Under each old job, start with the point closest to the new work, even if it was a small part of your week. Older jobs that add nothing can shrink to one line with a title and years.',
      ],
      linkParagraph: {
        before: 'In the ',
        linkText: 'CV builder',
        linkTo: ROUTES.builder,
        view: 'builder',
        after: ' you can drag the sections into a new order in the Classic view, so education or projects can come before work experience.',
      },
    },
    {
      heading: 'Studies you haven’t finished yet',
      paragraphs: [
        'Unfinished studies are worth more on this CV than a degree from fifteen years ago. Put them at the top of the education section with the expected date: "Vocational qualification in logistics, in progress, expected December 2027."',
        'Say what you can already do as a result: "Completed so far: warehouse operations and forklift licence." Two or three finished courses that fit the job are enough. A list of twelve online certificates looks like searching.',
      ],
    },
    {
      heading: 'Your old skills can shorten your studies',
      paragraphs: [
        'In Finnish vocational education the school has to find out what you already know and recognise it when it matches the qualification. The Finnish National Agency for Education says earlier learning can be shown with degree certificates, certificates of employment and interviews, for example. Recognised learning means less to study.',
        'Collect your certificates before the first meeting with the school. If you’re unemployed or about to be, talk to your local employment authority before you start any studies, preferably weeks ahead. Whether you can study on unemployment benefit depends on your situation.',
      ],
      linkParagraph: {
        before: 'Is a certificate missing? You can ask for one up to ten years later: see ',
        linkText: 'References and Certificates of Employment',
        linkTo: ROUTES.references,
        view: 'references',
        after: '.',
      },
    },
    {
      heading: 'Try the new field in a small way',
      paragraphs: [
        'EURES suggests testing a new field before you commit to it: freelance work, volunteering, or following someone through their working day. On the CV this answers the second question, whether you know what the work is like.',
        'A single line is enough: "Two weekends a month in a charity’s warehouse since autumn 2026: receiving donations and packing orders."',
      ],
    },
    {
      heading: 'Give the reason in the application',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"I am tired of retail and feel it is time for something new."',
        strongLabel: 'Strong',
        strong: '"The part of my work I’ve liked most is getting the right goods to the right place on time. Last year I moved our deliveries to earlier mornings, and empty shelves became rare. I want to do that full time."',
      },
      paragraphsAfter: [
        'Explain what draws you to the new work and leave out what was wrong with the old. EURES also advises saying openly that you haven’t done this job before, and then showing what you bring to it.',
      ],
    },
    {
      heading: 'Mistakes that cost career changers interviews',
      list: [
        'Sending the old CV with a new first line.',
        'Calling yourself a "logistics specialist" before you’ve worked as one.',
        'Listing every task from fifteen years, so the useful ones get lost.',
        'Apologising for your background. Someone who knows customers, shifts and pressure is useful in many places.',
        'Applying only for senior posts. The first job in a new field is often a step sideways or down, so decide beforehand what you can accept.',
      ],
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Time for a change? How to change careers with no experience (2023)', publisher: 'EURES', url: 'https://eures.europa.eu/time-change-how-change-careers-no-experience-2023-11-16_en', lang: 'en' },
      { title: 'Things to consider when making a career change (2024)', publisher: 'EURES', url: 'https://eures.europa.eu/things-consider-when-making-career-change-2024-09-18_en', lang: 'en' },
      { title: 'Identifying and recognising prior learning', publisher: 'Finnish National Agency for Education', url: 'https://www.oph.fi/fi/koulutus-ja-tutkinnot/osaamisen-tunnistaminen-ja-tunnustaminen', lang: 'fi' },
      { title: 'Find out study opportunities if you cannot find a job', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/guides/unemployment/finding-employment/find-out-study-opportunities-if-you-cannot-find-a-job', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV Skills Examples' },
    { to: ROUTES.references, view: 'references', text: 'References on a CV' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Cover Letter Examples' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.openApplication, view: 'openApplication', text: 'How to Write an Open Job Application' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Job Offer and Contract in Finland' },
  ],
}
