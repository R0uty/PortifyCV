// The practical nurse (lähihoitaja) CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Examples',
  title: 'Practical Nurse CV Examples',
  intro:
    'A manager in a care home or home care reads a practical nurse’s CV with three questions in mind: is the person in the register, what medication can they give, and which shifts can they work? Answer those near the top, and the rest of the CV can show how you care for people. In Finnish the job is called lähihoitaja.',
  sections: [
    {
      heading: 'Put the register first',
      paragraphs: [
        'In Finland, practical nurse is a protected occupational title, and the Finnish Supervisory Agency grants the right to use it. The title goes in two registers: Terhikki for health care and Suosikki for social welfare. The union SuPer recommends that new graduates register in both straight away, and it suggests the same to those who work in early childhood education.',
        'An employer can check the register, so your CV only has to say what they’ll find: "Practical nurse, registered in Terhikki and Suosikki, 2019". Titles granted before 2026 came from Valvira, the authority at the time.',
      ],
    },
    {
      heading: 'The qualification, the title and the job aren’t the same',
      paragraphs: [
        'The authority separates three things that share a name, and mixing them up on a CV looks careless.',
      ],
      list: [
        'The qualification: Vocational Qualification in Social and Health Care, practical nurse. The school gave you this. It goes under education.',
        'The protected title: granted when you registered. It goes under certificates or in the first lines.',
        'The job title: whatever your employer calls the job. It goes under work experience.',
      ],
      paragraphsAfter: [
        'Someone can be hired as a practical nurse without the protected title, if the employer judges them to be qualified enough. If that’s you, write the job title as it was and don’t claim the registration. "Registration applied for in May 2026" is fine once it’s true.',
      ],
    },
    {
      heading: 'Medication: say what you’re permitted to do',
      paragraphs: [
        'According to the ministry’s guide on safe medication, a practical nurse can, depending on their training, divide medicines into doses for each person and give them the natural way: tablets, liquids, eye and ear drops, ointments, patches and suppositories.',
        'More demanding tasks need extra training and a written permit signed by the doctor in charge of medication in the unit. They include injections into muscle or under the skin, and medicines that mainly affect the central nervous system (PKV medicines).',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Medication permit."',
        strongLabel: 'Strong',
        strong: '"Medication permit valid until March 2028: natural route including PKV medicines, injections under the skin and into muscle. Medication theory exams passed in 2025."',
      },
      paragraphsAfter: [
        'Permits are often tied to one workplace, and a new unit decides itself whether to accept yours. Give the scope and the end date anyway. They tell the manager how quickly you could be on the medication shift. In PortifyCV, add the permit as a certificate and put the end date in its expiry field.',
      ],
    },
    {
      heading: 'Describe the unit in one line',
      paragraphs: [
        '"Practical nurse, care home" leaves out what the work was like. Add one line:',
        '"Round-the-clock care home, 15 residents, most with a memory disorder. Two carers in the morning shift, one at night."',
      ],
      list: [
        'Home care: visits per shift, the area, and how you got around.',
        'Hospital ward: the specialty and the number of beds.',
        'Disability services: the residents’ age group and the ways of communicating you used.',
        'Early childhood education: the children’s ages and the size of the group.',
        'Mental health and substance abuse: the type of unit, and whether you ran groups.',
      ],
    },
    {
      heading: 'Bullets about people, not chores',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Washing, dressing, feeding and recording."',
        strongLabel: 'Strong',
        strong: '"Moved one resident’s wash from morning to evening after noticing that mornings frightened them. The restlessness stopped, and the change was written into the care plan."',
      },
      paragraphsAfter: [
        'Every reader knows that a practical nurse helps with washing. Tell them what you noticed, suggested or taught. Good subjects are falls that became fewer, a relative who began to trust the unit, students you supervised, and a responsibility such as wound care, ergonomics or the medicine cabinet.',
      ],
    },
    {
      heading: 'Keep residents unrecognisable',
      paragraphs: [
        'Confidentiality covers your CV too. Never write a name, and leave out combinations of details that point to one person in a small town: a rare illness, an age and a village are enough. "A resident with a memory disorder" is as exact as you need to be.',
        'The same goes for a story you plan to tell in the interview. The manager is also listening to how you talk about the people you’ve cared for.',
      ],
    },
    {
      heading: 'Shifts, driving licence and start date',
      paragraphs: [
        'Rotas decide a lot in this field. One line under your contact details can save a phone call: "Three-shift work suits me. Driving licence B. Available from 1 March."',
        'Home care outside the big cities often needs a licence, so write it even if the advertisement forgets to ask. If you can only do days, say so. It’s better to be turned down now than to fall out over the first rota.',
      ],
    },
    {
      heading: 'The criminal record extract',
      paragraphs: [
        'If you’re chosen for work with elderly or disabled people that lasts at least three months within a year, the service provider must ask to see an extract from your criminal record. For shorter jobs they may ask. Working with children needs a different extract.',
        'Don’t attach one to your application. You order it yourself from the Legal Register Centre, and only once you’ve been chosen. The employer looks at it, gives it back and may not copy it.',
      ],
    },
    {
      heading: 'Temporary jobs and agency shifts',
      paragraphs: [
        'Substitute work is common, and ten short contracts in one town can be one entry: "Practical nurse, substitute, wellbeing services county, 2021–2023", with the units on one line below. Say if a unit kept calling you back. That’s a reference in itself.',
        'If you’ve worked in many places, mention how you learn a new unit: "Worked in 6 units in two years, usually on my own on the night shift after two orientation shifts."',
      ],
    },
    {
      heading: 'If you trained outside Finland',
      paragraphs: [
        'You can apply to the Finnish Supervisory Agency for the right to use the title. The agency compares your training with the Finnish one and may ask for further studies. If your training leads to a different profession, more courses won’t help, and a Finnish qualification may be the quicker way. Schools can count what you already know towards it.',
        'While you wait, look at jobs where the employer can judge your skills themselves, such as care assistant. Write your qualification in its original language with a short explanation in Finnish or English, and give your Finnish level with an example of what you can do: "I write daily notes in Finnish".',
      ],
      linkParagraph: {
        before: 'Permits, language and where to apply are in ',
        linkText: 'Applying for Jobs in Finland From Abroad',
        linkTo: ROUTES.jobsInFinland,
        view: 'jobsInFinland',
        after: '.',
      },
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        '"Caring and empathetic" as the whole summary. Give one situation where it showed.',
        'Leaving out your specialisation. Write it after the qualification: care for older people, disability work, children and youth, or something else.',
        'An expired medication permit listed as if it were valid.',
        'Hiding time spent on family leave or caring for a relative. One line is enough.',
      ],
    },
  ],
  fullExamples: {
    heading: 'A full practical nurse CV',
    intro: 'The same fictional practical nurse in two templates, with registration, medication permit and shifts in place. Open one to read it, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Use of occupational titles in social welfare and health care', publisher: 'Finnish Supervisory Agency', url: 'https://lvv.fi/sosiaali-ja-terveydenhuolto/ammattinimikkeiden-kaytto', lang: 'fi' },
      { title: 'Professionals trained abroad', publisher: 'Finnish Supervisory Agency', url: 'https://lvv.fi/sosiaali-ja-terveydenhuolto/ulkomailla-koulutettujen-asema', lang: 'fi' },
      { title: 'Registering the occupational title', publisher: 'SuPer, the Finnish Union of Practical Nurses', url: 'https://www.superliitto.fi/opiskelijat/valmistuvalle/ammattinimikkeen-rekisterointi/', lang: 'fi' },
      { title: 'Safe pharmacotherapy: guide 2021:6', publisher: 'Ministry of Social Affairs and Health', url: 'https://julkaisut.valtioneuvosto.fi/bitstream/handle/10024/162847/STM_2021_6.pdf', lang: 'fi' },
      { title: 'Extracts for working with the elderly and disabled', publisher: 'Legal Register Centre', url: 'https://www.oikeusrekisterikeskus.fi/en/registers/criminal-records/extracts-from-criminal-records-for-working-with-the-elderly-and-disabled/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.nurseCv, view: 'nurseCv', text: 'Nurse CV Examples' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
  ],
}
