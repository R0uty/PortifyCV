import { buildExampleCv } from './buildExampleCv.js'

// Fictional person. Listed under: colorfulCompact.
const shared = {
  fullName: 'John Doe',
  email: 'john.doe@example.com',
  phone: '0123456789',
  links: {
    linkedin: 'https://linkedin.example.com/in/john-doe',
  },
}

const en = buildExampleCv({
  ...shared,
  title: 'Customer Service Agent',
  location: 'Lahti, Finland',
  about: 'Customer service agent with 6 years in home retail, first at the checkout and then on phone and chat. I handle returns and late deliveries on my own, in Finnish and English. Evening and weekend shifts suit me.',
  skills: [
    'Phone and chat support',
    'Complaint handling',
    'Returns and refunds',
    'Till and cash handling',
    'Ticketing systems',
    'Order tracking',
    'Training new colleagues',
    'Swedish at the till',
  ],
  experience: [
    {
      role: 'Customer Service Agent, Phone and Chat',
      company: 'Example Oy',
      location: 'Lahti, Finland',
      employmentType: 'Full-time',
      startDate: 'Mar 2022',
      endDate: '',
      isCurrent: true,
      description: 'Support for a chain of 12 home stores: about 50 contacts a day by phone, chat and email, in a team of 9.',
      achievements: [
        'Wrote reply templates for the 10 most common delivery questions, so new colleagues could answer them in their first week.',
        'Cut repeat calls about late deliveries by 30% by calling customers before they called us.',
        'Kept a personal customer rating of 4.6/5 across 2025.',
      ],
      technologies: [],
    },
    {
      role: 'Sales Assistant, Checkout',
      company: 'Example Oy',
      location: 'Lahti, Finland',
      employmentType: 'Part-time',
      startDate: 'Jun 2019',
      endDate: 'Feb 2022',
      isCurrent: false,
      description: 'Checkout and returns desk in a home store with 6 tills, 20 to 25 hours a week alongside studies.',
      achievements: [
        'Closed the store and counted the tills on 3 evenings a week.',
        'Trained 8 seasonal workers to use the till and the returns desk.',
        'Moved the returns desk next to the entrance with the store manager, which shortened Saturday queues at the tills by 5 minutes.',
      ],
      technologies: [],
    },
  ],
  education: [
    {
      school: 'Example University',
      degree: 'Vocational Qualification in Business, Sales and Customer Service',
      location: 'Lahti, Finland',
      startDate: '2017',
      endDate: '2020',
      honors: '',
      coursework: 'Customer service, Retail sales, Business English',
      grade: '',
    },
  ],
  projects: [
    {
      name: 'Late delivery call list',
      description: 'A daily list of orders that would miss their delivery date, so that we could call the customer first and agree on a new day.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'Repeat calls about late deliveries fell by 30%.',
      date: '2024',
      teamSize: '3',
      contribution: 'Suggested the idea, tested it for a month and wrote the call script.',
      image: '',
    },
    {
      name: 'Returns desk move',
      description: 'Planned a new place for the returns desk and the signs that lead to it.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'Saturday queues at the tills became 5 minutes shorter.',
      date: '2021',
      teamSize: '2',
      contribution: 'Counted the queues before and after the move.',
      image: '',
    },
  ],
  certificates: [
    {
      name: 'Hygiene Passport',
      issuer: '',
      year: '2019',
      credentialUrl: '',
      expiry: '',
    },
  ],
  languages: [
    {
      language: 'Finnish',
      level: 'Native',
    },
    {
      language: 'English',
      level: 'Fluent',
    },
    {
      language: 'Swedish',
      level: 'Basic',
    },
  ],
})

