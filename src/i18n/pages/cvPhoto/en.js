// The photo and personal details guide in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Guide',
  title: 'Photo and Personal Details on a CV in Finland',
  intro:
    'Name, job title, phone, email and town: that’s all a CV needs to say about you as a person. Everything else is a choice, and some of it shouldn’t be there at all. This guide goes through the photo, age, address, family and hobbies, and says what an employer in Finland may ask for.',
  sections: [
    {
      heading: 'The short answer',
      list: [
        'Always: your name, the job title you use, one phone number, one email address.',
        'Usually: your town, and a LinkedIn profile or portfolio if it’s up to date.',
        'Your choice: a photo, hobbies, positions of trust.',
        'Only if the job needs it: a driving licence, a hygiene passport, the right to work in Finland.',
        'Never: your personal identity code, health, religion, marital status, a bank account number or a copy of your passport.',
      ],
      paragraphsAfter: [
        'A CV gets forwarded, printed and saved in places you won’t see. Before you add a detail, ask whether you’d hand it to a stranger, and whether it helps them choose you.',
      ],
    },
    {
      heading: 'The photo is up to you',
      paragraphs: [
        'You may add a photo, and nobody can expect one as a matter of course. According to Suomi.fi’s guide for employers, a photo may be requested only when there’s a clear reason related to the work. Job Market Finland goes further in its rules for advertisements: asking for one without such a reason counts as discrimination. Its examples of a valid reason are work as a model or an actor.',
        'Some employers hire anonymously and ask for applications without a photo or other details that reveal who you are. In that case, leave it out, and check that a link in your CV doesn’t lead straight to one.',
      ],
    },
    {
      heading: 'If you add one, make it a plain one',
      list: [
        'A recent picture of your face, looking at the camera, in even light.',
        'A calm background. A wall is fine.',
        'The clothes you’d wear to work in that job.',
        'Only you in the picture, not a crop from a wedding photo with somebody’s shoulder in it.',
        'Sharp enough to print. If it looks blurred in the PDF, use a larger original.',
      ],
      paragraphsAfter: [
        'No photo is better than a poor one. The space goes to your work experience instead, and nobody will wonder why it’s missing.',
      ],
    },
    {
      heading: 'Age and date of birth',
      paragraphs: [
        'You don’t need to give either. Age is one of the grounds of discrimination named in the Non-Discrimination Act, and an advertisement mustn’t set an age requirement the work doesn’t justify. Your work history tells enough about your experience.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Born 14.3.1968, 58 years old, but still full of energy!"',
        strongLabel: 'Strong',
        strong: '"Electrician, 30 years on industrial sites. Occupational safety card valid until 2029."',
      },
      paragraphsAfter: [
        'The weak version raises a doubt and then argues with it. If you’d rather not underline your age, you can leave the year out of old qualifications and shorten the jobs from decades ago to one line. Don’t change any dates. If you’re under 18, do mention your age, since it affects the hours you may work.',
      ],
    },
    {
      heading: 'Your personal identity code never belongs on a CV',
      paragraphs: [
        'Nobody needs it to judge an application. The Data Protection Ombudsman says that the information needed from applicants is mainly what shows their qualifications and suitability. In the wrong hands the code can be used to pretend to be you.',
        'Give it when you’ve got the job and the contract is being drawn up, and use the channel the employer gives you, not an ordinary email. If a "recruiter" wants the code, your bank details or a picture of your passport before you’ve even talked, stop and call the company at a number you looked up yourself.',
      ],
    },
    {
      heading: 'Address: the town is enough',
      paragraphs: [
        'InfoFinland’s checklist still includes a postal address. In practice nobody posts you anything, and the town tells what the reader wants to know: how you’d get to work. If you’re about to move, say when.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Example Street 5 B 12, 33100 Tampere"',
        strongLabel: 'Strong',
        strong: '"Tampere (moving to Turku in March)"',
      },
    },
    {
      heading: 'Family, health and beliefs',
      paragraphs: [
        'Leave these out even if you’re proud of them or think they’d work in your favour. An employer may only handle information that’s directly necessary for the job, and your consent doesn’t change that. "Married, two children" puts the reader in an awkward position and tells them nothing about your work.',
        'If something in your health affects how you’d do the job, or you need an adjustment such as a ramp or a screen reader, you decide when to bring it up. After the interview invitation is often a good moment, because then you can talk about solutions.',
      ],
    },
    {
      heading: 'Nationality and the right to work',
      paragraphs: [
        'You don’t have to state your nationality. If you come from outside the EU, though, the employer will need to know whether you may work here, and one line saves an email:',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Nationality: Indian. Permit: yes."',
        strongLabel: 'Strong',
        strong: '"Residence permit valid until 8/2028, with the right to work in any field."',
      },
      paragraphsAfter: [
        'Check from your own permit what it allows before you write this. Languages have their own section on the CV, with a level for each.',
      ],
    },
    {
      heading: 'Hobbies and positions of trust',
      paragraphs: [
        'These are worth a line if they show something the job needs: a coach has planned a season and handled parents, and a treasurer has kept the books. "Reading, travelling, spending time with friends" can go.',
        'Keep in mind what a membership reveals. A position in a party, a church or a union also tells about your views. You may include it, and sometimes it’s your best evidence. Just make the choice on purpose. "Chair of an association with 200 members" is also possible, with the name left for the interview.',
      ],
    },
    {
      heading: 'Email address, links and file name',
      list: [
        'An address with your name in it. Make a new one if yours is from your school days.',
        'Not your present employer’s address. They can close it, and it isn’t for job hunting.',
        'Open every link in a private window to see what a stranger sees.',
        'Name the file "John-Doe-CV.pdf". No birth year, no "final2".',
      ],
    },
    {
      heading: 'How this works in PortifyCV',
      paragraphs: [
        'The personal details section asks for your name, title and contact details, and has no field for an identity code, a date of birth or marital status. If you’ve added a photo, you can hide it for one template and keep it in another. That way the same CV works for an anonymous application.',
        'A link you share never includes the photo, but the rest of the CV is in the link itself. Anyone who has it can read the CV, so think about whether your phone number should be there.',
      ],
      linkParagraph: {
        before: 'For the rest of the CV, from length to the languages section, see ',
        linkText: 'Finnish CV Examples',
        linkTo: ROUTES.finnishCv,
        view: 'finnishCv',
        after: '.',
      },
    },
  ],
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Search for an employee', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/guides/recruiting-an-employee/find-a-suitable-employee/search-for-an-employee', lang: 'en' },
      { title: 'A good job advertisement', publisher: 'Job Market Finland', url: 'https://tyomarkkinatori.fi/ohjeet-ja-tuki/tyonantajat-ja-yrittajat/ohjeet-yrityksen-asiointi/tyontekijan-loytaminen/laadukas-tyopaikkailmoitus', lang: 'fi' },
      { title: 'Frequently asked questions: working life', publisher: 'Data Protection Ombudsman', url: 'https://tietosuoja.fi/en/faq-working-life', lang: 'en' },
      { title: 'Discrimination', publisher: 'Occupational Safety and Health Administration', url: 'https://tyosuojelu.fi/en/employment-relationship/non-discrimination/discrimination', lang: 'en' },
      { title: 'Discrimination in recruitment', publisher: 'Non-Discrimination Ombudsman', url: 'https://www.yhdenvertaisuusvaltuutettu.fi/en/equality-themes/employment/discrimination-in-recruitment/', lang: 'en' },
      { title: 'Job application and CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Finnish CV Examples' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Job Interview Questions' },
    { to: ROUTES.freeTemplates, view: 'freeTemplates', text: 'Free CV Templates' },
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'How to Write a CV' },
  ],
}
