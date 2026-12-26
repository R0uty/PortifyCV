// The About page in English.
import { ROUTES } from '../../../utils/routes.js'
import { cvTemplates } from '../../../utils/cvTemplates.js'

// Read off the template registry instead of a hardcoded number.
const TEMPLATE_COUNT = cvTemplates.length

export default {
  kicker: 'About',
  title: 'About PortifyCV',
  intro:
    'PortifyCV is a free, browser-based CV builder. No account, no server, '
    + 'nothing sent anywhere. You build a CV and take it away as a file or '
    + 'a share link.',
  sections: [
    {
      heading: 'What PortifyCV is',
      paragraphs: [
        'PortifyCV helps you put together a clean, print-ready CV in a few '
        + 'minutes. You edit the CV right on the page (or in a classic form), '
        + `choose from ${TEMPLATE_COUNT} templates with three looks each, and get an `
        + 'ATS-friendly mode for applicant tracking systems, export to PDF, '
        + 'Word, HTML, and JSON, and a cover letter drafted from your CV. The '
        + 'builder works in English, Finnish and Swedish, and the guides are '
        + 'in English and Finnish.',
        'Every feature is free. There are no watermarks, no paywalled '
        + 'templates, and no required sign-up.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'PortifyCV is a static web app that runs entirely in your browser. '
        + 'It has no backend server and no database. What you type is '
        + 'kept in your browser until you close the tab, or longer if you '
        + 'press Save, and is never uploaded anywhere. Your CV leaves your device only if you '
        + 'choose to export a file or generate a share link.',
        {
          parts: [
            'The full detail on data handling is in the ',
            {
              link: ROUTES.privacy,
              view: 'privacy',
              text: 'privacy policy',
            },
            '.',
          ],
        },
      ],
    },
    {
      heading: 'Who makes it',
      paragraphs: [
        'PortifyCV is an independent, one-developer project. It is not '
        + 'backed by a company or an investor — it exists because a free, '
        + 'straightforward CV tool that does not demand an account was '
        + 'worth building.',
      ],
    },
    {
      id: 'how-we-write',
      heading: 'How we write our guides',
      paragraphs: [
        'We use AI tools to help draft the guides, in both languages. The '
        + 'rules below apply to every guide, however it was drafted.',
        'Facts and advice are treated differently. When a guide says '
        + 'something about licences, permits, qualifications or the law, it '
        + 'comes from an official page, such as an authority’s own site or the '
        + 'text of the act. The guide lists those pages at the end with the '
        + 'date they were checked. What we can’t confirm, we leave out. For '
        + 'fees, limits and processing times we link to the authority, '
        + 'because those change.',
        'The rest is advice: how to word a bullet point, what to put first, '
        + 'what to leave out. It’s our judgement and not research, and a '
        + 'guide with no source list is advice from start to finish. We '
        + 'don’t quote statistics we can’t source.',
        'The example CVs are made up. John Doe and Example Oy don’t exist, '
        + 'and the figures in the examples show how to write a result, not '
        + 'what anyone achieved. When a guide describes something PortifyCV '
        + 'does, that is checked against the app itself.',
        {
          parts: [
            'The guides are general information, not legal advice, and rules '
            + 'can change after the date shown. If you find a mistake, write to ',
            { link: 'mailto:portifycv@gmail.com', text: 'portifycv@gmail.com' },
            ' and we’ll correct it.',
          ],
        },
      ],
    },
    {
      heading: 'How it is funded',
      paragraphs: [
        'PortifyCV is free and will stay free. To cover the cost of '
        + 'running it, the site shows ads through Google AdSense.',
        {
          parts: [
            'In the EEA, the UK, and Switzerland a Google-certified '
            + 'consent message is shown, and the use of advertising '
            + 'cookies is described in the ',
            {
              link: ROUTES.privacy,
              view: 'privacy',
              text: 'privacy policy',
            },
            '. Ads have no access to your CV content.',
          ],
        },
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        {
          parts: [
            'Questions, bug reports, and feedback: ',
            { link: 'mailto:portifycv@gmail.com', text: 'portifycv@gmail.com' },
            '.',
          ],
        },
      ],
    },
  ],
}