const fi = buildExampleCv({
  ...shared,
  title: 'Asiakaspalvelija',
  location: 'Lahti',
  about: 'Asiakaspalvelija, 6 vuotta sisustuskaupan alalla, ensin kassalla ja sitten puhelin- ja chat-palvelussa. Hoidan palautukset ja myöhästyneet toimitukset itsenäisesti suomeksi ja englanniksi. Ilta- ja viikonloppuvuorot sopivat.',
  skills: [
    'Puhelin- ja chat-palvelu',
    'Reklamaatioiden hoito',
    'Palautukset ja hyvitykset',
    'Kassatyö',
    'Tikettijärjestelmät',
    'Tilausten seuranta',
    'Perehdytys',
    'Kassapalvelu ruotsiksi',
  ],
  experience: [
    {
      role: 'Asiakaspalvelija, puhelin ja chat',
      company: 'Example Oy',
      location: 'Lahti',
      employmentType: 'Full-time',
      startDate: '03/2022',
      endDate: '',
      isCurrent: true,
      description: 'Asiakaspalvelu 12 sisustusmyymälän ketjulle: noin 50 yhteydenottoa päivässä puhelimessa, chatissa ja sähköpostilla, tiimissä 9 henkeä.',
      achievements: [
        'Kirjoitin vastauspohjat 10 yleisimpään toimituskysymykseen, joten uudet työkaverit osasivat vastata niihin ensimmäisellä viikolla.',
        'Vähensin toistuvia puheluita myöhästyneistä toimituksista 30 % soittamalla asiakkaille ennen kuin he soittivat meille.',
        'Pidin oman asiakasarvioni keskiarvon tasolla 4,6/5 vuonna 2025.',
      ],
      technologies: [],
    },
    {
      role: 'Myyjä, kassa',
      company: 'Example Oy',
      location: 'Lahti',
      employmentType: 'Part-time',
      startDate: '06/2019',
      endDate: '02/2022',
      isCurrent: false,
      description: 'Kassa ja palautuspiste sisustusmyymälässä, jossa oli 6 kassaa, 20–25 tuntia viikossa opintojen ohella.',
      achievements: [
        'Suljin myymälän ja laskin kassat 3 iltana viikossa.',
        'Perehdytin 8 kausityöntekijää kassalle ja palautuspisteelle.',
        'Siirsin palautuspisteen sisäänkäynnin viereen yhdessä myymäläpäällikön kanssa, mikä lyhensi lauantain kassajonoja 5 minuutilla.',
      ],
      technologies: [],
    },
  ],
  education: [
    {
      school: 'Example University',
      degree: 'Liiketoiminnan perustutkinto, merkonomi',
      location: 'Lahti',
      startDate: '2017',
      endDate: '2020',
      honors: '',
      coursework: 'Asiakaspalvelu, myyntityö, liike-elämän englanti',
      grade: '',
    },
  ],
  projects: [
    {
      name: 'Myöhästyvien toimitusten soittolista',
      description: 'Päivittäinen lista tilauksista, jotka eivät ehdi perille luvattuna päivänä. Soitimme asiakkaalle ensin ja sovimme uuden päivän.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'Toistuvat puhelut myöhästyneistä toimituksista vähenivät 30 %.',
      date: '2024',
      teamSize: '3',
      contribution: 'Ehdotin ideaa, kokeilin sitä kuukauden ja kirjoitin puhelun rungon.',
      image: '',
    },
    {
      name: 'Palautuspisteen siirto',
      description: 'Suunnittelin palautuspisteelle uuden paikan ja kyltit, jotka ohjaavat sinne.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'Lauantain kassajonot lyhenivät 5 minuutilla.',
      date: '2021',
      teamSize: '2',
      contribution: 'Mittasin jonot ennen siirtoa ja sen jälkeen.',
      image: '',
    },
  ],
  certificates: [
    {
      name: 'Hygieniapassi',
      issuer: '',
      year: '2019',
      credentialUrl: '',
      expiry: '',
    },
  ],
  languages: [
    {
      language: 'Suomi',
      level: 'Äidinkieli',
    },
    {
      language: 'Englanti',
      level: 'Sujuva',
    },
    {
      language: 'Ruotsi',
      level: 'Perustaso',
    },
  ],
})

export default { en, fi }
