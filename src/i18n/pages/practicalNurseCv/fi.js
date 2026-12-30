// The practical nurse (lähihoitaja) CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Esimerkkejä',
  title: 'Lähihoitajan CV-esimerkkejä',
  intro:
    'Hoivakodin tai kotihoidon esihenkilö etsii lähihoitajan CV:stä vastausta kolmeen kysymykseen: onko hakija rekisterissä, mitä lääkehoitoa hän saa toteuttaa ja mitä vuoroja hän voi tehdä. Vastaa niihin heti alussa, niin loppu CV voi kertoa siitä, miten hoidat ihmisiä.',
  sections: [
    {
      heading: 'Rekisteröinti ensimmäiseksi',
      paragraphs: [
        'Lähihoitaja on nimikesuojattu ammattihenkilö, ja oikeuden käyttää nimikettä myöntää Lupa- ja valvontavirasto. Rekistereitä on kaksi: terveydenhuollon Terhikki ja sosiaalihuollon Suosikki. Ammattiliitto SuPer suosittelee valmistuville rekisteröitymistä heti molempiin, ja samaa se ehdottaa varhaiskasvatuksessa työskenteleville.',
        'Työnantaja voi tarkistaa rekisterin itse, joten CV:ssä riittää kertoa, mitä sieltä löytyy: "Lähihoitaja, rekisteröity Terhikkiin ja Suosikkiin, 2019". Ennen vuotta 2026 oikeuden myönsi Valvira.',
      ],
    },
    {
      heading: 'Tutkinto, nimikesuojaus ja tehtävä ovat eri asioita',
      paragraphs: [
        'Viranomainen erottaa kolme asiaa, joilla on sama nimi. Jos ne menevät CV:ssä sekaisin, se näyttää huolimattomalta.',
      ],
      list: [
        'Tutkinto: sosiaali- ja terveysalan perustutkinto, lähihoitaja. Sen antoi oppilaitos, ja se kuuluu koulutukseen.',
        'Suojattu ammattinimike: sait sen rekisteröityessäsi. Se kuuluu sertifikaatteihin tai CV:n alkuun.',
        'Tehtävänimike: nimi, jota työnantajasi käyttää. Se kuuluu työkokemukseen.',
      ],
      paragraphsAfter: [
        'Lähihoitajan tehtävään voidaan palkata myös ilman nimikesuojausta, jos työnantaja arvioi pätevyyden riittäväksi. Jos olet tässä tilanteessa, kirjoita tehtävänimike sellaisena kuin se oli, mutta älä väitä olevasi rekisterissä. "Rekisteröintiä haettu 5/2026" on hyvä rivi, kun se pitää paikkansa.',
      ],
    },
    {
      heading: 'Lääkehoito: kerro, mihin sinulla on lupa',
      paragraphs: [
        'Sosiaali- ja terveysministeriön Turvallinen lääkehoito -oppaan mukaan lähihoitaja voi koulutuksestaan riippuen jakaa lääkkeitä asiakaskohtaisiksi annoksiksi ja antaa niitä luonnollista tietä: tabletteina, liuoksina, silmä- ja korvatippoina, voiteina, laastareina ja peräpuikkoina.',
        'Vaativampaan lääkehoitoon tarvitaan lisäkoulutus ja kirjallinen lupa, jonka allekirjoittaa yksikön lääkehoidosta vastaava lääkäri. Siihen kuuluvat esimerkiksi pistokset lihakseen ja ihon alle sekä pkv-lääkkeet.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Lääkeluvat."',
        strongLabel: 'Vahva',
        strong: '"Lääkelupa voimassa 3/2028 asti: luonnollinen tie, myös pkv-lääkkeet, sekä pistokset ihon alle ja lihakseen. Lääkehoidon teoriatentit suoritettu 2025."',
      },
      paragraphsAfter: [
        'Lupa on usein työpaikkakohtainen, ja uusi yksikkö päättää itse, hyväksyykö se aiemman luvan. Kerro silti laajuus ja päättymispäivä. Niistä esihenkilö näkee, kuinka nopeasti voisit ottaa lääkevuoron. Lisää lupa PortifyCV:ssä sertifikaattina ja kirjoita päättymispäivä kenttään "Voimassa asti".',
      ],
    },
    {
      heading: 'Kuvaile yksikkö yhdellä rivillä',
      paragraphs: [
        '"Lähihoitaja, hoivakoti" ei kerro, millaista työ oli. Lisää rivi:',
        '"Ympärivuorokautinen hoivakoti, 15 asukasta, useimmilla muistisairaus. Aamuvuorossa kaksi hoitajaa, yöllä yksi."',
      ],
      list: [
        'Kotihoito: käyntejä vuorossa, alue ja kulkutapa.',
        'Vuodeosasto: erikoisala ja paikkaluku.',
        'Vammaispalvelut: asukkaiden ikäryhmä ja kommunikointitavat, joita käytit.',
        'Varhaiskasvatus: lasten ikä ja ryhmän koko.',
        'Mielenterveys- ja päihdetyö: yksikön tyyppi ja mahdolliset ryhmät, joita ohjasit.',
      ],
    },
    {
      heading: 'Kerro ihmisistä, älä askareista',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Pesut, pukeminen, syöttäminen ja kirjaaminen."',
        strongLabel: 'Vahva',
        strong: '"Siirsin yhden asukkaan pesut aamusta iltaan, kun huomasin aamujen pelottavan häntä. Levottomuus loppui, ja muutos kirjattiin hoitosuunnitelmaan."',
      },
      paragraphsAfter: [
        'Jokainen lukija tietää, että lähihoitaja auttaa pesuissa. Kerro, mitä huomasit, ehdotit tai opetit. Hyviä aiheita ovat vähentyneet kaatumiset, omainen, joka alkoi luottaa yksikköön, ohjaamasi opiskelijat ja vastuualue, kuten haavanhoito, ergonomia tai lääkehuone.',
      ],
    },
    {
      heading: 'Asukasta ei saa tunnistaa',
      paragraphs: [
        'Vaitiolo koskee myös CV:tä. Älä kirjoita nimiä äläkä yhdistele tietoja, joista pienellä paikkakunnalla arvaa henkilön: harvinainen sairaus, ikä ja kylä riittävät. "Muistisairas asukas" on tarpeeksi tarkka.',
        'Sama koskee tarinaa, jonka aiot kertoa haastattelussa. Esihenkilö kuuntelee myös sitä, miten puhut hoitamistasi ihmisistä.',
      ],
    },
    {
      heading: 'Vuorot, ajokortti ja aloituspäivä',
      paragraphs: [
        'Tällä alalla työvuorolista ratkaisee paljon. Yksi rivi yhteystietojen alla säästää puhelun: "Kolmivuorotyö sopii. B-ajokortti. Käytettävissä 1.3. alkaen."',
        'Kotihoidossa suurten kaupunkien ulkopuolella tarvitaan usein ajokortti, joten mainitse se, vaikka ilmoituksessa ei kysyttäisi. Jos voit tehdä vain päivävuoroja, kerro sekin. Parempi saada kieltävä vastaus nyt kuin riidellä ensimmäisestä listasta.',
      ],
    },
    {
      heading: 'Rikosrekisteriote',
      paragraphs: [
        'Jos sinut valitaan työhön iäkkäiden tai vammaisten kanssa ja työ kestää vuoden aikana vähintään kolme kuukautta, palveluntuottajan on pyydettävä rikosrekisteriote nähtäväksi. Lyhyemmissä töissä se saa pyytää sitä. Lasten kanssa työskentelyyn tarvitaan eri ote.',
        'Älä liitä otetta hakemukseen. Tilaat sen itse Oikeusrekisterikeskuksesta vasta, kun sinut on valittu. Työnantaja katsoo otteen ja antaa sen takaisin, eikä siitä saa ottaa kopiota.',
      ],
    },
    {
      heading: 'Sijaisuudet ja keikat',
      paragraphs: [
        'Sijaisuudet ovat tavallisia, ja kymmenen lyhyttä sopimusta samalla alueella voi olla yksi kohta: "Lähihoitaja, sijainen, hyvinvointialue, 2021–2023" ja yksiköt yhdelle riville sen alle. Mainitse, jos sinua pyydettiin samaan paikkaan uudelleen. Se käy jo suosituksesta.',
        'Jos olet työskennellyt monessa paikassa, kerro, miten opit uuden yksikön: "Kahdessa vuodessa 6 yksikköä, yövuorot yleensä yksin kahden perehdytysvuoron jälkeen."',
      ],
    },
    {
      heading: 'Jos olet opiskellut ulkomailla',
      paragraphs: [
        'Voit hakea oikeutta ammattinimikkeeseen Lupa- ja valvontavirastosta. Virasto vertaa koulutustasi suomalaiseen ja voi määrätä lisäopintoja. Jos koulutuksesi johtaa eri ammattiin, lisäopinnot eivät auta, ja suomalainen tutkinto voi olla nopeampi tie. Oppilaitos voi lukea aiempaa osaamistasi hyväksi.',
        'Katso odottaessasi töitä, joissa työnantaja voi arvioida osaamisesi itse, esimerkiksi hoiva-avustajan paikkoja. Kirjoita tutkinto alkuperäisellä kielellä ja lisää lyhyt selitys suomeksi. Kerro suomen taidostasi esimerkillä: "Kirjaan päivittäiset merkinnät suomeksi."',
      ],
      linkParagraph: {
        before: 'Luvista, kielestä ja hakupaikoista kerrotaan oppaassa ',
        linkText: 'Töihin Suomeen ulkomailta',
        linkTo: ROUTES.jobsInFinland,
        view: 'jobsInFinland',
        after: '.',
      },
    },
    {
      heading: 'Vältä näitä',
      list: [
        '"Empaattinen ja huolehtivainen" koko esittelynä. Kerro yksi tilanne, jossa se näkyi.',
        'Puuttuva suuntautuminen. Kirjoita se tutkinnon perään: ikääntyvien hoito, vammaistyö, lapset ja nuoret tai jokin muu.',
        'Vanhentunut lääkelupa, joka näyttää voimassa olevalta.',
        'Peitelty perhevapaa tai omaisen hoitaminen. Yksi rivi riittää.',
      ],
    },
  ],
  fullExamples: {
    heading: 'Lähihoitajan koko CV',
    intro: 'Sama kuvitteellinen lähihoitaja kahdella mallipohjalla. Rekisteröinti, lääkelupa ja vuorot ovat paikoillaan. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Ammattinimikkeiden käyttö sosiaali- ja terveydenhuollossa', publisher: 'Lupa- ja valvontavirasto', url: 'https://lvv.fi/sosiaali-ja-terveydenhuolto/ammattinimikkeiden-kaytto', lang: 'fi' },
      { title: 'Ulkomailla koulutettujen asema', publisher: 'Lupa- ja valvontavirasto', url: 'https://lvv.fi/sosiaali-ja-terveydenhuolto/ulkomailla-koulutettujen-asema', lang: 'fi' },
      { title: 'Ammattinimikkeen rekisteröinti', publisher: 'SuPer', url: 'https://www.superliitto.fi/opiskelijat/valmistuvalle/ammattinimikkeen-rekisterointi/', lang: 'fi' },
      { title: 'Turvallinen lääkehoito, opas 2021:6', publisher: 'Sosiaali- ja terveysministeriö', url: 'https://julkaisut.valtioneuvosto.fi/bitstream/handle/10024/162847/STM_2021_6.pdf', lang: 'fi' },
      { title: 'Rikosrekisteriote iäkkäiden ja vammaisten kanssa työskentelevälle', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/palvelut/rikosrekisteriote-iakkaiden-ja-vammaisten-kanssa-tyoskentelevalle-oikeusrekisterikeskus/c63403e7-43a6-4b9d-aecf-084ab9e2b13c', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.nurseCv, view: 'nurseCv', text: 'Sairaanhoitajan CV-esimerkkejä' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Töihin Suomeen ulkomailta' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
  ],
}
