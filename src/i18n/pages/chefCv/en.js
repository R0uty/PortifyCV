// The chef and cook CV examples page in English.
import { ROUTES } from '../../../utils/routes.js'

export default {
  kicker: 'Examples',
  title: 'Chef CV Examples',
  intro:
    'A head chef often reads CVs standing up, between deliveries and service. Yours has to answer a few questions in seconds: what kind of kitchen, how many covers, which section, and when you can start. Here is how, for cooks as well as head chefs.',
  sections: [
    {
      heading: 'Describe the kitchen in one line',
      paragraphs: [
        '"Chef, Restaurant X" tells a reader in another town nothing. Put one line under each job that lets them picture the place:',
        '"45-seat Nordic à la carte restaurant, kitchen of six, about 90 covers on a Saturday."',
      ],
      list: [
        'The type: à la carte, lunch, fine dining, hotel, catering, staff canteen, school or hospital kitchen.',
        'The volume: covers per service, or portions per day in an institutional kitchen.',
        'The team: how many cooks, and who you reported to.',
        'Your place in it: the section you ran, or the shifts you were in charge of.',
      ],
    },
    {
      heading: 'A summary a head chef can use',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Passionate about food and able to work under pressure."',
        strongLabel: 'Strong',
        strong: '"Cook with six years in à la carte kitchens, the last two running the grill section on services of 120 covers. Used to split shifts and to closing the kitchen alone."',
      },
      paragraphsAfter: [
        'Every cook writes "passionate". The second version tells the head chef where to put you next Friday.',
      ],
    },
    {
      heading: 'Bullets from a kitchen, not from a job description',
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Prepared food, kept the kitchen clean and followed hygiene rules."',
        strongLabel: 'Strong',
        strong: '"Took over the cold section in my third month and cut its prep time by an hour a day by changing the order of the morning’s work."',
      },
      paragraphsAfter: [
        'Good material includes a dish of yours that stayed on the menu, a section you learned from scratch, waste you reduced, new cooks you trained, or a busy season you got through a person short.',
        'You don’t need a percentage. "Cooked lunch for 300 with one assistant, five days a week" says plenty.',
      ],
    },
    {
      heading: 'Food cost, if you ran the numbers',
      paragraphs: [
        'For a sous chef or head chef, food cost is the figure owners look for. Give the start, the end, and how you did it: "Cut food cost from 34% to 27% of revenue by redesigning the menu around whole animals and whole vegetables."',
        'The percentage alone can mislead. A lunch buffet and a tasting menu have different normal levels, so the reader needs to know the type of restaurant. If you only followed the budget and didn’t set it, say that you ordered within a weekly limit. That’s still a responsibility.',
      ],
    },
    {
      heading: 'The hygiene passport in Finland',
      paragraphs: [
        'Anyone who handles unpackaged perishable food on food premises in Finland needs a Hygiene Passport. You can start without one, but you must have it by the time you’ve done three months of such work, and earlier jobs count towards those months. So a cook with any experience in Finland is expected to have it already.',
        'One line in your certificates is enough: "Hygiene Passport, 2019". Don’t attach a photo of it. A copy doesn’t count as proof, and the employer has to see the original card or certificate, so take it with you to the interview or trial shift.',
        'A chef’s qualification doesn’t replace the passport, even if hygiene was part of the course. If you trained abroad and don’t have one yet, write "Hygiene Passport test booked for 12 March" once it’s true.',
      ],
    },
    {
      heading: 'The alcohol passport',
      paragraphs: [
        'You need an alcohol passport if you act as the responsible manager on licensed premises, or as the person appointed to that task. Many cooks never do. In a small restaurant where the chef closes up, it can be the detail that gets you the job.',
        'Some Finnish restaurant qualifications count as an alcohol passport if they covered the same topics. In that case your diploma is the proof, and you can write: "Alcohol passport (included in my qualification)".',
      ],
    },
    {
      heading: 'Many short jobs and seasons',
      paragraphs: [
        'Seasonal work is normal in this trade, and a list of ten jobs can still look tidy. Group the seasons: "Seasonal cook, ski resorts in Lapland, winters 2021–2024", with the restaurants on one line below.',
        'Going back to the same employer is one of the best things you can show, so say it: "invited back for three seasons". If a restaurant closed, say that as well. "Restaurant closed in May 2024" answers the question before it’s asked.',
      ],
    },
    {
      heading: 'Photos of your food',
      paragraphs: [
        'One link to a portfolio or a professional Instagram account is useful if you’re applying to a restaurant where plating matters. Check first what else is on the account. Ten good photos of dishes you made yourself beat a hundred from the whole kitchen.',
        'If the dish was the head chef’s design and you plated it, say so. The industry is small and people know each other’s food.',
      ],
    },
    {
      heading: 'What a trial shift will test',
      paragraphs: [
        'Many kitchens ask you to cook before they decide, so your CV is a promise you’ll be asked to keep. List the techniques and sections you could work today, not the ones you tried once at school.',
        'Be clear about allergies and special diets you’ve cooked for, about the languages you can work in during service, and about any limits on evenings and weekends. A conflict over shifts is better found on paper than in the second week.',
      ],
    },
    {
      heading: 'From cook to head chef',
      paragraphs: [
        'For your first head chef job, the cooking is assumed. Show the rest: rotas you planned, suppliers you negotiated with, a menu you priced, people you hired or trained, and the inspections you were present for.',
      ],
      examplePair: {
        weakLabel: 'Weak',
        weak: '"Ready to take the next step in my career."',
        strongLabel: 'Strong',
        strong: '"Ran the kitchen for seven weeks while the head chef was away: rotas for eight people, all ordering, and a new autumn menu."',
      },
    },
    {
      heading: 'Mistakes to avoid',
      list: [
        'Listing every dish you have ever cooked. The type of kitchen says it faster.',
        'Skill bars for "knife skills". Name a task, such as filleting or butchery.',
        'Leaving out your phone number’s country code when you apply from abroad.',
        'A three-page CV. One page is enough for most cooks, two for a head chef.',
      ],
      linkParagraph: {
        before: 'Moving to Finland for kitchen work? Permits, job sites and the order of steps are in ',
        linkText: 'Applying for Jobs in Finland From Abroad',
        linkTo: ROUTES.jobsInFinland,
        view: 'jobsInFinland',
        after: '.',
      },
    },
  ],
  fullExamples: {
    heading: 'A full head chef CV',
    intro: 'The same fictional head chef in two templates. This one works in Copenhagen, so there is no Finnish Hygiene Passport on the CV; add yours to the certificates if you’re applying in Finland. Open one to read it, or load it into the builder and replace the details with your own.',
  },
  ctaLabel: 'Start building your CV',
  ctaNote: 'No login. Free to download.',
  sources: {
    checked: '2026-12-26',
    items: [
      { title: 'Who is required to have a Hygiene Passport?', publisher: 'Finnish Food Authority', url: 'https://www.ruokavirasto.fi/en/foodstuffs/hygiene-passport/who-is-required-to-have-a-hygiene-passport/', lang: 'en' },
      { title: 'Hygiene Passport: information for food business operators', publisher: 'Finnish Food Authority', url: 'https://www.ruokavirasto.fi/en/foodstuffs/hygiene-passport/information-for-food-business-operators-and-control-authorities/', lang: 'en' },
      { title: 'Alcohol passport', publisher: 'Finnish Supervisory Agency', url: 'https://lvv.fi/en/alcohol/alcohol-passport', lang: 'en' },
    ],
  },
  seeAlso: [
    { to: ROUTES.jobsInFinland, view: 'jobsInFinland', text: 'Applying for Jobs in Finland From Abroad' },
    { to: ROUTES.employmentGaps, view: 'employmentGaps', text: 'Employment Gaps on a CV' },
    { to: ROUTES.noExperienceCv, view: 'noExperienceCv', text: 'CV With No Work Experience' },
    { to: ROUTES.cvExamples, view: 'cvExamples', text: 'CV Examples by Field' },
  ],
}
