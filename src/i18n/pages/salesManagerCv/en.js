// The sales manager CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

const BUSINESS_SEARCH = fieldSearch('business')

export default {
  kicker: 'Examples',
  title: 'Sales Manager CV Examples',
  intro:
    'Everyone in sales puts numbers on their CV, so numbers alone don’t set you apart. What does is context: what the target was, what you sold, and how much of the result came from your team.',
  sections: [
    {
      heading: 'A number means nothing without its context',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Consistently exceeded sales targets and drove revenue growth."',
        strongLabel: 'Strong',
        strong: '"Beat the quarterly target in 16 of the last 20 quarters, averaging 112% of quota, with a team of 12 selling software to mid-size companies in the Nordics."',
      },
      paragraphsAfter: [
        'A sales director reads "exceeded targets" on every CV. The second line can be questioned, which is why it’s believable: how often, by how much, with how many people, selling what to whom.',
        'For growth, always give the start, the end and the time. "Grew recurring revenue from €4.2 million to €9.8 million in five years" can be judged. "Doubled revenue" can’t.',
      ],
    },
    {
      heading: 'A summary that says what you sell and to whom',
      paragraphs: [
        'Selling a €500 subscription over the phone and selling a €1 million system over nine months are different jobs. Your summary should make clear which one you know:',
        '"B2B sales manager with 12 years in recurring-revenue sales. I lead a team of 12 across the Nordics and have built a partner channel from nothing. Used to forecasting to the board."',
      ],
    },
    {
      heading: 'Separate your own sales from the team’s',
      paragraphs: [
        'Mixing the two is the most common reason a good sales CV raises doubts. An interviewer will ask, so answer on paper.',
      ],
      list: [
        'Own sales: "Closed a €1.1 million contract, the largest in the company’s history."',
        'Team result: "Led a team of eight that sold €6 million a year; I carried no quota of my own."',
        'Both: "Managed five account managers and kept my own portfolio of ten key accounts."',
        'What you built: "Started a partner channel that now brings in 25% of new business."',
      ],
    },
    {
      heading: 'Four details that describe a sales job',
      list: [
        'The size of a typical deal.',
        'The length of the sales cycle: days, months or a tender process.',
        'The buyer: a shop owner, a head of IT, a purchasing department.',
        'New customers or existing ones, and roughly in what proportion.',
      ],
      paragraphsAfter: [
        'One sentence under each job can hold all four. It lets the reader compare your work with theirs without knowing your employer.',
      ],
    },
    {
      heading: 'When the figures are confidential',
      paragraphs: [
        'Your employer’s sales figures and customer names may be covered by your contract, and a CV travels. If a figure isn’t public, use a proportion, a ranking or a range: "grew my region by about a third in two years", "first of nine sales teams in 2025", "contracts between €100,000 and €500,000".',
        'Describe customers by type: "two of the largest grocery chains in Finland". An employer who sees you give away a former company’s customer list will wonder what you’d do with theirs.',
      ],
    },
    {
      heading: 'A year when you missed the target',
      paragraphs: [
        'You don’t have to list every bad quarter. But don’t write "always exceeded targets" if it isn’t so, because a reference call can undo it in a minute.',
        'If the weak period is visible, such as a short stay or a market that collapsed, one factual line is enough: "Joined as the main product was being withdrawn; moved 40 of 55 customers to its replacement." It shows what you do when things go wrong, and that’s useful to know about a manager.',
      ],
    },
    {
      heading: 'From seller to manager',
      paragraphs: [
        'If you’re applying for your first management job, your sales record gets you to the interview and your leadership evidence gets you the job. Look for work you already did without the title: training new sellers, running the weekly pipeline meeting, standing in for the manager, choosing the CRM.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Natural leader who motivates others by example."',
        strongLabel: 'Strong',
        strong: '"Trained four new sellers, all of whom reached their targets within six months, and ran the team’s pipeline meeting during my manager’s parental leave."',
      },
    },
    {
      heading: 'What to say about leading people',
      paragraphs: [
        'Managers are also judged on the people who stay, grow and leave. Say how many you hired, who was promoted, or how you turned around a team that was missing its targets. Mention what you changed: a coaching routine, clearer territories, a bonus model.',
        'Keep to what you decided. If the bonus model came from head office, say you introduced it, not that you designed it.',
      ],
    },
    {
      heading: 'Skills worth listing',
      paragraphs: [
        'Name the CRM you know and what you used it for. "Salesforce: pipeline reports and forecasting for a team of 12" beats a bare product name. Add your negotiation languages, tender experience and the industries you know.',
        'Leave out "results-oriented", "hungry" and "people person". The rest of the CV should show it.',
      ],
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'Percentages with no starting point. 200% growth from one customer is three customers.',
        'Taking the credit for a whole company’s growth.',
        'Using internal product names and abbreviations nobody outside the company knows.',
        'Writing the CV like a sales pitch. The reader does this for a living and will notice.',
      ],
      linkParagraph: {
        before: 'For more on turning duties into results, see ',
        linkText: 'How to Write a CV',
        linkTo: ROUTES.howToWrite,
        view: 'howToWrite',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'A full sales manager CV',
    intro: 'The same fictional sales manager in two templates. Open one to read the whole CV, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  seeAlso: [
    { to: ROUTES.freeTemplates, view: 'freeTemplates', search: BUSINESS_SEARCH, text: 'Business CV Templates' },
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV Skills Examples' },
    { to: ROUTES.accountantCv, view: 'accountantCv', text: 'Accountant CV Examples' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
    { to: ROUTES.customerServiceCv, view: 'customerServiceCv', text: 'Customer Service CV Examples' },
  ],
}
