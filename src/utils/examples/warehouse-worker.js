import { buildExampleCv } from './buildExampleCv.js'

// Fictional person. Listed under: compact.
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
  title: 'Warehouse Worker and Driver',
  location: 'Tampere, Finland',
  about: 'Warehouse worker with 8 years in food logistics and a class C driving licence. I pick, load and drive the delivery lorry when the route needs me. Early and night shifts suit me, and I travel to work by car.',
  skills: [
    'Voice picking',
    'Reach truck',
    'Counterbalance truck',
    'Receiving and shelving',
    'Load securing',
    'Distribution driving, 18 t',
    'Stocktaking',
    'Training new pickers',
  ],
  experience: [
    {
      role: 'Warehouse Worker and Distribution Driver',
      company: 'Example Oy',
      location: 'Tampere, Finland',
      employmentType: 'Full-time',
      startDate: 'Feb 2021',
      endDate: '',
      isCurrent: true,
      description: 'Pick and load in a chilled food warehouse with 9,000 products and about 40 pickers, 3 days a week, and drive a delivery route on the other 2.',
      achievements: [
        'Picked an average of 140 rows an hour against a target of 120, with 2 errors in 1,000 rows.',
        'Drove a route of 20 to 25 stops for 4 years without an accident.',
        'Changed the loading order with the shift supervisor, so that the first lorry left 25 minutes earlier.',
      ],
      technologies: [],
    },
    {
      role: 'Warehouse Worker (agency)',
      company: 'Example Oy',
      location: 'Tampere, Finland',
      employmentType: 'Full-time',
      startDate: 'May 2018',
      endDate: 'Jan 2021',
      isCurrent: false,
      description: 'Agency work at 3 sites: a grocery warehouse, a parcel terminal and a spare parts store.',
      achievements: [
        'Learned 3 picking systems in as many years: paper, handheld scanner and voice.',
        'Trained 12 new pickers in the grocery warehouse, which then offered me a permanent contract.',
      ],
      technologies: [],
    },
  ],
  education: [
    {
      school: 'Example University',
      degree: 'Vocational Qualification in Logistics, Warehouse Operator',
      location: 'Tampere, Finland',
      startDate: '2015',
      endDate: '2018',
      honors: '',
      coursework: 'Warehouse work, Forklift driving, Load securing',
      grade: '',
    },
  ],
  projects: [
    {
      name: 'New loading order for the morning lorries',
      description: 'Rearranged the loading bay so that the lorry with the longest route is loaded first.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'The first lorry left 25 minutes earlier.',
      date: '2024',
      teamSize: '4',
      contribution: 'Timed the loading for 2 weeks and drew the new order.',
      image: '',
    },
    {
      name: 'Mirror for a blind corner',
      description: 'Reported near misses between trucks and pickers at one corner and suggested a mirror and floor markings.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'No near misses reported there in the following 12 months.',
      date: '2022',
      teamSize: '2',
      contribution: 'Collected the reports and made the suggestion.',
      image: '',
    },
  ],
  certificates: [
    {
      name: 'Professional competence, goods transport, valid until September 2029',
      issuer: 'Traficom',
      year: '2024',
      credentialUrl: '',
      expiry: '',
    },
    {
      name: 'Occupational Safety Card, valid until May 2029',
      issuer: '',
      year: '2024',
      credentialUrl: '',
      expiry: '',
    },
    {
      name: 'Forklift course: reach and counterbalance trucks',
      issuer: 'Example Oy',
      year: '2018',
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
      level: 'Intermediate',
    },
  ],
  interests: [
    {
      name: 'Orienteering',
    },
    {
      name: 'Repairing old bicycles',
    },
  ],
})

