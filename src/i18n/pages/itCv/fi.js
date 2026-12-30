// The IT CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

// "See also" opens the templates grid on the Tech chip (1.6.14).
const TECH_SEARCH = fieldSearch('tech')

export default {
  kicker: 'Esimerkkejä',
  title: 'IT-alan CV-esimerkkejä',
  intro:
    'Järjestelmänvalvojasta tukihenkilöön: IT-rekrytoija etsii tiettyjä järjestelmiä, ympäristön kokoa ja sertifikaatteja, ei yleisiä "tietokonetaitoja". Näin kirjoitat ne näkyviin, ja lopussa on kokonainen esimerkki-CV.',
  sections: [
    {
      heading: 'Mitä IT-rekrytoija katsoo ensimmäiseksi',
      paragraphs: [
        'Ensimmäisellä silmäyksellä rekrytoija etsii neljää asiaa: minkä kokoista ympäristöä olet tukenut, millä tasolla (1., 2. vai 3. taso), mitä järjestelmiä ja työkaluja käytit ja mitä muuttui, koska olit siellä. Jos nämä löytyvät viimeisimmän tehtäväsi kolmesta ensimmäisestä rivistä, CV on jo parempi kuin useimmat.',
      ],
    },
    {
      heading: 'Esittely, joka kertoo ympäristöstäsi',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"IT-alan ammattilainen, jolla on erinomaiset ongelmanratkaisutaidot ja kiinnostus uuteen teknologiaan."',
        strongLabel: 'Vahva',
        strong: '"Toisen tason IT-tukihenkilö, kuusi vuotta palvelupisteissä. Vastaan noin 900 käyttäjän Microsoft 365- ja Intune-ympäristöstä ja automatisoin tiketit, jotka toistuvat."',
      },
    },
    {
      heading: 'Kokemuskohta, joka näyttää mittarin',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Vastasin yrityksen IT-infrastruktuurista ja autoin työntekijöitä tietokoneongelmissa."',
        strongLabel: 'Vahva',
        strong: '"Lyhensin palvelupisteen tikettien keskimääräisen ratkaisuajan 48 tunnista 6 tuntiin uudistamalla sisäisen tietopankin ja automatisoimalla salasanojen nollaukset."',
      },
    },
    {
      heading: 'Sama malli IT:n eri tehtävissä',
      list: [
        'Järjestelmänvalvonta. Heikko: "Ylläpidin palvelimia." Vahva: "Ylläpidin 40 Windows- ja Linux-palvelinta 99,9 %:n käytettävyydellä ja automatisoin kuukausipäivitykset, mikä säästi noin 10 työtuntia kuukaudessa."',
        'Verkot. Heikko: "Hoidin yrityksen verkkoa." Vahva: "Uudistin kolmen toimipisteen verkon ja VPN:n; verkkokatkoista johtuvat tiketit vähenivät noin 70 %."',
        'Palvelupiste. Heikko: "Autoin käyttäjiä ongelmissa." Vahva: "Käsittelin noin 40 tikettiä päivässä, ja niistä 92 % ratkesi ensimmäisellä yhteydenotolla."',
      ],
    },
    {
      heading: 'Kerro ympäristöstäsi luvuin',
      paragraphs: [
        'Sama tehtävänimike voi tarkoittaa 20 tai 2 000 käyttäjän ympäristöä. Kerro koko, niin lukija näkee heti, millaiseen työhön olet tottunut:',
      ],
      list: [
        'käyttäjien määrä ("900 käyttäjää kolmessa toimipisteessä")',
        'laitteet ja palvelimet ("450 kannettavaa, 40 palvelinta")',
        'tikettimäärät ja tavoiteajat ("noin 40 tikettiä päivässä, SLA 8 tuntia")',
        'käytettävyys tai katkot ("99,9 %:n käytettävyys", "nolla suunnittelematonta katkoa vuonna 2024")',
      ],
    },
    {
      heading: 'Kerro taso, kun nimikkeet vaihtelevat',
      paragraphs: [
        'IT-nimikkeet tarkoittavat eri yrityksissä eri asioita: "IT-tuki" voi olla puhelinpalvelua tai palvelinylläpitoa. Lisää taso nimikkeen perään sulkuihin, esimerkiksi "IT-tukihenkilö (2. taso)", niin rekrytoijan ei tarvitse arvata. Jos olet siirtynyt tasolta toiselle saman työnantajan palveluksessa, listaa tehtävät erikseen, jotta eteneminen näkyy.',
      ],
    },
    {
      heading: 'Sertifikaatit omaan osioonsa ja tarkalla nimellä',
      paragraphs: [
        'CompTIA A+/Network+/Security+, Cisco CCNA, Microsoftin sertifikaatit: kirjoita ne omaan osioonsa tarkalla nimellä, myöntäjällä ja vuodella. PortifyCV:n Sertifikaatit-osiossa on kentät myöntäjälle, vuodelle ja vanhenemispäivälle ("Voimassa asti"), joten voimassaolo näkyy suoraan.',
        'Voimassaoloajat vaihtelevat. CompTIA A+, Network+ ja Security+ vanhenevat kolmessa vuodessa, ja AWS:n sertifikaatit on uusittava kolmen vuoden välein. Microsoftin roolipohjaiset sertifikaatit ovat voimassa vuoden kerrallaan, mutta Fundamentals-tason sertifikaatit eivät vanhene. Vanhentuneen voi jättää CV:hen, jos merkitset sen selvästi ("voimassa 2020–2023"), mutta ei listan kärkeen.',
      ],
    },
    {
      heading: 'Taidot, jotka kuulostavat IT:ltä, eivät toimistotaidoilta',
      paragraphs: [
        'Ryhmittele taidot alueittain, niin lukija löytää omansa nopeasti:',
      ],
      list: [
        'Järjestelmät: Active Directory, Microsoft 365, Windows Server, Linux',
        'Laitehallinta: Intune, SCCM, Jamf',
        'Verkot: TCP/IP, DNS, DHCP, VPN, palomuurit',
        'Työkalut ja prosessit: ServiceNow, Jira, ITIL',
        'Virtualisointi ja pilvi: VMware, Hyper-V, Azure',
      ],
      paragraphsAfter: [
        '"Microsoft Office" ei erotu. "Active Directoryn käyttäjähallinta 500 työaseman ympäristössä" erottuu.',
      ],
    },
    {
      heading: 'Näytä automatisointi ja dokumentointi',
      paragraphs: [
        'Parhaat IT-hakijat eivät vain korjaa samaa vikaa uudelleen, vaan estävät sen. Jos kirjoitit skriptin, joka poisti toistuvan työn, tai ohjeen, joka vähensi kysymyksiä, kerro se luvun kanssa: "PowerShell-skripti uusien tunnusten luontiin poisti noin 35 tikettiä viikossa." Tällainen rivi kertoo enemmän kuin pitkä lista työkaluja.',
      ],
    },
    {
      heading: 'Uran alussa: kotilabra ja projektit',
      paragraphs: [
        'Jos työkokemusta on vähän, oma testiympäristö on hyvä näyttö: virtuaalikoneilla rakennettu toimialue, kotiverkon VLANit tai pieni skripti, joka hoitaa jonkin arkisen tehtävän. Kirjaa ne Projektit-osioon kuten työtehtävät: mitä rakensit, millä välineillä ja mitä opit tai mikä parani.',
      ],
    },
    {
      heading: 'Yrityksen oma IT vai palveluntarjoaja?',
      paragraphs: [
        'Ne opettavat eri asioita, joten kerro, kummasta oli kyse. Yrityksen omassa IT:ssä oppii syvyyttä: tunnet yhden ympäristön, sen käyttäjät ja historian. Palveluntarjoajalla oppii laajuutta: monta asiakasta, tiukat vasteajat ja uusia ympäristöjä jatkuvasti. "Tuin 25 asiakasyritystä, joissa oli 10–300 käyttäjää" kertoo työtahdista, joka ei nimikkeestä näy.',
      ],
    },
    {
      heading: 'Osoita, että sinulle on helppo soittaa',
      paragraphs: [
        'IT-tuki on asiakaspalvelua, jossa vastaus on tekninen. Jos sinulla on asiakastyytyväisyysluku, käytä sitä. Jos ei, näytä asia tehtävän kautta: opetit toimiston väelle uuden järjestelmän, kirjoitit ohjeen, jota seurataan soittamatta, tai hoidit johdon laitteet. "Hyvät vuorovaikutustaidot" listassa ei todista mitään.',
      ],
    },
    {
      heading: 'Mitä kannattaa jättää pois',
      list: [
        'Järjestelmät, joita kukaan ei enää käytä, ellei työ ole niiden korvaamista.',
        'Jokainen kerran avattu työkalu. Lyhyempi lista on uskottavampi.',
        'Palvelinten nimet, IP-alueet ja muut tiedot työnantajan ympäristöstä.',
        'Tähdet taitojen perässä. "Linux, päivittäin viiden vuoden ajan" kertoo enemmän kuin neljä tähteä.',
      ],
    },
    {
      heading: 'Tee CV:stä helppo ohjelman lukea',
      paragraphs: [
        'Moni työnantaja ottaa hakemukset vastaan rekrytointijärjestelmällä. Selkeät otsikot, yksi palsta ja ilmoituksen mukaan kirjoitetut työkalujen nimet auttavat sekä ohjelmaa että ihmistä, joka lukee sen jälkeen.',
      ],
      linkParagraphs: [
        {
          before: 'Lue ',
          linkText: 'ATS-ystävällinen CV-opas',
          linkTo: ROUTES.atsGuide,
          view: 'atsGuide',
          after: ' ja tarkista oma CV:si ennen kuin haet.',
        },
      ],
    },
  ],
  ctaLabel: 'Aloita CV:si rakentaminen',
  ctaNote: 'Ei kirjautumista. Mitään ei tallenneta, ellet itse tallenna.',
  fullExamples: {
    heading: 'Kokonainen IT-tukihenkilön CV',
    intro: 'Sama esimerkkihenkilö kahdessa pohjassa: kuuden vuoden palvelupistekokemus, ympäristön koko luvuin, automatisointi ja voimassaolevat sertifikaatit. "Käytä tätä esimerkkiä" lataa sen editoriin muokattavaksi.',
  },
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Sertifikaattien voimassaolo ja uusiminen', publisher: 'CompTIA', url: 'https://www.comptia.org/en-us/resources/ce/learn/overview/', lang: 'en' },
      { title: 'Usein kysyttyä sertifikaattien uusimisesta', publisher: 'Microsoft', url: 'https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification-faq', lang: 'en' },
      { title: 'Usein kysyttyä sertifikaateista', publisher: 'AWS', url: 'https://aws.amazon.com/certification/faqs/', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV:n taito-osion esimerkit' },
    { to: ROUTES.projectManagerCv, view: 'projectManagerCv', text: 'Projektipäällikön CV-esimerkkejä' },
    { to: ROUTES.atsGuide, view: 'atsGuide', text: 'ATS-ystävällinen CV-opas' },
    { to: `${ROUTES.freeTemplates}${TECH_SEARCH}`, view: 'freeTemplates', search: TECH_SEARCH, text: 'Tekniikan ja IT-alan CV-pohjat' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkit aloittain' },
  ],
}
