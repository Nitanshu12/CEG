// CEG's publications, newest first on the site whatever the order here.
//
// type:  a slug from `publicationTypes`
// area:  a research-area slug from content/research-areas.js, or null for general articles
// image is reserved for the article. Use homeImage for the photo on the
//        homepage and on the cards of the Publications page.
// pdf:   a path such as "/reports/my-report.pdf" (file placed in /public),
//        or null while the file is not ready
// source (optional): for work first published elsewhere,
//        { outlet: "ThePrint", url: "https://..." }. The page then ends with a
//        bold line naming the outlet and date, and a link to the original.
//        `body` holds CEG's own summary, not the outlet's text.

export const publicationTypes = [
  { slug: "journals-articles", label: "Journals and articles", singular: "Article" },
  { slug: "briefs-reports", label: "Briefs and reports", singular: "Brief" },
  { slug: "podcasts", label: "Podcasts", singular: "Podcast" },
];

export const publications = [
  {
    slug: "shaurya-doval-indias-economic-rise",
    title: "‘PAKISTAN IS BANKRUPT’: Shaurya Doval, son of NSA Ajit Doval, On India's Economic Rise",
    type: "podcasts",
    area: null,
    date: "2026-05-07",
    authors: ["Shaurya Doval"],
    source: { outlet: "IndiFokus Media", url: "https://youtu.be/BPZKVGba7E4?si=xbIN7Q-kXuqswuvT" },
    summary: "Shaurya Doval discusses India’s economic rise and Pakistan’s economic challenges with IndiFokus Media.",
  },
  {
    slug: "from-potential-to-powerhouse",
    title: "From Potential to Powerhouse: Shaurya Doval Explains India’s Unstoppable Economic Rise",
    type: "podcasts",
    area: null,
    date: "2025-10-11",
    authors: ["Shaurya Doval"],
    source: { outlet: "MyGov India", url: "https://www.youtube.com/watch?v=tMQx4iHCvWM" },
    summary: "Shaurya Doval joins MyGov India to discuss India’s economic growth.",
  },
  {
    slug: "clean-energy-economic-and-strategic-security",
    title: "Clean energy is not just climate policy—it is economic and strategic security for India",
    type: "journals-articles",
    area: "energy",
    date: "2026-05-06",
    authors: ["Shaurya Doval", "Akshay Nayak"],
    homeImage: "pubCleanEnergy",
    image: null,
    pdf: null,
    featured: true,
    source: { outlet: "ThePrint", url: "https://theprint.in/opinion/clean-energy-is-not-just-climate-policy-it-is-economic-and-strategic-security-for-india/2923634/" },
    summary: "Can India afford disruption in its energy supplies? The answer lies not only in diversifying sources but in reducing external dependence.",
    body: [
      "Writing as war in West Asia disrupts shipping through the Strait of Hormuz, the authors point out how much of the world's crude oil, cooking gas and LNG passes through that one narrow route, and how exposed an import-dependent economy like India is when it closes.",
      "They place this in a pattern of recurring shocks, from the Russia-Ukraine war to tensions in Southeast Asia and the South China Sea, and argue that diversifying suppliers is no longer enough on its own.",
      "Their case is that clean energy built at home should be treated as a question of economic and strategic security, not only of climate policy, because every unit of domestic clean power reduces India's exposure to supply disruptions it cannot control.",
    ],
  },
  {
    slug: "beyond-utopia-is-india-tackling-inequality",
    title: "Beyond Utopia: Is India tackling inequality?",
    type: "journals-articles",
    area: null,
    date: "2025-06-17",
    authors: ["Shaurya Doval"],
    homeImage: "pubInequality",
    image: null,
    pdf: null,
    source: { outlet: "NDTV", url: "https://www.ndtv.com/opinion/beyond-utopia-is-india-tackling-inequality-8688115" },
    summary: "Whatever its economic system, every country lives with some inequality. The question is whether India's growth is inclusive, and what more it should do.",
    body: [
      "As India overtakes Japan to become the world's fourth-largest economy, the article takes up a question often raised in public debate: is India's growth inclusive, and should the country do more to reduce inequality?",
      "It weighs the evidence from several sources, including consumption-based Gini estimates in the Economic Survey, long-run World Bank data and independent studies, and explains why experts disagree about what those numbers capture.",
      "It argues that inequality cannot be wished away in any economy, and that the practical test for policy is whether growth keeps widening opportunity for those at the bottom.",
    ],
  },
  {
    slug: "india-isnt-using-indus-water",
    title: "India isn't using Indus water—it can solve irrigation problems, generate hydropower",
    type: "journals-articles",
    area: "energy",
    date: "2025-05-29",
    authors: ["Akshay Nayak", "Vishal Mishra"],
    homeImage: "pubIndus",
    image: null,
    pdf: null,
    source: { outlet: "ThePrint", url: "https://theprint.in/opinion/indus-water-irrigation-problems-generate-hydropower-india/2640783/" },
    summary: "India does not use all the water it is entitled to under the Indus Waters Treaty. Before treating the Indus as a strategic tool, it needs the storage and canals to use its own share.",
    body: [
      "With the Indus Waters Treaty held in abeyance after the Pahalgam attack, the authors set aside the rhetoric and look at what India can actually do from the standpoint of river engineering and hydraulics.",
      "They show that India does not yet use all the water allocated to it from the eastern rivers, and that on the western rivers it has neither the storage nor the infrastructure to control the flow. Building large dams in the Himalaya is costly, slow and carries real risks, though the Tehri Dam shows the capability exists.",
      "Their recommendation is practical: add storage and lift canals on the eastern rivers to irrigate more of Punjab, Haryana and Rajasthan, keep building hydropower on the western rivers within the treaty's terms, and press for a larger share of water if the treaty is renegotiated. They also caution against a false equivalence with China's position on the Brahmaputra.",
    ],
  },
  {
    slug: "budget-2025-good-for-uttarakhand",
    title: "Budget 2025 is good for Uttarakhand—UDAN boosts tourism, higher credit for MSMEs",
    type: "journals-articles",
    area: null,
    date: "2025-02-02",
    authors: ["Shaurya Doval"],
    image: "pubUttarakhand",
    pdf: null,
    source: { outlet: "ThePrint", url: "https://theprint.in/opinion/budget-2025-good-uttarakhand-udan-tourism-higher-credit-msmes-shaurya-doval/2475826/" },
    summary: "Reading the Union Budget 2025 through the lens of one state: what it means for Uttarakhand's economy and the opportunities the state can use.",
    body: [
      "The Union Budget 2025 continued the government's emphasis on reform and long-term growth over short-term populism. Responding to claims that the Budget favoured particular states, the article reads it through the lens of Uttarakhand.",
      "It looks at the measures most relevant to the state, including regional air connectivity under UDAN and its effect on tourism, wider access to credit for small businesses, and income tax relief that reaches a large share of the state's population.",
      "The aim is to identify the sectors the Budget affects most and the opportunities Uttarakhand can use for its growth and development.",
    ],
  },
  {
    slug: "india-8-trillion-economy-by-2034",
    title: "India set to become $8 trillion economy by 2034",
    type: "journals-articles",
    area: null,
    date: "2024-08-09",
    authors: ["Shaurya Doval"],
    image: "pubEconomy",
    pdf: null,
    source: { outlet: "The Economic Times", url: "https://economictimes.indiatimes.com/news/economy/policy/india-set-to-become-8-trillion-economy-by-2034-shaurya-doval/articleshow/112400569.cms" },
    summary: "Shaurya Doval says India will be an $8 trillion economy by 2034, adding in a decade what it took 75 years to build.",
    body: [
      "In a discussion reported by The Economic Times, Shaurya Doval said India is on course to become an $8 trillion economy by 2034, adding in ten years an economy as large as the one it built over the previous 75.",
      "He said that growth will give India a larger role in shaping global economics and geopolitics, while warning of headwinds, above all to India's ability to export the goods and services its growth depends on.",
    ],
  },
  {
    slug: "india-cant-grow-alone-with-services",
    title: "India can't grow alone with services, need to revamp manufacturing",
    type: "journals-articles",
    area: "advanced-manufacturing",
    date: "2023-10-12",
    authors: ["Shaurya Doval"],
    homeImage: "pubManufacturing",
    image: null,
    pdf: null,
    source: { outlet: "ThePrint", url: "https://theprint.in/theprint-otc/india-cant-grow-alone-with-services-need-to-revamp-manufacturing-says-shaurya-doval/1800837/" },
    summary: "In conversation with ThePrint, Shaurya Doval argues that services cannot absorb India's workforce on their own, and that manufacturing must be revamped.",
    body: [
      "In an interview on ThePrint's Off The Cuff, Shaurya Doval said short-term pressures such as oil prices and conflict in West Asia will not derail India's long-term path towards a $30 trillion economy by 2047.",
      "He argued that services alone cannot employ India's growing workforce, that the earlier fall in manufacturing's share of the economy was a failure, and that manufacturing now has to be revamped.",
      "The conversation also covered private investment, financial inclusion through Jan Dhan, and how much economic issues weigh with voters.",
    ],
  },
];