const fi = buildExampleCv({
  ...shared,
  title: 'Varastotyöntekijä ja kuljettaja',
  location: 'Tampere',
  about: 'Varastotyöntekijä, 8 vuotta elintarvikelogistiikassa, C-ajokortti. Keräilen, lastaan ja ajan jakeluautoa, kun reitti sitä vaatii. Aamu- ja yövuorot sopivat, ja kuljen töihin omalla autolla.',
  skills: [
    'Puhekeräily',
    'Työntömastotrukki',
    'Vastapainotrukki',
    'Vastaanotto ja hyllytys',
    'Kuorman sidonta',
    'Jakeluajo, 18 t',
    'Inventaario',
    'Keräilijöiden perehdytys',
  ],
  experience: [
    {
      role: 'Varastotyöntekijä ja jakelukuljettaja',
      company: 'Example Oy',
      location: 'Tampere',
      employmentType: 'Full-time',
      startDate: '02/2021',
      endDate: '',
      isCurrent: true,
      description: 'Keräilen ja lastaan elintarvikkeiden kylmävarastossa, jossa on 9 000 nimikettä ja noin 40 keräilijää, 3 päivää viikossa ja ajan jakelureittiä muut 2 päivää.',
      achievements: [
        'Keräsin keskimäärin 140 riviä tunnissa, kun tavoite oli 120, ja virheitä oli 2 kpl 1 000 riviä kohti.',
        'Ajoin 20–25 pysähdyksen reittiä 4 vuotta ilman vahinkoja.',
        'Nopeutin ensimmäisen auton lähtöä 25 minuutilla muuttamalla lastausjärjestystä vuoroesihenkilön kanssa.',
      ],
      technologies: [],
    },
    {
      role: 'Varastotyöntekijä (vuokratyö)',
      company: 'Example Oy',
      location: 'Tampere',
      employmentType: 'Full-time',
      startDate: '05/2018',
      endDate: '01/2021',
      isCurrent: false,
      description: 'Vuokratyö 3 kohteessa: elintarvikevarasto, pakettiterminaali ja varaosavarasto.',
      achievements: [
        'Opettelin 3 keräilytapaa yhtä monessa vuodessa: paperi, käsipääte ja puhe.',
        'Perehdytin 12 uutta keräilijää elintarvikevarastossa, joka tarjosi minulle sen jälkeen vakituista sopimusta.',
      ],
      technologies: [],
    },
  ],
  education: [
    {
      school: 'Example University',
      degree: 'Logistiikan perustutkinto, varastonhoitaja',
      location: 'Tampere',
      startDate: '2015',
      endDate: '2018',
      honors: '',
      coursework: 'Varastotyö, trukinkuljetus, kuorman sidonta',
      grade: '',
    },
  ],
  projects: [
    {
      name: 'Aamun autojen uusi lastausjärjestys',
      description: 'Järjestin lastauslaiturin niin, että pisimmän reitin auto lastataan ensin.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'Ensimmäinen auto lähti 25 minuuttia aiemmin.',
      date: '2024',
      teamSize: '4',
      contribution: 'Kellotin lastausta 2 viikkoa ja piirsin uuden järjestyksen.',
      image: '',
    },
    {
      name: 'Peili sokeaan kulmaan',
      description: 'Ilmoitin läheltä piti -tilanteista trukkien ja keräilijöiden välillä ja ehdotin kulmaan peiliä ja lattiamerkintöjä.',
      stack: '',
      githubUrl: '',
      demoUrl: '',
      organization: 'Example Oy',
      impact: 'Seuraavan 12 kuukauden aikana kulmasta ei tullut yhtään ilmoitusta.',
      date: '2022',
      teamSize: '2',
      contribution: 'Kokosin ilmoitukset ja tein ehdotuksen.',
      image: '',
    },
  ],
  certificates: [
    {
      name: 'Tavaraliikenteen ammattipätevyys, voimassa 9/2029 asti',
      issuer: 'Traficom',
      year: '2024',
      credentialUrl: '',
      expiry: '',
    },
    {
      name: 'Työturvallisuuskortti, voimassa 5/2029 asti',
      issuer: '',
      year: '2024',
      credentialUrl: '',
      expiry: '',
    },
    {
      name: 'Trukkikoulutus: työntömasto- ja vastapainotrukki',
      issuer: 'Example Oy',
      year: '2018',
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
      level: 'Keskitaso',
    },
  ],
  interests: [
    {
      name: 'Suunnistus',
    },
    {
      name: 'Vanhojen pyörien kunnostus',
    },
  ],
})

export default { en, fi }
