// The career change CV guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Alanvaihtajan CV',
  intro:
    'Kun vaihdat alaa, CV:si kertoo työstä, jota et enää halua tehdä. Lukijalla on kaksi kysymystä: mitä hyötyä tästä kaikesta on meille, ja tiedätkö, mihin olet ryhtymässä? Tämä opas näyttää, miten vastaat molempiin piilottamatta taustaasi. Esimerkkinä on myymälän vuoroesihenkilö, joka siirtyy logistiikka-alalle.',
  sections: [
    {
      heading: 'Lue kymmenen ilmoitusta ennen kuin kirjoitat',
      paragraphs: [
        'Kerää noin kymmenen ilmoitusta työstä, jota haluat, ja alleviivaa, mikä niissä toistuu. Tuloksena on lyhyt lista tehtäviä, työkaluja ja lupia. Se ratkaisee, mitä CV:hen tulee ja mitä jätät pois.',
        'Merkitse sitten jokaisen kohdalle: olen tehnyt, olen tehnyt jotain vastaavaa tai en ole tehnyt. Alanvaihtajan CV ratkaistaan keskimmäisessä ryhmässä, sillä lukija ei huomaa yhtäläisyyttä, ellet näytä sitä.',
      ],
    },
    {
      heading: 'Selvitä, vaatiiko työ tietyn pätevyyden',
      paragraphs: [
        'Euroopan työnvälitysverkosto EURES neuvoo aloittamaan siitä, vaaditaanko uudessa työssä tietty pätevyys. Suomessa esimerkiksi sairaanhoitajien ja opettajien vaatimuksista säädetään laissa, eikä mikään CV korvaa niitä.',
        'Joihinkin töihin riittää kortti tai lupa, jonka saa päivissä eikä vuosissa. Jos ilmoituksissa toistuu sama kortti, hanki se ennen hakemista. Samalla osoitat olevasi tosissasi.',
      ],
    },
    {
      heading: 'Kerro esittelyssä, minne olet menossa',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Kokenut myymälän vuoroesihenkilö etsii uusia haasteita toiselta alalta."',
        strongLabel: 'Vahva',
        strong: '"Myymälän vuoroesihenkilö, siirtymässä logistiikkaan. Yhdeksän vuotta tavaratilauksia, 14 hengen työvuorosuunnittelua ja inventaarioita. Varastojärjestelmien kurssi valmistuu toukokuussa 2027."',
      },
      paragraphsAfter: [
        'Vahva versio nimeää uuden alan, poimii vanhasta työstä siihen kuuluvat osat ja näyttää, että muutos on jo alkanut. "Uudet haasteet" kertoo lukijalle vain, että haluat pois.',
      ],
    },
    {
      heading: 'Käännä työ uuden alan kielelle, älä vain nimikettä',
      paragraphs: [
        'Pidä oikeat tehtävänimikkeesi, koska ne voi tarkistaa. Muuta tekstiä niiden alla. Sama työ uuden alan sanoin:',
      ],
      list: [
        '"Tilasin tavarat kauppaan" → "Vastasin 6 000 tuotteen täydennystilauksista ja pidin hävikin alle 2 prosentissa."',
        '"Tein työvuorolistat" → "Suunnittelin 14 hengen työvuorot toimituspäivien ja ruuhka-aikojen mukaan."',
        '"Selvitin myöhästyneitä kuormia" → "Sovin korvaavista toimituksista kolmen kuljetusyrityksen kanssa."',
        '"Tein inventaarion" → "Vedin kaksi inventaariota vuodessa ja selvitin erot."',
      ],
      paragraphsAfter: [
        'Käytä termiä vain, jos osaat selittää sen haastattelussa. Jos et sanoisi "täydennystilaus" ääneen, "pidin hyllyt täynnä" on parempi.',
      ],
    },
    {
      heading: 'Esimerkkejä muilta aloilta',
      list: [
        'Opettajasta koulutussuunnittelijaksi: "Suunnittelin ja pidin 20 oppituntia viikossa ja muokkasin aineistot sekä aloittelijoille että edistyneille."',
        'Sairaanhoitajasta lääkintälaitteiden myyjäksi: "Käytin infuusiopumppuja päivittäin kuuden vuoden ajan ja opetin niiden käytön uusille työntekijöille."',
        'Kokista ostajaksi: "Vertailin toimittajia kuukausittain ja neuvottelin kalan ja vihannesten hinnoista."',
        'Toimittajasta viestinnän asiantuntijaksi: "Kirjoitin joka päivä aikarajaan mennessä ja muutin tekniset raportit yleiskielelle."',
      ],
      paragraphsAfter: [
        'Jokainen kertoo asiasta, joka todella kuului vanhaan työhön. Yksikään ei väitä, että kokemusta olisi uudelta alalta.',
      ],
    },
    {
      heading: 'Vaihda järjestystä, mutta säilytä aikajana',
      paragraphs: [
        'Pelkkien taitojen varaan rakennettu CV ilman päivämääriä saa lukijan miettimään, mitä puuttuu. Pidä työhistoria järjestyksessä uusimmasta vanhimpaan ja nosta sen yläpuolelle muuta: esittely, tärkeimmät taidot sekä uuden alan opinnot tai projektit.',
        'Aloita jokaisen vanhan työn kuvaus siitä, mikä on lähimpänä uutta työtä, vaikka se olisi ollut pieni osa viikkoa. Vanhimmat työt, joista ei ole hyötyä, mahtuvat yhdelle riville: nimike ja vuodet.',
      ],
      linkParagraph: {
        before: '',
        linkText: 'CV-editorin',
        linkTo: ROUTES.builder,
        view: 'builder',
        after: ' Klassinen-näkymässä voit raahata osiot uuteen järjestykseen, joten koulutus tai projektit voivat tulla ennen työkokemusta.',
      },
    },
    {
      heading: 'Kesken olevat opinnot',
      paragraphs: [
        'Keskeneräiset opinnot ovat tässä CV:ssä arvokkaampia kuin viidentoista vuoden takainen tutkinto. Kirjoita ne koulutusosion alkuun ja lisää arvioitu valmistumisaika: "Logistiikan perustutkinto, kesken, arvioitu valmistuminen joulukuussa 2027."',
        'Kerro, mitä osaat jo niiden ansiosta: "Suoritettu tähän mennessä: varastotyöt ja trukkikortti." Kaksi tai kolme työhön sopivaa kurssia riittää. Kahdentoista verkkokurssin luettelo näyttää siltä, että suunta on vielä hakusessa.',
      ],
    },
    {
      heading: 'Vanha osaaminen voi lyhentää opintoja',
      paragraphs: [
        'Ammatillisessa koulutuksessa oppilaitoksen tehtävä on selvittää, mitä jo osaat, ja tunnustaa se, kun osaaminen vastaa tutkinnon vaatimuksia. Opetushallituksen mukaan aiemman osaamisen voi osoittaa esimerkiksi tutkintotodistuksilla, työtodistuksilla ja haastattelulla. Tunnustettua osaamista ei tarvitse opiskella uudelleen.',
        'Kerää todistukset ennen ensimmäistä tapaamista oppilaitoksessa. Jos olet työtön tai jäämässä työttömäksi, keskustele työvoimaviranomaisen kanssa ennen opintojen alkua, mieluiten viikkoja aiemmin. Omasta tilanteestasi riippuu, voitko opiskella työttömyysetuudella.',
      ],
      linkParagraph: {
        before: 'Puuttuuko jokin todistus? Sen voi pyytää vielä kymmenen vuoden kuluttua. Lue lisää sivulta ',
        linkText: 'Suosittelijat ja työtodistus',
        linkTo: ROUTES.references,
        view: 'references',
        after: '.',
      },
    },
    {
      heading: 'Kokeile uutta alaa pienesti',
      paragraphs: [
        'EURES ehdottaa, että uutta alaa kokeillaan ennen lopullista päätöstä: keikkatöitä, vapaaehtoistyötä tai päivä jonkun alalla työskentelevän mukana. CV:ssä se vastaa toiseen kysymykseen eli siihen, tiedätkö, millaista työ on.',
        'Yksi rivi riittää: "Avustusjärjestön varastolla kahtena viikonloppuna kuussa syksystä 2026: lahjoitusten vastaanotto ja tilausten pakkaaminen."',
      ],
    },
    {
      heading: 'Kerro syy hakemuksessa',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Olen väsynyt kaupan alaan, ja nyt on aika kokeilla jotain uutta."',
        strongLabel: 'Vahva',
        strong: '"Olen pitänyt työssäni eniten siitä, että oikea tavara on oikeassa paikassa ajoissa. Viime vuonna aikaistin toimituksiamme aamussa, ja tyhjistä hyllyistä tuli harvinaisia. Haluan tehdä tätä kokopäiväisesti."',
      },
      paragraphsAfter: [
        'Kerro, mikä uudessa työssä vetää puoleensa, ja jätä pois se, mikä vanhassa oli vikana. EURES neuvoo myös sanomaan avoimesti, ettet ole tehnyt tätä työtä ennen, ja näyttämään sitten, mitä tuot mukanasi.',
      ],
    },
    {
      heading: 'Virheitä, joiden takia haastattelukutsu jää tulematta',
      list: [
        'Vanha CV, johon on vaihdettu vain ensimmäinen rivi.',
        'Nimike "logistiikan asiantuntija" ennen kuin olet työskennellyt sellaisena.',
        'Jokainen tehtävä viidentoista vuoden ajalta, jolloin hyödylliset hukkuvat joukkoon.',
        'Taustan pahoittelu. Asiakkaat, vuorotyön ja paineen tuntevasta ihmisestä on hyötyä monessa paikassa.',
        'Vain vaativien paikkojen hakeminen. Ensimmäinen työ uudella alalla on usein askel sivulle tai alaspäin, joten päätä etukäteen, mihin suostut.',
      ],
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Alan vaihtaminen ilman kokemusta (2023)', publisher: 'EURES', url: 'https://eures.europa.eu/time-change-how-change-careers-no-experience-2023-11-16_en', lang: 'en' },
      { title: 'Mitä alanvaihdossa kannattaa ottaa huomioon (2024)', publisher: 'EURES', url: 'https://eures.europa.eu/things-consider-when-making-career-change-2024-09-18_en', lang: 'en' },
      { title: 'Osaamisen tunnistaminen ja tunnustaminen', publisher: 'Opetushallitus', url: 'https://www.oph.fi/fi/koulutus-ja-tutkinnot/osaamisen-tunnistaminen-ja-tunnustaminen', lang: 'fi' },
      { title: 'Tutustu opiskelumahdollisuuksiin, jos et työllisty', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/oppaat/tyottomyys/tyollistyminen/tutustu-opiskelumahdollisuuksiin-jos-et-tyollisty', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.cvSkills, view: 'cvSkills', text: 'CV-taitojen esimerkkejä' },
    { to: ROUTES.references, view: 'references', text: 'Suosittelijat ja työtodistus' },
    { to: ROUTES.coverLetterExamples, view: 'coverLetterExamples', text: 'Hakemuskirjeen esimerkkejä' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.openApplication, view: 'openApplication', text: 'Avoin hakemus' },
    { to: ROUTES.jobOffer, view: 'jobOffer', text: 'Työtarjous ja työsopimus' },
  ],
}
