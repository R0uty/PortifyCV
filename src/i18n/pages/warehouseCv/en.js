// The warehouse worker and driver CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Examples',
  title: 'Warehouse Worker and Driver CV Examples',
  intro:
    'In warehouse and transport work, the first look at a CV is a check: which licences and cards are valid, which trucks and systems you know, which shifts you can do. Once that’s clear, the reader looks for someone who is careful and turns up. Here is how to show both on one page.',
  sections: [
    {
      heading: 'Licences and cards at the top',
      paragraphs: [
        'Put everything that lets you start working in one short list near the top, each with an end date. A supervisor filling Monday’s shift won’t search page two for it.',
      ],
      list: [
        'Driving licence classes: B, BE, C1, C, CE.',
        'Lorry driver’s professional competence, with its end date.',
        'Driver card for the digital tachograph, with its end date.',
        'Forklift training: the truck types and the year.',
        'Occupational Safety Card, with its end date.',
        'ADR for dangerous goods, if you have it, and the classes it covers.',
      ],
      paragraphsAfter: [
        'In PortifyCV, write the end date in the certificate’s name: "Occupational Safety Card, valid until May 2029". Most templates show only the year you got it. Leave out the card number. Nobody needs it at this stage.',
      ],
    },
    {
      heading: 'Driving a lorry: the licence isn’t enough',
      paragraphs: [
        'In Finland a professional lorry driver needs both the licence and professional competence. Class C covers a lorry, and CE covers a lorry with a trailer. C1 and C1E are for the smaller ones.',
        'Professional competence is valid for five years, and you keep it up with 35 hours of further training during that time. The training alone doesn’t prove it. You need the professional competence card or a mark on your driving licence, so write what you hold: "Professional competence for goods transport, valid until September 2029".',
        'If it has run out, don’t hide it. The training brings it back, and "35 h of training booked for February" tells the employer when you can drive.',
      ],
    },
    {
      heading: 'The forklift permit belongs to the employer',
      paragraphs: [
        'There’s no official forklift licence in Finland, even though people talk about one. The law says that you need your employer’s written permit to use a forklift, and the employer must first make sure that you can do it safely. So a permit from your last job doesn’t follow you to the next.',
        'What does follow you is training and practice. Many employers want to see a card from a forklift course as well, so write both:',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Forklift licence."',
        strongLabel: 'Strong',
        strong: '"Forklift course 2023. Three years on reach and counterbalance trucks, racking up to 10 metres."',
      },
    },
    {
      heading: 'The Occupational Safety Card',
      paragraphs: [
        'You get the card by passing a one-day course and an exam, and it’s valid for five years. It’s voluntary, but many client companies ask for it from everyone who works on their site. For agency work it’s often what decides whether you can be sent there tomorrow.',
        'Check your date before you apply. If the card runs out within a couple of months, book the course now and mention it.',
      ],
    },
    {
      heading: 'Describe the warehouse in one line',
      paragraphs: [
        'A reader who knows the work can tell from one line whether you’d manage in theirs:',
        '"Chilled food warehouse, 9,000 products, voice picking. Two shifts, about 40 pickers."',
      ],
      list: [
        'What was stored: food, spare parts, building materials, parcels, clothes.',
        'The conditions: chilled, freezer, outdoor yard, high racking.',
        'How you picked: paper, handheld scanner, voice, lights.',
        'The system by name, if you used one.',
        'Your part: receiving, shelving, picking, packing, loading, stocktaking, returns.',
      ],
    },
    {
      heading: 'Speed and accuracy together',
      paragraphs: [
        'Pick rates impress only with some context. 150 rows an hour is one thing with small parcels and another with sacks of flour. Give the rate, what you picked, and how often it was right.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Fast and accurate picker."',
        strongLabel: 'Strong',
        strong: '"Picked about 140 rows an hour in chilled food, against a target of 120, with 2 errors in 1,000 rows."',
      },
      paragraphsAfter: [
        'If your workplace didn’t measure, use something you can count yourself: lorries loaded in a shift, pallets received, or the difference found in the yearly stocktake.',
      ],
    },
    {
      heading: 'For drivers: the route tells the story',
      list: [
        'The vehicle: "18-tonne lorry with a tail lift" or "van, 3.5 tonnes".',
        'The route: city delivery with 25 stops, or a night run between two terminals.',
        'The goods: parcels, chilled food, timber, furniture carried up to flats.',
        'What you did besides driving: loading, securing the load, waybills, payments, talking with customers.',
        'Your record: years without an accident that was your fault, if that’s true.',
      ],
      paragraphsAfter: [
        '"Distribution driver, Tampere region, 20–25 stops a day, chilled food, unloading with a pump truck" is a better entry than five general bullets.',
      ],
    },
    {
      heading: 'Safety, shown in one thing you did',
      paragraphs: [
        '"I follow safety rules" is the least anyone expects. One example says that you think about it as well: you reported a bent rack upright, suggested a mirror for a blind corner, or refused to load a pallet that was falling apart and told why.',
        'If you’ve been a safety representative, a first aider at work or the one who taught new people, make it a line of its own.',
      ],
    },
    {
      heading: 'Agency work and short contracts',
      paragraphs: [
        'List the agency as the employer and the client sites under it: "Warehouse worker, Example Oy (agency), 2023–2025. Sites: a grocery warehouse, a parcel terminal, a spare parts store." Three sites under one heading look steady. Three separate two-month jobs don’t, even though the work was the same.',
        'If a client asked for you by name or offered you a contract, say so.',
      ],
    },
    {
      heading: 'Shifts, travel and start date',
      paragraphs: [
        'Say which shifts you can do and how you get to work at five in the morning. Many warehouses are far from the bus lines, and "own car, 20 minutes away" answers a question the employer would otherwise have to ask.',
        'One page is enough for nearly everyone in this work. If you’re applying from abroad, add your right to work in Finland and the languages you can take instructions in.',
      ],
      linkParagraph: {
        before: 'Permits and where to look for jobs are in ',
        linkText: 'Applying for Jobs in Finland From Abroad',
        linkTo: ROUTES.jobsInFinland,
        view: 'jobsInFinland',
        after: '.',
      },
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'Expired cards without a date. The employer finds out on the first morning.',
        '"Physically fit" as a skill. Say what the work was: "lifting 10–20 kg through the shift".',
        'Photos of your licences attached to the application. They hold personal data and nobody needs them yet.',
        'Leaving out your phone number’s country code, or not picking up unknown numbers. In this field they call.',
      ],
    },
  ],
  fullExamples: {
    heading: 'A full warehouse worker and driver CV',
    intro: 'A fictional worker who picks and loads in a food warehouse and also drives a delivery lorry. Open the CV to read it, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'I want to become a lorry driver', publisher: 'Traficom', url: 'https://www.traficom.fi/fi/liikenne/tieliikenne/haluan-kuorma-auton-kuljettajaksi', lang: 'fi' },
      { title: 'Training to maintain professional competence', publisher: 'Traficom', url: 'https://www.traficom.fi/fi/liikenne/tieliikenne/kuorma-ja-linja-auton-kuljettajien-ammattipatevyyden-yllapitamiseksi', lang: 'fi' },
      { title: 'Digital tachograph and tachograph cards', publisher: 'Traficom', url: 'https://www.traficom.fi/fi/tieliikenteen-turvallisuus-ja-valvonta/digitaalinen-ajopiirturi-ja-piirturikortit', lang: 'fi' },
      { title: 'Government Decree 403/2008 on the safe use of work equipment, section 14 a', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/2008/403', lang: 'fi' },
      { title: 'Safe forklift work', publisher: 'Centre for Occupational Safety', url: 'https://ttk.fi/wp-content/uploads/2022/04/Turvallinen-trukkityo.pdf', lang: 'fi' },
      { title: 'Occupational Safety Card', publisher: 'Centre for Occupational Safety', url: 'https://tyoturvallisuuskortti.fi/en/occupational-safety-card/card-courses/for-the-buyer-of-the-training-course/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV With No Work Experience' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Career Change CV' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
  ],
}
