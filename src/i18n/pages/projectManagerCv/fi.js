// The project manager CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'
import { fieldSearch } from '../../../utils/templateFields.js'

const LEADERSHIP_SEARCH = fieldSearch('leadership')

export default {
  kicker: 'Esimerkkejä',
  title: 'Projektipäällikön CV-esimerkkejä',
  intro:
    'Jokainen projektipäällikkö "vie projektit maaliin aikataulussa ja budjetissa". Lukija haluaa tietää, mitkä projektit, kuinka isoja ne olivat, mistä päätit itse ja mitä teit, kun suunnitelma ei enää pitänyt.',
  sections: [
    {
      heading: 'Kerro jokaisesta projektista perustiedot',
      paragraphs: [
        'Projektipäällikön nimike kattaa sekä 20 000 euron verkkosivut että 20 miljoonan euron rakennuksen. Viisi tietoa kertoo mittakaavan, ja ne mahtuvat kahdelle riville:',
      ],
      list: [
        'Mitä rakennettiin, muutettiin tai siirrettiin, sanoilla, jotka ulkopuolinenkin ymmärtää.',
        'Budjetti tai haarukka, jos luku ei ole julkinen.',
        'Kesto siitä, kun aloitit, siihen, kun luovutit projektin.',
        'Tiimi: omat ihmiset, toimittajat ja toimipisteet.',
        'Lopputulos verrattuna alkuperäiseen suunnitelmaan.',
      ],
      paragraphsAfter: [
        'Esimerkiksi: "Uusi varastojärjestelmä kolmeen jakelukeskukseen. 1,4 miljoonaa euroa, 14 kuukautta, yhdeksän hengen tiimi ja kaksi toimittajaa. Käyttöönotto suunniteltuna päivänä; viimeisen toimipisteen koulutus venyi kaksi viikkoa."',
      ],
    },
    {
      heading: 'Luvut "aikataulussa ja budjetissa" -lauseen tilalle',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Vein onnistuneesti läpi useita suuria projekteja aikataulussa ja budjetissa."',
        strongLabel: 'Vahva',
        strong: '"Toteutin 12 toimitilahanketta, yhteensä 38 miljoonaa euroa. Yksikään ei ylittänyt alkuperäistä budjettiaan yli 5 prosentilla."',
      },
      paragraphsAfter: [
        'Vertaa alkuperäiseen suunnitelmaan, älä sen viimeksi hyväksyttyyn versioon. Jos budjettia nostettiin kesken kaiken hyvästä syystä, kerro syy: "Budjetti nousi 2 miljoonasta 2,6 miljoonaan euroon, kun asiakas lisäsi toisen toimipisteen; uusi budjetti alittui 40 000 eurolla."',
      ],
    },
    {
      heading: 'Kerro, mistä vastasit',
      paragraphs: [
        'Projektipäälliköiden valtuudet vaihtelevat paljon, ja haastattelija tietää sen. Kerro selvästi, mitkä näistä olivat sinun:',
      ],
      list: [
        'Raha: vastasitko budjetista vai raportoitko siitä?',
        'Ihmiset: olitko heidän esihenkilönsä vai lainasitko heidät muista tiimeistä?',
        'Toimittajat: valitsitko ja neuvottelitko itse vai ohjasitko työtä sopimuksen jälkeen?',
        'Laajuus: pystyitkö torjumaan muutoksen vai päättikö siitä ohjausryhmä?',
      ],
      paragraphsAfter: [
        'Muiden kuin omien alaisten johtaminen on oma taitonsa. "Koordinoin 14 asiantuntijaa viidestä yksiköstä, en ollut kenenkään esihenkilö" on arvokkaampi kuin epämääräinen "johdin suurta tiimiä".',
      ],
    },
    {
      heading: 'Näytä ongelma, jonka huomasit ajoissa',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Vastasin riskienhallinnasta ja sidosryhmäviestinnästä."',
        strongLabel: 'Vahva',
        strong: '"Lyhensin keskimääräisen viiveen kuudesta viikosta yhdeksään päivään pitämällä viikoittaisen riskikatsauksen kaikkien neljän työmaan kanssa."',
      },
      paragraphsAfter: [
        'Sujuvasta projektista on vähän kerrottavaa, mutta yleensä oli hetki, jolloin se olisi voinut mennä toisin. Toimittaja vetäytyi, avainhenkilö lähti tai testi epäonnistui kuukautta ennen käyttöönottoa. Yksi rivi siitä, mitä huomasit ja mitä teit, kertoo enemmän kuin lista menetelmiä.',
      ],
    },
    {
      heading: 'Keskeytetty tai epäonnistunut projekti',
      paragraphs: [
        'Projekteja keskeytetään, ja pitkä ura ilman yhtäkään sellaista näyttää siistityltä. Jos keskeytetty projekti vie CV:stäsi vuoden, ota se mukaan ja pysy tosiasioissa: "Lopetettiin pilotin jälkeen, kun laskelmat osoittivat, ettei hanke maksaisi itseään takaisin. Valmistelin esityksen lopettamisesta."',
        'Myös lopettamisen esittäminen on tulos, koska loppu budjetista säästyi. Jos projekti meni pieleen osin sinusta johtuvista syistä, pidä CV neutraalina ja mieti vastaus valmiiksi haastattelua varten.',
      ],
    },
    {
      heading: 'Työpaikat ja projektit: mikä mihinkin',
      paragraphs: [
        'Jos vedit samalle työnantajalle monta projektia, kuvaa työ kahdella tai kolmella rivillä ja valitse ne pari projektia, jotka ovat lähimpänä ilmoituksen työtä. Laita ne työpaikan alle tai omaan Projektit-osioon, jos haluat tilaa yksityiskohdille.',
        'Konsultti voi tehdä päinvastoin: yksi kohta konsulttiyritykselle ja asiakasprojektit sen alle. Nimeä asiakas vain, jos sinulla on siihen lupa. Muuten kirjoita "pohjoismainen vakuutusyhtiö".',
        'Älä kerro samaa projektia kahdesti. Jos sillä on oma kohtansa projekteissa, työpaikan alla riittää maininta.',
      ],
    },
    {
      heading: 'Sertifikaatit: kerro taso ja päivämäärä',
      paragraphs: [
        'IPMA-sertifikaateissa on neljä tasoa: A on ylin, ja D-tason voi suorittaa pelkällä tiedolla. C-tasoon vaaditaan vähintään kolmen vuoden kokemus. "IPMA-sertifioitu" jättää siis kiinnostavimman asian kertomatta. Kirjoita taso: "IPMA C-taso, sertifioitu projektipäällikkö, 2023".',
        'Sertifikaatit ovat voimassa viisi vuotta, ja ne pitää uusia. Merkitse vuosi ja tarkista oman sertifikaattisi tilanne ennen CV:n lähettämistä. Vanhentuneen voi jättää CV:hen, jos kerrot sen vanhentuneen.',
        'Tee samoin PMP-, PRINCE2- ja Scrum-sertifikaattien kanssa: koko nimi kerran, myöntäjä, vuosi ja viimeinen voimassaolopäivä, jos sellainen on. Käytä myös ilmoituksen kirjoitusasua, koska ohjelma voi etsiä kumpaa tahansa.',
      ],
    },
    {
      heading: 'Menetelmät ja työkalut',
      paragraphs: [
        'Pelkkä "ketterät menetelmät ja vesiputous" kertoo, että olet kuullut molemmista. Kerro, kumpaa käytit missäkin ja miksi: "Ohjelmisto kahden viikon sprinteissä, laitetoimitukset kiinteällä aikataululla."',
        'Nimeä ilmoituksen työkaluista ne, joita oikeasti käytät, kuten MS Project, Jira tai Planner, ja jätä muut pois. Ketään ei palkata siksi, että hän on avannut Gantt-kaavion.',
      ],
    },
    {
      heading: 'Siirtyminen projektipäälliköksi',
      paragraphs: [
        'Moni vetää projekteja vuosia ennen kuin saa nimikkeen. Jos järjestit toimiston muuton, otit tiimissäsi käyttöön uuden järjestelmän tai koordinoit messuosaston, sinulla oli tavoite, määräaika ja ihmisiä, jotka piti saada mukaan. Kuvaa se samoilla viidellä tiedolla kuin yllä.',
        'Pidä oikea nimikkeesi ja selitä työ sen alla: "Laatuinsinööri. Vuodesta 2024 myös tehtaan sertifiointiprojektin vetäjä: 10 kuukautta, kuusi osastoa, ensimmäinen auditointi läpi." Nimikkeen muuttaminen on riski, koska suosittelija voi kertoa toista.',
      ],
    },
    {
      heading: 'Vältä näitä',
      list: [
        'Sivullinen projektioppaasta kopioituja tehtäviä: suunnittelu, seuranta, raportointi.',
        'Yhteen laskettu budjetti, joka ei kerro mitään. Mainitse, montako projektia se kattaa.',
        'Sisäiset projektinimet. "Projekti Aurora" tarvitsee kolme sanaa lisää tarkoittaakseen jotain.',
        'Pelkkä "me". Anna tiimille kunnia kerran ja kerro sitten, mitä sinä teit.',
      ],
      linkParagraph: {
        before: 'Esittelystä, asettelusta ja kaikille CV:ille yhteisistä osista kertoo ',
        linkText: 'Näin kirjoitat CV:n',
        linkTo: ROUTES.howToWrite,
        view: 'howToWrite',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'Projektipäällikön koko CV',
    intro: 'Sama kuvitteellinen rakennus- ja logistiikkaprojektien vetäjä kahdella mallipohjalla, joista toinen rakentuu aikajanan ympärille. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Projektiammattilaisen sertifikaatit: tasot A–D', publisher: 'Projektiammattilaiset ry', url: 'https://www.pry.fi/ipma-sertifiointi/projektiammattilaisen-sertifikaatit/', lang: 'fi' },
      { title: 'C-tason sertifiointi', publisher: 'Projektiammattilaiset ry', url: 'https://www.pry.fi/ipma-sertifiointi/projektiammattilaisen-sertifikaatit/c-tason-sertifiointi/', lang: 'fi' },
      { title: 'Sertifikaattien uusiminen', publisher: 'Projektiammattilaiset ry', url: 'https://www.pry.fi/ipma-sertifiointi/sertifikaattien-uusiminen/', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.freeTemplates, view: 'freeTemplates', search: LEADERSHIP_SEARCH, text: 'Johdon CV-pohjat' },
    { to: ROUTES.salesManagerCv, view: 'salesManagerCv', text: 'Myyntipäällikön CV-esimerkkejä' },
    { to: ROUTES.accountantCv, view: 'accountantCv', text: 'Kirjanpitäjän CV-esimerkkejä' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
  ],
}
