// The warehouse worker and driver CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Esimerkkejä',
  title: 'Varastotyöntekijän ja kuljettajan CV-esimerkkejä',
  intro:
    'Varasto- ja kuljetusalalla CV:stä tarkistetaan ensin, mitkä kortit ja pätevyydet ovat voimassa, mitä trukkeja ja järjestelmiä osaat ja mihin vuoroihin pääset. Kun ne ovat selvillä, lukija etsii ihmistä, joka on huolellinen ja tulee ajoissa töihin. Näin näytät molemmat yhdellä sivulla.',
  sections: [
    {
      heading: 'Kortit ja pätevyydet alkuun',
      paragraphs: [
        'Kokoa lähelle CV:n alkua lyhyt lista kaikesta, minkä ansiosta voit aloittaa työt, ja lisää jokaiseen päättymispäivä. Maanantain vuoroa täyttävä työnjohtaja ei etsi niitä kakkossivulta.',
      ],
      list: [
        'Ajokorttiluokat: B, BE, C1, C, CE.',
        'Kuorma-auton kuljettajan ammattipätevyys ja sen päättymispäivä.',
        'Digipiirturin kuljettajakortti ja sen päättymispäivä.',
        'Trukkikoulutus: trukkityypit ja vuosi.',
        'Työturvallisuuskortti ja sen päättymispäivä.',
        'Vaarallisten aineiden ADR-ajolupa ja sen luokat, jos sinulla on se.',
      ],
      paragraphsAfter: [
        'PortifyCV:ssä jokaisella sertifikaatilla on päättymispäivälle oma kenttä, "Voimassa asti". Kun täytät sen, päivä näkyy kaikissa mallipohjissa, joissa on sertifikaattiosio: "Voimassa 5/2029 asti". Kortin numeroa ei tarvitse kukaan vielä tässä vaiheessa.',
      ],
    },
    {
      heading: 'Kuorma-autoon ei riitä pelkkä ajokortti',
      paragraphs: [
        'Ammattikseen kuorma-autoa ajava tarvitsee ajokortin lisäksi ammattipätevyyden. C-luokka riittää kuorma-autoon ja CE-luokka yhdistelmään. C1 ja C1E ovat pienempiä autoja varten.',
        'Ammattipätevyys on voimassa viisi vuotta, ja sitä ylläpidetään 35 tunnin jatkokoulutuksella sinä aikana. Pelkkä koulutus ei todista pätevyyttä, vaan tarvitset ammattipätevyyskortin tai merkinnän ajokorttiin. Kirjoita siis, mitä sinulla on: "Tavaraliikenteen ammattipätevyys voimassa 9/2029 asti".',
        'Jos pätevyys on vanhentunut, älä peittele sitä. Jatkokoulutus palauttaa sen, ja "35 tunnin koulutus varattu helmikuulle" kertoo työnantajalle, milloin voit ajaa.',
      ],
    },
    {
      heading: 'Trukkiluvan antaa työnantaja',
      paragraphs: [
        'Virallista trukkikorttia ei Suomessa ole, vaikka sellaisesta puhutaan. Asetuksen mukaan trukin käyttämiseen tarvitaan työnantajan kirjallinen lupa, ja työnantajan on ensin varmistettava, että osaat ajaa turvallisesti. Edellisen työpaikan lupa ei siis siirry mukanasi seuraavaan.',
        'Koulutus ja kokemus siirtyvät. Moni työnantaja haluaa nähdä myös trukkikoulutuksesta saadun kortin, joten kerro molemmat:',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Trukkikortti."',
        strongLabel: 'Vahva',
        strong: '"Trukkikoulutus 2023. Kolme vuotta työntömasto- ja vastapainotrukilla, hyllyt 10 metriin asti."',
      },
    },
    {
      heading: 'Työturvallisuuskortti',
      paragraphs: [
        'Kortin saa yhden päivän kurssilla ja kokeella, ja se on voimassa viisi vuotta. Se on vapaaehtoinen, mutta moni tilaajayritys vaatii sen kaikilta, jotka työskentelevät sen alueella. Vuokratyössä kortti ratkaisee usein, voidaanko sinut lähettää kohteeseen jo huomenna.',
        'Tarkista kortin päiväys ennen hakemista. Jos se vanhenee parin kuukauden sisällä, varaa kurssi nyt ja mainitse siitä.',
      ],
    },
    {
      heading: 'Kuvaile varasto yhdellä rivillä',
      paragraphs: [
        'Alan tunteva lukija näkee yhdestä rivistä, pärjäisitkö hänen varastossaan:',
        '"Elintarvikkeiden kylmävarasto, 9 000 nimikettä, puhekeräily. Kaksi vuoroa, noin 40 keräilijää."',
      ],
      list: [
        'Mitä varastoitiin: ruokaa, varaosia, rakennustarvikkeita, paketteja, vaatteita.',
        'Olosuhteet: kylmä, pakkanen, ulkovarasto, korkeat hyllyt.',
        'Keräilytapa: paperi, käsipääte, puhe, valo-ohjaus.',
        'Järjestelmän nimi, jos käytit sellaista.',
        'Oma osuutesi: vastaanotto, hyllytys, keräily, pakkaus, lastaus, inventaario, palautukset.',
      ],
    },
    {
      heading: 'Nopeus ja tarkkuus yhdessä',
      paragraphs: [
        'Keräilyteho kertoo jotain vasta, kun tietää, mitä kerättiin. 150 riviä tunnissa on eri asia pikkupaketeilla kuin jauhosäkeillä. Kerro teho, tuotteet ja se, kuinka usein keräily meni oikein.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Nopea ja tarkka keräilijä."',
        strongLabel: 'Vahva',
        strong: '"Keräsin kylmävarastossa noin 140 riviä tunnissa, kun tavoite oli 120. Virheitä oli 2 tuhatta riviä kohti."',
      },
      paragraphsAfter: [
        'Jos työpaikalla ei mitattu, käytä jotain, minkä voit laskea itse: vuorossa lastatut autot, vastaanotetut lavat tai vuosi-inventaarion ero.',
      ],
    },
    {
      heading: 'Kuljettaja: reitti kertoo eniten',
      list: [
        'Auto: "18 tonnin kuorma-auto, perälautanostin" tai "pakettiauto, 3,5 tonnia".',
        'Reitti: kaupunkijakelu, 25 pysähdystä, tai yöajo kahden terminaalin välillä.',
        'Tavara: paketteja, kylmäkuljetuksia, puutavaraa, huonekaluja asuntoon kannettuna.',
        'Mitä teit ajamisen lisäksi: lastaus, kuorman sidonta, rahtikirjat, maksut, asiakkaiden kanssa sopiminen.',
        'Ajohistoria: vuodet ilman omaa syytä olevaa vahinkoa, jos niin on.',
      ],
      paragraphsAfter: [
        '"Jakelukuljettaja, Tampereen seutu, 20–25 pysähdystä päivässä, kylmäkuljetukset, purku pumppukärryllä" on parempi kuvaus kuin viisi yleistä kohtaa.',
      ],
    },
    {
      heading: 'Turvallisuus yhtenä tekona',
      paragraphs: [
        '"Noudatan turvallisuusohjeita" on vähintä, mitä keneltäkään odotetaan. Yhdestä esimerkistä näkee, että myös ajattelet asiaa: ilmoitit vääntyneestä hyllypylväästä, ehdotit peiliä kulmaan, jonka taakse ei näe, tai jätit hajoavan lavan lastaamatta ja kerroit miksi.',
        'Jos olet ollut työsuojeluvaltuutettu, työpaikan ensiapuvastaava tai uusien perehdyttäjä, anna sille oma rivi.',
      ],
    },
    {
      heading: 'Vuokratyö ja lyhyet sopimukset',
      paragraphs: [
        'Merkitse työnantajaksi vuokrayritys ja kohteet sen alle: "Varastotyöntekijä, Example Oy (vuokratyö), 2023–2025. Kohteet: elintarvikevarasto, pakettiterminaali, varaosavarasto." Kolme kohdetta saman otsikon alla näyttää vakaalta. Kolme erillistä kahden kuukauden työtä ei näytä, vaikka työ olisi sama.',
        'Jos asiakas pyysi juuri sinua tai tarjosi omaa sopimusta, kerro se.',
      ],
    },
    {
      heading: 'Vuorot, työmatka ja aloituspäivä',
      paragraphs: [
        'Kerro, mitä vuoroja voit tehdä ja miten pääset töihin viideksi aamulla. Moni varasto on kaukana bussireiteistä, joten "oma auto, matka 20 minuuttia" vastaa kysymykseen, joka työnantajan pitäisi muuten esittää.',
        'Yksi sivu riittää tällä alalla lähes kaikille. Jos haet ulkomailta, lisää työnteko-oikeutesi Suomessa ja kielet, joilla ymmärrät työohjeet.',
      ],
      linkParagraph: {
        before: 'Luvista ja työnhakupaikoista kerrotaan oppaassa ',
        linkText: 'Töihin Suomeen ulkomailta',
        linkTo: ROUTES.jobsInFinland,
        view: 'jobsInFinland',
        after: '.',
      },
    },
    {
      heading: 'Vältä näitä',
      list: [
        'Vanhentuneet kortit ilman päiväystä. Työnantaja huomaa ne ensimmäisenä aamuna.',
        '"Hyvä fyysinen kunto" taitona. Kerro, millaista työ oli: "10–20 kilon nostoja läpi vuoron".',
        'Kuvat korteista hakemuksen liitteenä. Niissä on henkilötietoja, eikä niitä vielä tarvita.',
        'Puhelinnumero ilman maatunnusta tai vastaamatta jätetyt tuntemattomat numerot. Tällä alalla soitetaan.',
      ],
    },
  ],
  fullExamples: {
    heading: 'Varastotyöntekijän ja kuljettajan koko CV',
    intro: 'Kuvitteellinen työntekijä, joka keräilee ja lastaa elintarvikevarastossa ja ajaa myös jakeluautoa. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Haluan kuorma-auton kuljettajaksi', publisher: 'Traficom', url: 'https://www.traficom.fi/fi/liikenne/tieliikenne/haluan-kuorma-auton-kuljettajaksi', lang: 'fi' },
      { title: 'Ammattipätevyyden ylläpitämiseksi vaadittava koulutus', publisher: 'Traficom', url: 'https://www.traficom.fi/fi/liikenne/tieliikenne/kuorma-ja-linja-auton-kuljettajien-ammattipatevyyden-yllapitamiseksi', lang: 'fi' },
      { title: 'Digitaalinen ajopiirturi ja piirturikortit', publisher: 'Traficom', url: 'https://www.traficom.fi/fi/tieliikenteen-turvallisuus-ja-valvonta/digitaalinen-ajopiirturi-ja-piirturikortit', lang: 'fi' },
      { title: 'Valtioneuvoston asetus työvälineiden turvallisesta käytöstä 403/2008, 14 a §', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/2008/403', lang: 'fi' },
      { title: 'Turvallinen trukkityö', publisher: 'Työturvallisuuskeskus', url: 'https://ttk.fi/wp-content/uploads/2022/04/Turvallinen-trukkityo.pdf', lang: 'fi' },
      { title: 'Työturvallisuuskortti', publisher: 'Työturvallisuuskeskus', url: 'https://tyoturvallisuuskortti.fi/', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Töihin Suomeen ulkomailta' },
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV ilman työkokemusta' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Alanvaihtajan CV' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
  ],
}
