// The nurse CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Examples',
  title: 'Nurse CV Examples',
  intro:
    'A nursing CV has to answer two questions quickly: are you allowed to do this job, and what kind of ward have you done it on? Here is how to answer both, with wording you can adapt and the official pages for licensing in Finland.',
  sections: [
    {
      heading: 'Put your right to practise near the top',
      paragraphs: [
        'You can’t work as a registered nurse in Finland without a licence, so don’t leave the reader to look for it. Name it in your summary or in the first line of your certificates: the title, who granted it, and the year.',
        'Since the start of 2026 the authority is the Finnish Supervisory Agency (Lupa- ja valvontavirasto). Licences granted before that came from Valvira. Write the name of the one that granted yours; an older licence doesn’t need a new name on your CV.',
        'Employers can check a licence themselves in JulkiTerhikki, the public register, by name or registration number. Use the same name on your CV as in the register, or mention your earlier name if it has changed.',
      ],
    },
    {
      heading: 'A summary that places you on a ward',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Caring and hard-working nurse with good people skills, looking for new challenges."',
        strongLabel: 'Strong',
        strong: '"Registered nurse with 11 years in acute and emergency care, the last eight in an emergency department seeing about 90 patients a day. Used to triage, IV therapy and training new staff."',
      },
      paragraphsAfter: [
        'The second version could only belong to one kind of nurse. It gives the setting, the pace and three things the person can be trusted with on day one.',
      ],
    },
    {
      heading: 'Describe the unit, not only the title',
      paragraphs: [
        '"Staff nurse" covers a 12-bed hospice and a surgical ward with a new patient every hour. Under each job, add the details another nurse would ask about:',
      ],
      list: [
        'The type of unit: medical, surgical, emergency, psychiatric, home care, outpatient clinic.',
        'Its size: the number of beds, or patients per day for a clinic or emergency department.',
        'The patients: adults, children, older people, a particular diagnosis group.',
        'Your part: named nurse, shift lead, vaccinator, mentor for students.',
        'The working pattern, if it’s relevant: three-shift work, nights only, on call.',
      ],
    },
    {
      heading: 'Bullets that show more than duties',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Responsible for patient care and giving medicines."',
        strongLabel: 'Strong',
        strong: '"Introduced a double-check list for medicines on a 24-bed medical ward; it was adopted by the whole ward."',
      },
      paragraphsAfter: [
        'Every nurse gives medicines. What changed because you were there is harder to copy. If you never measured anything, describe the scale or what you were trusted with:',
        '"Mentored six nursing students through their placements." "Led evening shifts with a team of four." "Taught patients going home with insulin to inject themselves." None of these needs a percentage to be convincing.',
      ],
    },
    {
      heading: 'Medicines, equipment and extra training',
      paragraphs: [
        'Keep training that affects what you may do on a shift in its own section, with the year. Medication competence, IV therapy, vaccination and resuscitation training all belong there. If something has an expiry date, show it, and take the entry off or renew it once the date has passed.',
        'Name the patient record system you have used. A ward that runs the same one knows you will need less time to get started.',
      ],
    },
    {
      heading: 'Write about care without identifying anyone',
      paragraphs: [
        'Your duty of confidentiality covers your CV too. Diagnosis groups, patient numbers and types of procedure are fine. A rare case in a small town, with the year and the ward, may be enough for someone to recognise the patient.',
        'A simple test: could a relative of the patient read the line and know who it’s about? If so, make it more general. "Cared for patients recovering from major burns" says what you can do without pointing at a person.',
      ],
    },
    {
      heading: 'If you trained outside Finland',
      paragraphs: [
        'The licence comes first here too. Training from an EU or EEA country is often recognised automatically. With training from elsewhere you may have to complete extra studies, exams and clinical training. In both cases you show your Finnish or Swedish.',
        'While the application is open, say so plainly, for example "Right to practise applied for in March 2026, decision pending". Don’t call yourself a registered nurse in Finland before you have the decision. You can still give your original title with the country: "Registered nurse (Philippines, 2018)".',
        'Give your language level with its proof, such as "Finnish, YKI level 3". It’s one of the first things a ward needs to know.',
      ],
    },
    {
      heading: 'Newly qualified nurses',
      paragraphs: [
        'Your clinical placements are your experience, so give them the same treatment as jobs: the unit, the weeks, and what you did under supervision and on your own. List the placement closest to the job first if you have many.',
        'Work as a care assistant or practical nurse counts as well. It shows you know the rhythm of a ward, and it’s often where a reference comes from.',
      ],
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'Leaving out the licence because "it’s obvious".',
        'Copying the same duties under three jobs. Describe them once and use the other entries for what was different.',
        'Filling the skills list with "empathy" and "teamwork". Show them in a bullet, and keep the list for clinical skills.',
        'Letting a small temporary job take as much room as eight years on one ward. Group short temporary posts under one heading.',
      ],
      linkParagraph: {
        before: 'For the parts every CV shares, see ',
        linkText: 'How to Write a CV',
        linkTo: ROUTES.howToWrite,
        view: 'howToWrite',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'A full nurse CV',
    intro: 'The same fictional nurse in two templates. Open one to read the whole CV, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Licensing of a registered nurse', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/services/licensing-of-a-registered-nurse-trained-in-eu-eea-finnish-supervisory-agency/6b60983a-e39e-493d-89e5-1f2a88f8db9b', lang: 'en' },
      { title: 'About the agency: started 1 January 2026', publisher: 'Finnish Supervisory Agency', url: 'https://lvv.fi/tietoa-meista/tutustu-lupa-ja-valvontavirastoon', lang: 'fi' },
      { title: 'Sufficient language proficiency', publisher: 'Finnish Supervisory Agency', url: 'https://lvv.fi/en/healthcare-and-social-welfare/sufficient-language-proficiency', lang: 'en' },
      { title: 'Terhikki and Suosikki registers', publisher: 'Finnish Supervisory Agency', url: 'https://lvv.fi/en/healthcare-and-social-welfare/terhikki-and-suosikki-registers', lang: 'en' },
      { title: 'Qualification criteria for health care professionals', publisher: 'City of Helsinki', url: 'https://www.hel.fi/en/open-jobs/for-social-health-care-and-rescue-services-professionals/qualification-criteria', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Finnish CV Examples' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
    { to: ROUTES.practicalNurseCv, view: 'practicalNurseCv', text: 'Practical Nurse CV Examples' },
  ],
}
