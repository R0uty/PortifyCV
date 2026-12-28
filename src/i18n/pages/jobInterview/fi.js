// The job interview guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Työhaastattelun kysymykset ja vastaukset',
  intro:
    'Haastattelukutsu tarkoittaa, että CV teki tehtävänsä. Nyt työnantaja haluaa kuulla samat asiat sinulta itseltäsi, esimerkkien kanssa. Tässä oppaassa käydään läpi tavallisimmat kysymykset ja mallivastauksia, tammikuussa 2027 muuttuvat palkkasäännöt ja kysymykset, joihin sinun ei tarvitse vastata.',
  sections: [
    {
      heading: 'Lue, mitä lähetit',
      paragraphs: [
        'Haastattelijalla on edessään CV:si ja hakemuksesi, joten aloita niistä. Lue molemmat kuin ne olisi kirjoittanut joku muu, ja mieti jokaiselle riville tarina. Jos CV:ssä lukee, että vähensit hävikkiä, varaudu kertomaan, miten.',
      ],
      list: [
        'Käy ilmoitus läpi ja merkitse, mitä siinä pyydetään. Mieti jokaiseen kohtaan yksi esimerkki.',
        'Ota selvää, mitä työnantaja tekee, kenelle ja missä. Useimpiin työpaikkoihin riittävät yrityksen omat verkkosivut.',
        'Kirjoita muistiin kolme omaa kysymystä.',
        'Ota mukaan CV, hakemus sekä koulu- ja työtodistukset. InfoFinlandin mukaan työtodistuksia ei yleensä tarvitse lähettää etukäteen, mutta työnantaja voi haluta nähdä ne.',
      ],
      paragraphsAfter: [
        'Jos merkitsit paikan PortifyCV:ssä toiminnolla "Merkitse haetuksi", lähettämäsi PDF on tallessa Omissa CV:issä juuri sellaisena kuin se lähti. Siitä on apua, jos olet muokannut CV:tä sen jälkeen.',
      ],
    },
    {
      heading: 'Näin haastattelu yleensä etenee',
      paragraphs: [
        'Työmarkkinatori jakaa haastattelun kolmeen vaiheeseen. Alussa jutellaan yleisistä asioista, jotta haastattelija saa sinusta kuvan. Sitten kysytään motivaatiosta, työurasta ja tavastasi tehdä työtä. Lopuksi puhutaan käytännöstä: palkasta, työajasta, aloituspäivästä ja siitä, miten haku jatkuu.',
        'Jos haastattelijoita on useita, katso vastatessasi heitä kaikkia, älä vain kysyjää. Saat myös miettiä hetken. Lyhyt tauko on parempi kuin vastaus, joka harhailee.',
      ],
    },
    {
      heading: '"Kerro lyhyesti itsestäsi"',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"No, olen syntynyt Kuopiossa ja kävin siellä koulut, ja sitten vähän niin kuin ajauduin tälle alalle."',
        strongLabel: 'Vahva',
        strong: '"Olen varastotyöntekijä, ja takana on kuusi vuotta elintarvikelogistiikkaa. Kaksi viime vuotta olen suunnitellut kahdeksan ihmisen työvuorot. Hain teille, koska avaatte kylmävaraston, ja sen työn osaan parhaiten."',
      },
      paragraphsAfter: [
        'Vahvassa vastauksessa on kolme osaa: mitä teet, paras näyttösi ja miksi istut siinä. Aikaa kuluu noin puoli minuuttia. Harjoittele vastaus ääneen, sillä tämä kysytään lähes varmasti.',
      ],
    },
    {
      heading: '"Miksi haet tätä työpaikkaa?"',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Tarvitsen töitä, ja teillä on hyvä maine."',
        strongLabel: 'Vahva',
        strong: '"Ilmoituksessa kerrottiin, että työhön kuuluu uusien perehdytystä. Olen tehnyt sitä oman työn ohessa kaksi vuotta ja haluaisin tehdä enemmän. Asun myös vartin päässä, joten aikaiset aamuvuorot sopivat minulle."',
      },
      paragraphsAfter: [
        'Poimi ilmoituksesta jokin asia ja yhdistä se johonkin, mitä olet tehnyt. Jos todellinen syy on palkka tai sijainti, senkin voi sanoa, kunhan se ei ole ainoa syy.',
      ],
    },
    {
      heading: '"Mitkä ovat heikkoutesi?"',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Olen perfektionisti ja teen liikaa töitä."',
        strongLabel: 'Vahva',
        strong: '"Otin ennen liikaa tehtäviä enkä kertonut siitä kenellekään. Nykyään käyn listani läpi esihenkilön kanssa maanantaisin ja sanon ääneen, jos jokin ei mahdu."',
      },
      paragraphsAfter: [
        'Valitse oikea heikkous, joka ei ole työn ydintä, ja kerro, mitä teet sille. Kysymyksellä ei haeta niinkään heikkoutta kuin sitä, huomaatko sen itse.',
      ],
    },
    {
      heading: 'Kun pyydetään esimerkkiä',
      paragraphs: [
        '"Miten työskentelet paineen alla? Anna konkreettinen esimerkki" on Työmarkkinatorin listalla tavallisista kysymyksistä. Kaikkiin tällaisiin kysymyksiin käy sama runko: mikä tilanne oli, mitä teit ja miten kävi.',
      ],
      list: [
        'Kiire: "Joulua edeltävänä perjantaina kaksi oli sairaana. Soitin asiakkaille, joiden tilaukset ehtivät odottaa maanantaihin, ja loput lähtivät ajallaan."',
        'Virhe: "Lähetin lavan väärään myymälään. Soitin molempiin, järjestin vaihdon samalle päivälle, ja siitä lähtien olen verrannut lapun tilaukseen ennen lastausta."',
        'Erimielisyys: "Työkaveri ja minä halusimme järjestää hyllyt eri tavalla. Kokeilimme kumpaakin viikon ja valitsimme nopeamman. Se oli hänen tapansa."',
      ],
      paragraphsAfter: [
        'Valmistele neljä tai viisi tällaista tarinaa. Sama tarina vastaa usein moneen kysymykseen. Kerro, mitä teit itse, älä vain mitä "me" teimme.',
      ],
    },
    {
      heading: 'Palkka: mikä muuttuu tammikuussa 2027',
      paragraphs: [
        'Tasa-arvolain muutos tulee voimaan 1.1.2027. Työnantajan on kerrottava työnhakijoille tehtävän alkupalkka tai sen vaihteluväli niin ajoissa, että voit neuvotella palkasta tietojen pohjalta. Tieto voi olla ilmoituksessa, tai sen voi saada ennen haastattelua tai muulla tavoin.',
        'Samassa pykälässä sanotaan, ettei työnantaja saa kysyä, mitä ansaitset nyt tai mitä olet ansainnut aiemmissa töissä. Jos asia silti tulee puheeksi, käännä keskustelu tähän työhön:',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Saan nyt 2 600, joten kaikki sen yli käy."',
        strongLabel: 'Vahva',
        strong: '"Puhuisin mieluummin tästä tehtävästä. Millaista haarukkaa olette ajatelleet? Kun otetaan huomioon kokemukseni työvuorosuunnittelusta, tavoittelen sen yläpäätä."',
      },
      paragraphsAfter: [
        'Palkkatoivetta voidaan edelleen kysyä, joten mieti summa valmiiksi. Ammattiliitoista saa tietoa oman alan palkkatasosta. Jos työhön sovelletaan työehtosopimusta, työnantaja ei saa maksaa sitä vähempää.',
      ],
    },
    {
      heading: 'Kysymykset, joihin ei tarvitse vastata',
      paragraphs: [
        'Työnantaja saa kysyä vain sellaista, minkä perusteella voi arvioida pätevyyttäsi ja soveltuvuuttasi. Näin neuvotaan myös työnantajia Suomi.fi-oppaassa. Työmarkkinatori luettelee aiheita, joista sinun ei tarvitse kertoa:',
      ],
      list: [
        'ikä, etninen tausta tai seksuaalinen suuntautuminen',
        'perhe tai se, aiotko hankkia lapsia',
        'terveys',
        'uskonto tai poliittiset mielipiteet',
      ],
      paragraphsAfter: [
        'Harvoja poikkeuksia on silloin, kun asia todella vaikuttaa työhön. Joihinkin tehtäviin voi kuulua myös terveystarkastus, tai lasten kanssa työskentelevän rikostausta voidaan selvittää. Tällaisista selvityksistä on kerrottava sinulle etukäteen.',
        'Tilanteesta ei tarvitse tehdä numeroa. "Pidän perheasiat mieluummin tämän ulkopuolella, mutta ilmoituksen työvuorot sopivat minulle" vastaa siihen, mikä kysyjää oikeasti huolettaa. Jos epäilet, että sinut hylättiin tällaisen syyn takia, voit pyytää neuvoa. Tasa-arvovaltuutettu auttaa, kun kyse on sukupuolesta, raskaudesta tai perhevapaista, ja työsuojeluviranomainen muissa syrjintäperusteissa.',
      ],
    },
    {
      heading: 'Mitä kannattaa kysyä itse',
      paragraphs: [
        '"Mitä haluat tietää meistä?" on oikea kysymys. Kysy asioita, jotka vaikuttavat omaan päätökseesi:',
      ],
      list: [
        'Millainen ensimmäinen kuukauteni olisi?',
        'Miksi tämä paikka on auki?',
        'Mikä tässä työssä on ollut muille vaikeaa?',
        'Kenen kanssa tekisin eniten töitä, ja kuka olisi esihenkilöni?',
        'Milloin teette päätöksen, ja ilmoitatteko siitä joka tapauksessa?',
      ],
    },
    {
      heading: 'Jos haastattelu on puhelimessa tai videolla',
      list: [
        'Kokeile linkki, ääni ja kamera edellisenä päivänä samalla laitteella, jota aiot käyttää.',
        'Istu kasvot ikkunaan tai lamppuun päin, älä selkä valoa vasten.',
        'Pidä CV, ilmoitus ja omat kysymyksesi vieressäsi paperilla.',
        'Sopikaa puhelinnumero siltä varalta, että yhteys katkeaa.',
        'Jos puhelu tulee yllättäen huonoon aikaan, kysy, voitko soittaa takaisin kymmenen minuutin päästä. Ja soita.',
      ],
    },
    {
      heading: 'Haastattelun jälkeen',
      paragraphs: [
        'Kirjoita kysymykset muistiin, kun ne ovat vielä mielessä. Seuraavassa haastattelussa kysytään osittain samoja.',
        'Jos sinua ei valita, kysy, mikä ratkaisi. Samaa neuvoo Työmarkkinatori. Lyhyt viesti riittää: "Kiitos tiedosta. Mitä valitulla oli sellaista, mitä voisin vielä oppia?" Jos teit soveltuvuustestin, sinulla on aina oikeus saada kopio raportista tai suullinen palaute.',
      ],
      linkParagraph: {
        before: 'Jos pääset jatkoon, työnantaja haluaa todennäköisesti soittaa jollekulle, joka tuntee työsi: katso ',
        linkText: 'Suosittelijat ja työtodistus',
        linkTo: ROUTES.references,
        view: 'references',
        after: '.',
      },
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Vinkkejä työnhakuun', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/henkiloasiakkaat/tietoa-tyoelamasta/tyonhaku/vinkkeja-tyonhakuun', lang: 'fi' },
      { title: 'Työhakemus ja CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'fi' },
      { title: 'Valitse työntekijä', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/oppaat/tyontekijan-rekrytointi/etsi-sopiva-tyontekija/valitse-tyontekija', lang: 'fi' },
      { title: 'Laki tasa-arvolain muuttamisesta 1165/2026, 6 f §', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/1165', lang: 'fi' },
      { title: 'Rekrytointi', publisher: 'Tasa-arvovaltuutettu', url: 'https://www.tasa-arvo.fi/syrjintaa-epailevalle/tyosuhde/rekrytointi/', lang: 'fi' },
      { title: 'Syrjintä', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/yhdenvertaisuus/syrjinta', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.references, view: 'references', text: 'Suosittelijat ja työtodistus' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.cvPhoto, view: 'cvPhoto', text: 'Kuva ja henkilötiedot CV:ssä' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Saatekirje-esimerkkejä' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Työtarjous ja työsopimus' },
  ],
}
