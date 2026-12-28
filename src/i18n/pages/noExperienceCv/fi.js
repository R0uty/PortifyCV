// The "CV with no work experience" guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'CV ilman työkokemusta',
  intro:
    'Ensimmäistä työpaikkaa hakevalta ei odoteta uraa. Työnantaja etsii merkkejä siitä, että tulet paikalle, opit ja viet asiat loppuun. Sinulla on niitä jo. Tämä opas näyttää, mistä ne löytyvät ja miten ne kirjoitetaan. Lopussa on kokonainen esimerkki.',
  sections: [
    {
      heading: 'Mikä lasketaan, kun töitä ei ole vielä ollut',
      list: [
        'Koulun tai opintojen projektit, varsinkin jos niistä on jotain näytettävää.',
        'TET-jaksot ja harjoittelut, myös yhden viikon mittaiset.',
        'Vapaaehtoistyö, seuratoiminta, valmentaminen, oppilaskunta ja ainejärjestö.',
        'Pienet palkkatyöt: lastenhoito, nurmikon leikkuu, apu torikojulla.',
        'Oma tekeminen: verkkosivu, kanava, tapahtuma, kunnostetut pyörät.',
        'Säännöllinen vastuu kotona, esimerkiksi pienemmistä sisaruksista, jos siitä on hyötyä työssä.',
      ],
      paragraphsAfter: [
        'Kirjoita ensin ylös kaikki, äläkä arvostele. Valitse sitten kolmesta viiteen asiaa, jotka ovat lähimpänä haettavaa työtä.',
      ],
    },
    {
      heading: 'Aloita vahvimmasta osiosta',
      paragraphs: [
        'Tavallisesti työkokemus on ylimpänä. Jos se jäisi melkein tyhjäksi, vaihda järjestystä: esittely, koulutus, projektit, vapaaehtoistyö ja harrastukset, taidot, kielet.',
        'Älä jätä tyhjää "Työkokemus"-otsikkoa kertomaan siitä, mitä puuttuu. Käytä otsikkoa "Kokemus" ja sijoita sen alle harjoittelut ja vapaaehtoistyö, tai jätä otsikko kokonaan pois.',
      ],
    },
    {
      heading: 'Esittely ilman työkokemusta',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Minulla ei ole vielä työkokemusta, mutta olen motivoitunut, ahkera ja nopea oppimaan."',
        strongLabel: 'Vahva',
        strong: '"Lukion viimeisen vuoden opiskelija, haen kesätyötä asiakaspalvelusta. Olen hoitanut jalkapalloseurani kahvion kassaa kaksi kautta. Puhun suomea ja englantia sekä jonkin verran ruotsia."',
      },
      paragraphsAfter: [
        'Ensimmäinen alkaa siitä, mitä puuttuu. Toinen kertoo, kuka olet, mitä haet ja mitä olet jo tehnyt. Motivoitunut voi sanoa olevansa kuka tahansa, mutta kaksi kautta kassalla on todiste.',
      ],
    },
    {
      heading: 'Kouluprojektista CV-merkintä',
      paragraphs: [
        'Kuvaa projekti kuin työpaikka: nimi, ajankohta, roolisi, mitä teit ja miten siinä kävi.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Osallistuin koulussa yrittäjyyskurssille."',
        strongLabel: 'Vahva',
        strong: '"Harjoitusyritys, yrittäjyyskurssi, syksy 2025. Vastasin rahoista neljän hengen tiimissä. Myimme joulumarkkinoilla 60 kynttiläpakettia ja jäimme hieman voitolle."',
      },
      paragraphsAfter: [
        'Kerro, mikä osuus oli sinun. Ryhmätyöstä työnantajaa kiinnostaa se, mitä sinä teit.',
      ],
    },
    {
      heading: 'Harrastukset, jotka kuuluvat CV:hen',
      paragraphs: [
        'Harrastus ansaitsee paikkansa, kun se osoittaa vastuuta tai taitoa. "Jalkapallo" kertoo vähän. "Yhdeksänvuotiaiden joukkueen valmentaja, kaksi iltaa viikossa vuodesta 2024" kertoo, että olet luotettava ja kärsivällinen ja osaat puhua vanhempien kanssa.',
        'Harrastus voi osoittaa myös pitkäjänteisyyttä: kymmenen vuotta pianonsoittoa tai musta vyö on siitä hyvä näyttö. Mainitse yksi tai kaksi tällaista ja jätä pois "elokuvat, musiikki ja matkustelu".',
      ],
    },
    {
      heading: 'Lyhyet työt ja keikat',
      paragraphs: [
        'Kaksi viikkoa marjanpoimintaa tai yksi inventaarioviikonloppu on työkokemusta. Kerro kuukausi ja tehtävä. Ensimmäiselle työnantajalle se vastaa tärkeään kysymykseen: onko tämä ihminen ollut töissä ennen?',
        'Jos keikkoja on useita, kokoa ne: "Lyhyitä töitä 2024–2026: inventaarioita, mainosten jakoa, tapahtumasiivousta". Kun saat pidemmän työpaikan, rivin voi poistaa.',
      ],
    },
    {
      heading: 'Taidot, jotka voit osoittaa',
      paragraphs: [
        'Euroopan työnvälitysverkosto EURES neuvoo vähän kokemusta omaavia luettelemaan taitoja työtehtävien sijaan, ja vain niitä, joista on hyötyä haettavassa työssä. Kerro myös, mistä taito on peräisin:',
      ],
      list: [
        '"Asiakaspalvelu: seuran kahvio, kaksi kautta."',
        '"Excel: pidin harjoitusyrityksen kirjanpitoa."',
        '"Ruotsi: selviän tavallisista asiakastilanteista."',
        '"Hygieniapassi, 2025", tai ajokortti, jos työ vaatii sen.',
      ],
    },
    {
      heading: 'Kokonainen esimerkki',
      letter: true,
      paragraphs: [
        'John Doe · Tampere · 0123456789 · john.doe@example.com',
        'Esittely: Lukion viimeisen vuoden opiskelija, haen kesätyötä kaupasta tai kahvilasta. Osaan käyttää kassaa ja palvella asiakkaita suomeksi ja englanniksi. Käytettävissä 1.6.–9.8.',
        'Koulutus: Lukio, 2023–2026. Lisäkursseja yrittäjyydestä ja englannista.',
        'Kokemus: Kahviovapaaehtoinen, jalkapalloseura, 2024–2026. Hoidin kassaa ottelupäivinä, tilasin tuotteita ja opastin kaksi uutta vapaaehtoista. TET-jakso, ruokakauppa, yksi viikko, 2022. Hyllytin tuotteita ja autoin asiakkaita löytämään ne.',
        'Projektit: Harjoitusyritys, syksy 2025. Vastasin rahoista neljän hengen tiimissä; myimme 60 kynttiläpakettia.',
        'Taidot ja kielet: Kassa, Excelin perusteet, hygieniapassi (2025). Suomi äidinkieli, englanti hyvä, ruotsi perustaso.',
        'Suosittelija: seuran kahviovastaava, yhteystiedot pyydettäessä.',
      ],
      paragraphsAfter: [
        'Teksti vie selvästi alle sivun, ja se riittää. Lyhyt CV, jossa on asiaa, on parempi kuin täytteellä venytetty sivu.',
      ],
    },
    {
      heading: 'Perustele motivaatio hakemuksessa',
      paragraphs: [
        'CV kertoo tosiasiat. Hakemuksessa kerrot, miksi haluat juuri tämän työn. Työmarkkinatori neuvoo ilman kokemusta hakevaa selventämään siinä, miten osaaminen sopii tehtävään, ja korostamaan oppimiskykyä, motivaatiota ja asennetta.',
        'Anna yksi syy, joka liittyy tähän työpaikkaan. "Olen käynyt teillä asiakkaana kymmenvuotiaasta" on parempi aloitus kuin "Haen ilmoittamaanne paikkaa".',
      ],
      linkParagraph: {
        before: 'Aloituksia ja kokonainen kirje löytyvät sivulta ',
        linkText: 'Hakemuskirjeen esimerkkejä',
        linkTo: ROUTES.coverLetterExamples,
        view: 'coverLetterExamples',
        after: '.',
      },
    },
    {
      heading: 'Mitä jätät pois, ja viimeinen tarkistus',
      list: [
        'Kokemattomuuden pahoittelu.',
        'Keksityt työpaikat ja venytetyt päivämäärät. Pienellä paikkakunnalla ne selviävät yhdellä puhelulla.',
        'Henkilötunnus, vanhempien ammatit ja koko todistus, ellei arvosanoja pyydetä ilmoituksessa.',
        'Kaksitoistavuotiaana keksitty sähköpostiosoite.',
        'Kirjoitusvirheet. Pyydä jotakuta lukemaan teksti, koska omia virheitään ei enää huomaa.',
      ],
    },
  ],
  fullExamples: {
    heading: 'Kaksi kokonaista CV:tä uran alusta',
    intro: 'Kumpikaan ei ole ollut kokoaikatyössä. CV rakentuu harjoittelusta, osa-aika- tai kesätyöstä ja omista projekteista. Avaa CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita ensimmäinen CV:si',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Neljä vinkkiä CV:hen, kun kokemusta on vähän (2021)', publisher: 'EURES', url: 'https://eures.europa.eu/four-tips-writing-cv-when-you-have-limited-experience-2021-02-26_en', lang: 'en' },
      { title: 'Vinkkejä työnhakuun', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/henkiloasiakkaat/tietoa-tyoelamasta/tyonhaku/vinkkeja-tyonhakuun', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV-taitojen esimerkkejä' },
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'Näin kirjoitat CV:n' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
    { to: ROUTES.summerJob, view: 'summerJob', text: 'Kesätyöhakemus ja CV' },
    { to: ROUTES.openApplication, view: 'openApplication', text: 'Avoin hakemus' },
    { to: ROUTES.customerServiceCv, view: 'customerServiceCv', text: 'Asiakaspalvelijan CV-esimerkkejä' },
    { to: ROUTES.warehouseCv, view: 'warehouseCv', text: 'Varastotyöntekijän ja kuljettajan CV-esimerkkejä' },
  ],
}
