// The nurse CV examples page in Finnish.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Esimerkkejä',
  title: 'Sairaanhoitajan CV-esimerkkejä',
  intro:
    'Sairaanhoitajan CV:n pitää vastata nopeasti kahteen kysymykseen: onko sinulla oikeus toimia ammatissa, ja millaisella osastolla olet työskennellyt? Tältä sivulta löydät mallit molempiin sekä viranomaisten sivut ammattioikeudesta.',
  sections: [
    {
      heading: 'Kerro ammattioikeudesta heti alussa',
      paragraphs: [
        'Sairaanhoitajana ei voi työskennellä Suomessa ilman ammattioikeutta, joten älä jätä sitä lukijan etsittäväksi. Mainitse se esittelyssä tai sertifikaattien ensimmäisellä rivillä: nimike, myöntäjä ja vuosi.',
        'Vuoden 2026 alusta ammattioikeudet on myöntänyt Lupa- ja valvontavirasto. Sitä ennen ne myönsi Valvira. Kirjoita sen viraston nimi, joka oikeutesi myönsi. Vanhaa merkintää ei tarvitse muuttaa.',
        'Työnantaja voi tarkistaa ammattioikeuden julkisesta JulkiTerhikki-rekisteristä nimellä tai rekisteröintinumerolla. Käytä CV:ssä samaa nimeä kuin rekisterissä, tai mainitse entinen nimesi, jos se on vaihtunut.',
      ],
    },
    {
      heading: 'Esittely, josta näkee osaston',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Empaattinen ja ahkera sairaanhoitaja, joka tulee toimeen kaikkien kanssa ja etsii uusia haasteita."',
        strongLabel: 'Vahva',
        strong: '"Sairaanhoitaja, 11 vuotta akuuttihoidossa, viimeiset kahdeksan päivystyksessä, jossa käy noin 90 potilasta päivässä. Vahvuuksina hoidon tarpeen arviointi, suonensisäinen lääkehoito ja uusien työntekijöiden perehdytys."',
      },
      paragraphsAfter: [
        'Jälkimmäinen sopii vain tietynlaiselle hoitajalle. Siitä selviävät työympäristö, työtahti ja kolme asiaa, jotka tekijälle voi antaa heti ensimmäisenä päivänä.',
      ],
    },
    {
      heading: 'Kuvaile yksikkö, älä pelkkää nimikettä',
      paragraphs: [
        '"Sairaanhoitaja" voi tarkoittaa 12-paikkaista saattohoitokotia tai kirurgista osastoa, jolle tulee uusi potilas joka tunti. Kerro jokaisesta työpaikasta se, mitä toinen hoitaja kysyisi:',
      ],
      list: [
        'Yksikön tyyppi: sisätaudit, kirurgia, päivystys, psykiatria, kotihoito, poliklinikka.',
        'Koko: vuodepaikat, tai päivystyksessä ja poliklinikalla potilaat päivässä.',
        'Potilaat: aikuiset, lapset, ikääntyneet, tietty potilasryhmä.',
        'Oma roolisi: omahoitaja, vuorovastaava, rokottaja, opiskelijaohjaaja.',
        'Työaika, jos sillä on merkitystä: kolmivuorotyö, yötyö, päivystys.',
      ],
    },
    {
      heading: 'Kerro muutakin kuin tehtävät',
      examplePair: {
        weakLabel: 'Heikko',
        weak: '"Vastasin potilaiden hoidosta ja lääkkeiden jakamisesta."',
        strongLabel: 'Vahva',
        strong: '"Otin 24-paikkaisella sisätautiosastolla käyttöön lääkehoidon kaksoistarkistuslistan, joka levisi koko osaston käytännöksi."',
      },
      paragraphsAfter: [
        'Jokainen sairaanhoitaja jakaa lääkkeitä. Se, mikä muuttui sinun ansiostasi, on vain sinun. Jos et ole mitannut mitään, kerro työn laajuudesta tai siitä, mitä vastuullesi annettiin:',
        '"Ohjasin kuusi sairaanhoitajaopiskelijaa harjoittelujaksojen läpi." "Toimin iltavuorojen vastaavana neljän hengen tiimissä." "Opetin kotiutuvia potilaita pistämään insuliinin itse." Yksikään näistä ei kaipaa prosenttilukua.',
      ],
    },
    {
      heading: 'Lääkehoito, laitteet ja lisäkoulutus',
      paragraphs: [
        'Kokoa omaan osioonsa koulutukset, jotka vaikuttavat siihen, mitä saat vuorossa tehdä, ja lisää vuosi. Tällaisia ovat esimerkiksi lääkehoidon osaaminen, suonensisäinen lääkehoito, rokottaminen ja elvytyskoulutus. Jos pätevyydellä on viimeinen voimassaolopäivä, kerro se. Kun päivä on mennyt, uusi pätevyys tai poista rivi.',
        'Nimeä käyttämäsi potilastietojärjestelmä. Jos osastolla on sama järjestelmä, siellä tiedetään, että pääset nopeammin alkuun.',
      ],
    },
    {
      heading: 'Kirjoita hoitotyöstä niin, ettei potilasta tunnista',
      paragraphs: [
        'Salassapitovelvollisuus koskee myös CV:tä. Potilasryhmät, potilasmäärät ja toimenpiteiden tyypit voi mainita. Harvinainen tapaus pienellä paikkakunnalla, vuosi ja osasto mukaan lukien, voi jo riittää tunnistamiseen.',
        'Testaa näin: voisiko potilaan omainen lukea rivin ja tietää, kenestä on kyse? Jos voisi, kirjoita yleisemmin. "Hoidin vaikeista palovammoista toipuvia potilaita" kertoo osaamisesta, mutta ei kenestäkään yksittäisestä ihmisestä.',
      ],
    },
    {
      heading: 'Jos olet opiskellut ulkomailla',
      paragraphs: [
        'Ammattioikeus on silloinkin ensimmäinen asia. EU- tai ETA-maassa suoritettu tutkinto tunnustetaan usein automaattisesti. Muualla suoritetun tutkinnon lisäksi voidaan vaatia täydentäviä opintoja, kuulusteluja ja harjoittelua. Kummassakin tapauksessa osoitat suomen tai ruotsin kielen taitosi.',
        'Jos hakemus on vireillä, sano se suoraan: "Ammattioikeutta haettu maaliskuussa 2026, päätös tulossa". Älä käytä laillistetun sairaanhoitajan nimikettä ennen päätöstä. Alkuperäisen nimikkeen voi mainita maan kanssa: "sairaanhoitaja (Viro, 2018)".',
        'Kerro kielitaidon taso ja todistus, esimerkiksi "suomi, YKI taso 3". Se on osastolle ensimmäisiä tarpeellisia tietoja.',
      ],
    },
    {
      heading: 'Vastavalmistunut sairaanhoitaja',
      paragraphs: [
        'Harjoittelujaksot ovat työkokemustasi, joten kuvaa ne kuin työpaikat: yksikkö, viikot, mitä teit ohjatusti ja mitä itsenäisesti. Jos jaksoja on paljon, nosta ensimmäiseksi se, joka on lähimpänä haettavaa paikkaa.',
        'Myös työ hoiva-avustajana tai lähihoitajana kannattaa kertoa. Se osoittaa, että tunnet osaston arjen, ja sieltä löytyy usein myös suosittelija.',
      ],
    },
    {
      heading: 'Vältä näitä',
      list: [
        'Ammattioikeus puuttuu, koska "sehän on selvää".',
        'Samat tehtävät toistuvat kolmen työpaikan alla. Kuvaa ne kerran ja kerro muista paikoista se, mikä oli erilaista.',
        'Taitolista täyttyy sanoista "empatia" ja "tiimityö". Näytä ne kokemuksen kuvauksessa ja varaa lista kliiniselle osaamiselle.',
        'Lyhyt sijaisuus vie yhtä paljon tilaa kuin kahdeksan vuotta samalla osastolla. Kokoa lyhyet sijaisuudet yhden otsikon alle.',
      ],
      linkParagraph: {
        before: 'Kaikille yhteiset CV:n osat käydään läpi oppaassa ',
        linkText: 'Näin kirjoitat CV:n',
        linkTo: ROUTES.howToWrite,
        view: 'howToWrite',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'Sairaanhoitajan koko CV',
    intro: 'Sama kuvitteellinen sairaanhoitaja kahdella mallipohjalla. Avaa koko CV luettavaksi tai lataa se editoriin ja vaihda tilalle omat tietosi.',
  },
  ctaLabel: 'Aloita CV:n rakentaminen',
  ctaNote: 'Ei kirjautumista. Lataaminen on ilmaista.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Sairaanhoitajan laillistus', publisher: 'Suomi.fi', url: 'https://www.suomi.fi/services/licensing-of-a-registered-nurse-trained-in-eu-eea-finnish-supervisory-agency/6b60983a-e39e-493d-89e5-1f2a88f8db9b', lang: 'en' },
      { title: 'Tutustu virastoon: toiminta alkoi 1.1.2026', publisher: 'Lupa- ja valvontavirasto', url: 'https://lvv.fi/tietoa-meista/tutustu-lupa-ja-valvontavirastoon', lang: 'fi' },
      { title: 'Riittävä kielitaito', publisher: 'Lupa- ja valvontavirasto', url: 'https://lvv.fi/en/healthcare-and-social-welfare/sufficient-language-proficiency', lang: 'en' },
      { title: 'Terhikki- ja Suosikki-rekisterit', publisher: 'Lupa- ja valvontavirasto', url: 'https://lvv.fi/en/healthcare-and-social-welfare/terhikki-and-suosikki-registers', lang: 'en' },
      { title: 'Terveydenhuollon ammattilaisten kelpoisuusehdot', publisher: 'Helsingin kaupunki', url: 'https://www.hel.fi/en/open-jobs/for-social-health-care-and-rescue-services-professionals/qualification-criteria', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Töihin Suomeen ulkomailta' },
    { to: ROUTES.finnishCv, view: 'finnishCv', text: 'Suomalaisen CV:n esimerkkejä' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Aukko CV:ssä' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV-esimerkkejä aloittain' },
    { to: ROUTES.practicalNurseCv, view: 'practicalNurseCv', text: 'Lähihoitajan CV-esimerkkejä' },
  ],
}
