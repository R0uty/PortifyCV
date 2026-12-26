// The cybersecurity CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

// "See also" opens the templates grid on the Tech chip (1.6.14).
const TECH_SEARCH = fieldSearch('tech')

export default {
  kicker: 'Esimerkkejä',
  title: 'Tietoturva-alan CV-esimerkkejä',
  intro:
    'Tietoturva-alan CV:stä pitää selvitä, mitä suojaat, testaat tai hallinnoit, millä työkaluilla, ja että sinulle voi uskoa arkaluonteista tietoa. Viimeisen osalta CV on jo ensimmäinen koe.',
  sections: [
    {
      heading: 'Kerro, millä puolella tietoturvaa työskentelet',
      paragraphs: [
        '"Kyberturvallisuus" kattaa hälytysten lukijat, luvan kanssa järjestelmiin murtautuvat testaajat ja ohjeistusten kirjoittajat. Tee puolesi selväksi nimikkeessä ja esittelyssä, sillä jokaisesta haetaan eri näyttöjä:',
      ],
      list: [
        'Puolustus (SOC-analyytikko, poikkeamien käsittelijä): määrät, vasteajat ja kirjoittamasi tunnistussäännöt.',
        'Testaus (tunkeutumistestaaja): kohteiden tyypit, kirjoittamasi raportit ja korjatut löydökset.',
        'Toteutus (pilvi-, identiteetti- tai sovellustietoturva): mitä rakensit tai kovensit ja kuinka moneen järjestelmään.',
        'Hallinta ja vaatimustenmukaisuus: viitekehykset, auditoinnit, joihin osallistuit, ja niiden tulos.',
      ],
    },
    {
      heading: 'Esittely, josta selviää tehtävä',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Kyberturvallisuuden ammattilainen, jonka intohimona on suojella organisaatioita uhkilta."',
        strongLabel: 'Vahva',
        strong: '"SOC-analyytikko, neljä vuotta tietoturvapalveluja tuottavassa yrityksessä. Luokittelen noin 200 hälytystä viikossa 15 asiakasverkosta ja kirjoitan tiimini käyttämät tunnistussäännöt Microsoft Sentineliin."',
      },
    },
    {
      heading: 'Kokemuksen kuvaus, joka kertoo mitä teit',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Vastasin yrityksen tietoturvasta ja uhkien seurannasta."',
        strongLabel: 'Vahva',
        strong: '"Johdin 400 työntekijää tavoittaneen tietojenkalastelukampanjan selvitystä, rajasin sen 3 tunnissa ja kirjoitin SIEM-säännöt, jotka tunnistavat saman kaavan."',
      },
      paragraphsAfter: [
        'Hyvässä kuvauksessa on kolme osaa: mitä tapahtui tai mikä oli uhattuna, mitä teit ja mikä on nyt toisin. Viimeinen jää useimmilta pois.',
      ],
    },
    {
      heading: 'Luvut, joissa on tietoturvassa järkeä',
      paragraphs: [
        '"Estin 100 % hyökkäyksistä" herättää kokeneessa lukijassa epäilyksen. Parempi luku kuvaa työtä: suojatut päätelaitteet tai käyttäjät, käsitellyt hälytykset, havaitsemiseen ja rajaamiseen kulunut aika, korjatut kriittiset löydökset tai poistetut turhat hälytykset. "Säädin 30 sääntöä ja puolitin väärät hälytykset" osoittaa myös harkintaa.',
      ],
    },
    {
      heading: 'Taidot: työkalut ja mihin niitä käytät',
      list: [
        'Havainnointi: Splunk, QRadar, Microsoft Sentinel',
        'Päätelaitteet: Defender for Endpoint, CrowdStrike',
        'Testaus: Burp Suite, Nmap, Metasploit',
        'Viitekehykset: ISO 27001, NIST CSF, MITRE ATT&CK',
        'Skriptaus: Python, PowerShell, KQL',
      ],
      paragraphsAfter: [
        'Luettele vain ne, joista pystyt keskustelemaan kymmenen minuuttia. Tietoturva-alan haastattelussa joku kyllä kysyy.',
      ],
    },
    {
      heading: 'Sertifikaatit: tarkka nimi ja oikea tilanne',
      paragraphs: [
        'Kerro jokaisesta koko nimi, myöntäjä, vuosi ja vanhenemispäivä. PortifyCV:n Sertifikaatit-osiossa on niille kentät. CompTIA Security+ vanhenee kolmen vuoden kuluttua suorittamisesta, joten puuttuva päivä saa kysymään, onko se enää voimassa. Laita ilmoituksessa mainitut ensimmäisiksi.',
        'Ole tarkkana CISSP:n kanssa. Se edellyttää viiden vuoden työkokemusta vähintään kahdelta sen kahdeksasta osa-alueesta, ja tutkinto tai hyväksytty sertifikaatti voi korvata siitä vuoden. Jos olet läpäissyt kokeen ilman kokemusta, nimikkeesi on Associate of ISC2, ja sitä kuuluu käyttää. Tietoturvaan rekrytoiva tietää eron.',
        'Jos kurssi tai koe on kesken, kirjoita "kesken" ja suunniteltu kuukausi. Älä luettele sellaista, jonka vasta aiot suorittaa.',
      ],
    },
    {
      heading: 'Kerro poikkeamista paljastamatta niitä',
      paragraphs: [
        'Kuvaa poikkeaman tyyppi, oma osuutesi ja lopputulos. Jätä pois asiakkaiden nimet, IP-osoitteet, tuoteversiot ja kaikki, mikä kertoo heikkouden paikan: "Rajasin kiristyshaittaohjelman leviämisen 400 hengen yrityksessä 3 tunnissa; tietoja ei menetetty".',
        'CV on näyte arvostelukyvystäsi. Jos siitä oppii liikaa edellisestä työnantajastasi, lukija olettaa, että kerrot hänestäkin yhtä paljon.',
      ],
    },
    {
      heading: 'Turvallisuusselvitys',
      paragraphs: [
        'Henkilöturvallisuusselvitystä ei voi hankkia itselleen etukäteen CV:n vahvistukseksi. Sitä hakee työnantaja tai muu suojelupoliisin hyväksymä asiakas, ja vain kirjallisella suostumuksellasi. Selvitys on voimassa enintään viisi vuotta ja päättyy, kun tehtävä, jota varten se tehtiin, päättyy.',
        'Älä siis esitä vanhaa selvitystä voimassa olevana. Jos ilmoituksessa mainitaan selvitys, hyödyllinen rivi on "Suostun turvallisuusselvitykseen". Aiemmasta kannattaa kertoa vain, jos saat, ja vuoden kanssa.',
      ],
    },
    {
      heading: 'Näyttöä, kun olet alalla uusi',
      paragraphs: [
        'Kotilabra, CTF-kilpailujen tulokset tai Hack The Box- tai TryHackMe-profiili osoittavat, että harjoittelet. PortifyCV:n Linkit-osiossa on kummallekin oma kenttä. Lisää Projekteihin yksi kohta, joka kertoo, mitä teit: "Rakensin pienen Active Directory -labran, hyökkäsin siihen ja kirjoitin löydöksille tunnistussäännöt".',
        'Kerro vain järjestelmistä, joiden testaamiseen sinulla oli lupa. Tarina toisen verkossa tutkiskelusta päättää haun siihen.',
      ],
    },
    {
      heading: 'Siirtyminen IT:stä tai ohjelmistokehityksestä',
      paragraphs: [
        'Teet ehkä jo ison osan työstä: luet lokeja, asennat päivityksiä, hallitset käyttöoikeuksia, katselmoit koodia. Käytä niistä tietoturvan termejä ("lokianalyysi", "koventaminen", "identiteetin- ja pääsynhallinta") ja valitse taustaasi sopiva puoli. IT-tuesta ja ylläpidosta on luonteva tie puolustavaan työhön, ohjelmistokehityksestä sovellustietoturvaan.',
      ],
      linkParagraphs: [
        {
          before: 'Jos taustasi on tuessa tai ylläpidossa, katso ',
          linkText: 'IT-alan CV-esimerkit',
          linkTo: ROUTES.itCv,
          view: 'itCv',
          after: '.',
        },
        {
          before: 'Verkkolomakkeita varten lue ',
          linkText: 'ATS-ystävällinen CV-opas',
          linkTo: ROUTES.atsGuide,
          view: 'atsGuide',
          after: '.',
        },
      ],
    },
  ],
  ctaLabel: 'Aloita CV:si rakentaminen',
  fullExamples: {
    heading: 'Kokonainen tietoturva-analyytikon CV',
    intro: 'Sama esimerkkihenkilö kahdessa pohjassa. Kumpikin avautuu valmiina CV:nä, ja "Käytä tätä esimerkkiä" lataa sen editoriin muokattavaksi.',
  },
  ctaNote: 'Ei kirjautumista. Mitään ei tallenneta, ellet itse tallenna.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Turvallisuusselvitykset', publisher: 'Suojelupoliisi', url: 'https://supo.fi/turvallisuusselvitykset', lang: 'fi' },
      { title: 'Usein kysyttyä henkilöille', publisher: 'Suojelupoliisi', url: 'https://supo.fi/en/frequently-asked-questions-from-individuals', lang: 'en' },
      { title: 'CISSP:n kokemusvaatimukset', publisher: 'ISC2', url: 'https://www.isc2.org/certifications/cissp/cissp-experience-requirements', lang: 'en' },
      { title: 'Associate of ISC2', publisher: 'ISC2', url: 'https://www.isc2.org/certifications/associate', lang: 'en' },
      { title: 'Sertifikaattien voimassaolo ja uusiminen', publisher: 'CompTIA', url: 'https://www.comptia.org/en-us/resources/ce/learn/overview/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV:n taito-osion esimerkkejä' },
    { to: ROUTES.atsGuide, view: 'atsGuide', text: 'ATS-ystävällinen CV-opas' },
    { to: `${ROUTES.freeTemplates}${TECH_SEARCH}`, view: 'freeTemplates', search: TECH_SEARCH, text: 'Tekniikan ja IT-alan CV-pohjat' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
  ],
}
