// The job interview guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'Job Interview in Finland: Questions and Answers',
  intro:
    'An invitation means your CV did its job. Now the employer wants to hear the same things from you, with examples. This guide covers the questions that come up most, sample answers, what the pay rules say from January 2027, and which questions you can leave unanswered.',
  sections: [
    {
      heading: 'Read what you sent',
      paragraphs: [
        'The interviewer has your CV and application in front of them, so start there. Read both as if a stranger had written them, and find a story behind every line. If the CV says you cut waste, be ready to tell how.',
      ],
      list: [
        'Go through the advertisement and mark what it asks for. Think of one example for each point.',
        'Look up what the employer does, for whom and where. Their website is enough for most jobs.',
        'Write down three questions of your own.',
        'Pack your CV, your application, and your certificates from school and work. InfoFinland says there’s usually no need to send certificates beforehand, but the employer may want to see them.',
      ],
      paragraphsAfter: [
        'If you marked the job with "Mark as applied" in PortifyCV, My CVs keeps the exact PDF you sent. That helps when you’ve changed the CV since.',
      ],
    },
    {
      heading: 'How an interview usually runs',
      paragraphs: [
        'Job Market Finland describes three stages. First comes general talk, so that the interviewer gets a picture of you. Then come the questions about your motivation, your career and how you work. The last part is practical: pay, working hours, the start date and what happens next.',
        'If there are several interviewers, look at all of them when you answer, not just the one who asked. You may also take a moment to think. A short pause is better than an answer that wanders.',
      ],
    },
    {
      heading: '"Tell us briefly about yourself"',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Well, I was born in Kuopio, went to school there, and then I sort of ended up in this field."',
        strongLabel: 'Strong',
        strong: '"I’m a warehouse worker with six years in food logistics. For the last two I’ve planned the shifts for eight people. I applied because you’re opening a chilled warehouse, and that’s what I know best."',
      },
      paragraphsAfter: [
        'The strong answer has three parts: what you do, your best proof, and why you’re sitting here. It takes about half a minute. Practise it aloud, since it’s the one question you can be nearly sure of.',
      ],
    },
    {
      heading: '"Why are you applying for this job?"',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"I need a job, and your company has a good reputation."',
        strongLabel: 'Strong',
        strong: '"The advertisement says the job includes training new people. I’ve done that on the side for two years and I’d like to do more of it. I also live fifteen minutes away, so early shifts suit me."',
      },
      paragraphsAfter: [
        'Pick something from the advertisement and connect it to something you’ve done. If the real reason is pay or location, you can say that too, as long as it isn’t the only reason.',
      ],
    },
    {
      heading: '"What are your weaknesses?"',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"I’m a perfectionist and I work too hard."',
        strongLabel: 'Strong',
        strong: '"I used to take on too much without telling anyone. Now I go through my list with my manager on Mondays, and I say it aloud if something won’t fit."',
      },
      paragraphsAfter: [
        'Choose a real weakness that isn’t at the heart of the job, and tell what you do about it. The question is less about the weakness than about whether you notice it yourself.',
      ],
    },
    {
      heading: 'When they ask for an example',
      paragraphs: [
        '"How do you work under pressure? Give a concrete example" is on Job Market Finland’s list of common questions. The same shape works for all questions like it: what the situation was, what you did, and how it ended.',
      ],
      list: [
        'Pressure: "Two people were ill on the last Friday before Christmas. I called the customers whose orders could wait until Monday, and the rest left on time."',
        'A mistake: "I sent a pallet to the wrong shop. I called both shops, arranged the exchange for the same day, and since then I’ve checked the label against the order before loading."',
        'A disagreement: "A colleague and I wanted to arrange the shelves differently. We tried both ways for a week and kept the faster one. It was theirs."',
      ],
      paragraphsAfter: [
        'Prepare four or five stories like these. One story often answers several questions. Tell what you did yourself, not only what "we" did.',
      ],
    },
    {
      heading: 'Pay: what changes in January 2027',
      paragraphs: [
        'An amendment to the Equality Act comes into force on 1 January 2027. The employer must tell applicants the starting pay for the job, or its range, early enough for you to discuss pay knowing the facts. It can be in the advertisement, or you can be told before the interview or in some other way.',
        'The same section says that the employer may not ask what you earn now or what you earned in earlier jobs. If it comes up anyway, turn the talk to this job:',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"I get 2,600 now, so anything above that is fine."',
        strongLabel: 'Strong',
        strong: '"I’d rather talk about this job. What range have you planned for it? With my experience in shift planning, I’m aiming for the upper end."',
      },
      paragraphsAfter: [
        'They may still ask what you hope to earn, so have a figure ready. Trade unions can tell you about pay levels in their field. If a collective agreement applies to the job, the employer can’t pay less than it says.',
      ],
    },
    {
      heading: 'Questions you don’t have to answer',
      paragraphs: [
        'An employer may only ask for what they need to judge whether you’re qualified and suitable. Suomi.fi’s guide for employers says so in plain words. Job Market Finland lists subjects you don’t need to discuss:',
      ],
      list: [
        'your age, ethnic background or sexual orientation',
        'your family, or whether you plan to have children',
        'your health',
        'your religion or political views',
      ],
      paragraphsAfter: [
        'There are rare exceptions, when the matter really affects the work. For some jobs the employer may also arrange a health examination, or check the criminal record of someone who will work with children. You must be told about such checks in advance.',
        'You don’t need to make a scene. "I’d rather keep my family out of this, but I can work the shifts in the advertisement" answers the worry behind the question. If you think you were turned down for a reason like this, you can ask for advice: the Ombudsman for Equality deals with gender, pregnancy and family leave, and the occupational safety and health authority with the other grounds.',
      ],
    },
    {
      heading: 'What to ask them',
      paragraphs: [
        '"What would you like to know about us?" is a real question. Ask about things that would affect your decision:',
      ],
      list: [
        'What would my first month look like?',
        'Why is this job open?',
        'What do people here find difficult about the work?',
        'Who would I work with most, and who would be my manager?',
        'When will you decide, and will I hear from you either way?',
      ],
    },
    {
      heading: 'If the interview is by phone or video',
      list: [
        'Test the link, the sound and the camera the day before, on the device you’ll use.',
        'Sit facing a window or a lamp, not with your back to it.',
        'Keep the CV, the advertisement and your own questions beside you on paper.',
        'Agree on a phone number in case the connection drops.',
        'If an unexpected call comes at a bad moment, ask whether you can call back in ten minutes. Then do it.',
      ],
    },
    {
      heading: 'Afterwards',
      paragraphs: [
        'Write down the questions you were asked while you still remember them. The next interview will have some of the same ones.',
        'If you aren’t chosen, ask what decided it. Job Market Finland recommends this too. Keep it short: "Thank you for letting me know. What did the person you chose have that I could still learn?" If you took an aptitude test, you’re always entitled to a copy of the report or to feedback on it.',
      ],
      linkParagraph: {
        before: 'If you get further, the employer will probably want to call someone who knows your work: see ',
        linkText: 'References on a CV',
        linkTo: ROUTES.references,
        view: 'references',
        after: '.',
      },
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Tips for finding a job', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/en/personal-customers/information-about-working-life/search-for-work/tips-for-finding-a-job', lang: 'en' },
      { title: 'Job application and CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'en' },
      { title: 'Employee selection', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/guides/recruiting-an-employee/find-a-suitable-employee/selecting-an-employee', lang: 'en' },
      { title: 'Act 1165/2026 amending the Equality Act, section 6 f', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/1165', lang: 'fi' },
      { title: 'Recruitment', publisher: 'Ombudsman for Equality', url: 'https://www.tasa-arvo.fi/en/suspect-discrimination/employment-relationships/recruitment/', lang: 'en' },
      { title: 'Discrimination', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/non-discrimination/discrimination', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.references, view: 'references', text: 'References on a CV' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.cvPhoto, view: 'cvPhoto', text: 'Photo and Personal Details on a CV' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Cover Letter Examples' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Job Offer and Contract in Finland' },
  ],
}
