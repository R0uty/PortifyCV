// The "CV with no work experience" guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'How to Write a CV With No Work Experience',
  intro:
    'Nobody expects a first-time applicant to have a career. They want signs that you turn up, learn and finish what you start. You have those already; this guide shows where to find them and how to write them down, with a complete example at the end.',
  sections: [
    {
      heading: 'What counts when you’ve never had a job',
      list: [
        'School or university projects, above all ones with a result you can show.',
        'Work placements, even a single week.',
        'Voluntary work, club duties, coaching, student associations.',
        'Informal paid work: babysitting, mowing lawns, helping at a market stall.',
        'Something you made or run yourself: a website, a channel, an event, repaired bikes.',
        'Regular responsibility at home, such as looking after younger siblings, if the job needs it.',
      ],
      paragraphsAfter: [
        'Write down everything first, without judging it. Then keep the three to five items closest to the job you want.',
      ],
    },
    {
      heading: 'Put your strongest section first',
      paragraphs: [
        'The usual order puts work experience at the top. If that section would be nearly empty, change the order: summary, education, projects, voluntary work and hobbies, skills, languages.',
        'Don’t leave an empty "Work experience" heading to show what’s missing. Either rename it "Experience" and include placements and voluntary work, or leave it out.',
      ],
    },
    {
      heading: 'A summary without experience',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"I have no work experience yet, but I am motivated, hard-working and a fast learner."',
        strongLabel: 'Strong',
        strong: '"Final-year upper-secondary student looking for a summer job in customer service. I have run the till at my football club’s café for two seasons and speak Finnish, English and some Swedish."',
      },
      paragraphsAfter: [
        'The first version opens with what you don’t have. The second says who you are, what you’re looking for and one thing you’ve already done. Anyone can claim to be motivated; two seasons at a till proves it.',
      ],
    },
    {
      heading: 'Turn a school project into an entry',
      paragraphs: [
        'Treat a project like a job: a name, a date, your role, what you did and how it ended.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Took part in a business course at school."',
        strongLabel: 'Strong',
        strong: '"Mini-company, business course, autumn 2025. Handled the money in a team of four. We sold 60 candle sets at the Christmas market and ended with a small profit."',
      },
      paragraphsAfter: [
        'Say which part was yours. In a group project the employer wants to know what you did, not what the group did.',
      ],
    },
    {
      heading: 'Hobbies that belong on the CV',
      paragraphs: [
        'A hobby earns its place when it shows a responsibility or a skill. "Football" says little. "Coach of a team of nine-year-olds, two evenings a week since 2024" says you’re reliable, patient and used to talking to parents.',
        'A hobby can also show stamina: ten years of piano or a black belt is proof of sticking with something. List one or two like that and skip "films, music and travelling".',
      ],
    },
    {
      heading: 'Short jobs and odd jobs',
      paragraphs: [
        'Two weeks of berry picking or one weekend of stocktaking is work experience. Include it with the month and the task. For a first employer it answers an important question: has this person been to work before?',
        'If you have several, group them: "Short jobs 2024–2026: stocktaking, leaflet delivery, event cleaning". Once you have a longer job, this line can go.',
      ],
    },
    {
      heading: 'Skills you can prove',
      paragraphs: [
        'EURES, the European job network, advises people with little experience to list skills rather than job roles, and only those relevant to the job. Add where each one comes from:',
      ],
      list: [
        '"Customer service: club café, two seasons."',
        '"Excel: kept the mini-company’s accounts."',
        '"Swedish: can handle simple customer situations."',
        '"Hygiene passport, 2025", or a driving licence, if the job needs one.',
      ],
    },
    {
      heading: 'A complete example',
      letter: true,
      paragraphs: [
        'John Doe · Tampere · 0123456789 · john.doe@example.com',
        'Summary: Final-year upper-secondary student looking for a summer job in a shop or café. Used to handling a till and serving customers in Finnish and English. Available 1 June to 9 August.',
        'Education: Upper secondary school, 2023–2026. Extra courses in business and English.',
        'Experience: Café volunteer, football club, 2024–2026. Ran the till on match days, ordered stock and trained two new volunteers. Work placement, grocery shop, one week, 2022. Shelved goods and helped customers find products.',
        'Projects: Mini-company, autumn 2025. Handled the money in a team of four; sold 60 candle sets.',
        'Skills and languages: Till, basic Excel, hygiene passport (2025). Finnish native, English good, Swedish basic.',
        'Reference: the club’s café manager, contact details on request.',
      ],
      paragraphsAfter: [
        'It fills well under a page, and that’s fine. A short CV with real content is better than a full page of padding.',
      ],
    },
    {
      heading: 'Let the letter explain the motivation',
      paragraphs: [
        'Your CV shows facts. The application letter is the place for why you want this job. Job Market Finland’s advice for people without experience is to explain there how your skills fit the work, and to emphasise your ability to learn, your motivation and your attitude.',
        'Give one reason that’s about this workplace. "I’ve been a customer since I was ten" is a better opening than "I am writing to apply".',
      ],
      linkParagraph: {
        before: 'There are openings and a full letter in ',
        linkText: 'Cover Letter Examples',
        linkTo: ROUTES.coverLetterExamples,
        view: 'coverLetterExamples',
        after: '.',
      },
    },
    {
      heading: 'What to leave out, and a last check',
      list: [
        'Apologies for being inexperienced.',
        'Made-up jobs or longer dates. In a small town they’re checked with one phone call.',
        'Your ID number, your parents’ jobs and your full list of school grades, unless the advertisement asks for grades.',
        'An email address you chose when you were twelve.',
        'Typing errors. Ask someone else to read it, because you no longer see your own.',
      ],
    },
  ],
  fullExamples: {
    heading: 'Two full CVs from the start of a career',
    intro: 'Neither person has had a full-time job. An internship, part-time or summer work and their own projects carry the CV instead. Open one to see how, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your first CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Four tips for writing a CV when you have limited experience (2021)', publisher: 'EURES', url: 'https://eures.europa.eu/four-tips-writing-cv-when-you-have-limited-experience-2021-02-26_en', lang: 'en' },
      { title: 'Tips for finding a job', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/en/personal-customers/information-about-working-life/search-for-work/tips-for-finding-a-job', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV Skills Examples' },
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'How to Write a CV' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
    { to: ROUTES.summerJob, view: 'summerJob', text: 'Summer Jobs in Finland' },
    { to: ROUTES.openApplication, view: 'openApplication', text: 'How to Write an Open Job Application' },
    { to: ROUTES.customerServiceCv, view: 'customerServiceCv', text: 'Customer Service CV Examples' },
    { to: ROUTES.warehouseCv, view: 'warehouseCv', text: 'Warehouse and Driver CV Examples' },
  ],
}
