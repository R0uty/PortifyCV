// The accountant CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

const BUSINESS_SEARCH = fieldSearch('business')

export default {
  kicker: 'Examples',
  title: 'Accountant CV Examples',
  intro:
    'An accountant’s CV gets read by someone who checks things for a living. Say exactly which books you kept, how many and in which system, and make sure every date and figure agrees with the next one.',
  sections: [
    {
      heading: 'Say which kind of accounting you do',
      paragraphs: [
        '"Accountant" can mean 40 small clients at an accounting firm or one company’s group reporting. The work is different, and the person hiring wants to know which one you’re used to. Put it in the summary.',
      ],
      list: [
        'At an accounting firm: the number of clients, their size and industries, and which tasks you handle from start to finish.',
        'In a company’s finance team: turnover, the number of legal entities, and your part of the process, such as payables, fixed assets or group reporting.',
        'In payroll: employees per month, the number of employers, and the collective agreements you know.',
        'In financial control: who reads your reports, how often, and what they decide with them.',
      ],
    },
    {
      heading: 'A summary with the scope in it',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Detail-oriented accountant with strong numerical skills and a positive attitude."',
        strongLabel: 'Strong',
        strong: '"Accountant with 12 years at accounting firms. I look after 45 small and mid-size clients from daily bookkeeping to the financial statements, mostly in Procountor and Netvisor."',
      },
      paragraphsAfter: [
        'Nobody applies for this job claiming to be careless. The second version shows how much you can carry and which systems you can open on your first morning.',
      ],
    },
    {
      heading: 'Bullets for work that repeats every month',
      paragraphs: [
        'Bookkeeping is hard to describe because a good month looks like the one before it. Three things usually give you something to write: how much, how fast, and what you changed.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Responsible for bookkeeping, VAT and month-end closing."',
        strongLabel: 'Strong',
        strong: '"Cut the monthly close from 10 days to 5 by automating reconciliations for 45 clients."',
      },
      paragraphsAfter: [
        'If you haven’t shortened anything, volume and responsibility still work: "Prepared the financial statements for 18 limited companies a year." "Ran monthly payroll for 220 employees at eight companies." "Took over the books of a client whose accounts were four months behind, and had them up to date by the next VAT return."',
      ],
    },
    {
      heading: 'Be careful with "error-free"',
      paragraphs: [
        'A claim of zero errors over ten years makes an experienced reader suspicious, because corrections are part of the job. Say something that can be checked instead: returns filed on time, an audit completed without remarks, or a control you added after finding a mistake.',
        '"Found that a supplier was being paid twice and added a duplicate check to the payment run" is a stronger line than "100% accuracy". It shows what you do when the numbers are wrong.',
      ],
    },
    {
      heading: 'Systems: name them and say what you did there',
      paragraphs: [
        'Accounting software is often the first thing a recruiter searches for, so write product names in full. Then add your level of use, because posting invoices in a system and setting it up for a new client are different skills.',
      ],
      list: [
        'Accounting and payroll: "Procountor: bookkeeping, payroll and setting up new clients".',
        'ERP: name the product and the module you worked in, not only "SAP".',
        'Excel: say what you build, such as reconciliations with Power Query or a cash flow forecast.',
        'Automation: the rule, robot or integration you set up, and what stopped being done by hand.',
      ],
    },
    {
      heading: 'How to write the KLT qualification',
      paragraphs: [
        'KLT is a Finnish professional qualification awarded by the foundation Tili-instituuttisäätiö. Candidates need a degree and at least three years of varied experience before they can take the exam. If you hold it, put it after your title or in the first lines of your CV, with the year.',
        'It has to be kept up. Holders report their work and training to the foundation every three years, and the qualification can be withdrawn if they don’t. If yours has lapsed, leave it out of your title and say so honestly in the certificates: "KLT exam passed in 2014, qualification not maintained".',
        'Readers outside Finland won’t know the letters. In English the holder is called a KLT-accountant, and a short explanation helps: "KLT-accountant (Finnish professional qualification in accounting, taxation and business law)".',
        'Preparing for the exam is worth a line too, as long as it can’t be mistaken for the finished thing: "Taking the KLT exam in October 2027".',
      ],
    },
    {
      heading: 'Accountant and auditor are different jobs',
      paragraphs: [
        'If you have worked in auditing, keep it apart from bookkeeping on your CV. In Finland the basic examination for auditors is the HT examination, and KHT and JHT are specialisations that come after it. The examinations are arranged by the Finnish Patent and Registration Office (PRH).',
        'Someone who assisted in audits without the examination can write "audit assistant" or "audit associate" and describe the clients. Don’t shorten it to "auditor".',
      ],
    },
    {
      heading: 'Clients and confidentiality',
      paragraphs: [
        'You know what your clients earn and owe, and the reader will notice how you treat that. Describe clients by type and size: "restaurants, construction companies and two housing associations, turnover from €100,000 to €8 million".',
        'Leave out client names, and anything that lets a local reader guess them. "The town’s only shipyard" is a name.',
      ],
    },
    {
      heading: 'If your accounting experience is from another country',
      paragraphs: [
        'Say which country’s rules you know, because tax and payroll knowledge doesn’t travel as easily as double-entry bookkeeping does. "Eight years of bookkeeping under Polish law; IFRS reporting for a Nordic group since 2023" lets an employer judge how much there is to learn.',
        'Experience of IFRS, group reporting or an international ERP is the part to put first. Add your language skills, and be exact about them: reading a tax guideline in Finnish and advising a client by phone in Finnish are different levels.',
      ],
    },
    {
      heading: 'Your first accounting job',
      paragraphs: [
        'Students and career changers can show the same things on a smaller scale. Keeping the books of a student association, a housing company or a family business is real bookkeeping: give the number of entries or the size of the budget, and say who checked your work.',
        'List the accounting and tax courses by name, and the software you used in them. A summer in accounts payable where you handled 150 invoices a week deserves more space than a long paragraph about your interest in numbers.',
      ],
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'Figures that disagree: 45 clients in the summary and 60 in the bullets. This reader will notice.',
        'Writing "taxation" when you mean VAT returns. Say which taxes and for whom.',
        'Using FAS, IFRS and ESEF without having worked with them. They’re easy to ask about.',
        'A decorated layout with the figures in graphics. Plain text is easier to check.',
      ],
      linkParagraph: {
        before: 'To see how software reads your CV before a person does, go to the ',
        linkText: 'ATS-Friendly CV Guide',
        linkTo: ROUTES.atsGuide,
        view: 'atsGuide',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'A full accountant CV',
    intro: 'A fictional accountant at an accounting firm, in our plainest business layout. Open it to read the whole CV, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'KLT in English', publisher: 'Taloushallintoliitto', url: 'https://taloushallintoliitto.fi/tietopankki/klt-opas/klt-in-english/', lang: 'en' },
      { title: 'Entry requirements for the KLT exam', publisher: 'Taloushallintoliitto', url: 'https://taloushallintoliitto.fi/tietopankki/klt-opas/tutkinnon-hakuvaatimukset/', lang: 'fi' },
      { title: 'Keeping the KLT qualification valid', publisher: 'Taloushallintoliitto', url: 'https://taloushallintoliitto.fi/tietopankki/klt-opas/patevyyden-yllapitaminen/', lang: 'fi' },
      { title: 'Auditor examinations', publisher: 'Finnish Patent and Registration Office', url: 'https://prh.fi/en/auditoroversight/examinations.html', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.freeTemplates, view: 'freeTemplates', search: BUSINESS_SEARCH, text: 'Business CV Templates' },
    { to: ROUTES.projectManagerCv, view: 'projectManagerCv', text: 'Project Manager CV Examples' },
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV Skills Examples' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
  ],
}
