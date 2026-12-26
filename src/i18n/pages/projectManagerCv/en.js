// The project manager CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

const LEADERSHIP_SEARCH = fieldSearch('leadership')

export default {
  kicker: 'Examples',
  title: 'Project Manager CV Examples',
  intro:
    'Every project manager "delivers on time and on budget". What a reader wants to know is which projects, how big they were, what you decided yourself, and what you did when the plan stopped working.',
  sections: [
    {
      heading: 'Give each project its basic facts',
      paragraphs: [
        'The title "project manager" covers a €20,000 website and a €20 million building. Five facts put you on the scale, and they fit in two lines:',
      ],
      list: [
        'What was built, changed or moved, in words an outsider understands.',
        'The budget, or a range if the figure isn’t public.',
        'How long it took, from when you joined to when you handed it over.',
        'The team: your own people, suppliers and sites.',
        'How it ended, compared with the original plan.',
      ],
      paragraphsAfter: [
        'For example: "New warehouse system for three distribution centres. €1.4 million, 14 months, a team of nine and two suppliers. Went live on the planned date; the last site’s training ran two weeks over."',
      ],
    },
    {
      heading: 'Replace "on time and on budget" with the numbers',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Successfully delivered several large projects on time and within budget."',
        strongLabel: 'Strong',
        strong: '"Delivered 12 commercial buildings worth €38 million in total. None went more than 5% over its original budget."',
      },
      paragraphsAfter: [
        'Compare against the original plan, not the last approved version of it. If the budget was raised halfway for a good reason, give the reason: "Budget raised from €2 million to €2.6 million when the client added a second site; finished €40,000 under the new figure."',
      ],
    },
    {
      heading: 'Say what you were in charge of',
      paragraphs: [
        'Project managers have very different amounts of power, and interviewers know it. Be clear about which of these was yours:',
      ],
      list: [
        'The money: did you own the budget, or report on it?',
        'The people: were you their manager, or did you borrow them from other teams?',
        'The suppliers: did you choose them and negotiate, or manage them once the contract was signed?',
        'The scope: could you say no to a change, or did a steering group decide?',
      ],
      paragraphsAfter: [
        'Leading people who don’t report to you is a skill of its own. "Coordinated 14 specialists from five departments, none of them my direct reports" is worth more than a vague "led a large team".',
      ],
    },
    {
      heading: 'Show the problem you caught',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Responsible for risk management and stakeholder communication."',
        strongLabel: 'Strong',
        strong: '"Cut the average delay from six weeks to nine days by holding a weekly risk review with all four site teams."',
      },
      paragraphsAfter: [
        'A project that went smoothly leaves little to write about, but there was usually a moment when it might not have. A supplier pulled out, a key person left, a test failed a month before launch. One line on what you noticed and what you did tells more than a list of methods.',
      ],
    },
    {
      heading: 'A project that was stopped or failed',
      paragraphs: [
        'Projects get cancelled, and a long career with none looks edited. If a cancelled project takes up a year of your CV, include it and stay factual: "Stopped after the pilot, when the figures showed it wouldn’t pay for itself. Prepared the recommendation to end it."',
        'Recommending an end is a result, because it saved the rest of the budget. If the project went wrong for reasons that were partly yours, keep the CV neutral and have your answer ready for the interview.',
      ],
    },
    {
      heading: 'Jobs and projects: where each goes',
      paragraphs: [
        'If you ran many projects for one employer, describe the job in two or three lines and pick the two or three projects closest to the one in the ad. Put them under the job, or in a separate Projects section if you want room for the details.',
        'Consultants and contractors can do the reverse: one entry for the consultancy, then the client projects below it. Name a client only if you’re allowed to. Otherwise write "a Nordic insurance company".',
        'Don’t tell the same project twice. If it has its own entry under Projects, the job above only needs to mention it.',
      ],
    },
    {
      heading: 'Certificates: write the level and the date',
      paragraphs: [
        'IPMA certificates come in four levels, from A, the highest, to D, which can be passed on knowledge alone. Level C requires at least three years of experience. So "IPMA certified" leaves out the interesting part. Write the level: "IPMA Level C, Certified Project Manager, 2023".',
        'They’re valid for five years and have to be renewed. Give the year, and check yours before you send the CV. An expired certificate can stay if you say it has expired.',
        'For PMP, PRINCE2 or Scrum certificates, do the same: the full name once, the issuer, the year, and the expiry date if there is one. Use the spelling from the job ad as well, since software may search for either form.',
      ],
    },
    {
      heading: 'Methods and tools',
      paragraphs: [
        '"Agile and Waterfall" on its own says you’ve heard of both. Tell the reader which one you used where, and why: "Two-week sprints for the software, a fixed schedule for the hardware deliveries."',
        'Name the tools in the ad that you really use, such as MS Project, Jira or Planner, and leave the rest out. Nobody is hired for having opened a Gantt chart.',
      ],
    },
    {
      heading: 'Moving into project management',
      paragraphs: [
        'Many people run projects for years before they get the title. If you organised an office move, introduced a new system for your team or coordinated a trade fair, you had a goal, a deadline and people to bring along. Describe it with the same five facts as above.',
        'Keep your real title and explain the work beneath it: "Quality engineer. From 2024 also project lead for the plant’s certification: 10 months, six departments, passed the first audit." Changing the title itself is risky, because a reference can contradict it.',
      ],
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'A page of duties copied from a project handbook: planning, monitoring, reporting.',
        'Adding up budgets until the total means nothing. Say how many projects it covers.',
        'Internal project names. "Project Aurora" needs three more words to mean anything.',
        '"We" all the way through. Give the team its credit once, then say what you did.',
      ],
      linkParagraph: {
        before: 'For the summary, the layout and the parts every CV shares, see ',
        linkText: 'How to Write a CV',
        linkTo: ROUTES.howToWrite,
        view: 'howToWrite',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'A full project manager CV',
    intro: 'The same fictional construction and logistics project manager in two templates, one of them built around a timeline. Open one to read the whole CV, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'IPMA individual certificates: levels A to D', publisher: 'Projektiammattilaiset ry', url: 'https://www.pry.fi/en/ipma-certification/individual-certificates/', lang: 'en' },
      { title: 'IPMA Level C: requirements', publisher: 'Projektiammattilaiset ry', url: 'https://www.pry.fi/en/ipma-certification/individual-certificates/level-c-certification/', lang: 'en' },
      { title: 'Validity and renewal of certificates', publisher: 'Projektiammattilaiset ry', url: 'https://www.pry.fi/en/ipma-certification/validity-and-renewal-of-certificates/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.freeTemplates, view: 'freeTemplates', search: LEADERSHIP_SEARCH, text: 'Leadership CV Templates' },
    { to: ROUTES.salesManagerCv, view: 'salesManagerCv', text: 'Sales Manager CV Examples' },
    { to: ROUTES.accountantCv, view: 'accountantCv', text: 'Accountant CV Examples' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
  ],
}
