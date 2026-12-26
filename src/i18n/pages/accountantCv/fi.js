// The accountant CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

const BUSINESS_SEARCH = fieldSearch('business')

export default {
  kicker: 'Esimerkkejä',
  title: 'Kirjanpitäjän CV-esimerkkejä',
  intro:
    'Kirjanpitäjän CV:n lukee ihminen, joka tarkistaa asioita työkseen. Kerro täsmällisesti, mitä kirjanpitoja hoidit, montako niitä oli ja millä ohjelmalla, ja varmista, että päivämäärät ja luvut sopivat yhteen.',
  sections: [
    {
      heading: 'Kerro, millaista kirjanpitoa teet',
      paragraphs: [
        '"Kirjanpitäjä" voi tarkoittaa 40 pientä asiakasta tilitoimistossa tai yhden yrityksen konserniraportointia. Työt ovat erilaisia, ja rekrytoija haluaa tietää, kumpaan olet tottunut. Kerro se jo esittelyssä.',
      ],
      list: [
        'Tilitoimistossa: asiakkaiden määrä, koko ja toimialat sekä tehtävät, jotka hoidat alusta loppuun.',
        'Yrityksen taloushallinnossa: liikevaihto, yhtiöiden määrä ja oma osuutesi prosessista, kuten ostoreskontra, käyttöomaisuus tai konserniraportointi.',
        'Palkanlaskennassa: palkansaajat kuukaudessa, työnantajien määrä ja työehtosopimukset, jotka tunnet.',
        'Controllerin työssä: kuka raporttejasi lukee, kuinka usein ja mitä niiden perusteella päätetään.',
      ],
    },
    {
      heading: 'Esittely, josta työn laajuus selviää',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Tarkka ja numerotaitoinen kirjanpitäjä, jolla on positiivinen asenne."',
        strongLabel: 'Vahva',
        strong: '"Kirjanpitäjä, 12 vuotta tilitoimistoissa. Hoidan 45 pk-yrityksen kirjanpidon juoksevasta kirjanpidosta tilinpäätökseen, pääosin Procountorilla ja Netvisorilla."',
      },
      paragraphsAfter: [
        'Kukaan ei hae tätä työtä huolimattomana. Jälkimmäinen versio kertoo, kuinka paljon pystyt hoitamaan ja mitä ohjelmia osaat käyttää heti ensimmäisenä aamuna.',
      ],
    },
    {
      heading: 'Näin kuvaat työtä, joka toistuu joka kuukausi',
      paragraphs: [
        'Kirjanpitoa on vaikea kuvata, koska hyvä kuukausi näyttää samalta kuin edellinen. Kirjoitettavaa löytyy yleensä kolmesta asiasta: kuinka paljon, kuinka nopeasti ja mitä muutit.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Vastasin kirjanpidosta, arvonlisäverosta ja kuukausikatkoista."',
        strongLabel: 'Vahva',
        strong: '"Lyhensin kuukausikatkon 10 päivästä 5 päivään automatisoimalla täsmäytykset 45 asiakkaalle."',
      },
      paragraphsAfter: [
        'Jos et ole nopeuttanut mitään, myös määrä ja vastuu kelpaavat: "Laadin tilinpäätöksen 18 osakeyhtiölle vuodessa." "Hoidin kuukausittain 220 työntekijän palkat kahdeksassa yrityksessä." "Otin hoitaakseni asiakkaan, jonka kirjanpito oli neljä kuukautta jäljessä, ja sain sen ajan tasalle ennen seuraavaa arvonlisäveroilmoitusta."',
      ],
    },
    {
      heading: 'Varo sanaa "virheetön"',
      paragraphs: [
        'Lupaus kymmenen vuoden virheettömyydestä herättää kokeneessa lukijassa epäilyksiä, sillä korjaukset kuuluvat työhön. Kerro mieluummin jotain, minkä voi tarkistaa: ilmoitukset annettiin ajallaan, tilintarkastuksesta ei tullut huomautettavaa tai lisäsit uuden tarkistuksen löydettyäsi virheen.',
        '"Huomasin, että yhdelle toimittajalle maksettiin kahteen kertaan, ja lisäsin maksatukseen tuplalaskujen tarkistuksen" on vahvempi rivi kuin "100 %:n tarkkuus". Se näyttää, mitä teet, kun luvut eivät täsmää.',
      ],
    },
    {
      heading: 'Ohjelmat: nimeä ne ja kerro, mitä teit niillä',
      paragraphs: [
        'Rekrytoija hakee usein ensimmäisenä taloushallinnon ohjelmien nimillä, joten kirjoita tuotenimet kokonaan. Kerro sitten, miten hyvin osaat käyttää ohjelmaa: laskujen tiliöinti ja uuden asiakkaan käyttöönotto ovat eri taitoja.',
      ],
      list: [
        'Kirjanpito ja palkat: "Procountor: kirjanpito, palkanlaskenta ja uusien asiakkaiden käyttöönotto".',
        'Toiminnanohjaus: tuotteen nimi ja moduuli, jota käytit, ei pelkkä "SAP".',
        'Excel: mitä rakennat sillä, esimerkiksi täsmäytyksiä Power Querylla tai kassavirtaennusteen.',
        'Automaatio: sääntö, robotti tai integraatio, jonka otit käyttöön, ja mitä ei enää tehdä käsin.',
      ],
    },
    {
      heading: 'Näin kirjoitat KLT-pätevyyden',
      paragraphs: [
        'KLT on asiantuntijatutkinto, jonka myöntää Tili-instituuttisäätiö. Tenttiin pääsee, kun on soveltuva tutkinto ja vähintään kolme vuotta monipuolista kokemusta taloushallinnosta. Jos sinulla on KLT-pätevyys, kerro siitä nimikkeesi perässä tai CV:n ensimmäisillä riveillä, vuosiluvun kanssa.',
        'Pätevyyttä pitää ylläpitää. Työtehtävistä ja koulutuksesta raportoidaan säätiölle kolmen vuoden välein, ja ilman raportointia pätevyys voidaan lakkauttaa. Jos omasi ei ole enää voimassa, jätä se pois nimikkeestä ja kerro asia sertifikaateissa suoraan: "KLT-tutkinto suoritettu 2014, pätevyys ei voimassa".',
        'Suomen ulkopuolella lyhennettä ei tunneta. Englanniksi nimike on KLT-accountant, ja lyhyt selitys auttaa: "KLT-accountant (Finnish professional qualification in accounting, taxation and business law)".',
        'Myös tenttiin valmistautumisesta kannattaa kertoa, kunhan sitä ei voi sekoittaa valmiiseen tutkintoon: "Osallistun KLT-tenttiin lokakuussa 2027".',
      ],
    },
    {
      heading: 'Kirjanpitäjä ja tilintarkastaja ovat eri ammatteja',
      paragraphs: [
        'Jos olet tehnyt tilintarkastusta, pidä se CV:ssä erillään kirjanpidosta. Tilintarkastajan perustutkinto on HT-tutkinto, ja KHT ja JHT ovat sen jälkeen suoritettavia erikoistumistutkintoja. Tutkinnot järjestää Patentti- ja rekisterihallitus (PRH).',
        'Jos olet avustanut tilintarkastuksissa ilman tutkintoa, käytä nimikettä "tilintarkastusassistentti" ja kuvaile asiakkaita. Älä lyhennä sitä tilintarkastajaksi.',
      ],
    },
    {
      heading: 'Asiakkaat ja luottamuksellisuus',
      paragraphs: [
        'Tiedät, mitä asiakkaasi tienaavat ja paljonko heillä on velkaa, ja lukija huomaa, miten käsittelet sitä tietoa. Kuvaile asiakkaita toimialan ja koon mukaan: "ravintoloita, rakennusyrityksiä ja kaksi taloyhtiötä, liikevaihto 100 000 eurosta 8 miljoonaan euroon".',
        'Jätä pois asiakkaiden nimet ja kaikki, mistä paikallinen lukija arvaa ne. "Kaupungin ainoa telakka" on sama asia kuin nimi.',
      ],
    },
    {
      heading: 'Jos kokemuksesi on toisesta maasta',
      paragraphs: [
        'Kerro, minkä maan säännöt tunnet, sillä verotuksen ja palkanlaskennan osaaminen ei siirry maasta toiseen yhtä helposti kuin kahdenkertainen kirjanpito. "Kahdeksan vuotta kirjanpitoa Puolan lainsäädännön mukaan, IFRS-raportointia pohjoismaiselle konsernille vuodesta 2023" auttaa työnantajaa arvioimaan, paljonko opittavaa on.',
        'Nosta ensimmäiseksi IFRS, konserniraportointi tai kansainvälinen toiminnanohjausjärjestelmä. Kerro kielitaidostasi tarkasti: verohallinnon ohjeen lukeminen suomeksi ja asiakkaan neuvominen puhelimessa ovat eri tasoja.',
      ],
    },
    {
      heading: 'Ensimmäinen työ taloushallinnossa',
      paragraphs: [
        'Opiskelija ja alanvaihtaja voivat näyttää samat asiat pienemmässä mittakaavassa. Ainejärjestön, taloyhtiön tai perheyrityksen kirjanpito on oikeaa kirjanpitoa: kerro tapahtumien määrä tai budjetin koko ja se, kuka työsi tarkisti.',
        'Luettele laskentatoimen ja verotuksen kurssit nimeltä ja ohjelmat, joita niillä käytit. Kesä ostoreskontrassa, jossa käsittelit 150 laskua viikossa, ansaitsee enemmän tilaa kuin pitkä kappale kiinnostuksestasi numeroihin.',
      ],
    },
    {
      heading: 'Vältä näitä',
      list: [
        'Luvut, jotka eivät täsmää: esittelyssä 45 asiakasta ja työkokemuksessa 60. Tämä lukija huomaa sen.',
        'Sana "verotus", kun tarkoitat arvonlisäveroilmoituksia. Kerro, mitkä verot ja kenen.',
        'FAS, IFRS ja ESEF, jos et ole tehnyt niiden kanssa töitä. Niistä on helppo kysyä.',
        'Koristeellinen ulkoasu, jossa luvut ovat grafiikkana. Tavallinen teksti on helpompi tarkistaa.',
      ],
      linkParagraph: {
        before: 'Miten ohjelma lukee CV:si ennen ihmistä, selviää oppaasta ',
        linkText: 'ATS-ystävällinen CV',
        linkTo: ROUTES.atsGuide,
        view: 'atsGuide',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'Kirjanpitäjän koko CV',
    intro: 'Kuvitteellinen tilitoimiston kirjanpitäjä hillityllä, perinteisellä mallipohjalla. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'KLT-tutkinnon hakuvaatimukset', publisher: 'Taloushallintoliitto', url: 'https://taloushallintoliitto.fi/tietopankki/klt-opas/tutkinnon-hakuvaatimukset/', lang: 'fi' },
      { title: 'KLT-pätevyyden ylläpitäminen', publisher: 'Taloushallintoliitto', url: 'https://taloushallintoliitto.fi/tietopankki/klt-opas/patevyyden-yllapitaminen/', lang: 'fi' },
      { title: 'KLT englanniksi', publisher: 'Taloushallintoliitto', url: 'https://taloushallintoliitto.fi/tietopankki/klt-opas/klt-in-english/', lang: 'en' },
      { title: 'Tilintarkastajatutkinnot', publisher: 'Patentti- ja rekisterihallitus', url: 'https://www.prh.fi/fi/tilintarkastusvalvonta/tietoa_tilintarkastajatutkinnoista_ja_ohjeet_ilmoittautumiseen.html', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.freeTemplates, view: 'freeTemplates', search: BUSINESS_SEARCH, text: 'Liiketoiminnan CV-pohjat' },
    { to: ROUTES.projectManagerCv, view: 'projectManagerCv', text: 'Projektipäällikön CV-esimerkkejä' },
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV-taitojen esimerkkejä' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
  ],
}
