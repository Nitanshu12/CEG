import { researchAreas } from "./research-areas";

// Main menu. Each item may have `children` (the dropdown links) and a
// `blurb` shown beside them in the dropdown panel.

export const mainNav = [
  { label: "Home", href: "/" },
  {
    label: "About us",
    href: "/about",
    blurb: "An independent policy think tank committed to advancing India's national interest.",
    children: [
      { label: "Who we are", href: "/about#who-we-are" },
      { label: "Vision and mission", href: "/about#vision-mission" },
      { label: "Our focus areas", href: "/about#focus-areas" },
      { label: "Our Objectives", href: "/about#objectives" },
      { label: "Work with us", href: "/work-with-us" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    label: "Research",
    href: "/research",
    blurb: "Three areas of research on the questions that will define India's road to 2047.",
    children: researchAreas.map(({ title, slug }) => ({ label: title, href: `/research/${slug}` })),
  },
  {
    label: "Publications",
    href: "/publications",
    blurb: "Journal articles, briefs, reports and podcasts from CEG researchers.",
    children: [
      { label: "Journals and articles", href: "/publications?type=journals-articles" },
      { label: "Briefs and reports", href: "/publications?type=briefs-reports" },
      { label: "Podcasts", href: "/publications?type=podcasts" },
    ],
  },
  { label: "People", href: "/people" },
  {
    label: "Events",
    href: "/events",
  },
];

// Footer link columns.
export const footerNav = [
  {
    title: "About",
    links: [
      { label: "Who we are", href: "/about#who-we-are" },
      { label: "Vision and mission", href: "/about#vision-mission" },
      { label: "Our Objectives", href: "/about#objectives" },
      { label: "People", href: "/people" },
      { label: "Work with us", href: "/work-with-us" },
    ],
  },
  {
    title: "Research",
    links: mainNav.find((item) => item.href === "/research").children,
  },
  {
    title: "Publications",
    links: mainNav.find((item) => item.href === "/publications").children,
  },
  {
    title: "Connect",
    links: [
      { label: "Upcoming events", href: "/events#upcoming" },
      { label: "Contact us", href: "/contact" },
      { label: "Photo credits", href: "/credits" },
    ],
  },
];
