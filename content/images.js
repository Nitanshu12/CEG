// Image library. Every picture on the site is referenced by its key here,
// so replacing a stand-in photo means changing one entry.
//
// Stand-in photos come from Wikimedia Commons or Unsplash, and the /credits
// page prints their credit lines from this file. (Wikimedia licences require
// the credit; the Unsplash License does not, but credit is given anyway.)
// When CEG's own photos replace them, remove the `credit` field.

export const images = {
  secretariat: {
    src: "/images/areas/secretariat.webp",
    alt: "The Secretariat buildings in New Delhi reflected in water",
    credit: { author: "Zoshua Colah", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/hcE6HEtaQAE" },
  },
  wind: {
    src: "/images/areas/wind.webp",
    alt: "Wind turbines above a tree-lined road in soft morning haze",
    position: "50% 75%",
    credit: { author: "Milin John", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/RSvAM0JqQyo" },
  },
  // Homepage "Our Objectives": each research area as it plays out in the
  // Himalayan region, CEG's special focus (see content/research-areas.js).
  objTechnology: {
    src: "/images/objectives/hanle-observatory.jpg",
    alt: "The Himalayan Chandra Telescope dome at the Indian Astronomical Observatory, Hanle, Ladakh",
    credit: { author: "Alin Dev", licence: "Public domain", href: "https://commons.wikimedia.org/wiki/File:Hanle_observatory.jpg" },
  },
  objEnergy: {
    src: "/images/objectives/tehri-dam.jpg",
    alt: "Tehri Dam, a hydropower dam in the hills of Uttarakhand",
    position: "50% 30%",
    credit: { author: "Charanjeet Dhiman", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/ow3C47lYq44" },
  },
  objManufacturing: {
    src: "/images/objectives/darjeeling-tea-factory.jpg",
    alt: "Processing machinery inside a tea factory in Darjeeling",
    credit: { author: "Vyacheslav Argenberg", licence: "CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:Darjeeling,_India,_Darjeeling_tea_factory.jpg" },
  },
  objHimalaya: {
    src: "/images/objectives/kinnaur-highway.jpg",
    alt: "The old NH-22 highway cut into the cliffs above a river gorge in Himachal Pradesh",
    position: "60% 50%",
    credit: { author: "Chandan Parihar", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/RZD6Ko9ZWCo" },
  },
  // Homepage hero slideshow: the three research areas in the Himalayan
  // region and the Northeast. Change the order or the photos in
  // HERO_SLIDES in app/page.js.
  heroTechnology: {
    src: "/images/hero/hanle-telescopes.jpg",
    alt: "",
    position: "50% 70%",
    footroom: 88, // lifts the photo (px) so the telescopes clear the lines at the foot of the hero
    credit: { author: "Indiajoe", licence: "CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:IAO-Hanle-high_energy_gamma_ray_telescope-UnderRainbow.jpg" },
  },
  heroEnergy: {
    src: "/images/hero/dikchu-hydro.jpg",
    alt: "",
    position: "50% 55%",
    credit: { author: "A. J. T. Johnsingh, WWF-India and NCF", licence: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Hydel_project_on_Dikchu,_a_tributary_of_Teesta_AJTJ_DSCN7049.jpg" },
  },
  heroManufacturing: {
    src: "/images/hero/temi-tea-garden.jpg",
    alt: "",
    position: "50% 60%",
    credit: { author: "Vikramjit Kakati", licence: "CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Temi_tea_garden.jpg" },
  },

  // Publications (Unsplash)
  pubCleanEnergy: {
    src: "/images/areas/turbines.webp",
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
    src: "/images/areas/work.jpg",
    alt: "Workers at their stations on a garment factory floor",
    credit: { author: "EqualStock", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/Mv4gduCPx5Q" },
  },
  metalwork: {
    src: "/images/areas/metalwork.webp",
    alt: "Workers operating a large industrial machine together",
    credit: { author: "Zoshua Colah", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/V7BRdLkbzpY" },
  },

  // Research areas (Unsplash)
  areaAi: {
    src: "/images/areas/ai.jpg",
    alt: "An aisle between rows of server racks in a data centre",
    credit: { author: "İsmail Enes Ayhan", licence: "Unsplash License", source: "Unsplash", href: "https://unsplash.com/photos/lVZjvw-u9V8" },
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
    src: "/images/people/shivani-tiwari.jpg", // already cropped to a head-and-shoulders square
    alt: "Portrait of Shivani Badgaiyan Tiwari",
  },
  kunalRaj: {
    src: "/images/people/kunal-raj.jpg",
    alt: "Portrait of Kunal Raj",
    position: "50% 58%",
    zoom: 1.5,
    zoomOrigin: "50% 38%",
  },
  nishantSingh: {
    src: "/images/people/nishant-singh.jpg",
    alt: "Portrait of Nishant Singh",
    position: "50% 45%",
  },
};
