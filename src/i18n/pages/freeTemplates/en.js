// The Free CV Templates page in English.
import { cvTemplates, templateHasPhotoSlot } from '../../../utils/cvTemplates.js'

// Read off the template registry instead of a hardcoded number.
const TEMPLATE_COUNT = cvTemplates.length
const PHOTO_COUNT = cvTemplates.filter((template) => templateHasPhotoSlot(template.id)).length

export default {
  kicker: 'Templates',
  title: 'Free CV Templates',
  intro:
    `All ${TEMPLATE_COUNT} templates are completely free, with no watermark and no account, and you download the finished CV as a PDF for free. ${PHOTO_COUNT} of them have a place for a photo. Each comes in three looks (a colour palette, a font, and a heading colour) you can try right on its card. Swap templates any time while you build — your content stays, only the layout changes.`,
  useTemplate: 'Use this template',
  viewExamples: 'View examples',
  style: 'Style',
  photoBadge: 'With photo',
  // The card image's alt text, also what image search reads.
  thumbAlt: ({ label, look }) => `${label} CV template, ${look}`,
  photoTitle: 'CV templates with a photo',
  photoBody: ({ textOnly }) =>
    `${PHOTO_COUNT} of the ${TEMPLATE_COUNT} templates have their own place for a photo, marked “With photo” on their card. Add a photo in the builder and it takes that template’s photo spot. You can also hide it for one template, if you’re applying somewhere a photo isn’t expected. ${textOnly} are type only, with no photo.`,
  photoLink: ({ label }) => `See ${label}, where the photo leads the layout`,
  downloadTitle: 'How to download your CV as a free PDF',
  downloadSteps: [
    'Pick a template and press “Use this template”. It opens in the builder, and you can switch to another later without losing your text.',
    'Type your details straight into the CV. Everything happens in your browser, and your CV is never sent to a server.',
    'Choose Export → PDF. In the preview you pick the paper size (A4 or US Letter), can fit the CV to one or two pages, and download the file.',
  ],
  downloadNote:
    'The download is free every time: no watermark, no account and no paid version. You can also get the same CV as a Word, HTML or JSON file.',
  downloadLink: 'Read the full guide to the CV builder',
  notSureTitle: 'Not sure where to start?',
  notSureBody:
    'Pick any template — you can switch to another one at any point without losing a single word you’ve written. If you’re applying somewhere your application goes through an applicant tracking system, switch on ATS-friendly mode from any template before exporting (the builder’s ATS view button).',
  ctaLabel: 'Start without picking a template',
  linksLabel: 'See also:',
  howToWriteLink: 'How to Write a CV',
  atsGuideLink: 'ATS-Friendly CV Guide',
  cvSkillsLink: 'CV Skills Examples',
  coverLetterLink: 'Cover Letter Examples',
  cvExamplesLink: 'CV Examples by Field',
}
