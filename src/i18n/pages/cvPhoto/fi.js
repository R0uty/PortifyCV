// The photo and personal details guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Kuva ja henkilötiedot CV:ssä',
  intro:
    'Nimi, ammattinimike, puhelin, sähköposti ja kotikaupunki: muuta CV:n ei tarvitse kertoa sinusta ihmisenä. Kaikki muu on valinnaista, ja osa tiedoista ei kuulu CV:hen lainkaan. Tässä oppaassa käydään läpi kuva, ikä, osoite, perhe ja harrastukset sekä se, mitä työnantaja saa Suomessa pyytää.',
  sections: [
    {
      heading: 'Lyhyt vastaus',
      list: [
        'Aina: nimi, käyttämäsi ammattinimike, yksi puhelinnumero ja yksi sähköpostiosoite.',
        'Yleensä: kotikaupunki sekä LinkedIn-profiili tai portfolio, jos se on ajan tasalla.',
        'Oma valintasi: kuva, harrastukset ja luottamustehtävät.',
        'Vain, jos työ vaatii: ajokortti, hygieniapassi, työnteko-oikeus Suomessa.',
        'Ei koskaan: henkilötunnus, terveystiedot, uskonto, siviilisääty, tilinumero tai kopio passista.',
      ],
      paragraphsAfter: [
        'CV:tä lähetetään eteenpäin, tulostetaan ja tallennetaan paikkoihin, joita et näe. Ennen kuin lisäät tiedon, mieti, antaisitko sen tuntemattomalle ja auttaako se valitsemaan juuri sinut.',
      ],
    },
    {
      heading: 'Kuvasta päätät itse',
      paragraphs: [
        'Kuvan saa lisätä, mutta sitä ei voi vaatia keneltä tahansa. Suomi.fi:n työnantajan oppaan mukaan valokuvan saa pyytää vain, jos sille on selkeä työhön liittyvä peruste. Työmarkkinatori menee ilmoitusohjeissaan pidemmälle: kuvan pyytäminen ilman tällaista perustetta katsotaan syrjinnäksi. Hyväksyttävästä perusteesta esimerkkejä ovat mallin ja näyttelijän työ.',
        'Osa työnantajista rekrytoi anonyymisti ja pyytää hakemukset ilman kuvaa ja muita tietoja, joista sinut tunnistaisi. Jätä kuva silloin pois ja tarkista, ettei CV:n linkistä pääse suoraan kuvaasi.',
      ],
    },
    {
      heading: 'Jos lisäät kuvan, valitse tavallinen',
      list: [
        'Tuore kasvokuva, jossa katsot kameraan ja valo on tasainen.',
        'Rauhallinen tausta. Seinä käy hyvin.',
        'Vaatteet, joissa menisit kyseiseen työhön.',
        'Vain sinä kuvassa, ei hääkuvasta rajattua otosta, jossa näkyy jonkun toisen olkapää.',
        'Niin tarkka, että sen voi tulostaa. Jos kuva näyttää PDF:ssä epäselvältä, käytä isompaa alkuperäistä.',
      ],
      paragraphsAfter: [
        'Kuvaton CV on parempi kuin huono kuva. Tila jää silloin työkokemukselle, eikä kukaan ihmettele kuvan puuttumista.',
      ],
    },
    {
      heading: 'Ikä ja syntymäaika',
      paragraphs: [
        'Kumpaakaan ei tarvitse kertoa. Ikä on yksi yhdenvertaisuuslain syrjintäperusteista, eikä ilmoituksessa saa olla ikävaatimusta, jota työ ei edellytä. Työhistoria kertoo kokemuksestasi tarpeeksi.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Syntynyt 14.3.1968, 58-vuotias mutta edelleen täynnä virtaa!"',
        strongLabel: 'Vahva',
        strong: '"Sähköasentaja, 30 vuotta teollisuuskohteissa. Työturvallisuuskortti voimassa vuoteen 2029."',
      },
      paragraphsAfter: [
        'Heikko versio herättää epäilyn ja alkaa sitten väitellä sen kanssa. Jos et halua korostaa ikääsi, voit jättää vanhoista tutkinnoista vuoden pois ja tiivistää vuosikymmenten takaiset työt yhteen riviin. Päivämääriä ei saa muuttaa. Jos olet alle 18-vuotias, kerro ikäsi, sillä se vaikuttaa siihen, mihin aikaan saat tehdä töitä.',
      ],
    },
    {
      heading: 'Henkilötunnus ei kuulu CV:hen koskaan',
      paragraphs: [
        'Kukaan ei tarvitse sitä hakemuksen arvioimiseen. Tietosuojavaltuutetun mukaan hakijalta tarvitaan lähinnä tietoja, jotka osoittavat pätevyyden ja soveltuvuuden tehtävään. Väärissä käsissä tunnuksella voi esiintyä sinuna.',
        'Anna tunnus vasta, kun olet saanut paikan ja työsopimusta tehdään, ja käytä työnantajan osoittamaa kanavaa, älä tavallista sähköpostia. Jos "rekrytoija" haluaa henkilötunnuksen, pankkitiedot tai kuvan passista ennen kuin olette edes puhuneet, pysähdy ja soita yritykseen numeroon, jonka etsit itse.',
      ],
    },
    {
      heading: 'Osoitteeksi riittää kaupunki',
      paragraphs: [
        'InfoFinlandin muistilistassa on yhä postiosoite. Käytännössä kukaan ei lähetä sinulle kirjettä, ja kaupunki kertoo sen, mitä lukija haluaa tietää: miten pääsisit töihin. Jos olet muuttamassa, kerro milloin.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Esimerkkikatu 5 B 12, 33100 Tampere"',
        strongLabel: 'Vahva',
        strong: '"Tampere (muutan Turkuun maaliskuussa)"',
      },
    },
    {
      heading: 'Perhe, terveys ja vakaumus',
      paragraphs: [
        'Jätä nämä pois, vaikka olisit niistä ylpeä tai uskoisit niiden olevan eduksi. Työnantaja saa käsitellä vain tietoja, jotka ovat välittömästi tarpeellisia työn kannalta, eikä suostumuksesi muuta sitä. "Naimisissa, kaksi lasta" saa lukijan vaivaantumaan eikä kerro työstäsi mitään.',
        'Jos terveydentilasi vaikuttaa siihen, miten tekisit työtä, tai tarvitset mukautuksen, kuten luiskan tai ruudunlukuohjelman, päätät itse, milloin otat asian puheeksi. Hyvä hetki on usein haastattelukutsun jälkeen, koska silloin voitte puhua ratkaisuista.',
      ],
    },
    {
      heading: 'Kansalaisuus ja työnteko-oikeus',
      paragraphs: [
        'Kansalaisuutta ei tarvitse kertoa. Jos tulet EU:n ulkopuolelta, työnantajan on kuitenkin saatava tietää, saatko tehdä täällä töitä, ja yksi rivi säästää yhden sähköpostin:',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Kansalaisuus: Intia. Lupa: on."',
        strongLabel: 'Vahva',
        strong: '"Oleskelulupa voimassa 8/2028 asti, työnteko-oikeus kaikilla aloilla."',
      },
      paragraphsAfter: [
        'Tarkista omasta luvastasi, mitä se sallii, ennen kuin kirjoitat tämän. Kielille on CV:ssä oma osio, johon merkitään myös taso.',
      ],
    },
    {
      heading: 'Harrastukset ja luottamustehtävät',
      paragraphs: [
        'Ne ansaitsevat rivin, jos ne osoittavat jotain, mitä työssä tarvitaan: valmentaja on suunnitellut kauden ja tullut toimeen vanhempien kanssa, rahastonhoitaja on pitänyt kirjaa rahoista. "Lukeminen, matkustelu, ystävien kanssa oleminen" joutaa pois.',
        'Muista, mitä jäsenyys paljastaa. Tehtävä puolueessa, seurakunnassa tai ammattiliitossa kertoo myös näkemyksistäsi. Sen saa mainita, ja joskus se on paras näyttösi. Tee valinta kuitenkin tietoisesti. Myös "200-jäsenisen yhdistyksen puheenjohtaja" käy, ja nimen voi kertoa haastattelussa.',
      ],
    },
    {
      heading: 'Sähköposti, linkit ja tiedoston nimi',
      list: [
        'Osoite, jossa on nimesi. Tee uusi, jos nykyinen on kouluajoilta.',
        'Ei nykyisen työnantajan osoitetta. Se voidaan sulkea, eikä se ole työnhakua varten.',
        'Avaa jokainen linkki selaimen yksityisessä ikkunassa, niin näet, mitä tuntematon näkee.',
        'Anna tiedostolle nimeksi "John-Doe-CV.pdf". Ei syntymävuotta eikä "lopullinen2".',
      ],
    },
    {
      heading: 'Näin tämä toimii PortifyCV:ssä',
      paragraphs: [
        'Henkilötiedoissa kysytään nimi, ammattinimike ja yhteystiedot. Henkilötunnukselle, syntymäajalle tai siviilisäädylle ei ole kenttää. Jos olet lisännyt kuvan, voit piilottaa sen yhdestä pohjasta ja pitää sen toisessa. Näin sama CV käy myös anonyymiin hakuun.',
        'Jaettavassa linkissä ei ole koskaan kuvaa, mutta muu CV on itse linkissä. Kuka tahansa linkin saanut voi lukea CV:n, joten mieti, tarvitseeko puhelinnumeron olla mukana.',
      ],
      linkParagraph: {
        before: 'Muusta sisällöstä, pituudesta kielitaito-osioon, kerrotaan sivulla ',
        linkText: 'Suomalaisen CV:n esimerkkejä',
        linkTo: ROUTES.finnishCv,
        view: 'finnishCv',
        after: '.',
      },
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Hae työntekijä', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/oppaat/tyontekijan-rekrytointi/etsi-sopiva-tyontekija/hae-tyontekija', lang: 'fi' },
      { title: 'Laadukas työpaikkailmoitus', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/ohjeet-ja-tuki/tyonantajat-ja-yrittajat/ohjeet-yrityksen-asiointi/tyontekijan-loytaminen/laadukas-tyopaikkailmoitus', lang: 'fi' },
      { title: 'Usein kysyttyä: työelämä', publisher: 'Tietosuojavaltuutetun toimisto', url: 'https://tietosuoja.fi/usein-kysyttya-tyoelama', lang: 'fi' },
      { title: 'Syrjintä', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/yhdenvertaisuus/syrjinta', lang: 'fi' },
      { title: 'Syrjintä työhönotossa', publisher: 'Yhdenvertaisuusvaltuutettu', url: 'https://www.yhdenvertaisuusvaltuutettu.fi/yhdenvertaisuuden-teemat/tyoelama/syrjinta-tyohonotossa/', lang: 'fi' },
      { title: 'Työhakemus ja CV', publisher: 'InfoFinland', url: 'https://infofinland.fi/fi/work-and-enterprise/find-a-job-in-finland/job-application-and-cv', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Suomalaisen CV:n esimerkkejä' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Työhaastattelun kysymykset' },
    { to: ROUTES.freeTemplates, view: 'freeTemplates', text: 'Ilmaiset CV-pohjat' },
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'Näin kirjoitat CV:n' },
  ],
}
