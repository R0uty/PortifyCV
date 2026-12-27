// The employment gaps guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Aukko CV:ssä: näin selität sen',
  intro:
    'Melkein jokaisen työuralla on jossain aukko. Lukijaa häiritsee harvoin itse aukko, vaan se, että sen syytä joutuu arvailemaan. Yleensä yksi rauhallinen rivi riittää. Tässä oppaassa kerrotaan, milloin se kannattaa kirjoittaa, mitä siihen laitetaan ja mitä sinun ei tarvitse kertoa.',
  sections: [
    {
      heading: 'Mitkä aukot kaipaavat selitystä',
      list: [
        'Alle kolme kuukautta: ei mitään. Työpaikan vaihtaminen vie aikaa, ja kaikki tietävät sen.',
        'Kolmesta kuuteen kuukautta: vain jos aukko on tuore tai niitä on useita.',
        'Yli puoli vuotta viime vuosina: kyllä, yksi rivi.',
        'Yli kymmenen vuotta sitten: ei. Kukaan ei kysy.',
      ],
      paragraphsAfter: [
        'Nämä ovat nyrkkisääntöjä, eivät virallisia rajoja. Mitä tuoreempi aukko on, sitä enemmän selityksestä on apua.',
      ],
    },
    {
      heading: 'Sijoita se aikajanalle',
      paragraphs: [
        'Lisää aukko lyhyenä merkintänä työpaikkojen väliin ja kirjoita päivämäärät samassa muodossa. Lukija etenee vuosi kerrallaan alaspäin, ja vastaus on valmiina, kun kysymys herää.',
        'Yksi tai kaksi riviä riittää. Pitkä selitys saa aukon näyttämään suuremmalta asialta kuin työsi.',
      ],
    },
    {
      heading: 'Valmiita muotoiluja',
      list: [
        'Perhevapaa: "Perhevapaa, 3/2023–8/2024."',
        'Opinnot: "Päätoimiset taloushallinnon opinnot, 9/2022–5/2023."',
        'Työttömyys: "Työnhaussa 1/2025–6/2025. Suoritin palkanlaskennan kurssin ja hoidin vapaaehtoisena urheiluseuran kirjanpitoa."',
        'Läheisen hoito: "Läheisen hoitaminen, 2023. Tilanne on päättynyt, ja olen käytettävissä kokoaikaisesti."',
        'Sairaus: "Tauko työelämästä, 2024. Täysin työkykyinen tammikuusta 2025."',
        'Muutto maasta toiseen: "Muutto Suomeen ja päätoimiset suomen kielen opinnot, 8/2024–6/2025 (YKI taso 3)."',
        'Matkustelu tai oma aika: "Suunniteltu tauko työelämästä, 2022."',
      ],
      paragraphsAfter: [
        'Jokainen kertoo, mistä ajasta on kyse, ja loppuu siihen. Yksikään ei pyytele anteeksi.',
      ],
    },
    {
      heading: 'Sama aukko kahdella tavalla',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Valitettavasti minut irtisanottiin, enkä löytänyt töitä kahdeksaan kuukauteen lukuisista hakemuksista huolimatta."',
        strongLabel: 'Vahva',
        strong: '"Työ päättyi, kun Tampereen toimipiste suljettiin 10/2024. Työnhaussa 6/2025 asti; suoritin projektijohtamisen sertifikaatin."',
      },
      paragraphsAfter: [
        'Molemmat ovat totta. Jälkimmäinen kertoo syyn yritystä koskevana tosiasiana ja päättyy siihen, mitä teit. Koko toimipisteen sulkeminen ei kerro mitään sinun työstäsi.',
      ],
    },
    {
      heading: 'Jos et tehnyt mitään "hyödyllistä"',
      paragraphs: [
        'Vaikeaa vuotta ei tarvitse kääntää menestystarinaksi. "Tauko työelämästä" on riittävä selitys. Sen peitoksi keksitty toiminimi ei ole, sillä seuraavaksi kysytään asiakkaista.',
        'Mieti silti vielä kerran. Kurssi, ensiapukortti, sukulaisen remontti, taloyhtiön hallituksen jäsenyys: pienetkin asiat käyvät, jos ne ovat totta ja sopivat työhön.',
      ],
    },
    {
      heading: 'Monta lyhyttä työtä ja aukkoja niiden välissä',
      paragraphs: [
        'Määräaikaisissa töissä, kausitöissä ja vuokratyössä aukot kuuluvat asiaan. Kokoa työt yhteen: "Määräaikaisia logistiikka-alan töitä, 2021–2024", ja sen alle työnantajat ja tehtävät. Silloin aika näyttää yhtenäiseltä työjaksolta, mitä se olikin.',
        'Lisää nimikkeen perään "(määräaikainen)", jos työ oli lyhyt sopimuksen takia. Muuten lukija voi luulla, että lähdit kesken.',
      ],
    },
    {
      heading: 'Mitä työnantaja saa kysyä',
      paragraphs: [
        'Laki yksityisyyden suojasta työelämässä koskee soveltuvin osin myös työnhakijoita. Työnantaja saa käsitellä vain työsuhteen kannalta välittömästi tarpeellisia henkilötietoja, eikä suostumuksesi muuta sitä. Tiedot on kerättävä ensisijaisesti sinulta itseltäsi. Muualta kerääminen vaatii yleensä suostumuksesi, ja tiedoista on kerrottava sinulle ennen kuin niitä käytetään päätöksenteossa.',
        'Työmarkkinatorin mukaan haastattelussa ei tarvitse vastata kysymyksiin terveydentilasta, perhesuhteista tai perhesuunnitelmista. Harvinaisia poikkeuksia ovat tilanteet, joissa asialla on olennaista vaikutusta työhön.',
        '"Pidin tauon henkilökohtaisista syistä, ja se on nyt ohi" on siis kelpo vastaus. Päätät itse, kerrotko enemmän. Tämä on yleistä tietoa eikä oikeudellista neuvontaa; yksittäisessä tapauksessa auttavat ammattiliitto ja työsuojeluviranomainen.',
      ],
    },
    {
      heading: 'Haastattelussa',
      paragraphs: [
        'Valmistele kaksi lausetta: mistä ajasta oli kyse ja miksi olet nyt valmis. Siirry sitten puhumaan työstä.',
        '"Olin lasten kanssa kotona puolitoista vuotta. He aloittivat päiväkodissa elokuussa, ja siitä lähtien olen etsinyt juuri tällaista tehtävää." Sano se etukäteen muutaman kerran ääneen, niin se tulee yhtä rauhallisesti kuin kaikki muukin.',
      ],
    },
    {
      heading: 'Älä piilota sitä',
      paragraphs: [
        'Tavalliset temput kääntyvät helposti itseä vastaan. Neljällä kuukaudella venytetty työsuhde paljastuu yhdellä puhelulla entiselle työnantajalle. Jos aukon kohdalla on pelkät vuodet ja muualla kuukaudetkin, katse osuu juuri siihen.',
        'Pelkät vuodet käyvät hyvin, jos käytät niitä kaikissa työpaikoissa. Se on rehellinen tapa pitää sivu rauhallisena, kunhan kerrot kuukaudet, kun joku kysyy.',
      ],
    },
    {
      heading: 'Milloin asia kuuluu hakemukseen',
      paragraphs: [
        'Jos aukko on tuore ja pitkä tai vaihdat sen jälkeen alaa, hakemuksessa on sille enemmän tilaa kuin CV:ssä. Kirjoita yksi lause keskelle, älä alkuun, ja jatka siitä, mitä sinulla on nyt tarjota.',
      ],
      linkParagraph: {
        before: 'Katso sivulta ',
        linkText: 'Hakemuskirjeen esimerkkejä',
        linkTo: ROUTES.coverLetterExamples,
        view: 'coverLetterExamples',
        after: ', miten muu kirje rakentuu sen ympärille.',
      },
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Laki yksityisyyden suojasta työelämässä (759/2004), 2–4 §', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/2004/759', lang: 'fi' },
      { title: 'Usein kysyttyä: työelämä', publisher: 'Tietosuojavaltuutetun toimisto', url: 'https://tietosuoja.fi/usein-kysyttya-tyoelama', lang: 'fi' },
      { title: 'Vinkkejä työnhakuun', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/henkiloasiakkaat/tietoa-tyoelamasta/tyonhaku/vinkkeja-tyonhakuun', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'Näin kirjoitat CV:n' },
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV ilman työkokemusta' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Hakemuskirjeen esimerkkejä' },
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Suomalaisen CV:n esimerkkejä' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Alanvaihtajan CV' },
    { to: ROUTES.references, view: 'references', text: 'Suosittelijat ja työtodistus' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Työhaastattelun kysymykset' },
  ],
}
