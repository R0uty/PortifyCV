// The open application guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Avoin hakemus: ohjeet ja malli',
  intro:
    'Avoin hakemus lähetetään työnantajalle, joka ei ole ilmoittanut avoimesta paikasta. Valmista vaatimuslistaa ei ole, joten sinun pitää itse miettiä, mitä siellä tarvitaan ja miten sinusta olisi apua. Tässä oppaassa kerrotaan, miten valitset työnantajat, löydät oikean ihmisen ja kirjoitat viestin, joka luetaan. Mukana on kokonainen malli.',
  sections: [
    {
      heading: 'Miksi se voi toimia',
      paragraphs: [
        'Kaikkia työpaikkoja ei ilmoiteta julkisesti. Työmarkkinatorin jutussa kerrotaan, miksi: rekrytointi vie aikaa ja rahaa, ja moni työnantaja haluaa välttää hakemustulvan. Tarve uudelle työntekijälle voi silti olla todellinen.',
        'Avoin hakemus sopii sinulle, jos tiedät, missä haluaisit olla töissä, jos alasi on pieni tai jos kotiseudullasi on vähän ilmoituksia. Jos hyviä paikkoja on juuri nyt auki, vastaa ensin niihin.',
      ],
    },
    {
      heading: 'Valitse kymmenen työnantajaa, älä sataa',
      paragraphs: [
        'Avaa kartta ja katso, keitä alallasi toimii sellaisen matkan päässä, jonka kulkisit joka päivä. Karsi sitten lista niihin, joiden kohdalla osaat jatkaa lausetta: "Minusta olisi heille hyötyä, koska…"',
      ],
      list: [
        'Yritys kasvaa: uusi toimipiste, uusi myymälä, iso tilaus paikallislehdessä.',
        'Yrityksellä on sesonki, johon voisit tulla avuksi.',
        'Olet ollut siellä asiakkaana, tavarantoimittajana tai harjoittelijana ja tiedät, miten siellä toimitaan.',
        'Sinulla on kortti, kielitaito tai osaamista, jota seudulta on vaikea löytää.',
      ],
    },
    {
      heading: 'Selvitä, kuka päättää',
      paragraphs: [
        'Samassa jutussa neuvotaan, ettei viestiä kannata lähettää yleiseen osoitteeseen. Selvitä, kuka voisi vastata rekrytoinnista, ja ota yhteyttä suoraan häneen. Pienessä yrityksessä se on usein omistaja, isommassa sen osaston esihenkilö, jolle olisit tulossa.',
        'Katso yhteystietosivu ja LinkedIn, tai soita vaihteeseen ja kysy: "Kuka vastaa keittiön henkilökunnasta?" Moneen paikkaan, kuten kauppaan tai ravintolaan, voi myös kävellä sisään hiljaisena hetkenä ja kysyä.',
      ],
    },
    {
      heading: 'Soita ensin, jos voit',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Moi, onko teillä töitä?"',
        strongLabel: 'Vahva',
        strong: '"Hei, täällä John Doe. Olen leipuri, viisi vuotta alalla, ja muutan maaliskuussa Porvooseen. Onko tämä hyvä hetki? Lähettäisin mielelläni CV:ni, jos tarvitsette jotakuta aamuvuoroon."',
      },
      paragraphsAfter: [
        'Ensimmäiseen kysymykseen on helppo vastata ei. Toinen kertoo, kuka olet, milloin pääset ja mitä tekisit, ja siinä pyydetään vain lupaa lähettää CV. Sähköpostin voi sitten aloittaa sanoilla "Kiitos puhelusta".',
      ],
    },
    {
      heading: 'Aloita siitä, mitä tekisit heille',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Etsin uusia haasteita ja olen kiinnostunut kaikista yrityksenne avoimista tehtävistä."',
        strongLabel: 'Vahva',
        strong: '"Avasitte lokakuussa toisen leipomomyymälän. Olen hoitanut aamuvuoron yksin kolme vuotta ja voisin tehdä aamut kummassa tahansa myymälässä maaliskuusta alkaen."',
      },
      paragraphsAfter: [
        '"Mikä tahansa työ käy" kuulostaa joustavalta, mutta lukija joutuu itse keksimään, mihin sopisit. Nimeä yksi tai kaksi tehtävää. Samaa neuvoo InfoFinland: kerro, mitä osaat ja millaisia tehtäviä voisit tehdä.',
      ],
    },
    {
      heading: 'Avoimen hakemuksen malli',
      letter: true,
      paragraphs: [
        'Otsikko: Leipuri aamuvuoroihin maaliskuusta alkaen',
        'Hei Anna,',
        'kiitos aamuisesta puhelusta. Kuten kerroin, olen leipuri ja muutan Porvooseen maaliskuun alussa.',
        'Olen hoitanut Example Oy:ssä aamuvuoron yksin kolme vuotta: 400 leipää ja pullat valmiina kuudelta. Olen myös opastanut kaksi oppisopimusopiskelijaa ja muuttanut taikinoiden aikataulua niin, että päivän päätteeksi jäi vähemmän heitettävää.',
        'Luin, että avasitte lokakuussa toisen myymälän. Voisin tehdä aamut kummassa tahansa, myös viikonloppuisin. Minua kiinnostaa lisäksi ruisleipä, josta teidät tunnetaan.',
        'CV on liitteenä. Voisinko käydä teillä jonain iltapäivänä 15.2. alkavalla viikolla? Olen silloin joka tapauksessa Porvoossa.',
        'John Doe, 0123456789',
      ],
      paragraphsAfter: [
        'Viesti mahtuu yhdelle puhelimen näytölle. Siitä selviää, miksi juuri tämä leipomo, mitä John osaa, mistä alkaen hän pääsee ja mitä hän toivoo seuraavaksi. Ehdotettuun viikkoon on helppo vastata kyllä.',
      ],
    },
    {
      heading: 'CV avoimen hakemuksen liitteeksi',
      paragraphs: [
        'Kun ilmoitusta ei ole, CV:n alun esittely merkitsee enemmän. Kirjoita se tälle työnantajalle: mitä työtä haluat, paras näyttösi ja milloin voit aloittaa. Nosta jokaisen työpaikan kohdalla ensimmäiseksi se, mikä on lähimpänä heidän työtään.',
        'PortifyCV:ssä voit tallentaa perus-CV:n ja monistaa sen Omissa CV:issä erilaisia työnantajia varten. Saatekirjetyökalu luonnostelee kirjeen CV:si pohjalta, mutta sen ensimmäinen lause olettaa, että paikka on haettavana. Kirjoita se uudelleen avointa hakemusta varten.',
      ],
      linkParagraph: {
        before: 'Lisää malleja aloitukseen ja lopetukseen: ',
        linkText: 'Saatekirje-esimerkkejä',
        linkTo: ROUTES.coverLetterExamples,
        view: 'coverLetterExamples',
        after: '.',
      },
    },
    {
      heading: 'Kun työnantajalla on lomake avoimille hakemuksille',
      paragraphs: [
        'Isot työnantajat keräävät avoimia hakemuksia usein verkkosivujensa lomakkeella. Täytä se, mutta älä jää sen varaan, sillä hakemuksia ei välttämättä katsota ennen kuin tarve tulee.',
      ],
      list: [
        'Käytä työstä samoja sanoja kuin työnantaja. Rekrytoija voi etsiä hakemuksia hakusanoilla.',
        'Kirjoita vastaukset ensin omaan tiedostoon, jotta aikakatkaisu ei vie niitä.',
        'Päivitä hakemus säännöllisesti. Samaa neuvoo Työmarkkinatori. Laita päivä kalenteriin.',
      ],
    },
    {
      heading: 'Jos vastaus on "ei juuri nyt"',
      paragraphs: [
        'Se on tavallinen vastaus eikä vielä lopullinen. InfoFinlandin mukaan voit pyytää työnantajaa säilyttämään hakemuksen myöhempää varten. Kysy myös, milloin kannattaa olla uudelleen yhteydessä, ja ota yhteyttä juuri silloin.',
        'Jos olet työtön työnhakija, voit kysyä työkokeilua. Siinä kumpikin näkee, miten työ sujuu. Työkokeilu ei ole työsuhde eikä siitä makseta palkkaa, joten sovi siitä työllisyyspalvelujen kanssa ennen aloittamista ja varmista, kuinka kauan se kestää.',
      ],
    },
    {
      heading: 'Pidä kirjaa ja muistuta kerran',
      paragraphs: [
        'Kirjoita ylös, keneen otit yhteyttä, milloin ja mitä hän sanoi. Jos viikkoon tai kahteen ei kuulu mitään, yksi lyhyt viesti on paikallaan: "Hei Anna, kirjoitin sinulle 3.2. aamuvuoroista. Kannattaako asiaan vielä palata?" Anna sen jälkeen olla muutama kuukausi.',
        'PortifyCV:n "Merkitse haetuksi" säilyttää lähettämäsi PDF:t, ja jokaiselle haulle voi merkitä tilan ja muistiinpanon. Tiedot pysyvät omassa selaimessasi.',
      ],
    },
    {
      heading: 'Virheet, joiden takia viesti poistetaan',
      list: [
        'Sama teksti kaikille niin, että vain yrityksen nimi vaihtuu. Tai pahempaa: sekään ei vaihdu.',
        'Monta työnantajaa samassa vastaanottajakentässä.',
        'Kaksi sivua sinusta eikä sanaakaan heistä.',
        'CV muokattavana Word-tiedostona, vaikka PDF näyttää samalta kaikilla laitteilla.',
        'Puhelinnumero tai aloituspäivä puuttuu.',
      ],
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Vinkkejä piilotyöpaikkojen etsintään (8.4.2026)', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/uutiset/2026_4_8_vinkkeja_piilotyopaikkojen_etsintaan', lang: 'fi' },
      { title: 'Vinkkejä työnhakuun', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/henkiloasiakkaat/tietoa-tyoelamasta/tyonhaku/vinkkeja-tyonhakuun', lang: 'fi' },
      { title: 'Työhakemus ja CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'fi' },
      { title: 'Hae työntekijä: työkokeilu', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/oppaat/tyontekijan-rekrytointi/etsi-sopiva-tyontekija/hae-tyontekija', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Saatekirje-esimerkkejä' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Työhaastattelun kysymykset' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Alanvaihtajan CV' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Töihin Suomeen ulkomailta' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Työtarjous ja työsopimus' },
  ],
}
