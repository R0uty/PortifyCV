// "Töihin Suomeen ulkomailta": for returning Finns and Finnish speakers
// abroad. Its own text, not a translation of en.js, in the same shape.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Töihin Suomeen ulkomailta',
  intro:
    'Kun haet töitä Suomesta ulkomailta käsin, työnantajalla on kaksi kysymystä: mitä ulkomailla tehty työ täällä tarkoittaa, ja milloin olet oikeasti paikalla? Tämä opas on paluumuuttajille ja muille suomea puhuville. Se auttaa vastaamaan molempiin.',
  sections: [
    {
      heading: 'Missä järjestyksessä edetä',
      list: [
        'Selvitä, onko ammattisi Suomessa säännelty ja kelpaako ulkomainen tutkintosi.',
        'Päivitä CV suomeksi ja tarkista nimikkeet.',
        'Päätä muuton ajankohta edes kuukauden tarkkuudella.',
        'Hae, ja kerro hakemuksessa, milloin voit aloittaa.',
        'Kun paikka on varma: muuttoilmoitus ja verokortti.',
      ],
      paragraphsAfter: [
        'Kaksi ensimmäistä voi tehdä kaukana kotoa jo kuukausia ennen muuttoa, ja ne vievät eniten aikaa.',
      ],
    },
    {
      heading: 'Oikeus työskennellä Suomessa',
      paragraphs: [
        'Suomen kansalainen voi aloittaa työt heti. Myös EU- ja ETA-maiden sekä Sveitsin kansalaiset voivat työskennellä ilman oleskelulupaa. Yli kolmen kuukauden oleskelu rekisteröidään Maahanmuuttovirastossa, Pohjoismaiden kansalaisilla Digi- ja väestötietovirastossa.',
        'Jos puolisosi tulee EU:n ulkopuolelta, hänen oleskelulupansa on oma asiansa, ja se kannattaa selvittää ennen kuin lupaat aloituspäivän.',
        'Entiset Suomen kansalaiset ja suomalaisten jälkeläiset voivat joissakin tapauksissa saada oleskeluluvan juuriensa perusteella. Ehdot ja maksut löytyvät alla olevista lähteistä ja Maahanmuuttoviraston sivuilta.',
      ],
    },
    {
      heading: 'Kelpaako ulkomainen tutkinto?',
      paragraphs: [
        'Opettajat, lääkärit, sairaanhoitajat ja eräät muut tarvitsevat suomalaisen viranomaisen päätöksen ennen kuin voivat toimia ammatissaan. Tämä koskee myös Suomen kansalaista, joka on opiskellut ulkomailla. Päätös voidaan tarvita myös virkaan, johon laki vaatii korkeakoulututkinnon. Käsittely voi kestää kuukausia.',
        'Useimmissa muissa töissä työnantaja arvioi tutkinnon itse. Auta häntä: kirjoita alkuperäinen nimi, lyhyt suomenkielinen selitys ja opintojen kesto.',
      ],
      linkParagraphs: [
        {
          before: 'Hoitoalalle hakevan kannattaa lukea ',
          linkText: 'sairaanhoitajan CV-esimerkit',
          linkTo: ROUTES.nurseCv,
          view: 'nurseCv',
          after: '.',
        },
        {
          before: 'Kouluun hakevalle on ',
          linkText: 'opettajan CV-esimerkit',
          linkTo: ROUTES.teacherCv,
          view: 'teacherCv',
          after: '.',
        },
      ],
    },
    {
      heading: 'Mistä paikkoja löytyy',
      list: [
        'Työmarkkinatori (tyomarkkinatori.fi), julkisten työvoimapalvelujen sivusto.',
        'Entiset työkaverit ja opiskelukaverit Suomessa. Kerro heille, milloin palaat.',
        'Suomalaiset yritykset, joilla on toimintaa nykyisessä asuinmaassasi.',
        'EURES (eures.europa.eu), jonka neuvojat auttavat maasta toiseen muuttavia.',
        'Kiinnostavien yritysten omat rekrytointisivut ja LinkedIn.',
      ],
      paragraphsAfter: [
        'Avoin hakemus sopii paluumuuttajalle hyvin, koska muutto antaa sille luontevan syyn. Kerro, millaista työtä etsit ja mistä kuusta alkaen, jotta viesti osataan ohjata oikealle ihmiselle.',
      ],
    },
    {
      heading: 'Suomeksi vai englanniksi?',
      paragraphs: [
        'Kirjoita ilmoituksen kielellä. Jos ilmoitus on suomeksi, hae suomeksi, vaikka olisit tehnyt työtä vuosia muulla kielellä. Se vastaa samalla kysymykseen siitä, onko kieli yhä tallella.',
        'Pitkän poissaolon jälkeen ammattisanasto voi olla vanhentunut. Lue kymmenen oman alasi tuoretta ilmoitusta ja poimi niistä nykyiset nimikkeet ja termit. Pyydä sitten jotakuta Suomessa asuvaa lukemaan tekstisi.',
      ],
    },
    {
      heading: 'Kerro, milloin olet paikalla',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Suunnittelen paluuta Suomeen lähitulevaisuudessa."',
        strongLabel: 'Vahva',
        strong: '"Muutan takaisin Tampereelle maaliskuussa ja voin aloittaa 1.4. Haastatteluun pääsen videolla milloin vain ja paikan päälle viikolla 8."',
      },
      paragraphsAfter: [
        'Sijoita tämä esittelyyn tai yhteystietojen viereen. Epämääräinen paluu saa työnantajan miettimään, tuletko lopulta ollenkaan. Jos muutto riippuu työpaikasta, sano sekin: "Muutan, kun työpaikka varmistuu; irtisanomisaikani on kaksi kuukautta."',
        'Kirjoita puhelinnumeroon maatunnus ja kerro kaupunki, johon olet muuttamassa. Nykyistä katuosoitetta ulkomailla ei tarvita.',
      ],
    },
    {
      heading: 'Suomenna kokemuksesi, älä vain sanoja',
      paragraphs: [
        'Suomalainen lukija ei välttämättä tunne työnantajaasi, vaikka se olisi asuinmaassasi iso. Lisää nimen perään muutama sana: "Example Bank, 3 000 työntekijän vähittäispankki".',
        'Moni nimike ei käänny suoraan. "Associate Director" voi olla asiantuntija tai osaston johtaja, joten kerro alaisten määrä ja se, mistä päätit. Muuta summat euroiksi. Suosittelijaksi käy ulkomainen esihenkilö; mainitse kieli, jolla häneen saa yhteyden.',
      ],
    },
    {
      heading: 'Mikä suomalaisessa CV:ssä on toisin',
      paragraphs: [
        'Pituus on yksi tai kaksi sivua, uusin työ on ylimpänä ja tiedosto on PDF. Kuva on vapaaehtoinen, ja osa työnantajista rekrytoi anonyymisti, joten lue ilmoitus tarkkaan. Siviilisääty, uskonto ja henkilötunnus eivät kuulu CV:hen.',
        'Sävyllä on väliä. Amerikkalaiseen tapaan kirjoitettu "visionary leader" kuulostaa täällä helposti kerskailulta. Kerro, mitä teit ja mitä siitä seurasi, ja jätä ylisanat pois.',
      ],
      linkParagraph: {
        before: 'Yksityiskohdat löydät sivulta ',
        linkText: 'Suomalaisen CV:n esimerkkejä',
        linkTo: ROUTES.finnishCv,
        view: 'finnishCv',
        after: '.',
      },
    },
    {
      heading: 'Kun olet saanut paikan',
      paragraphs: [
        'Pyydä työsopimus kirjallisena. Jos olet Suomen kansalainen ja aiot asua Suomessa vähintään vuoden, ilmoita muutto Digi- ja väestötietovirastolle pysyvänä. Ilmoituksen voi tehdä verkossa tai lomakkeella, ja sen perusteella saat kotikunnan. Toimita verokortti työnantajalle ennen ensimmäistä palkanmaksua.',
        'Selvitä sosiaaliturvan ja eläkkeen siirtyminen nykyisestä asuinmaastasi hyvissä ajoin. Säännöt riippuvat maasta, joten kysy suoraan Kelasta ja Eläketurvakeskuksesta.',
      ],
    },
    {
      heading: 'Vältä näitä',
      list: [
        'Ulkomaan vuodet on tiivistetty yhdelle riville, vaikka ne ovat vahvin kokemuksesi.',
        'Muuton ajankohta puuttuu, ja työnantaja joutuu kysymään sitä.',
        'CV on käännetty englannista sana sanalta. Sen huomaa ensimmäisestä virkkeestä.',
        'Säänneltyyn ammattiin haetaan ennen kuin vaatimukset on tarkistettu.',
      ],
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Muutto ulkomailta Suomeen', publisher: 'Digi- ja väestötietovirasto', url: 'https://dvv.fi/muutto-suomeen', lang: 'fi' },
      { title: 'EU-kansalaiset', publisher: 'InfoFinland', url: 'https://www.infofinland.fi/moving-to-finland/eu-citizens', lang: 'en' },
      { title: 'Paluumuutto Suomeen', publisher: 'InfoFinland', url: 'https://infofinland.fi/moving-to-finland/non-eu-citizens/remigration-to-finland', lang: 'en' },
      { title: 'Ulkomainen tutkinto Suomessa', publisher: 'InfoFinland', url: 'https://infofinland.fi/fi/work-and-enterprise/finnish-working-life/foreign-diploma-or-degree-in-finland', lang: 'fi' },
      { title: 'Työhakemus ja CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'fi' },
      { title: 'Suomeen ulkomailta', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/en/personal-customers/information-about-working-life/internationality/coming-to-finland-from-abroad', lang: 'en' },
      { title: 'Töihin Suomeen: muistilista', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/guides/work-in-finland/checklist', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Suomalaisen CV:n esimerkkejä' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Hakemuskirjeen esimerkkejä' },
    { to: ROUTES.nurseCv, view: 'nurseCv', text: 'Sairaanhoitajan CV-esimerkkejä' },
    { to: ROUTES.teacherCv, view: 'teacherCv', text: 'Opettajan CV-esimerkkejä' },
    { to: ROUTES.chefCv, view: 'chefCv', text: 'Kokin CV-esimerkkejä' },
    { to: ROUTES.references, view: 'references', text: 'Suosittelijat ja työtodistus' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Työhaastattelun kysymykset' },
    { to: ROUTES.openApplication, view: 'openApplication', text: 'Avoin hakemus' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Työtarjous ja työsopimus' },
    { to: ROUTES.warehouseCv, view: 'warehouseCv', text: 'Varastotyöntekijän ja kuljettajan CV-esimerkkejä' },
    { to: ROUTES.practicalNurseCv, view: 'practicalNurseCv', text: 'Lähihoitajan CV-esimerkkejä' },
  ],
}
