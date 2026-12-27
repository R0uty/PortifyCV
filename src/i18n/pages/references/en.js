// The references and certificates of employment guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'References on a CV and Certificates of Employment',
  intro:
    'Near the end of hiring, an employer often wants to hear from someone who has worked with you. In Finland you decide who they call, and you also have a legal right to a written certificate from every job. Here is how to choose your referees, how to ask them, and how to get the certificate worded the way you need.',
  sections: [
    {
      heading: 'Referee, reference letter, certificate: three different things',
      list: [
        'A referee is a person who has agreed to talk about your work, usually by phone.',
        'A reference letter is a recommendation somebody writes because they want to. Nobody has to give you one.',
        'A certificate of employment (työtodistus) is a document your employer must give you if you ask. It states how long you worked and what you did.',
      ],
      paragraphsAfter: [
        'Finnish employers are used to the first and the third. A reference letter is a bonus, and it’s more common when you come from abroad.',
      ],
    },
    {
      heading: 'Who to ask',
      paragraphs: [
        'The best referee has seen you work recently and can describe a situation. A direct manager is the usual choice. A famous name who barely remembers you is a poor one.',
      ],
      list: [
        'Your current manager doesn’t know you’re looking: ask a former manager, or a colleague who has already left.',
        'You worked for clients: ask the client’s contact person.',
        'You led people: one of your team members can tell what you’re like as a manager.',
        'It’s your first job: a teacher, a coach or the person who supervised your work placement.',
        'You worked abroad: a foreign manager is fine. Say which language they speak and give an email address too.',
      ],
      paragraphsAfter: [
        'Avoid relatives and friends. Even an honest answer from them carries no weight.',
      ],
    },
    {
      heading: 'Ask first, and make it easy to say no',
      paragraphs: [
        'Ask before every round of applications, even if the person agreed last year. A message like this is enough:',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Hi! I put you down as my reference, hope that’s OK. Someone may call you."',
        strongLabel: 'Strong',
        strong: '"Hi Anna! I’m applying for a warehouse supervisor’s job at Example Oy. Could you be my referee? They’d probably ask about the autumn we moved the stock to Vantaa. If it doesn’t suit you, that’s completely fine."',
      },
      paragraphsAfter: [
        'The second message tells Anna what the job is and what to think back to. It also lets her decline. A hesitant referee does more harm than having one fewer.',
        'When the employer is about to call, let your referee know. Send them the advertisement and your CV, and tell them afterwards how it went.',
      ],
    },
    {
      heading: 'An employer needs your consent before calling',
      paragraphs: [
        'According to the Data Protection Ombudsman, an employer who wants to ask a former employer how you did your job must first get your consent. The information must also be necessary for the job, and something the employer can’t get from you.',
        'So naming two people isn’t permission to call everyone you’ve worked for. If your current employer mustn’t hear about your application, say so: "Please contact my referees only after the interview, and don’t contact my present employer." It’s an ordinary request, and nobody will find it strange.',
      ],
    },
    {
      heading: 'Where to put the names',
      paragraphs: [
        'You have two good options. Naming one or two people saves the employer a message. "References on request" keeps your referees’ phone numbers out of files that get passed around, and it lets you warn them in time.',
      ],
      list: [
        'Named: "Anna Virtanen, warehouse manager, Example Oy (my manager 2021–2025). Contact details on request."',
        'In an application form: fill in the fields if they’re compulsory, but only with people who have agreed.',
        'On a public profile or a CV you share by link: leave names and numbers out.',
      ],
      paragraphsAfter: [
        'PortifyCV has no separate section for referees. One line at the end of the summary, or a sentence in the application, does the job.',
      ],
    },
    {
      heading: 'What they will be asked',
      paragraphs: [
        'Job Market Finland lists "If we called your referee, what would they tell us about you?" among common interview questions. Ask your referee the same thing beforehand. You’ll hear which of your strengths other people notice, and you’ll have an honest answer ready.',
        'Expect the call to cover what you did, how you worked with others, what you found difficult and whether they’d hire you again. If something went wrong in that job, agree on how you’ll both describe it. The two versions don’t have to use the same words, but they must both be true.',
      ],
    },
    {
      heading: 'Your right to a certificate of employment',
      list: [
        'You have to ask for it. The employer doesn’t need to offer one.',
        'The short version states how long the job lasted and what your duties were.',
        'The longer version adds the reason the job ended, an assessment of your skills and conduct, or both. You choose which, and the employer can’t add them without your request.',
        'You can ask for up to ten years after the job ended. A certificate with an assessment has to be requested within five years.',
        'It mustn’t mention things like sick leave or family leave.',
      ],
      paragraphsAfter: [
        'Failing to give a certificate is a punishable offence. If your request leads nowhere, the occupational safety and health authority can step in. Ask by email, so that you can show when you asked.',
      ],
    },
    {
      heading: 'Should you ask for the assessment?',
      paragraphs: [
        'Ask for it if you left on good terms. Think first if you didn’t. If you ask for an assessment and don’t like it, you have no right to a new certificate without it. Factual mistakes are another matter: those the employer must correct.',
        'A safe order is to ask for the short version first. You can request the longer one later, as long as you do it within the five years.',
      ],
    },
    {
      heading: 'Check that the duties match what you did',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Duties: warehouse work."',
        strongLabel: 'Strong',
        strong: '"Duties: receiving goods, forklift driving and stocktaking. From 3/2023 also shift planning for eight employees and training new staff."',
      },
      paragraphsAfter: [
        'If your work grew well beyond your contract, those duties belong in the certificate too. Offer to send a draft list. A busy manager is usually grateful, and you get wording that supports your CV.',
      ],
    },
    {
      heading: 'While you’re still in the job',
      paragraphs: [
        'You can ask for an interim certificate (väliaikainen työtodistus) without leaving. The Employment Contracts Act doesn’t mention it, but the occupational safety and health authority describes it as established practice. A good moment is when your manager changes, because the new one didn’t see your work.',
        'Keep every certificate as a PDF in one place. You’ll need them for more than job applications: they can also count when your experience-based pay is worked out, or when a school recognises what you already know.',
      ],
      linkParagraph: {
        before: 'If you’re going to study for a new field, ',
        linkText: 'Career Change CV',
        linkTo: ROUTES.careerChange,
        view: 'careerChange',
        after: ' explains how old certificates can shorten the way.',
      },
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Certificate of employment', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/certificate-of-employment', lang: 'en' },
      { title: 'Certificate of employment', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/citizen/work-unemployment-and-finances/rules-of-working-life/guide/termination-of-employment/certificate-of-employment', lang: 'en' },
      { title: 'Frequently asked questions: working life', publisher: 'Data Protection Ombudsman', url: 'https://tietosuoja.fi/en/faq-working-life', lang: 'en' },
      { title: 'Tips for finding a job', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/en/personal-customers/information-about-working-life/search-for-work/tips-for-finding-a-job', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Finnish CV Examples' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Career Change CV' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'How to Write a CV' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
  ],
}
