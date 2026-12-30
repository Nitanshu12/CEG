import {
  Crimson_Pro,
  DM_Sans,
  Hanken_Grotesk,
  IBM_Plex_Sans,
  IBM_Plex_Serif,
  Lato,
  Libre_Baskerville,
  Lora,
  Merriweather,
  Newsreader,
  Open_Sans,
  Public_Sans,
  Source_Sans_3,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import { site } from "@/content/site";

// COLOUR PALETTE. One of:
//   navy brand colour:  "navy-teal" (default), "navy-bronze", "navy-saffron", "navy-crimson"
//   other colours:      "deep-teal", "graphite-amber", "forest-gold", "burgundy-teal",
//                       "aubergine-teal", "espresso-teal", "olive-rust",
//                       "grey-mustard", "blue-mustard"
// The colours themselves are in
// styles/tokens.css (navy-teal) and styles/palettes.css (the others).
const PALETTE = "graphite-amber";

// BODY FONT: the font for paragraphs and content across the whole site.
// Change this one word and save. One of:
//   serif (bookish):  "newsreader" (default), "source-serif", "lora", "crimson-pro",
//                     "merriweather", "libre-baskerville", "ibm-plex-serif"
//   sans (modern):    "source-sans", "open-sans", "lato", "public-sans",
//                     "ibm-plex-sans", "dm-sans"
// Headings keep Hanken Grotesk. Only the chosen font is downloaded by visitors.
const BODY_FONT = "dm-sans";

const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-hanken" });

const bodyNewsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodySourceSerif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyLora = Lora({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyCrimsonPro = Crimson_Pro({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyMerriweather = Merriweather({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyLibreBaskerville = Libre_Baskerville({ subsets: ["latin"], weight: ["400", "700"], preload: false, variable: "--font-body-face" });
const bodyIbmPlexSerif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodySourceSans = Source_Sans_3({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyOpenSans = Open_Sans({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyLato = Lato({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyPublicSans = Public_Sans({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyIbmPlexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyDmSans = DM_Sans({ subsets: ["latin"], style: ["normal", "italic"], preload: false, variable: "--font-body-face" });
const bodyFonts = {
  newsreader: bodyNewsreader,
  "source-serif": bodySourceSerif,
  lora: bodyLora,
  "crimson-pro": bodyCrimsonPro,
  merriweather: bodyMerriweather,
  "libre-baskerville": bodyLibreBaskerville,
  "ibm-plex-serif": bodyIbmPlexSerif,
  "source-sans": bodySourceSans,
  "open-sans": bodyOpenSans,
  lato: bodyLato,
  "public-sans": bodyPublicSans,
  "ibm-plex-sans": bodyIbmPlexSans,
  "dm-sans": bodyDmSans,
};
const bodyFont = bodyFonts[BODY_FONT] ?? bodyFonts.newsreader;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} (${site.shortName})`, template: `%s | ${site.shortName}` },
  description: site.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-palette={PALETTE} className={`${hanken.variable} ${bodyFont.variable}`}>
      <body>
        <PageLoader />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
