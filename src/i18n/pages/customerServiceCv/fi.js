// The customer service and shop CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Esimerkkejä',
  title: 'Asiakaspalvelijan CV-esimerkkejä',
  intro:
    'Melkein jokainen asiakaspalvelutyön hakija kirjoittaa olevansa iloinen ja tulevansa toimeen kaikkien kanssa. Haastatteluun pääsee CV:llä, josta selviää, missä palvelit asiakkaita, kuinka monta, mitä kanavaa pitkin ja mitä teit, kun jokin meni pieleen. Ohjeet sopivat kauppaan, kassalle, puhelin- ja chat-palveluun ja vastaanottoon.',
  sections: [
    {
      heading: 'Kerro, millaista palvelua se oli',
      paragraphs: [
        '"Asiakaspalvelija" voi olla töissä hajuvesiosastolla tai vakuutusyhtiön yöpuhelimessa. Lisää jokaisen työpaikan alle rivi, josta lukija tietää kumpi:',
        '"Puhelin- ja chat-palvelu 12 kodintarvikemyymälän ketjulle. Noin 50 yhteydenottoa päivässä, yhdeksän hengen tiimi."',
      ],
      list: [
        'Kanava: kasvokkain, kassalla, puhelimessa, sähköpostilla, chatissa, somessa.',
        'Määrä: asiakkaita tai yhteydenottoja päivässä tai avoimia kassoja vuorossasi.',
        'Asiakkaat: kuluttajia, yrityksiä, matkailijoita, potilaita, asukkaita.',
        'Aihe: tilaukset, laskut, palautukset, varaukset, tekniset viat.',
      ],
      paragraphsAfter: [
        'Jos et ole koskaan laskenut, arvioi yksi tavallinen päivä ja kirjoita "noin". Kun osaat haastattelussa kertoa, mistä luku tulee, se riittää.',
      ],
    },
    {
      heading: 'Vaihda adjektiivit tekoihin',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Iloinen, joustava ja palveluhenkinen tiimipelaaja, joka ei pelkää haasteita."',
        strongLabel: 'Vahva',
        strong: '"Asiakaspalvelija, neljä vuotta sisustuskaupan alalla, ensin kassalla ja sitten puhelimessa ja chatissa. Hoidan palautukset ja myöhästyneet toimitukset itsenäisesti suomeksi ja englanniksi."',
      },
      paragraphsAfter: [
        'Iloisuutta lukija ei voi tarkistaa. Sen sijaan hän osaa kuvitella ihmisen, joka on selvittänyt myöhästyneitä toimituksia kaksi vuotta ja haluaa yhä tehdä tätä työtä.',
      ],
    },
    {
      heading: 'Kirjoita siitä, miten asiakas sai apua',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Vastasin asiakkaiden kysymyksiin ja käsittelin reklamaatioita."',
        strongLabel: 'Vahva',
        strong: '"Kirjoitin vastauspohjat 10 yleisimpään toimituskysymykseen, joten uusi työkaveri osasi vastata niihin jo ensimmäisellä viikolla."',
      },
      list: [
        'Asia, jonka teit helpommaksi: kyltti, vastauspohja tai parempi paikka tuotteelle, jota kaikki kysyivät.',
        'Asia, joka uskottiin sinulle: avaus, sulku, kassan laskeminen, hyvitysten hyväksyminen, avaimet.',
        'Ihmiset, joita perehdytit: montako ja mihin.',
        'Luku, jota työpaikalla jo seurattiin: vastausajat, asiakasarviot, hävikki, lisämyynti.',
      ],
    },
    {
      heading: 'Kerro, mikä luku on tiimin ja mikä sinun',
      paragraphs: [
        'Asiakaspalvelussa mitataan lähes kaikkea, ja useimmat luvut ovat koko tiimin. Erota ne: "Tiimi vastasi 85 prosenttiin puheluista minuutin sisällä. Oma asiakasarvioni oli vuonna 2025 keskimäärin 4,6/5." Muista asteikko, sillä pelkkä 4,6 ei kerro mitään.',
        'Jätä pois sisäiset luvut, joita työnantajasi ei haluaisi näyttää kilpailijalle. "Avoimien tapausten jono puolittui kuukaudessa" toimii ilman tarkkaa määrää.',
      ],
    },
    {
      heading: 'Yksi hankala tilanne kahdella rivillä',
      paragraphs: [
        'Haastattelussa kysytään melko varmasti vihaisesta asiakkaasta, joten CV voi aloittaa tarinan. Valitse tapaus, jonka ratkaisit, äläkä kuvaile asiakasta mahdottomaksi.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Osaan käsitellä hankalia asiakkaita."',
        strongLabel: 'Vahva',
        strong: '"Otin hoitaakseni myöhästyneiden huonekalutoimitusten reklamaatiot. Soitin asiakkaalle ennen kuin hän soitti meille, ja sovimme uuden päivän samassa puhelussa."',
      },
    },
    {
      heading: 'Järjestelmät ja kassat nimeltä',
      paragraphs: [
        'Nimeä ohjelmat, joita käytit: kassa, tikettijärjestelmä, varausjärjestelmä, tilausjärjestelmä. Jos ilmoituksessa mainitaan ohjelma, jota et tunne, kerro lähin tuntemasi. Joka on oppinut kaksi tikettijärjestelmää, oppii kolmannenkin.',
        'Kerro myös kielistä, mitä niillä teet: "Ruotsi: palvelen asiakasta kassalla, mutta en kirjoita vastausta reklamaatioon." Siitä on enemmän hyötyä kuin sanasta "keskitaso", eikä kumpikaan ylläty ensimmäisenä työpäivänä.',
      ],
    },
    {
      heading: 'Alkoholin myynti ja ikäraja',
      paragraphs: [
        'Jos olet alle 18-vuotias ja haet ruokakauppaan tai kioskille, selvitä sääntö ennen haastattelua. Alkoholilain mukaan alle 18-vuotias ei saa myydä alkoholia yksin. Kaupassa sitä saa myydä 16 vuotta täyttänyt, kun luvanhaltijan edustaja valvoo myyntiä välittömästi.',
        'Ikä vaikuttaa siis siihen, mitä vuoroja kauppa voi sinulle antaa. Jos olet jo täyttänyt 18, nuoren hakijan kannattaa kertoa se: "18 vuotta, voin työskennellä kassalla yksin." Tämä on niitä harvoja tilanteita, joissa iästä on CV:ssä hyötyä.',
      ],
    },
    {
      heading: 'Hygieniapassi palvelutiskillä',
      paragraphs: [
        'Hygieniapassi vaaditaan, jos käsittelet pakkaamattomia helposti pilaantuvia elintarvikkeita, esimerkiksi liha-, kala- tai salaattitiskillä tai kahvilassa. Passi pitää olla, kun tällaista työtä on kertynyt yhteensä kolme kuukautta. Pakattujen tuotteiden myyntiin kassalla sitä ei tarvita.',
        'Jos sinulla on passi, kirjoita se sertifikaatteihin vuoden kanssa: "Hygieniapassi, 2024". Silloin kauppa voi siirtää sinut kassalta tiskille, ja siksi rivi kannattaa lisätä, vaikka ilmoituksessa ei puhuttaisi passista.',
      ],
    },
    {
      heading: 'Monta osa-aikatyötä yhtä aikaa',
      paragraphs: [
        'Asiakaspalvelijan CV:ssä on usein päällekkäisiä töitä, lyhyitä sopimuksia ja opintoja. Se on tavallista, kunhan lukija pysyy mukana. Kirjoita tehtävänimikkeen viereen "osa-aikainen, 15 t/vko" ja kokoa saman vuokrayrityksen keikat yhden otsikon alle, asiakasyritykset yhdelle riville.',
        'Kerro lähellä alkua, milloin pääset töihin: "Käytettävissä 1.2. alkaen, myös iltaisin ja viikonloppuisin." Monessa kaupassa se ratkaisee, kenelle soitetaan ensin.',
      ],
    },
    {
      heading: 'Asiakaspalvelusta muihin töihin',
      paragraphs: [
        'Asiakaspalvelussa oppii asioita, joita muissa töissä pyydetään toisilla nimillä. Hyvityksestä päättäminen on harkintaa annetuissa rajoissa. Laskun selittäminen hermostuneelle ihmiselle on viestintää. Kun huomaat saman vian kymmenesti päivässä ja kerrot siitä tuotetiimille, teet laatutyötä.',
        'Jos haet toimistotyötä, nosta nämä kohdat ensimmäisiksi ja lyhennä muita.',
      ],
      linkParagraph: {
        before: 'Lisää vanhan kokemuksen käyttämisestä uudella alalla: ',
        linkText: 'Alanvaihtajan CV',
        linkTo: ROUTES.careerChange,
        view: 'careerChange',
        after: '.',
      },
    },
    {
      heading: 'Vältä näitä',
      list: [
        '"Hyvät asiakaspalvelutaidot" taitolistassa. Se on koko työ, joten kerro, missä sen osassa olet hyvä.',
        'Samat kolme tehtävää jokaisen työpaikan alla. Kirjoita yhteiset uusimman kohdalle ja muihin yksi uusi asia kuhunkin.',
        'Asiakkaiden nimet tai tiedot, joista heidät voisi tunnistaa.',
        'Töksähtävä hakemusviesti. Tässä työssä se on ensimmäinen työnäyte, jonka he näkevät.',
      ],
    },
  ],
  fullExamples: {
    heading: 'Asiakaspalvelijan koko CV',
    intro: 'Kuvitteellinen asiakaspalvelija, joka aloitti kassalla ja siirtyi puhelin- ja chat-palveluun. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Alkoholilaki 1102/2017, 38 §', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/2017/1102', lang: 'fi' },
      { title: 'Keneltä hygieniapassi vaaditaan?', publisher: 'Ruokavirasto', url: 'https://www.ruokavirasto.fi/elintarvikkeet/hygieniapassi/kenelta-hygieniapassi-vaaditaan/', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV ilman työkokemusta' },
    { to: ROUTES.summerJob, view: 'summerJob', text: 'Kesätyöhakemus ja CV' },
    { to: ROUTES.salesManagerCv, view: 'salesManagerCv', text: 'Myyntipäällikön CV-esimerkkejä' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
  ],
}
