// The employment gaps guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'How to Explain Employment Gaps on a CV',
  intro:
    'Most working lives have a gap somewhere. What bothers a reader is rarely the gap itself but having to guess about it. One calm line usually settles the matter. Here is when to write it, what to say, and what you never have to tell.',
  sections: [
    {
      heading: 'Which gaps need a line at all',
      list: [
        'Up to about three months: no. Changing jobs takes time and everyone knows it.',
        'Three to six months: only if it’s recent or there are several.',
        'Over six months in the last few years: yes, one line.',
        'Anything more than ten years ago: no. Nobody is asking.',
      ],
      paragraphsAfter: [
        'These are rules of thumb, not official limits. The more recent the gap, the more it helps to explain it.',
      ],
    },
    {
      heading: 'Put it in the timeline',
      paragraphs: [
        'Add the gap as a short entry among your jobs, with dates in the same format. The reader follows the years downwards, and the answer is there at the moment the question comes up.',
        'Keep it to one or two lines. A long explanation makes the gap look like a bigger thing than your work.',
      ],
    },
    {
      heading: 'Wording you can use',
      list: [
        'Parental leave: "Parental leave, 3/2023–8/2024."',
        'Studies: "Full-time studies in accounting, 9/2022–5/2023."',
        'Unemployment: "Looking for work, 1/2025–6/2025. Completed a course in payroll and worked as a volunteer bookkeeper for a sports club."',
        'Caring for a relative: "Family care leave, 2023. The situation has ended and I’m available full time."',
        'Illness: "Career break, 2024. Fully available for work since January 2025."',
        'Moving country: "Moved to Finland and studied Finnish full time, 8/2024–6/2025 (YKI level 3)."',
        'Travel or time off: "Planned career break, 2022."',
      ],
      paragraphsAfter: [
        'Each one names the period and stops. None of them apologises.',
      ],
    },
    {
      heading: 'The same gap, two ways',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Unfortunately I was made redundant and couldn’t find a job for eight months despite many applications."',
        strongLabel: 'Strong',
        strong: '"Position ended when the Tampere office closed, 10/2024. Looking for work until 6/2025; completed a certificate in project management."',
      },
      paragraphsAfter: [
        'Both are true. The second gives the cause as a fact about the company, and it ends with something you did. A layoff that closed a whole office says nothing about your work.',
      ],
    },
    {
      heading: 'If you did nothing "useful"',
      paragraphs: [
        'You don’t have to turn a hard year into a success story. "Career break" is a complete explanation. Inventing a freelance business to cover it isn’t, because the next question will be about your clients.',
        'Look once more, though. A course, a first-aid certificate, a relative’s renovation, a position in a housing company’s board: small things count if they’re true and fit the job.',
      ],
    },
    {
      heading: 'Many short jobs and gaps between them',
      paragraphs: [
        'With fixed-term, seasonal or agency work, the gaps come with the work. Group the jobs under one entry: "Fixed-term posts in logistics, 2021–2024", with the employers and tasks beneath it. The period then reads as one stretch of work, which it was.',
        'Add "(fixed-term)" after the title when a job was short because the contract was. Otherwise a reader may think you left.',
      ],
    },
    {
      heading: 'What an employer in Finland may ask',
      paragraphs: [
        'The Act on the Protection of Privacy in Working Life applies to job applicants where appropriate. An employer may only process personal data that is directly necessary for the employment, and your consent doesn’t change that. Information should come first of all from you. Collecting it elsewhere normally needs your consent, and you must be told about it before it’s used in a decision.',
        'Job Market Finland says you don’t need to answer interview questions about your health, family relationships or family plans. There are rare exceptions where the matter has a real effect on the job itself.',
        'So "I had a career break for personal reasons, and it’s over" is an acceptable answer. You decide whether to say more. This is general information, not legal advice; a trade union or the occupational safety authority can help with a specific case.',
      ],
    },
    {
      heading: 'In the interview',
      paragraphs: [
        'Prepare two sentences: what the period was, and why you’re ready now. Then turn to the job.',
        '"I was at home with my children for a year and a half. They started day care in August, and I’ve been looking for exactly this kind of role since." Say it aloud a few times beforehand, so that it comes out as calmly as the rest.',
      ],
    },
    {
      heading: 'Don’t hide it',
      paragraphs: [
        'The common tricks tend to backfire. Stretching a job by four months can be found out with one call to a former employer. Changing to years only around the gap, while every other job has months, draws attention to it.',
        'Years only is fine if you use it for every job. It’s an honest way to keep the page calm, as long as you give the months when someone asks.',
      ],
    },
    {
      heading: 'When to use the application letter instead',
      paragraphs: [
        'If the gap is recent and long, or you’re changing fields after it, one sentence in the letter gives you more room than the CV. Put it in the middle and not at the start, and follow it with what you offer now.',
      ],
      linkParagraph: {
        before: 'See ',
        linkText: 'Cover Letter Examples',
        linkTo: ROUTES.coverLetterExamples,
        view: 'coverLetterExamples',
        after: ' for how the rest of the letter fits around it.',
      },
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Act on the Protection of Privacy in Working Life (759/2004), sections 2–4', publisher: 'Finlex', url: 'https://www.finlex.fi/en/legislation/translations/2004/eng/759', lang: 'en' },
      { title: 'Frequently asked questions: working life', publisher: 'Data Protection Ombudsman', url: 'https://tietosuoja.fi/en/faq-working-life', lang: 'en' },
      { title: 'Tips for finding a job', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/henkiloasiakkaat/tietoa-tyoelamasta/tyonhaku/vinkkeja-tyonhakuun', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'How to Write a CV' },
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV With No Work Experience' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Cover Letter Examples' },
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Finnish CV Examples' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Career Change CV' },
    { to: ROUTES.references, view: 'references', text: 'References on a CV' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
  ],
}
