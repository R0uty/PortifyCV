// The job offer and employment contract guide in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Opas',
  title: 'Työtarjous ja työsopimus: mitä tarkistaa ennen allekirjoitusta',
  intro:
    'Sait paikan. Käytä vielä yksi ilta sen lukemiseen, mihin olet sitoutumassa. Tässä oppaassa käydään työsopimus läpi kohta kohdalta: mitä pitää saada kirjallisena, kuinka pitkä koeaika saa olla, mikä määräaikaisissa sopimuksissa muuttui kesäkuussa 2026 ja miten pyydät muutosta.',
  sections: [
    {
      heading: 'Kun tarjous tulee puhelimessa',
      paragraphs: [
        'Kiitä, kerro ilahtuneesi ja pyydä sopimus sähköpostiin. Puhelun aikana ei tarvitse päättää. "Kiitos, hieno uutinen. Voisitko lähettää sopimuksen? Luen sen tänään ja vastaan huomenna puoleenpäivään mennessä" on aivan tavallinen vastaus.',
        'Työsopimuksen voi tehdä myös suullisesti, joten puhelimessa sovittu voi jo sitoa. Älä siis sano "kyllä, otan paikan", jos tarkoitat vielä "luultavasti".',
      ],
      list: [
        'Mikä palkka on, ja mitä sen päälle tulee illoista, viikonlopuista tai kokemuksesta?',
        'Onko työ vakituinen vai määräaikainen?',
        'Montako tuntia viikossa ja mihin aikaan?',
        'Milloin ja missä aloittaisin?',
        'Mihin mennessä tarvitsette vastauksen?',
      ],
    },
    {
      heading: 'Mitä pitää saada kirjallisena',
      paragraphs: [
        'Pyydä kirjallinen sopimus lyhyeenkin työhön. Työsuojeluviranomainen suosittelee sitä molempien edun vuoksi, koska siitä näkee myöhemmin, mitä sovittiin. Työnantajan ei ole pakko suostua, mutta silloin sen on annettava kirjallinen selvitys työn keskeisistä ehdoista. Poikkeus on hyvin vähäinen työ: keskimäärin enintään kolme tuntia viikossa neljän viikon aikana.',
        'Nämä tiedot on annettava seitsemän päivän kuluessa työn alkamisesta:',
      ],
      list: [
        'työnantaja ja työntekijä',
        'työn alkamispäivä',
        'määräaikaisen työn päättymispäivä ja määräaikaisuuden peruste',
        'koeaika, jos sellainen on',
        'työntekopaikka',
        'pääasialliset työtehtävät',
        'mistä palkka muodostuu ja kuinka usein se maksetaan',
        'työaika',
      ],
      paragraphsAfter: [
        'Lopuille on kuukausi aikaa: vuosiloma, irtisanomisaika, sovellettava työehtosopimus, mahdollinen oikeus koulutukseen sekä eläke- ja tapaturmavakuutusyhtiö. Hyvässä sopimuksessa kaikki on samoilla kahdella sivulla.',
      ],
    },
    {
      heading: 'Selvitä ensin työehtosopimus',
      paragraphs: [
        'Suomessa ei ole lakia vähimmäispalkasta. Alin palkka tulee alan työehtosopimuksesta, jos sellainen on. Osa sopimuksista on yleissitovia, eli niitä noudattavat kaikki alan työnantajat, myös järjestäytymättömät. Esimerkiksi kaupan alalla on tällainen sopimus.',
        'Ensimmäinen kysymys ei siis ole, onko palkka hyvä, vaan mitä työehtosopimusta työhön sovelletaan ja mihin palkkaryhmään tehtävä kuuluu. Kysy molemmat työnantajalta ja etsi sopimus sen jälkeen itse. Yleissitovat sopimukset voi lukea ilmaiseksi Finlexistä, ja alan ammattiliitosta kerrotaan, mitä taulukko tarkoittaa sinun kohdallasi.',
        'Jos työehtosopimusta ei ole, palkkasi on vain se, mitä omassa sopimuksessasi lukee. Lue se kohta kahdesti.',
      ],
    },
    {
      heading: 'Koeaika',
      paragraphs: [
        'Koeaikana kumpi tahansa voi päättää työsuhteen ilman irtisanomisaikaa. Se on myös sinua varten: jos työ ei ole sitä, mitä luvattiin, voit lähteä.',
      ],
      list: [
        'Koeajasta on sovittava. Jos sopimuksessa ei puhuta siitä mitään, kysy. Työnantajan on kerrottava, jos koeaika tulee työehtosopimuksesta.',
        'Koeaika on enintään kuusi kuukautta.',
        'Määräaikaisessa työssä se on enintään puolet sopimuksen kestosta. Neljän kuukauden työssä koeaika voi siis olla kaksi kuukautta.',
        'Jos olet poissa sairauden tai perhevapaan takia, työnantaja saa pidentää koeaikaa kuukaudella jokaista 30 poissaolopäivää kohti. Siitä on ilmoitettava ennen kuin alkuperäinen koeaika päättyy.',
      ],
      paragraphsAfter: [
        'Työsuhdetta ei saa päättää koeaikanakaan syrjivällä tai muuten epäasiallisella perusteella. Tavallinen lyhyt sairausloma ei ole hyväksyttävä syy.',
      ],
    },
    {
      heading: 'Vakituinen vai määräaikainen: mikä muuttui kesäkuussa 2026',
      paragraphs: [
        'Työsopimus on voimassa toistaiseksi, ellei määräaikaisuudelle ole perusteltua syytä, kuten sijaisuutta tai päättyvää projektia. Kesäkuun 1. päivästä 2026 lähtien tästä on ollut poikkeus. Ensimmäisen sopimuksen saman työnantajan kanssa voi tehdä määräaikaisena ilman syytä, enintään vuodeksi. Sama koskee tilannetta, jossa edellisestä työsuhteesta samalle työnantajalle on yli viisi vuotta.',
        'Vanhemmissa ohjeissa sanotaan usein, että syy vaaditaan aina. Näin ei enää ole, joten lue tämä kohta tarkasti.',
      ],
      list: [
        'Sopimuksesta tai selvityksestä pitää näkyä, kummasta on kyse: määräaikaisuuden syy tai se, että sopimus on tehty ilman syytä.',
        'Ennen kuin ilman syytä tehty sopimus päättyy, työnantajan on kerrottava perustellen, voiko työ jatkua. Voit pyytää vastauksen kirjallisena, ja se on annettava kuukauden kuluessa pyynnöstä.',
        'Kun tällainen työsuhde on kestänyt kuusi kuukautta, kumpikin voi irtisanoa sen.',
        'Muut määräaikaiset sopimukset kestävät yleensä loppuun asti. Voit irtisanoutua kesken vain, jos siitä on sovittu tai työnantaja suostuu.',
      ],
      paragraphsAfter: [
        'Viimeinen kohta tulee monelle yllätyksenä. Jos saatat haluta lähteä vuoden sijaisuudesta jo viiden kuukauden jälkeen, pyydä sopimukseen lause, jonka mukaan molemmat voivat irtisanoa sen.',
      ],
    },
    {
      heading: 'Vaihteleva työaika',
      paragraphs: [
        'Joissakin sopimuksissa työaika on väli, esimerkiksi 0–30 tuntia viikossa. Nolla tarkoittaa, ettei työnantajan tarvitse tarjota yhtään tuntia. Kysy ennen suostumista, montako tuntia samassa työssä olevat saivat viime kuussa.',
        'Työnantajan on kerrottava, missä tilanteissa ja kuinka paljon lisätyötä syntyy sekä minä päivinä ja mihin aikaan sinulle voidaan merkitä vuoroja kysymättä joka kerta erikseen. Lisäksi sen on tarkistettava vähintään kerran vuodessa, vastaako sovittu vähimmäistyöaika todella tehtyjä tunteja, ja tarjottava enemmän, jos ei vastaa.',
      ],
    },
    {
      heading: 'Irtisanomisajat',
      paragraphs: [
        'Jos työsopimuksessa tai työehtosopimuksessa ei sanota muuta, noudatetaan lain aikoja.',
      ],
      list: [
        'Kun irtisanoudut itse: 14 päivää, jos työsuhde on kestänyt enintään viisi vuotta, ja sen jälkeen kuukausi.',
        'Kun työnantaja irtisanoo: ensimmäisen vuoden aikana 14 päivää, neljään vuoteen asti kuukausi, kahdeksaan vuoteen asti kaksi kuukautta, 12 vuoteen asti neljä kuukautta ja sen jälkeen kuusi kuukautta.',
      ],
      paragraphsAfter: [
        'Muustakin voi sopia, mutta ei yli kuudesta kuukaudesta, eikä sinun irtisanomisaikasi saa olla pidempi kuin työnantajan. Lue tämä kohta seuraavaa työpaikkaa ajatellen. Uudelle työnantajalle kolme kuukautta on pitkä aika odottaa.',
      ],
    },
    {
      heading: 'Kilpailukielto',
      paragraphs: [
        'Kilpailukieltosopimus rajoittaa sitä, missä voit työskennellä lähdettyäsi. Siihen vaaditaan erityisen painava syy, kuten liikesalaisuuksien suojaaminen, joten useimmissa tavallisissa töissä sille ei ole perustetta.',
        'Jos kielto on sopimuksessa, työnantajan on myös maksettava siitä: 40 prosenttia palkasta, kun rajoitus kestää enintään kuusi kuukautta, ja 60 prosenttia, kun se on pidempi. Enintään se voi olla vuoden. Jos palkka on 3 000 euroa, puolen vuoden kiellosta maksetaan 1 200 euroa kuukaudessa. Kysy, miksi kohta on mukana. Usein se on jäänyt sopimuspohjasta ja sen voi poistaa. Ylimmässä johdossa säännöt ovat osin toiset.',
      ],
    },
    {
      heading: 'Näin pyydät muutosta',
      paragraphs: [
        'Ennen allekirjoitusta saa pyytää. Kohtelias pyyntö vie harvoin työpaikan, kun asioita on yksi tai kaksi eikä kahdeksan. Kerro perustelu ja summa.',
      ],
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Onko palkassa joustovaraa?"',
        strongLabel: 'Vahva',
        strong: '"Kiitos sopimuksesta. Aloittaisin mielelläni 1.3. Palkasta minulla on yksi kysymys: tarjous on 2 700 euroa, ja viiden vuoden kokemuksella samasta työstä olin ajatellut 2 900 euroa. Pääsisimmekö siihen? Muuten kaikki sopii minulle."',
      },
      paragraphsAfter: [
        'Jos palkka on lukittu, kysy jotain muuta: aloituspäivää, yhtä etäpäivää, jo varattua kesälomaa tai palkan tarkistamista koeajan jälkeen. Pyydä vastaus sopimukseen tai ainakin sähköpostiin. Käytävällä annettua lupausta on vaikea todistaa vuoden päästä.',
      ],
    },
    {
      heading: 'Älä irtisanoudu liian aikaisin',
      paragraphs: [
        'Allekirjoita ensin uusi sopimus ja irtisanoudu vasta sitten. Laske irtisanomisaikasi, ennen kuin lupaat aloituspäivän. Jos odotat vielä toista vastausta, kerro sille työnantajalle, että sinulla on tarjous ja mihin mennessä sinun on vastattava. Moni kiirehtii silloin.',
        'Jos muutat mielesi ennen allekirjoitusta, kerro se samana päivänä. Silloin työnantaja ehtii ehkä vielä soittaa listan seuraavalle.',
      ],
    },
    {
      heading: 'Jos papereita ei kuulu',
      paragraphs: [
        'Pyydä niitä kerran sähköpostilla, niin sinulle jää päivämäärä. Jos mitään ei tapahdu, ota yhteyttä Lupa- ja valvontaviraston työsuojeluosastoon. Se neuvoo työntekijöitä ja valvoo, että työnantajat antavat selvityksen. Palkkariidassa apua saa ammattiliitosta tai oikeusaputoimistosta.',
        'Tällä sivulla kerrotaan yleiset säännöt. Työehtosopimus voi sanoa monesta kohdasta toisin, ja omassa tilanteessasi voi olla ratkaisevia yksityiskohtia. Kun paljon on pelissä, pyydä alan tuntevaa ihmistä lukemaan sopimus.',
      ],
      linkParagraph: {
        before: 'Etkö ole vielä näin pitkällä? Mitä työnantajan on kerrottava palkasta ennen tarjousta, lukee oppaassa ',
        linkText: 'Työhaastattelun kysymykset ja vastaukset',
        linkTo: ROUTES.jobInterview,
        view: 'jobInterview',
        after: '.',
      },
    },
  ],
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-27',
    items: [
      { title: 'Työsopimus', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/tyosopimus', lang: 'fi' },
      { title: 'Työsopimuksen kesto', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/tyosopimus/sopimuksen-kesto', lang: 'fi' },
      { title: 'Koeaika', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/tyosopimus/koeaika', lang: 'fi' },
      { title: 'Irtisanomisajat', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/tyosuhteen-paattyminen/sopimuksen-irtisanominen/irtisanomisajat', lang: 'fi' },
      { title: 'Kilpaileva toiminta ja kilpailukieltosopimus', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/tyosopimus/kilpaileva-toiminta-ja-kilpailukieltosopimus', lang: 'fi' },
      { title: 'Palkka', publisher: 'Työsuojeluhallinto', url: 'https://tyosuojelu.fi/tyosuhde/palkka', lang: 'fi' },
      { title: 'Työsopimuslaki 55/2001', publisher: 'Finlex', url: 'https://www.finlex.fi/fi/lainsaadanto/2001/55', lang: 'fi' },
      { title: 'Sopimukset työntekijän kanssa', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/oppaat/tyontekijan-rekrytointi/etsi-sopiva-tyontekija/tee-sopimukset-tyontekijan-kanssa', lang: 'fi' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobInterview, view: 'jobInterview', text: 'Työhaastattelun kysymykset' },
    { to: ROUTES.references, view: 'references', text: 'Suosittelijat ja työtodistus' },
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Töihin Suomeen ulkomailta' },
    { to: ROUTES.summerJob, view: 'summerJob', text: 'Kesätyöhakemus ja CV' },
  ],
}
