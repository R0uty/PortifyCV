// The references and certificates of employment guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Suosittelijat ja työtodistus',
  intro:
    'Rekrytoinnin loppuvaiheessa työnantaja haluaa usein kuulla jotakuta, joka on työskennellyt kanssasi. Sinä päätät, kenelle soitetaan, ja sinulla on lisäksi lakiin perustuva oikeus saada työtodistus jokaisesta työsuhteesta. Tässä oppaassa kerrotaan, kenet kannattaa valita suosittelijaksi, miten asiaa kysytään ja miten saat työtodistuksen, josta on hyötyä.',
  sections: [
    {
      heading: 'Suosittelija, suosituskirje ja työtodistus ovat eri asioita',
      list: [
        'Suosittelija on ihminen, joka on lupautunut kertomaan työstäsi, yleensä puhelimessa.',
        'Suosituskirjeen joku kirjoittaa omasta halustaan. Kenenkään ei ole pakko antaa sellaista.',
        'Työtodistus on asiakirja, joka työnantajan on annettava, jos pyydät. Siinä kerrotaan, kuinka kauan olit töissä ja mitä teit.',
      ],
      paragraphsAfter: [
        'Suomessa työnantajat ovat tottuneet ensimmäiseen ja kolmanteen. Suosituskirje on lisä, ja se on tavallisempi ulkomailta tulevilla hakijoilla.',
      ],
    },
    {
      heading: 'Kenet kannattaa valita',
      paragraphs: [
        'Hyvä suosittelija on nähnyt työtäsi hiljattain ja osaa kertoa siitä esimerkin. Tavallisin valinta on lähin esihenkilö. Tunnettu nimi, joka tuskin muistaa sinua, on huono valinta.',
      ],
      list: [
        'Nykyinen esihenkilösi ei tiedä työnhausta: kysy entistä esihenkilöä tai työkaveria, joka on jo vaihtanut työpaikkaa.',
        'Teit työtä asiakkaille: kysy asiakkaan yhteyshenkilöä.',
        'Johdit ihmisiä: joku tiimistäsi osaa kertoa, millainen esihenkilö olet.',
        'Haet ensimmäistä työpaikkaa: opettaja, valmentaja tai harjoittelun ohjaaja.',
        'Olit töissä ulkomailla: ulkomainen esihenkilö käy hyvin. Kerro, mitä kieltä hän puhuu, ja anna myös sähköpostiosoite.',
      ],
      paragraphsAfter: [
        'Jätä sukulaiset ja ystävät pois. Heidän rehellinenkään vastauksensa ei paina mitään.',
      ],
    },
    {
      heading: 'Kysy ensin ja anna mahdollisuus kieltäytyä',
      paragraphs: [
        'Kysy aina ennen kuin alat taas hakea töitä, vaikka sama ihminen olisi suostunut viime vuonna. Tällainen viesti riittää:',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Moi! Laitoin sut suosittelijaksi, toivottavasti on ok. Joku voi soittaa."',
        strongLabel: 'Vahva',
        strong: '"Hei Anna! Haen varastoesihenkilöksi Example Oy:hyn. Voisitko olla suosittelijani? He kysyisivät varmaan syksystä, jolloin siirsimme varaston Vantaalle. Jos tämä ei sovi, se on täysin ok."',
      },
      paragraphsAfter: [
        'Jälkimmäisestä Anna tietää, mistä työstä on kyse ja mitä kannattaa muistella. Hän voi myös kieltäytyä. Epäröivästä suosittelijasta on enemmän haittaa kuin siitä, että heitä on yksi vähemmän.',
        'Kun työnantaja on pian soittamassa, kerro siitä suosittelijallesi. Lähetä hänelle ilmoitus ja CV:si, ja kerro jälkeenpäin, miten kävi.',
      ],
    },
    {
      heading: 'Työnantaja tarvitsee suostumuksesi ennen soittoa',
      paragraphs: [
        'Tietosuojavaltuutetun toimiston mukaan työnantajan on pyydettävä suostumuksesi, jos se haluaa kysyä entiseltä työnantajaltasi, miten suoriuduit työstäsi. Tiedon pitää myös olla työn kannalta tarpeellinen ja sellainen, jota työnantaja ei saa sinulta itseltäsi.',
        'Kahden nimen antaminen ei siis ole lupa soittaa kaikille entisille työpaikoillesi. Jos nykyinen työnantajasi ei saa kuulla hausta, sano se suoraan: "Suosittelijoihin voi olla yhteydessä haastattelun jälkeen. Pyydän, ettei nykyiseen työnantajaani oteta yhteyttä." Pyyntö on tavallinen, eikä kukaan ihmettele sitä.',
      ],
    },
    {
      heading: 'Mihin nimet kirjoitetaan',
      paragraphs: [
        'Hyviä tapoja on kaksi. Kun nimeät yhden tai kaksi ihmistä, työnantajalta säästyy yksi viesti. "Suosittelijat pyydettäessä" taas pitää heidän puhelinnumeronsa poissa kiertävistä tiedostoista, ja ehdit kertoa heille soitosta ajoissa.',
      ],
      list: [
        'Nimellä: "Anna Virtanen, varastopäällikkö, Example Oy (esihenkilöni 2021–2025). Yhteystiedot pyydettäessä."',
        'Hakulomakkeella: täytä kentät, jos ne ovat pakollisia, mutta vain suostuneiden ihmisten tiedoilla.',
        'Julkisessa profiilissa tai linkillä jaetussa CV:ssä: jätä nimet ja numerot pois.',
      ],
      paragraphsAfter: [
        'PortifyCV:ssä ei ole omaa osiota suosittelijoille. Yksi rivi esittelyn lopussa tai lause hakemuksessa riittää.',
      ],
    },
    {
      heading: 'Mitä suosittelijalta kysytään',
      paragraphs: [
        'Työmarkkinatori mainitsee tavallisten haastattelukysymysten joukossa tämän: "Jos soittaisimme suosittelijallesi, mitä hän sinusta kertoisi?" Kysy samaa suosittelijaltasi etukäteen. Kuulet, mitä vahvuuksia muut sinussa huomaavat, ja sinulla on rehellinen vastaus valmiina.',
        'Puhelussa kysytään yleensä, mitä teit, miten tulit toimeen muiden kanssa, mikä oli vaikeaa ja palkkaisiko hän sinut uudelleen. Jos jokin meni työssä pieleen, sopikaa, miten kumpikin siitä kertoo. Sanojen ei tarvitse olla samat, mutta molempien pitää puhua totta.',
      ],
    },
    {
      heading: 'Oikeutesi työtodistukseen',
      list: [
        'Sinun on pyydettävä sitä itse. Työnantajan ei tarvitse tarjota todistusta.',
        'Suppeassa todistuksessa kerrotaan työsuhteen kesto ja työtehtävät.',
        'Laajassa todistuksessa on lisäksi työsuhteen päättymisen syy, arvio työtaidosta ja käytöksestä tai molemmat. Sinä valitset, eikä työnantaja saa lisätä niitä pyytämättä.',
        'Todistusta voi pyytää kymmenen vuoden ajan työsuhteen päättymisestä. Arvion sisältävä todistus on pyydettävä viiden vuoden kuluessa.',
        'Todistuksessa ei saa mainita esimerkiksi sairauspoissaoloja tai perhevapaita.',
      ],
      paragraphsAfter: [
        'Työtodistuksen antamatta jättäminen on rangaistava teko. Jos pyyntö ei auta, asiaan voi puuttua työsuojeluviranomainen. Pyydä todistus sähköpostilla, niin voit osoittaa, milloin pyysit sitä.',
      ],
    },
    {
      heading: 'Kannattaako arvio pyytää?',
      paragraphs: [
        'Kannattaa, jos lähdit hyvissä väleissä. Muuten mieti ensin. Jos pyydät arvion etkä ole siihen tyytyväinen, sinulla ei ole oikeutta uuteen todistukseen ilman arviota. Asiavirheet ovat eri asia: ne työnantajan on korjattava.',
        'Varma järjestys on pyytää ensin suppea todistus. Laajan voi pyytää myöhemmin, kunhan viisi vuotta ei ole kulunut.',
      ],
    },
    {
      heading: 'Tarkista, että tehtävät vastaavat työtäsi',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Työtehtävät: varastotyöt."',
        strongLabel: 'Vahva',
        strong: '"Työtehtävät: tavaran vastaanotto, trukilla ajo ja inventaariot. 3/2023 alkaen myös kahdeksan työntekijän työvuorosuunnittelu ja uusien perehdytys."',
      },
      paragraphsAfter: [
        'Jos työsi kasvoi selvästi työsopimusta laajemmaksi, nekin tehtävät kuuluvat todistukseen. Tarjoudu lähettämään luettelo pohjaksi. Kiireinen esihenkilö on siitä yleensä kiitollinen, ja saat sanamuodot, jotka tukevat CV:täsi.',
      ],
    },
    {
      heading: 'Kun työsuhde vielä jatkuu',
      paragraphs: [
        'Väliaikaisen työtodistuksen voi pyytää, vaikka et olisi lähdössä. Siitä ei säädetä työsopimuslaissa, mutta työsuojeluviranomaisen mukaan se on käytäntö. Hyvä hetki on esihenkilön vaihtuminen, sillä uusi ei ole nähnyt työtäsi.',
        'Säilytä kaikki todistukset PDF-tiedostoina yhdessä paikassa. Niitä tarvitaan muuhunkin kuin työnhakuun, esimerkiksi kun kokemuslisiä lasketaan tai kun oppilaitos tunnustaa aiempaa osaamistasi.',
      ],
      linkParagraph: {
        before: 'Jos aiot opiskella uudelle alalle, sivulla ',
        linkText: 'Alanvaihtajan CV',
        linkTo: ROUTES.careerChange,
        view: 'careerChange',
        after: ' kerrotaan, miten vanhat todistukset voivat lyhentää matkaa.',
      },
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Työtodistus', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/tyotodistus', lang: 'fi' },
      { title: 'Työtodistus', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/kansalaiselle/tyo-tyottomyys-ja-talous/tyoelaman-saannot/opas/tyosuhteen-paattaminen/tyotodistus', lang: 'fi' },
      { title: 'Usein kysyttyä: työelämä', publisher: 'Tietosuojavaltuutetun toimisto', url: 'https://tietosuoja.fi/usein-kysyttya-tyoelama', lang: 'fi' },
      { title: 'Vinkkejä työnhakuun', publisher: 'Työmarkkinatori', url: 'https://tyomarkkinatori.fi/henkiloasiakkaat/tietoa-tyoelamasta/tyonhaku/vinkkeja-tyonhakuun', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Suomalaisen CV:n esimerkkejä' },
    { to: ROUTES.careerChange, view: 'careerChange', text: 'Alanvaihtajan CV' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.howToWrite, view: 'howToWrite', text: 'Näin kirjoitat CV:n' },
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Työhaastattelun kysymykset' },
  ],
}
