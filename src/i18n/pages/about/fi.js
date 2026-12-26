// The About page in Finnish.
import { ROUTES } from '../../../utils/routes.js'
import { cvTemplates } from '../../../utils/cvTemplates.js'

// Read off the template registry instead of a hardcoded number.
const TEMPLATE_COUNT = cvTemplates.length

export default {
  kicker: 'Tietoa',
  title: 'Tietoa PortifyCV:stä',
  intro:
    'PortifyCV on ilmainen, selaimessa toimiva CV-rakentaja. Ei tiliä, '
    + 'ei palvelinta, eikä mitään lähetetä minnekään. Teet CV:n ja viet sen '
    + 'mukanasi tiedostona tai jakolinkkinä.',
  sections: [
    {
      heading: 'Mikä PortifyCV on',
      paragraphs: [
        'PortifyCV auttaa kokoamaan siistin, tulostuskelpoisen ansioluettelon '
        + 'muutamassa minuutissa. Muokkaat CV:tä suoraan sivulla (tai '
        + `perinteisellä lomakkeella), valitset ${TEMPLATE_COUNT} pohjasta, joissa `
        + 'kussakin on kolme tyyliä, ja mukana on ATS-ystävällinen tila '
        + 'hakijaseurantajärjestelmiä varten, vienti PDF-, Word-, HTML- ja '
        + 'JSON-muodossa sekä CV:si pohjalta luotava hakemuskirjeluonnos. CV-editori '
        + 'toimii suomeksi, englanniksi ja ruotsiksi, ja oppaat ovat suomeksi '
        + 'ja englanniksi.',
        'Kaikki toiminnot ovat ilmaisia. Ei vesileimoja, ei maksumuurin takana '
        + 'olevia pohjia eikä pakollista rekisteröitymistä.',
      ],
    },
    {
      heading: 'Miten se toimii',
      paragraphs: [
        'PortifyCV on staattinen verkkosovellus, joka toimii kokonaan '
        + 'selaimessasi. Sillä ei ole taustapalvelinta eikä tietokantaa. '
        + 'Kirjoittamasi pysyy selaimessasi, kunnes suljet välilehden, tai '
        + 'pidempään, jos painat Tallenna. Sitä ei lähetetä minnekään. CV poistuu laitteeltasi vain, jos '
        + 'itse viet tiedoston tai luot jakolinkin.',
        {
          parts: [
            'Tarkempi kuvaus tietojen käsittelystä on ',
            {
              link: ROUTES.privacy,
              view: 'privacy',
              text: 'tietosuojaselosteessa',
            },
            '.',
          ],
        },
      ],
    },
    {
      heading: 'Kuka sen tekee',
      paragraphs: [
        'PortifyCV on riippumaton yhden kehittäjän projekti. Sitä ei tue '
        + 'mikään yritys eikä sijoittaja — se on rakennettu, koska ilmaiselle '
        + 'ja yksinkertaiselle CV-työkalulle ilman tilipakkoa oli tarvetta.',
      ],
    },
    {
      id: 'how-we-write',
      heading: 'Miten oppaat kirjoitetaan',
      paragraphs: [
        'Käytämme oppaiden luonnosteluun apuna tekoälytyökaluja, '
        + 'molemmilla kielillä. Alla olevat periaatteet koskevat jokaista '
        + 'opasta riippumatta siitä, miten se on luonnosteltu.',
        'Tosiasiat ja neuvot erotetaan toisistaan. Kun opas kertoo jotain '
        + 'luvista, ammattioikeuksista, pätevyyksistä tai laista, tieto on '
        + 'peräisin viralliselta sivulta, kuten viranomaisen omalta '
        + 'sivustolta tai lakitekstistä. Sivut luetellaan oppaan lopussa, ja '
        + 'mukana on päivä, jolloin ne tarkistettiin. Mitä emme pysty '
        + 'vahvistamaan, jätämme pois. Maksuista, rajoista ja '
        + 'käsittelyajoista ohjaamme viranomaisen sivulle, koska ne muuttuvat.',
        'Muu on neuvoja: miten jokin kohta kannattaa muotoilla, mitä laittaa '
        + 'ensimmäiseksi ja mitä jättää pois. Ne ovat omia näkemyksiämme, '
        + 'eivät tutkimustuloksia, ja opas ilman lähdeluetteloa on alusta '
        + 'loppuun neuvoja. Emme esitä tilastoja, joille ei ole lähdettä.',
        'Esimerkki-CV:t ovat keksittyjä. John Doeta ja Example Oy:tä ei ole '
        + 'olemassa, ja esimerkkien luvut näyttävät, miten tuloksesta '
        + 'kirjoitetaan, eivät kenenkään saavutuksia. Kun opas kuvaa '
        + 'PortifyCV:n toimintoa, kuvaus tarkistetaan itse sovelluksesta.',
        {
          parts: [
            'Oppaat ovat yleistä tietoa, eivät oikeudellista neuvontaa, ja '
            + 'säännöt voivat muuttua merkityn päivän jälkeen. Jos löydät '
            + 'virheen, kirjoita osoitteeseen ',
            { link: 'mailto:portifycv@gmail.com', text: 'portifycv@gmail.com' },
            ', niin korjaamme sen.',
          ],
        },
      ],
    },
    {
      heading: 'Miten se rahoitetaan',
      paragraphs: [
        'PortifyCV on ja pysyy ilmaisena. Palvelun ylläpitokulujen '
        + 'kattamiseksi sivustolla näytetään mainoksia Google AdSensen '
        + 'kautta.',
        {
          parts: [
            'ETA-alueella, Yhdistyneessä kuningaskunnassa ja Sveitsissä '
            + 'näytetään Googlen sertifioima suostumusilmoitus, ja '
            + 'mainosevästeiden käyttö on kuvattu ',
            {
              link: ROUTES.privacy,
              view: 'privacy',
              text: 'tietosuojaselosteessa',
            },
            '. Mainoksilla ei ole pääsyä CV-sisältöösi.',
          ],
        },
      ],
    },
    {
      heading: 'Yhteystiedot',
      paragraphs: [
        {
          parts: [
            'Kysymykset, virheilmoitukset ja palaute: ',
            { link: 'mailto:portifycv@gmail.com', text: 'portifycv@gmail.com' },
            '.',
          ],
        },
      ],
    },
  ],
}
