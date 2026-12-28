// The summer job guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Kesätyöhakemus ja CV: näin haet kesätöitä',
  intro:
    'Kauppa tai sairaala palkkaa kerralla kymmeniä kesätyöntekijöitä, ja hakemuksia luetaan nopeasti. Lukijan pitää nähdä, milloin pääset töihin, mitä osaat ja miksi hait juuri sinne. Tässä oppaassa kerrotaan, milloin kannattaa hakea, mitä kirjoittaa ja mitä säännöt sanovat, jos olet alle 18-vuotias.',
  sections: [
    {
      heading: 'Hae ajoissa ja jatka hakemista',
      paragraphs: [
        'Työmarkkinatorin mukaan kesätyöpaikkoja on tarjolla eniten tammi–helmikuussa, mutta uusia ilmoituksia tulee vielä myöhemmin keväällä. Tee CV valmiiksi ennen kuin ensimmäinen kiinnostava ilmoitus tulee vastaan, sillä osa työnantajista aloittaa haastattelut jo ennen hakuajan päättymistä.',
        'Menikö vilkkain aika ohi? Pienet työnantajat päättävät usein myöhään, kun lomat on sovittu. Huhtikuussa kannattaa soittaa kahvilaan, puutarhamyymälään tai leirintäalueelle.',
      ],
    },
    {
      heading: 'Mistä kesätöitä löytyy',
      list: [
        'Työmarkkinatori ja muut työnhakusivustot. Kokeile hakusanan "kesätyö" lisäksi "kausityö" ja "kesäsijainen".',
        'Oma kunta tai kaupunki. Moni palkkaa itse nuoria, ja osa jakaa kesätyöseteleitä, joilla paikallinen työnantaja saa tukea palkkaasi. Ehdot ja hakuajat vaihtelevat, joten katso ne kuntasi sivuilta.',
        'Yritysten omat sivut: kaupat, hotellit, huvipuistot, tehtaat, hoivakodit.',
        'Paikat, joista ei ole ilmoitettu. Kysy, tarvitaanko lomien ajaksi tekijää.',
        'Tutut. Kerro sukulaisille, naapureille ja valmentajalle, että etsit töitä.',
      ],
      paragraphsAfter: [
        'Alle 30-vuotias saa apua hakemiseen myös oman alueensa Ohjaamosta.',
      ],
    },
    {
      heading: 'Kerro työskentelyaikasi heti alussa',
      paragraphs: [
        'Kesätyöntekijä palkataan paikkaamaan muiden lomia, joten päivämäärät ovat yhtä tärkeitä kuin taidot. Kirjoita ne CV:n esittelyyn ja uudestaan hakemukseen.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Voin olla töissä kesällä. Kerron mielelläni lisää."',
        strongLabel: 'Vahva',
        strong: '"Käytettävissä 1.6.–9.8., myös iltaisin ja viikonloppuisin. Yksi viikko poissa: 6.–12.7."',
      },
      paragraphsAfter: [
        'Kerro matkasta tai leiristä jo nyt. Kesäkuussa, kun työvuorot on tehty, se on kaikille paljon ikävämpi uutinen.',
      ],
    },
    {
      heading: 'CV: yksi sivu ja tähän työhön sopivat asiat',
      list: [
        'Esittely: mitä opiskelet, mitä työtä haet ja milloin olet käytettävissä.',
        'Työkokemus: aiemmat kesätyöt ensin. Jos niitä on vähän, lisää TET-jaksot, seuran tehtävät ja lastenhoito.',
        'Kortit ja luvat: hygieniapassi, työturvallisuuskortti, ensiapukortti, ajokortti. Kerro vuosi.',
        'Kielet: kerro, mihin kieli riittää, esimerkiksi "palvelen asiakkaita ruotsiksi".',
        'Joku, joka voi suositella sinua, jos hän on lupautunut siihen.',
      ],
      linkParagraph: {
        before: 'Etkö ole vielä ollut töissä? Sivulla ',
        linkText: 'CV ilman työkokemusta',
        linkTo: ROUTES.noExperienceCv,
        view: 'noExperienceCv',
        after: ' kerrotaan, mikä silloin lasketaan, ja näytetään kokonainen esimerkki.',
      },
    },
    {
      heading: 'Kerro viime kesästä kunnolla',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Kesätyöntekijä, ruokakauppa, 2026."',
        strongLabel: 'Vahva',
        strong: '"Kesätyöntekijä, ruokakauppa, kesä–elokuu 2026. Kassa ja hyllytys, heinäkuusta alkaen myös kaupan sulkeminen illalla yksin. Pyydettiin takaisin joulusesongiksi."',
      },
      paragraphsAfter: [
        'Takaisin pyytäminen on parasta, mitä kesätyöntekijä voi CV:hensä kirjoittaa. Jos sait vastuullesi avaimet, kassan tai uuden työkaverin opastamisen, kerro sekin.',
      ],
    },
    {
      heading: 'Kesätyöhakemuksen malli',
      letter: true,
      paragraphs: [
        'Hei!',
        'Haen kesätöihin puutarhamyymäläänne Lempäälään. Olen 17-vuotias toisen vuoden lukiolainen ja pääsen töihin 1.6.–9.8., myös viikonloppuisin.',
        'Viime kesänä hoidin taloyhtiömme kastelun ja nurmikot, noin kymmenen tuntia viikossa. Opin aloittamaan helteellä aikaisin ja ilmoittamaan huoltomiehelle heti, kun pumppu hajosi. Olen myös myynyt kahvia jalkapalloseurani otteluissa, joten asiakkaat ja kassa ovat tuttuja.',
        'Haluaisin töihin juuri teille, koska olen käynyt teillä mummoni kanssa taimiostoksilla vuosia ja henkilökunta on aina osannut neuvoa. Haluaisin olla yksi heistä.',
        'Tulen mielelläni käymään minä tahansa arkipäivänä koulun jälkeen.',
        'John Doe, 0123456789',
      ],
      paragraphsAfter: [
        'Hakemuksesta löytyvät päivämäärät, kaksi asiaa, jotka John on tehnyt, ja yksi syy, joka sopii vain tähän työpaikkaan. Vaihda syy jokaiseen hakemukseen. Keskimmäinen kappale voi usein pysyä samana.',
      ],
    },
    {
      heading: 'Monta hakemusta ilman kopiointivirheitä',
      paragraphs: [
        'Työmarkkinatori neuvoo olemaan avoin kaikenlaisille tehtäville ja lähettämään hakemuksia runsaasti. Vaarana on, että hakemuksessa lukee väärän yrityksen nimi. Lue ennen lähettämistä vielä ensimmäinen ja viimeinen rivi sekä tiedoston nimi.',
        'Pidä listaa siitä, mihin hait, milloin ja kuka on yhteyshenkilö. Kun puhelin soi kolmen viikon päästä, tiedät heti, mistä työstä on kyse. PortifyCV:n "Merkitse haetuksi" pitää tällaista listaa selaimessasi ja säilyttää myös lähettämäsi PDF:n.',
      ],
    },
    {
      heading: 'Jos olet alle 18-vuotias',
      paragraphs: [
        'Nämä ovat työsuojeluviranomaisen ohjeista tärkeimmät nuorta työntekijää koskevat säännöt:',
      ],
      list: [
        'Voit tehdä työsopimuksen itse, kun olet täyttänyt 15 vuotta. Nuorempi tarvitsee huoltajan suostumuksen.',
        'Töihin pääsee huoltajan luvalla sinä kalenterivuonna, jona täyttää 14 vuotta. Työn pitää olla kevyttä.',
        'Peruskoululainen saa olla töissä enintään puolet koulun loma-ajasta.',
        'Lomalla 14-vuotiaan raja on 7 tuntia päivässä ja 35 tuntia viikossa, 15 vuotta täyttäneen 8 tuntia päivässä ja 40 tuntia viikossa.',
        'Yötyö on kielletty. 14-vuotiaan työpäivä päättyy viimeistään kello 20 ja 15 vuotta täyttäneen kello 22.',
        'Osa vaarallisista töistä on nuorilta kokonaan kielletty tai rajoitettu, vaikka itse olisit valmis niihin.',
      ],
      paragraphsAfter: [
        'Sääntöihin on poikkeuksia, esimerkiksi ammatilliseen koulutukseen liittyvässä vuorotyössä. Koko luettelo on viranomaisen sivuilla, joihin on linkki alla.',
      ],
    },
    {
      heading: 'Kun saat paikan',
      list: [
        'Pyydä kirjallinen työsopimus. Suullinenkin sitoo, mutta sitä on vaikea todistaa. Sopimuksessa pitää olla ainakin työn kesto, työaika, palkka ja tehtävät.',
        'Kysy, miten verokortti toimitetaan. Tarvitset sen, vaikka veroprosenttisi olisi nolla, ja ilman sitä palkasta pidätetään paljon enemmän.',
        'Tarkista jokainen palkkalaskelma. Ilta- ja sunnuntailisät näkyvät siinä erikseen.',
        'Pyydä viimeisenä päivänä työtodistus. Sen saa vain pyytämällä.',
      ],
      linkParagraph: {
        before: 'Työtodistus ja esihenkilö, joka suosittelee sinua, helpottavat ensi kesän hakua. Lue lisää sivulta ',
        linkText: 'Suosittelijat ja työtodistus',
        linkTo: ROUTES.references,
        view: 'references',
        after: '.',
      },
    },
    {
      heading: 'Jos kukaan ei vastaa',
      paragraphs: [
        'Vastausta ei aina tule, kun yhteen paikkaan on tullut iso pino hakemuksia. Viikon kuluttua hakuajan päättymisestä voit soittaa tai kirjoittaa kerran ja kysyä, missä vaiheessa haku on. Lyhyesti riittää: nimesi, haettu työ ja se, että olet yhä käytettävissä.',
        'Vaikka kesä menisi ilman työpaikkaa, viikko vapaaehtoistyötä tai muutama keikka antaa jo jotain, mitä kirjoittaa ensi tammikuussa.',
      ],
    },
  ],
  ctaLabel: 'Aloita kesätyö-CV',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Kesätyön hakeminen kannattaa aloittaa heti alkuvuodesta', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/uutiset/kesatyon-hakeminen-kannattaa-aloittaa-heti-alkuvuodesta', lang: 'fi' },
      { title: 'Nuori työntekijä', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/nuori-tyontekija', lang: 'fi' },
      { title: 'Nuoren työaika', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/nuori-tyontekija/tyoaika', lang: 'fi' },
      { title: 'Kesätyöntekijän veroasiat', publisher: 'Verohallinto', url: 'https://www.vero.fi/henkiloasiakkaat/verokortti-ja-veroilmoitus/verokortti/palkansaaja/kesatyot/', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV ilman työkokemusta' },
    { to: ROUTES.references, view: 'references', text: 'Suosittelijat ja työtodistus' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Hakemuskirjeen esimerkkejä' },
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Suomalaisen CV:n esimerkkejä' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Työhaastattelun kysymykset' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Työtarjous ja työsopimus' },
    { to: ROUTES.customerServiceCv, view: 'customerServiceCv', text: 'Asiakaspalvelijan CV-esimerkkejä' },
  ],
}
