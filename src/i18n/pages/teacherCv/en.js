// The teacher CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Examples',
  title: 'Teacher CV Examples',
  intro:
    'A head teacher reading your CV is filling a timetable: which subjects, which year groups, and are you qualified for them? Answer that first. Then show what kind of teacher you are.',
  sections: [
    {
      heading: 'State your qualification in one line',
      paragraphs: [
        'Teaching posts in Finland have formal requirements, and they differ by post. A class teacher needs a master’s degree in education with studies in the subjects taught in primary school. A subject teacher needs a master’s degree and studies in the subject. Both need teachers’ pedagogical studies. A special needs teacher needs a master’s degree and special needs teacher’s studies.',
        'A degree title alone doesn’t show all that. "M.Sc. in Mathematics" leaves the reader wondering about the pedagogical studies. Write it out: "Qualified subject teacher in mathematics and physics (M.Sc., teachers’ pedagogical studies completed 2010)".',
      ],
    },
    {
      heading: 'A summary with a classroom in it',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Passionate educator who believes every child is unique and loves working with young people."',
        strongLabel: 'Strong',
        strong: '"Upper-secondary mathematics teacher with 16 years in the classroom. I have led my department’s curriculum work and mentored six trainee teachers."',
      },
      paragraphsAfter: [
        'Most applicants would agree with every word of the first one, so it doesn’t set anyone apart. The second gives a subject, a level, a length of service and two things the person did beyond their own lessons.',
      ],
    },
    {
      heading: 'What to say about each school',
      list: [
        'The level: primary, lower secondary, upper secondary, vocational, adult education.',
        'Your subjects and year groups, and roughly how they were split.',
        'The setting, if it shaped the work: multi-grade teaching, a small village school, a school with many languages.',
        'Class teacher or group tutor duties.',
        'Shared work: special needs support, co-teaching, contact with families.',
      ],
      paragraphsAfter: [
        'Leave out what every teacher does. "Planned and gave lessons" uses a line and tells a head teacher nothing.',
      ],
    },
    {
      heading: 'Substitute and fixed-term posts',
      paragraphs: [
        'Many teaching careers start with a run of short contracts. Listed one by one they can look restless and push your best work to page two. Group them instead:',
        '"Substitute teacher, primary schools in the Tampere area, 8/2022–5/2024. Eleven posts from one week to one term, mostly years 3–6."',
        'Give a longer post, or one close to the job you want, its own entry. If a school asked you back, say so. It’s a recommendation in half a sentence.',
      ],
    },
    {
      heading: 'Results without exposing pupils',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Improved the grades of a difficult class with several problem pupils."',
        strongLabel: 'Strong',
        strong: '"Set up peer tutoring in year 9 mathematics; failing grades fell from 15% to 5%."',
      },
      paragraphsAfter: [
        'Write about the method and the group, never about a pupil who could be recognised. Describing a class as difficult mostly says something about you.',
        'Grades also depend on many things besides the teacher, so be careful with cause and effect. If you have no figures, a lasting change is just as good: a course that still runs, material colleagues use, a club that filled up.',
      ],
    },
    {
      heading: 'Work outside your own lessons',
      paragraphs: [
        'This is where two equally qualified teachers start to differ. Include curriculum work, a digital tools role, mentoring trainees, a pupil welfare team, exchange projects, school events or a club. Give the size and your role: "Coordinated the work placement weeks for 90 pupils".',
        'Name the systems and tools you use with pupils and families, such as Wilma. Skip general office software unless you train others in it.',
      ],
    },
    {
      heading: 'The criminal record extract isn’t a CV attachment',
      paragraphs: [
        'In Finland an employer has to check the criminal record extract of a person chosen for lasting work with children. The check is required when the work lasts over three months in a calendar year, and the job advertisement has to mention it.',
        'You order the extract yourself and show it when you are being hired. Don’t send it with your application. It has to be no more than six months old, and the employer looks at it and gives it back without keeping a copy. There’s no need to mention it on your CV.',
      ],
    },
    {
      heading: 'If you qualified abroad',
      paragraphs: [
        'The Finnish National Agency for Education decides whether a teaching qualification from another country gives you eligibility here. The decision can set conditions, such as an adaptation period, an aptitude test or further studies.',
        'Put the status on your CV next to the degree: "Eligibility decision applied for, October 2026", or the date and result once you have it. The decision doesn’t assess your language skills, so show those separately in your languages section, with a certificate if you have one.',
      ],
    },
    {
      heading: 'Your first teaching job',
      paragraphs: [
        'Teaching practice counts as experience. Describe it by school level, subject and what you were responsible for. Add substitute days, private tutoring, coaching and camp work, because they all show you in front of a group.',
        'If your thesis is relevant to schools, give it one line with what you found out. Otherwise the title is enough.',
      ],
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'Making the reader work out whether you’re qualified.',
        'Writing a teaching philosophy instead of a summary. Save it for the application letter, with an example from a lesson.',
        'Leaving out year groups, so nobody can tell if you’ve taught seven-year-olds or seventeen-year-olds.',
        'Ending jobs in the wrong month. A contract that ran to the end of the school year should show it.',
      ],
      linkParagraph: {
        before: 'A teaching application usually comes with a letter. See ',
        linkText: 'Cover Letter Examples',
        linkTo: ROUTES.coverLetterExamples,
        view: 'coverLetterExamples',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'A full teacher CV',
    intro: 'The same fictional mathematics teacher in two templates. Open one to read the whole CV, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Working as a teacher in Finland with a foreign qualification', publisher: 'Finnish National Agency for Education', url: 'https://www.oph.fi/en/services/working-teacher-finland-foreign-qualification', lang: 'en' },
      { title: 'Teaching positions', publisher: 'Finnish National Agency for Education', url: 'https://www.oph.fi/en/services/teaching-positions', lang: 'en' },
      { title: 'Extracts for working with children', publisher: 'Legal Register Centre', url: 'https://www.oikeusrekisterikeskus.fi/en/registers/criminal-records/extracts-for-working-with-children/', lang: 'en' },
      { title: 'Criminal record extracts: instructions for employers', publisher: 'Legal Register Centre', url: 'https://www.oikeusrekisterikeskus.fi/rekisterit/rikosrekisteri/ohjeita-tyonantajalle/', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Finnish CV Examples' },
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV With No Work Experience' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Career Change CV' },
  ],
}
