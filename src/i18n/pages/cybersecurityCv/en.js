// The cybersecurity CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

// "See also" opens the templates grid on the Tech chip (1.6.14).
const TECH_SEARCH = fieldSearch('tech')

export default {
  kicker: 'Examples',
  title: 'Cybersecurity CV Examples',
  intro:
    'A security CV has to show what you defend, test or govern, with which tools, and that you can be trusted with sensitive information. The CV itself is the first test of the last one.',
  sections: [
    {
      heading: 'Say which side of security you work on',
      paragraphs: [
        '"Cybersecurity" covers people who read alerts, people who break into systems with permission and people who write policies. Make your side clear in the title and summary, because each reader looks for different proof:',
      ],
      list: [
        'Defence (SOC analyst, incident responder): volumes, response times, detection rules you wrote.',
        'Testing (penetration tester): types of targets, the reports you wrote, findings that got fixed.',
        'Engineering (cloud, identity, application security): what you built or hardened, and for how many systems.',
        'Governance and compliance: the frameworks, the audits you took part in and how they ended.',
      ],
    },
    {
      heading: 'A summary with a role in it',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Cybersecurity professional with a passion for protecting organisations from threats."',
        strongLabel: 'Strong',
        strong: '"SOC analyst with four years in a managed security service. I triage about 200 alerts a week across 15 client networks and write the detection rules my team uses in Microsoft Sentinel."',
      },
    },
    {
      heading: 'An experience bullet that shows what you did',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Responsible for company cybersecurity and monitoring threats."',
        strongLabel: 'Strong',
        strong: '"Led the response to a phishing campaign that reached 400 employees, contained it within 3 hours and wrote SIEM rules that catch the same pattern."',
      },
      paragraphsAfter: [
        'A good security bullet has three parts: what happened or was at risk, what you did, and what is different now. The last part is the one most people leave out.',
      ],
    },
    {
      heading: 'Numbers that make sense in security',
      paragraphs: [
        '"Prevented 100% of attacks" makes an experienced reader suspicious. Better numbers describe the work: endpoints or users covered, alerts handled, time to detect and contain, critical findings fixed, or how much noise you removed. "Tuned 30 rules and cut false alarms by half" shows judgement as well as effort.',
      ],
    },
    {
      heading: 'Skills: tools with a purpose',
      list: [
        'Detection: Splunk, QRadar, Microsoft Sentinel',
        'Endpoints: Defender for Endpoint, CrowdStrike',
        'Testing: Burp Suite, Nmap, Metasploit',
        'Frameworks: ISO 27001, NIST CSF, MITRE ATT&CK',
        'Scripting: Python, PowerShell, KQL',
      ],
      paragraphsAfter: [
        'List only what you could be questioned about for ten minutes. In a security interview, somebody will.',
      ],
    },
    {
      heading: 'Certifications: exact names and honest status',
      paragraphs: [
        'Give each one its full name, issuer, year and expiry date. PortifyCV’s Certificates section has a field for each. CompTIA Security+ expires three years after you earn it, so a missing date raises the question of whether it’s still valid. Put the ones named in the advertisement first.',
        'Be careful with CISSP. It requires five years of full-time experience in at least two of its eight domains, of which a degree or an approved credential can cover one. If you’ve passed the exam without the experience, you’re an Associate of ISC2, and that’s the title to use. Someone hiring for security will know the difference.',
        'For a course or exam in progress, write "in progress" and the planned month. Don’t list one you only intend to take.',
      ],
    },
    {
      heading: 'Write about incidents without revealing them',
      paragraphs: [
        'Describe the type of incident, your part and the outcome. Leave out client names, IP addresses, product versions and anything that says where a weakness was: "Contained a ransomware outbreak at a 400-person company within 3 hours; no data was lost".',
        'Your CV is a sample of your judgement. A reader who learns too much about your last employer from it will assume you’d do the same to them.',
      ],
    },
    {
      heading: 'Security clearance in Finland',
      paragraphs: [
        'You can’t get a personnel security clearance for yourself in advance to improve your CV. The employer or another client approved by the Finnish Security Intelligence Service (Supo) applies for it, and only with your written consent. It’s in force for five years at most and ends when the job it was made for ends.',
        'So don’t present an old clearance as a current one. If an advertisement mentions vetting, a useful line is "I consent to a security clearance vetting". Mention an earlier one only if you’re allowed to, with the year.',
      ],
    },
    {
      heading: 'Hands-on proof when you’re new',
      paragraphs: [
        'A home lab, capture-the-flag results or a Hack The Box or TryHackMe profile shows you practise. PortifyCV’s Links section has its own fields for both. Add one entry under Projects that explains something you did there: "Built a small Active Directory lab, attacked it and wrote detection rules for what I found".',
        'Only write about systems you had permission to test. A story about looking around in someone else’s network ends the application.',
      ],
    },
    {
      heading: 'Moving in from IT or development',
      paragraphs: [
        'You may already do a good part of the work: reading logs, patching, managing access, reviewing code. Use the security terms for it ("log analysis", "hardening", "identity and access management") and choose the side that fits. IT support and administration lead naturally to defensive work, and development to application security.',
      ],
      linkParagraphs: [
        {
          before: 'If your background is in support or administration, see ',
          linkText: 'IT CV Examples',
          linkTo: ROUTES.itCv,
          view: 'itCv',
          after: '.',
        },
        {
          before: 'For online application systems, read the ',
          linkText: 'ATS-Friendly CV Guide',
          linkTo: ROUTES.atsGuide,
          view: 'atsGuide',
          after: '.',
        },
      ],
    },
  ],
  ctaLabel: 'Start building your CV',
  fullExamples: {
    heading: 'A full cybersecurity analyst CV',
    intro: 'The same example person in two templates. Each opens as a complete CV, and "Use this example" loads it into the builder to edit.',
  },
  ctaNote: 'No login. Nothing saved unless you choose to.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Security clearances', publisher: 'Finnish Security Intelligence Service', url: 'https://supo.fi/en/security-clearances', lang: 'en' },
      { title: 'Frequently asked questions from individuals', publisher: 'Finnish Security Intelligence Service', url: 'https://supo.fi/en/frequently-asked-questions-from-individuals', lang: 'en' },
      { title: 'CISSP experience requirements', publisher: 'ISC2', url: 'https://www.isc2.org/certifications/cissp/cissp-experience-requirements', lang: 'en' },
      { title: 'Associate of ISC2', publisher: 'ISC2', url: 'https://www.isc2.org/certifications/associate', lang: 'en' },
      { title: 'Continuing education: how long certifications are valid', publisher: 'CompTIA', url: 'https://www.comptia.org/en-us/resources/ce/learn/overview/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV Skills Examples' },
    { to: ROUTES.atsGuide, view: 'atsGuide', text: 'ATS-Friendly CV Guide' },
    { to: `${ROUTES.freeTemplates}${TECH_SEARCH}`, view: 'freeTemplates', search: TECH_SEARCH, text: 'Tech CV templates' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
  ],
}
