// The Free CV Templates page in Finnish.
import { cvTemplates, templateHasPhotoSlot } from '../../../utils/cvTemplates.js'

// Read off the template registry instead of a hardcoded number.
const TEMPLATE_COUNT = cvTemplates.length
const PHOTO_COUNT = cvTemplates.filter((template) => templateHasPhotoSlot(template.id)).length

export default {
  kicker: 'Pohjat',
  title: 'Ilmaiset CV-pohjat',
  intro:
    `Kaikki ${TEMPLATE_COUNT} pohjaa ovat täysin ilmaisia, ilman vesileimaa ja ilman tiliä, ja valmiin CV:n lataat ilmaiseksi PDF-tiedostona. ${PHOTO_COUNT} pohjassa on paikka valokuvalle. Jokaisessa on kolme tyyliä (värit, fontti ja otsikoiden väri), jotka voit kokeilla suoraan kortilla. Vaihda pohjaa milloin tahansa rakentaessasi — sisältösi säilyy, vain asettelu vaihtuu.`,
  useTemplate: 'Käytä tätä pohjaa',
  viewExamples: 'Katso esimerkit',
  style: 'Tyyli',
  photoBadge: 'Kuvalla',
  // The card image's alt text, also what image search reads.
  thumbAlt: ({ label, look, photo }) => (photo ? `${label} – CV-pohja kuvalla, tyyli ${look}` : `${label} – CV-pohja, tyyli ${look}`),
  photoTitle: 'CV-pohja kuvalla',
  photoBody: ({ textOnly }) =>
    `${PHOTO_COUNT} pohjassa ${TEMPLATE_COUNT}:stä on oma paikka valokuvalle, ja ne on merkitty korttiin sanalla ”Kuvalla”. Lisää kuva editorissa, niin se asettuu pohjan omaan kohtaan. Voit myös piilottaa kuvan pohjakohtaisesti, jos haet paikkaa, jonka hakemukseen kuvaa ei kannata liittää. ${textOnly} ovat pelkkää typografiaa ilman kuvaa.`,
  photoLink: ({ label }) => `Katso ${label}-pohja, jossa kuva on asettelun keskiössä`,
  downloadTitle: 'Näin lataat CV:n ilmaiseksi PDF:nä',
  downloadSteps: [
    'Valitse pohja ja paina ”Käytä tätä pohjaa”. Pohja aukeaa editoriin, ja voit vaihtaa sitä myöhemmin menettämättä tekstiäsi.',
    'Kirjoita tietosi suoraan CV:hen. Kaikki tapahtuu selaimessasi, eikä CV:täsi lähetetä palvelimelle.',
    'Valitse Vie → PDF. Esikatselussa valitset paperikoon (A4 tai US Letter), voit sovittaa CV:n yhdelle tai kahdelle sivulle ja lataat tiedoston.',
  ],
  downloadNote:
    'Lataus on ilmainen joka kerta: ei vesileimaa, ei tiliä eikä maksullista versiota. Saman CV:n saat myös Word-, HTML- ja JSON-tiedostona.',
  downloadLink: 'Lue koko CV-editorin käyttöopas',
  notSureTitle: 'Et ole varma mistä aloittaa?',
  notSureBody:
    'Valitse mikä tahansa pohja — voit vaihtaa toiseen milloin tahansa menettämättä yhtään kirjoittamaasi tekstiä. Jos hait rooliin, jossa hakemus kulkee hakijaseurantajärjestelmän läpi, kytke ATS-ystävällinen tila päälle mistä tahansa pohjasta ennen vientiä (editorin ATS-näkymä-painikkeella).',
  ctaLabel: 'Aloita ilman pohjan valintaa',
  linksLabel: 'Katso myös:',
  howToWriteLink: 'Näin kirjoitat CV:n',
  atsGuideLink: 'ATS-ystävällinen CV-opas',
  cvSkillsLink: 'CV:n taito-osion esimerkkejä',
  coverLetterLink: 'Saatekirje-esimerkkejä',
  cvExamplesLink: 'CV-esimerkkejä aloittain',
}
