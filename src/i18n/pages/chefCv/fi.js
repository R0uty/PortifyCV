// The chef and cook CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Esimerkkejä',
  title: 'Kokin CV-esimerkkejä',
  intro:
    'Keittiöpäällikkö lukee CV:t usein seisaaltaan, tavarantoimitusten ja lounaan välissä. Sinun CV:stäsi pitää selvitä sekunneissa, millaisessa keittiössä olet työskennellyt, montako annosta sieltä lähti, mitä pistettä hoidit ja milloin voit aloittaa. Ohjeet sopivat sekä kokille että keittiöpäällikölle.',
  sections: [
    {
      heading: 'Kuvaile keittiö yhdellä rivillä',
      paragraphs: [
        '"Kokki, Ravintola X" ei kerro toisen kaupungin lukijalle mitään. Lisää jokaisen työpaikan alle rivi, josta paikan voi kuvitella:',
        '"45-paikkainen pohjoismainen à la carte -ravintola, keittiössä kuusi henkeä, lauantaisin noin 90 asiakasta."',
      ],
      list: [
        'Tyyppi: à la carte, lounas, fine dining, hotelli, catering, henkilöstöravintola, koulun tai sairaalan keittiö.',
        'Määrä: asiakkaita illassa tai suurkeittiössä annoksia päivässä.',
        'Tiimi: montako kokkia ja kuka oli esihenkilösi.',
        'Oma paikkasi: piste, jota hoidit, tai vuorot, joista vastasit.',
      ],
    },
    {
      heading: 'Esittely, josta keittiöpäällikölle on hyötyä',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Intohimoinen ruoanlaittaja, joka kestää painetta."',
        strongLabel: 'Vahva',
        strong: '"Kokki, kuusi vuotta à la carte -keittiöissä, viimeiset kaksi grillipisteen vastuukokkina 120 asiakkaan illoissa. Olen tottunut katkovuoroihin ja sulkemaan keittiön yksin."',
      },
      paragraphsAfter: [
        'Intohimosta kirjoittavat kaikki. Jälkimmäisestä keittiöpäällikkö tietää, mihin sinut laittaisi ensi perjantaina.',
      ],
    },
    {
      heading: 'Kirjoita keittiöstä, älä toimenkuvasta',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Valmistin ruokaa, pidin keittiön siistinä ja noudatin hygieniaohjeita."',
        strongLabel: 'Vahva',
        strong: '"Otin kylmäpisteen vastuulleni kolmantena kuukautena ja lyhensin esivalmistelua tunnilla päivässä muuttamalla aamun työjärjestystä."',
      },
      paragraphsAfter: [
        'Hyviä aiheita ovat oma annos, joka jäi listalle, alusta asti opeteltu piste, vähentynyt hävikki, perehdyttämäsi kokit tai kiireinen sesonki, josta selvisitte vajaalla miehityksellä.',
        'Prosentteja ei tarvita. "Valmistin lounaan 300 ruokailijalle yhden apulaisen kanssa viitenä päivänä viikossa" kertoo paljon.',
      ],
    },
    {
      heading: 'Raaka-ainekustannukset, jos vastasit niistä',
      paragraphs: [
        'Apulaiskeittiöpäällikön tai keittiöpäällikön CV:stä omistaja etsii raaka-ainekustannuksia. Kerro alku, loppu ja keino: "Laskin raaka-ainekustannukset 34 prosentista 27 prosenttiin liikevaihdosta suunnittelemalla listan niin, että eläimet ja kasvikset käytetään kokonaan."',
        'Pelkkä prosentti voi johtaa harhaan. Lounasbuffetin ja maistelumenun tavallinen taso on eri, joten lukijan pitää tietää, millaisesta ravintolasta on kyse. Jos noudatit budjettia mutta et päättänyt siitä, kerro tilanneesi raaka-aineet viikkobudjetin rajoissa. Sekin on vastuuta.',
      ],
    },
    {
      heading: 'Hygieniapassi',
      paragraphs: [
        'Hygieniapassi vaaditaan kaikilta, jotka käsittelevät elintarvikehuoneistossa pakkaamattomia helposti pilaantuvia elintarvikkeita. Työn voi aloittaa ilman sitä, mutta passi pitää olla, kun tällaista työtä on kertynyt kolme kuukautta, ja aiemmat työt lasketaan mukaan. Kokeneelta kokilta passia siis odotetaan jo valmiiksi.',
        'Yksi rivi sertifikaateissa riittää: "Hygieniapassi, 2019". Älä liitä mukaan kuvaa. Kopio ei kelpaa todisteeksi, vaan työnantajan pitää nähdä alkuperäinen kortti tai todistus, joten ota se mukaan haastatteluun tai koevuoroon.',
        'Kokin tutkinto ei korvaa passia, vaikka hygienia olisi kuulunut opintoihin. Jos olet opiskellut ulkomailla eikä passia vielä ole, kirjoita "Hygieniapassitesti varattu 12.3.", kun se pitää paikkansa.',
      ],
    },
    {
      heading: 'Anniskelupassi',
      paragraphs: [
        'Anniskelupassin tarvitset, jos toimit anniskelupaikan vastaavana hoitajana tai muuna tehtävään nimettynä henkilönä. Moni kokki ei tarvitse sitä koskaan. Pienessä ravintolassa, jossa kokki sulkee paikan, se voi kuitenkin ratkaista valinnan.',
        'Osa ravintola-alan tutkinnoista vastaa anniskelupassia, jos samat asiat ovat kuuluneet opintoihin. Silloin tutkintotodistus on todisteesi, ja voit kirjoittaa: "Anniskelupassi (sisältyy tutkintoon)".',
      ],
    },
    {
      heading: 'Monta lyhyttä työtä ja sesonkia',
      paragraphs: [
        'Sesonkityö on alalla tavallista, ja kymmenenkin työpaikan lista voi näyttää selkeältä. Kokoa sesongit yhteen: "Sesonkikokki, Lapin hiihtokeskukset, talvet 2021–2024", ja ravintolat yhdelle riville sen alle.',
        'Paluu samalle työnantajalle on parhaita asioita, joita voit näyttää, joten kerro siitä: "pyydettiin takaisin kolmena talvena". Kerro myös, jos ravintola lopetti. "Ravintola suljettiin toukokuussa 2024" vastaa kysymykseen ennen kuin se esitetään.',
      ],
    },
    {
      heading: 'Kuvat annoksista',
      paragraphs: [
        'Yksi linkki portfolioon tai ammatilliseen Instagram-tiliin on hyödyksi, kun haet ravintolaan, jossa esillepanolla on väliä. Katso ensin, mitä muuta tilillä on. Kymmenen hyvää kuvaa omista annoksistasi on enemmän kuin sata kuvaa koko keittiön töistä.',
        'Jos annos oli keittiöpäällikön suunnittelema ja sinä kokosit sen, kerro se. Ala on pieni, ja tekijät tuntevat toistensa ruoat.',
      ],
    },
    {
      heading: 'Mitä koevuorossa katsotaan',
      paragraphs: [
        'Monessa keittiössä pääset kokkaamaan ennen päätöstä, joten CV on lupaus, joka pitää lunastaa. Luettele tekniikat ja pisteet, joista selviäisit tänään, älä niitä, joita kokeilit kerran koulussa.',
        'Kerro selvästi, mille erityisruokavalioille ja allergioille olet kokannut, millä kielillä pystyt työskentelemään kiireessä ja rajoittaako jokin ilta- tai viikonloppuvuoroja. Vuoroista kannattaa olla eri mieltä paperilla eikä vasta toisella työviikolla.',
      ],
    },
    {
      heading: 'Kokista keittiöpäälliköksi',
      paragraphs: [
        'Kun haet ensimmäistä keittiöpäällikön paikkaasi, ruoanlaittotaitoa pidetään selvänä. Näytä muu: suunnittelemasi työvuorolistat, neuvottelut tavarantoimittajien kanssa, hinnoittelemasi ruokalista, rekrytoimasi tai perehdyttämäsi ihmiset ja tarkastukset, joissa olit paikalla.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Valmis ottamaan seuraavan askeleen urallani."',
        strongLabel: 'Vahva',
        strong: '"Johdin keittiötä seitsemän viikkoa keittiöpäällikön poissa ollessa: kahdeksan hengen työvuorot, kaikki tilaukset ja uusi syyslista."',
      },
    },
    {
      heading: 'Vältä näitä',
      list: [
        'Luettelo kaikista ruoista, joita olet valmistanut. Keittiön tyyppi kertoo saman nopeammin.',
        'Palkit "veitsitaidoille". Nimeä tehtävä, kuten fileointi tai lihan paloittelu.',
        'Puhelinnumero ilman maatunnusta, kun haet ulkomailta.',
        'Kolmisivuinen CV. Useimmille kokeille riittää yksi sivu, keittiöpäällikölle kaksi.',
      ],
      linkParagraph: {
        before: 'Oletko tulossa ulkomailta keittiötyöhön Suomeen? Vaiheet ja työnhakusivut ovat oppaassa ',
        linkText: 'Töihin Suomeen ulkomailta',
        linkTo: ROUTES.jobsInFinland,
        view: 'jobsInFinland',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'Keittiöpäällikön koko CV',
    intro: 'Sama kuvitteellinen keittiöpäällikkö kahdella mallipohjalla. Hän työskentelee Kööpenhaminassa, joten CV:ssä ei ole hygieniapassia; lisää omasi sertifikaatteihin, kun haet töitä Suomesta. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Keneltä hygieniapassi vaaditaan?', publisher: 'Ruokavirasto', url: 'https://www.ruokavirasto.fi/elintarvikkeet/hygieniapassi/kenelta-hygieniapassi-vaaditaan/', lang: 'fi' },
      { title: 'Hygieniapassi', publisher: 'Ruokavirasto', url: 'https://www.ruokavirasto.fi/elintarvikkeet/hygieniapassi/', lang: 'fi' },
      { title: 'Anniskelupassi', publisher: 'Lupa- ja valvontavirasto', url: 'https://lvv.fi/alkoholi/anniskelupassi', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Töihin Suomeen ulkomailta' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV ilman työkokemusta' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
  ],
}
