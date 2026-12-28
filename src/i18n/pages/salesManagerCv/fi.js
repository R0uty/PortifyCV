// The sales manager CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

const BUSINESS_SEARCH = fieldSearch('business')

export default {
  kicker: 'Esimerkkejä',
  title: 'Myyntipäällikön CV-esimerkkejä',
  intro:
    'Myynnissä kaikilla on CV:ssä lukuja, joten pelkät luvut eivät erota sinua muista. Tausta erottaa: mikä oli tavoite, mitä myit ja kuinka suuri osa tuloksesta oli tiimin työtä.',
  sections: [
    {
      heading: 'Luku ei kerro mitään ilman taustaa',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Ylitin myyntitavoitteet säännöllisesti ja kasvatin liikevaihtoa."',
        strongLabel: 'Vahva',
        strong: '"Ylitin neljännesvuositavoitteen 16 kertaa 20:stä, keskimäärin 112 % tavoitteesta, 12 hengen tiimillä, joka myi ohjelmistoja keskisuurille yrityksille Pohjoismaissa."',
      },
      paragraphsAfter: [
        'Myyntijohtaja lukee tavoitteiden ylittämisestä jokaisesta CV:stä. Jälkimmäisestä voi kysyä lisää, ja siksi se on uskottava: kuinka usein, kuinka paljon, kuinka monen kanssa, mitä ja kenelle.',
        'Kerro kasvusta aina alku, loppu ja aika. "Kasvatin toistuvan liikevaihdon 4,2 miljoonasta 9,8 miljoonaan euroon viidessä vuodessa" on arvioitavissa. "Tuplasin liikevaihdon" ei ole.',
      ],
    },
    {
      heading: 'Esittely, joka kertoo mitä myyt ja kenelle',
      paragraphs: [
        '500 euron tilauksen myyminen puhelimessa ja miljoonan euron järjestelmän myyminen yhdeksässä kuukaudessa ovat eri töitä. Esittelystä pitää selvitä, kumman sinä osaat:',
        '"B2B-myyntipäällikkö, 12 vuotta jatkuvalaskutteisten palvelujen myyntiä. Johdan 12 hengen tiimiä Pohjoismaissa ja olen rakentanut kumppanikanavan alusta asti. Olen tottunut esittelemään ennusteet hallitukselle."',
      ],
    },
    {
      heading: 'Erota oma myynti tiimin myynnistä',
      paragraphs: [
        'Näiden sekoittaminen on tavallisin syy siihen, että hyvä myyntityön CV herättää epäilyjä. Haastattelija kysyy asiaa kuitenkin, joten vastaa jo paperilla.',
      ],
      list: [
        'Oma myynti: "Solmin 1,1 miljoonan euron sopimuksen, yrityksen historian suurimman."',
        'Tiimin tulos: "Johdin kahdeksan hengen tiimiä, joka myi 6 miljoonalla eurolla vuodessa; omaa myyntitavoitetta minulla ei ollut."',
        'Molemmat: "Olin viiden asiakasvastaavan esihenkilö ja hoidin itse kymmentä avainasiakasta."',
        'Mitä rakensit: "Käynnistin kumppanikanavan, joka tuo nyt 25 % uusista kaupoista."',
      ],
    },
    {
      heading: 'Neljä tietoa, jotka kuvaavat myyntityön',
      list: [
        'Tavallisen kaupan koko.',
        'Myyntisyklin pituus: päiviä, kuukausia vai kilpailutus.',
        'Ostaja: kauppias, tietohallintojohtaja, hankintayksikkö.',
        'Uudet vai nykyiset asiakkaat, ja suunnilleen missä suhteessa.',
      ],
      paragraphsAfter: [
        'Kaikki neljä mahtuvat yhteen lauseeseen kunkin työpaikan alle. Lukija voi verrata työtäsi omaansa, vaikka ei tuntisi työnantajaasi.',
      ],
    },
    {
      heading: 'Kun luvut ovat luottamuksellisia',
      paragraphs: [
        'Työsopimuksesi voi rajoittaa myyntilukujen ja asiakkaiden nimien kertomista, ja CV päätyy helposti eteenpäin. Jos luku ei ole julkinen, käytä osuutta, sijoitusta tai haarukkaa: "kasvatin aluettani noin kolmanneksella kahdessa vuodessa", "yhdeksästä myyntitiimistä ensimmäinen vuonna 2025", "sopimuksia 100 000 eurosta 500 000 euroon".',
        'Kuvaile asiakkaat tyypin mukaan: "kaksi Suomen suurimmista päivittäistavaraketjuista". Jos paljastat entisen työnantajasi asiakaslistan, uusi alkaa miettiä, mitä tekisit sen omalle.',
      ],
    },
    {
      heading: 'Vuosi, jolloin tavoite jäi saavuttamatta',
      paragraphs: [
        'Jokaista huonoa neljännestä ei tarvitse luetella. Älä kuitenkaan kirjoita "ylitin tavoitteet aina", jos se ei pidä paikkaansa, sillä yksi puhelu suosittelijalle riittää kumoamaan sen.',
        'Jos heikko jakso näkyy, esimerkiksi lyhyenä työsuhteena tai romahtaneena markkinana, yksi asiallinen rivi riittää: "Aloitin, kun päätuotetta oltiin poistamassa myynnistä; siirsin 55 asiakkaasta 40 sen seuraajaan." Se näyttää, miten toimit vaikeuksissa, ja se on esihenkilöstä hyödyllinen tieto.',
      ],
    },
    {
      heading: 'Myyjästä esihenkilöksi',
      paragraphs: [
        'Kun haet ensimmäistä esihenkilötyötäsi, myyntitulokset vievät haastatteluun ja näytöt johtamisesta tuovat paikan. Etsi työtä, jota teit jo ilman nimikettä: uusien myyjien perehdytys, viikoittaisen myyntipalaverin vetäminen, esihenkilön sijaistaminen, CRM-järjestelmän valinta.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Luontainen johtaja, joka innostaa muita omalla esimerkillään."',
        strongLabel: 'Vahva',
        strong: '"Perehdytin neljä uutta myyjää, jotka kaikki pääsivät tavoitteisiinsa puolessa vuodessa, ja vedin tiimin myyntipalaveria esihenkilöni perhevapaan ajan."',
      },
    },
    {
      heading: 'Näin kerrot ihmisten johtamisesta',
      paragraphs: [
        'Esihenkilöä arvioidaan myös sen perusteella, ketkä jäävät, kehittyvät ja lähtevät. Kerro, montako rekrytoit, kuka eteni urallaan tai miten käänsit tavoitteistaan jääneen tiimin suunnan. Mainitse, mitä muutit: säännöllinen valmennus, selkeämmät myyntialueet, palkkiomalli.',
        'Pysy siinä, mistä itse päätit. Jos palkkiomalli tuli pääkonttorilta, kerro ottaneesi sen käyttöön, älä suunnitelleesi sitä.',
      ],
    },
    {
      heading: 'Taidot, jotka kannattaa mainita',
      paragraphs: [
        'Nimeä CRM-järjestelmä ja kerro, mihin käytit sitä. "Salesforce: myyntiputken raportointi ja ennusteet 12 hengen tiimille" on parempi kuin pelkkä tuotenimi. Lisää kielet, joilla neuvottelet, kokemus kilpailutuksista ja toimialat, jotka tunnet.',
        'Jätä pois "tuloshakuinen", "nälkäinen" ja "ihmisläheinen". Niiden pitää näkyä muusta CV:stä.',
      ],
    },
    {
      heading: 'Vältä näitä',
      list: [
        'Prosentit ilman lähtötasoa. 200 prosentin kasvu yhdestä asiakkaasta on kolme asiakasta.',
        'Koko yrityksen kasvun ottaminen omiin nimiin.',
        'Sisäiset tuotenimet ja lyhenteet, joita kukaan talon ulkopuolella ei tunne.',
        'Myyntipuheelta kuulostava CV. Lukija tekee samaa työtä ja huomaa sen.',
      ],
      linkParagraph: {
        before: 'Lisää siitä, miten tehtävistä tehdään tuloksia, on oppaassa ',
        linkText: 'Näin kirjoitat CV:n',
        linkTo: ROUTES.howToWrite,
        view: 'howToWrite',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'Myyntipäällikön koko CV',
    intro: 'Sama kuvitteellinen myyntipäällikkö kahdella mallipohjalla. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  seeAlso: [
    { to: ROUTES.freeTemplates, view: 'freeTemplates', search: BUSINESS_SEARCH, text: 'Liiketoiminnan CV-pohjat' },
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV-taitojen esimerkkejä' },
    { to: ROUTES.accountantCv, view: 'accountantCv', text: 'Kirjanpitäjän CV-esimerkkejä' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
    { to: ROUTES.customerServiceCv, view: 'customerServiceCv', text: 'Asiakaspalvelijan CV-esimerkkejä' },
  ],
}
