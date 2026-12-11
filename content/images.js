// Image library. Every picture on the site is referenced by its key here,
// so replacing a stand-in photo means changing one entry.
//
// Stand-in photos come from Wikimedia Commons or Unsplash, and the /credits
// page prints their credit lines from this file. (Wikimedia licences require
// the credit; the Unsplash License does not, but credit is given anyway.)
// When CEG's own photos replace them, remove the `credit` field.

export const images = {
  readingRoom: {
    src: "/images/reading-room.jpg",
    alt: "A two-storey reading room with wooden galleries and rows of desks",
    credit: { author: "Villy Fink Isaksen", licence: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Statsbiblioteket_l%C3%A6sesalen-2.jpg" },
  },
  studyHall: {
    src: "/images/study-hall.jpg",
    alt: "A reading room with long tables and chandeliers",
    credit: { author: "Guywelch2000", licence: "CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:Suzzallo_Reading_Room_University_of_Washington_restoration_Seattle_Washington_2026.jpg" },
  },

  // Publications (Unsplash)
  pubCleanEnergy: {
    src: "/images/publications/clean-energy.jpg",
    alt: "Wind turbines on a ridge below misty hills",
    credit: { author: "Milin John", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/DsFQmrSy_9o" },
  },
  pubInequality: {
    src: "/images/publications/inequality.jpg",
    alt: "Tarpaulin-roofed homes below high-rise apartment blocks in Mumbai",
    position: "50% 70%",
    credit: { author: "Zoshua Colah", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/_L-B7rRZNp4" },
  },
  pubUttarakhand: {
    src: "/images/publications/uttarakhand.jpg",
    alt: "Rishikesh, Uttarakhand, with the Ganga running between forested hills",
    credit: { author: "Travel With Enfield", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/mxoH7NtRJA8" },
  },
  pubEconomy: {
    src: "/images/publications/economy-8-trillion.jpg",
    alt: "The Bombay Stock Exchange tower in Mumbai against a blue sky",
    position: "50% 35%",
    credit: { author: "Aakash Goel", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/PzhuGj9T_Ms" },
  },
  pubIndus: {
    src: "/images/publications/indus.jpg",
    alt: "The Indus river winding through a mountain valley",
    credit: { author: "Shreya Kollipara", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/SN6aD7sqzD4" },
  },
  pubManufacturing: {
    src: "/images/publications/manufacturing.jpg",
    alt: "Workers operating a large industrial machine together",
    credit: { author: "Zoshua Colah", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/V7BRdLkbzpY" },
  },

  // Research areas (Unsplash)
  areaDefence: {
    src: "/images/areas/defence.jpg",
    alt: "An Indian Air Force Tejas fighter on the runway",
    position: "60% 60%",
    credit: { author: "Anil Sharma", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/Kpa7d_60QlU" },
  },
  areaAi: {
    src: "/images/areas/ai.jpg",
    alt: "An aisle between rows of server racks in a data centre",
    credit: { author: "İsmail Enes Ayhan", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/lVZjvw-u9V8" },
  },
  areaEnergy: {
    src: "/images/areas/energy.jpg",
    alt: "Rows of solar panels across a green field, seen from above",
    credit: { author: "Andreas Gücklhorn", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/Ilpf2eUPpUE" },
  },
  areaClimate: {
    src: "/images/areas/climate.jpg",
    alt: "People cycling and riding through a flooded city street in India",
    credit: { author: "Dibakar Roy", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/P7Z3HwNWPeQ" },
  },
  areaCities: {
    src: "/images/areas/cities.jpg",
    alt: "New high-rise towers above older low-rise housing in Byculla, Mumbai",
    position: "50% 40%",
    credit: { author: "Zoshua Colah", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/c-SR4nV6czM" },
  },
  areaEconomy: {
    src: "/images/areas/economy.jpg",
    alt: "Cranes loading a container ship at a busy port at dusk",
    credit: { author: "Timelab", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/yx20mpDyr2I" },
  },
  areaMinerals: {
    src: "/images/areas/minerals.jpg",
    alt: "Terraced walls of a large open-pit mine, seen from above",
    credit: { author: "Chenyue Huang", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/dBezr2Cy8j8" },
  },
  areaWork: {
    src: "/images/areas/work.jpg",
    alt: "Workers at their stations on a garment factory floor",
    credit: { author: "EqualStock", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/Mv4gduCPx5Q" },
  },

  // People. CEG's own photos, so no credit line.
  // position: which part of the photo stays in view in the square frame.
  // zoom / zoomOrigin (optional): enlarge the photo around that point.
  // For a landscape photo the frame is filled top to bottom, so only the
  // first `position` value (left-right) has an effect; use zoomOrigin's
  // second value to show more of the top (lower %) or bottom (higher %).
  shauryaDoval: {
    src: "/images/people/shaurya-doval.jpg",
    alt: "Portrait of Shaurya Doval",
    position: "50% 30%",
  },
  akshayNayak: {
    src: "/images/people/akshay-nayak.jpg",
    alt: "Portrait of Akshay Nayak",
    position: "100% 50%",
    zoom: 1.8,
    zoomOrigin: "52% 4%", // a landscape photo: move it up or down with this second value
  },
  yashowardhanTiwari: {
    src: "/images/people/yashowardhan-tiwari.jpg",
    alt: "Portrait of Yashowardhan Tiwari",
    position: "46% 30%",
    zoom: 1.3,
    zoomOrigin: "50% 30%",
  },
  puneetMishra: {
    src: "/images/people/puneet-mishra.jpg",
    alt: "Portrait of Puneet Mishra",
    position: "50% 0%",
  },
  nipponDash: {
    src: "/images/people/nippon-dash.jpg",
    alt: "Portrait of Nippon Dash",
    position: "50% 50%",
  },
  himanshuKumar: {
    src: "/images/people/himanshu-kumar.jpg",
    alt: "Portrait of Himanshu Kumar",
    position: "50% 12%",
  },
  shivaniBadgaiyanTiwari: {
    src: "/images/people/shivani-badgaiyan-tiwari.jpg",
    alt: "Portrait of Shivani Badgaiyan Tiwari",
    position: "50% 62%",
    zoom: 1.5,
    zoomOrigin: "54% 30%",
  },
  kunalRaj: {
    src: "/images/people/kunal-raj.jpg",
    alt: "Portrait of Kunal Raj",
    position: "50% 58%",
    zoom: 1.5,
    zoomOrigin: "50% 38%",
  },
  pranaySingh: {
    src: "/images/people/pranay-singh.jpg",
    alt: "Portrait of Pranay Singh",
    position: "54% 50%",
    zoom: 1.25,
    zoomOrigin: "50% 23%",
  },
  nishantSingh: {
    src: "/images/people/nishant-singh.jpg",
    alt: "Portrait of Nishant Singh",
    position: "50% 45%",
  },
};
