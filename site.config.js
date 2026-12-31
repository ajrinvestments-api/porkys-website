/**
 * Porky's — one place to edit every business fact on the website.
 *
 * Change a value here, then rebuild (`npm run build`) or refresh the dev server.
 * The page, buttons, map links, search tags, and structured data all read this file.
 *
 * status values:
 *   "confirmed"   — owner-confirmed; shown as a normal fact
 *   "to-confirm"  — public listing, not yet confirmed; still shown, flagged in the README
 *   "placeholder" — unknown; the site shows the placeholder label and does not invent a value
 */

function promoPhoto(name, alt) {
  return {
    webp: `/photos/promos/${name}.webp`,
    jpg: `/photos/promos/${name}.jpg`,
    alt,
    width: 1024,
    height: 1024,
  };
}

function galleryPhoto(name, alt, caption, width = 900, height = 1200) {
  return {
    image: {
      avif: `/photos/${name}.avif`,
      webp: `/photos/${name}.webp`,
      jpg: `/photos/${name}.jpg`,
      alt,
      width,
      height,
    },
    caption,
  };
}

export const site = {
  name: "Porky's",
  legalName: "Porky's",
  url: "https://porkysgasstation.com",
  brand: {
    logo: "/logo-256.png",
    logoWebp: "/logo-256.webp",
    logoLarge: "/logo.png",
    logoLargeWebp: "/logo.webp",
    alt: "Porky's logo: a smiling pig in a cowboy hat and blue overalls",
  },
  owner: {
    name: "Jeff Rehman",
    status: "confirmed",
  },
  hero: {
    // Short all-caps lines. Keep each line brief so Call and Directions stay on the first phone screen.
    headlineLines: ["GAS.", "GRUB.", "GO."],
    support: "Beaumont's neighborhood stop for fuel, food and coffee.",
  },
  tagline: "Beaumont's neighborhood stop for fuel, food and coffee",
  description:
    "Porky's is a gas station and convenience store at 1585 Calder Ave in Beaumont, Texas. Open 24 hours for gasoline, diesel, deli food, coffee, frozen drinks, and everyday essentials.",

  phone: {
    display: "(409) 767-7020",
    tel: "+14097677020",
    schema: "+1-409-767-7020",
    status: "confirmed",
    placeholder: "Phone coming soon",
  },

  email: {
    display: "porkys.calder@gmail.com",
    status: "confirmed",
    placeholder: "Email coming soon",
  },

  address: {
    street: "1585 Calder Ave",
    city: "Beaumont",
    state: "TX",
    zip: "77701",
    country: "US",
    status: "to-confirm",
  },

  // OpenStreetMap lists Porky's at this point. Easy to correct if the pin is off.
  geo: {
    latitude: 30.0856113,
    longitude: -94.1114879,
    status: "to-confirm",
  },

  hours: {
    status: "confirmed",
    open24Hours: true,
    summary: "Open 24 hours, 7 days a week",
    badge: "Open 24/7",
    note: "Open 24 hours a day, 7 days a week.",
    // Used for schema.org. 24-hour days are represented as 00:00–23:59.
    opens: "00:00",
    closes: "23:59",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },

  chips: [
    "Open 24/7",
    "Mobil fuel",
    "Hot Deli",
    "Coffee & Frozen Drinks",
    "Lottery",
    "Ice",
  ],

  store: {
    squareFeetApprox: 5500,
    squareFeetStatus: "to-confirm",
    squareFeetLabel: "About 5,500 sq ft",
  },

  fuel: {
    status: "to-confirm",
    gasoline: true,
    diesel: true,
    dispenserCount: 6,
    // Text only. Do not add brand logos or trademark artwork.
    brandMention:
      "Public listings describe Porky's as a Mobil-branded station, with Mobil fuel and Mobil rewards.",
    rewardsMention:
      "Ask inside about Mobil rewards. Fleet cards are accepted, according to public listings.",
    fleetCards: true,
    fleetCardsStatus: "to-confirm",
  },

  uberEats: {
    enabled: true,
    headline: "Delivery with Uber Eats, coming soon!",
    foodNote: "Delivery with Uber Eats, coming soon!",
    footerNote: "Delivery with Uber Eats, coming soon!",
    logo: "/uber-eats-logo.svg",
    logoAlt: "Uber Eats",
    logoWidth: 146,
    logoHeight: 24,
  },

  offerings: {
    deli: {
      title: "Made Fresh",
      summary:
        "Hot food, breakfast, coffee, and frozen drinks for the stop. Ask inside for what is ready today.",
      // Add real menu items here when the owner provides them. Do not invent prices.
      // Example: { name: "Breakfast sandwich", note: "Served hot" }
      menuItems: [],
      menuStatus: "placeholder",
      menuPlaceholder: "Menu coming soon",
      tiles: [
        {
          name: "Hot food",
          detail: "Deli plates and hot food from the counter.",
          image: {
            avif: "/photos/hot-food.avif",
            webp: "/photos/hot-food.webp",
            jpg: "/photos/hot-food.jpg",
            alt: "Heated case with fried chicken, tenders, potato wedges, a pepperoni pizza slice, and corn dogs",
            width: 960,
            height: 720,
          },
        },
        {
          name: "Breakfast burritos",
          detail: "Hot breakfast burritos and morning favorites for the early fuel-up.",
          image: {
            avif: "/photos/breakfast-burrito.avif",
            webp: "/photos/breakfast-burrito.webp",
            jpg: "/photos/breakfast-burrito.jpg",
            alt: "Breakfast burrito cut in half, with eggs, cheese, potatoes, bacon, and salsa",
            width: 960,
            height: 720,
          },
        },
        {
          name: "Morning coffee",
          detail: "Morning coffee & iced tea, proudly brewing Red Diamond Coffee & Tea.",
          imageFit: "contain",
          imageBackground: "light",
          image: {
            src: "/photos/red-diamond-logo.png",
            alt: "Red Diamond Coffee & Tea",
            width: 200,
            height: 120,
          },
        },
        {
          name: "Frozen drinks",
          detail: "Cold frozen drinks for a Beaumont afternoon.",
          image: {
            avif: "/photos/frozen-drinks.avif",
            webp: "/photos/frozen-drinks.webp",
            jpg: "/photos/frozen-drinks.jpg",
            alt: "Three frozen drinks in domed cups in front of frozen drink machines",
            width: 960,
            height: 720,
          },
        },
      ],
    },
    drinks: {
      title: "Coffee & Frozen Drinks",
      summary:
        "Coffee for the road, plus frozen drinks and cold drinks when you need something cold.",
    },
    inStore: {
      title: "In-Store",
      summary:
        "A full convenience stop: snacks, grocery basics, cold drinks, ice, and lottery.",
      items: [
        { name: "Lottery", detail: "Tickets available in the store." },
        { name: "Ice & cold drinks", detail: "Cold drinks and ice for the cooler." },
        { name: "Snacks & grocery basics", detail: "Everyday items for a quick stop." },
        {
          name: "Tobacco & Vapes, 21+ only",
          detail:
            "Cigarettes, cigars, chewing tobacco, and FDA-authorized vapes. Valid ID required. We card everyone under 30.",
          badge: "21+",
        },
      ],
    },
  },

  // Store sections shown after In-Store.
  // Product photos must keep products recognizable and blur every shelf price before they are added.
  highlights: [
    {
      id: "snacks",
      navLabel: "Snacks",
      eyebrow: "In the aisles",
      title: "International Snacks & Drinks",
      detail: "Hard-to-find snacks and sodas from Japan, Asia and Mexico, right here on Calder.",
      gallery: [
        galleryPhoto("snack-coke", "Japanese Coca-Cola Original Taste aluminum bottle", "Japanese Coca-Cola (aluminum bottle)"),
        galleryPhoto("snack-redbull", "Asian Red Bull gold can, 250 ml", "Asian Red Bull, gold can"),
        galleryPhoto("snack-seaweed", "Koikeya Karamucho Spicy Seaweed chips", "Karamucho Spicy Seaweed chips (Japan)"),
        galleryPhoto("snack-chili", "Koikeya Karamucho Strong Super Hot Chili potato chips", "Karamucho Strong Super Hot Chili chips"),
        galleryPhoto("snack-soda", "Mexican glass-bottle sodas: Sprite, Pepsi, Coca-Cola, and Fanta", "Mexican glass-bottle sodas"),
      ],
    },
    {
      id: "beer",
      navLabel: "Beer",
      eyebrow: "Cold case",
      title: "Cold Beer",
      detail: "Ice-cold domestic, Mexican and craft beer, singles to 30-packs, plus a walk-in beer cave.",
      note: "Must be 21+ with valid ID to purchase alcohol.",
      feature: {
        image: galleryPhoto("beer-cave", "Walk-in beer cave with stacked cases of beer", "Walk-in beer cave, cases ready to go", 1400, 933).image,
        caption: "Walk-in beer cave, cases ready to go",
      },
      gallery: [
        galleryPhoto("beer-bud", "Cooler of Bud Light, Budweiser, and Bud Ice", "Bud Light, Budweiser & Bud Ice"),
        galleryPhoto("beer-miller", "Cooler of Miller Lite, Coors, Shiner Bock, Blue Moon, and more", "Miller Lite, Coors, Shiner, Blue Moon & more"),
        galleryPhoto("beer-michelob", "Cooler doors with Michelob Ultra, seltzers, craft beer, and more", "Michelob Ultra, seltzers, craft & more"),
        galleryPhoto("beer-mexican", "Mexican beer cooler with Modelo, Corona, Pacifico, and Victoria", "Modelo, Corona, Pacifico, Victoria & more"),
      ],
    },
    {
      id: "beverages",
      navLabel: "Drinks",
      eyebrow: "Cold case",
      title: "Cold Beverages",
      detail: "Sodas, energy drinks, water, juices, and iced tea.",
      subsections: [
        {
          title: "Energy Drinks",
          detail: "Every flavor of the big energy brands, ice cold, 24/7.",
          gallery: [
            galleryPhoto("energy-monster", "Cooler door of Monster, Reign, and NOS energy drinks", "Monster, Reign, NOS & more"),
            galleryPhoto("energy-celsius", "Cooler door of Celsius, C4, Alani Nu, Ghost, and other energy drinks", "Celsius, C4, Alani Nu, Bang, Ghost & more"),
          ],
        },
        {
          title: "Sodas",
          detail: "Coca-Cola and Pepsi coolers, ice cold.",
          gallery: [
            galleryPhoto("soda-coke", "Coca-Cola cooler door with Coke, Dr Pepper, Sprite, Fanta, and more", "Coca-Cola, Dr Pepper, Sprite, Fanta & more"),
            galleryPhoto("soda-pepsi", "Pepsi cooler door with Pepsi, Mountain Dew, Dr Pepper, and Crush", "Pepsi, Mountain Dew, Dr Pepper, Crush & more"),
          ],
        },
        {
          title: "Sports Drinks",
          detail: "Gatorade, Electrolit, BodyArmor, Propel, and more.",
          gallery: [
            galleryPhoto("sports-cooler", "Sports drink cooler with Gatorade, Electrolit, BodyArmor, and Propel", "Gatorade, Electrolit, BodyArmor, Propel & more"),
          ],
        },
      ],
    },
  ],

  // everyday: true deals stay at the top when new deals are added.
  // Other items replace the January placeholder automatically.
  // Do not invent products or prices.
  // Example:
  // {
  //   name: "Item name",
  //   size: "16 oz",
  //   price: "$0.00",
  //   sale: true,
  //   image: "/photos/deal.jpg",
  // },
  deals: {
    title: "Monthly Promotions",
    monthlyNote: "January promotions good through 2/28/27 while supplies last.",
    items: [
      {
        name: "Crystal Geyser Water",
        size: "1 Liter or Sports Bottle",
        price: "2 for $3.00",
        note: "Every day, all year",
        sale: true,
        everyday: true,
        tag: "Every day",
        image: promoPhoto(
          "crystal-geyser-2-for-3",
          "Crystal Geyser Water, 1 Liter or Sports Bottle, 2 for $3, every day",
        ),
      },
      {
        name: "Red Bull",
        size: "12 oz",
        price: "2 for $6.50",
        sale: true,
        image: promoPhoto("red-bull-12oz-2-for-6.50", "Red Bull 12 oz, 2 for $6.50"),
      },
      {
        name: "Red Bull",
        size: "8.4 oz",
        price: "2 for $5.50",
        sale: true,
        image: promoPhoto("red-bull-8.4oz-2-for-5.50", "Red Bull 8.4 oz, 2 for $5.50"),
      },
      {
        name: "Monster",
        size: "16 oz",
        price: "2 for $5.75",
        sale: true,
        image: promoPhoto("monster-energy-16oz-2-for-5.75", "Monster Energy 16 oz, 2 for $5.75"),
      },
      {
        name: "Monster",
        size: "19.2 oz",
        price: "2 for $7",
        sale: true,
        image: promoPhoto("monster-energy-19.2oz-2-for-7", "Monster Energy 19.2 oz, 2 for $7"),
      },
      {
        name: "Java Monster",
        size: "15 oz",
        price: "2 for $7",
        sale: true,
        image: promoPhoto("java-monster-15oz-2-for-7", "Java Monster 15 oz, 2 for $7"),
      },
      {
        name: "NOS",
        size: "16 oz",
        price: "2 for $5.99",
        sale: true,
        image: promoPhoto("nos-energy-16oz-2-for-5.99", "NOS Energy 16 oz, 2 for $5.99"),
      },
      {
        name: "Reign",
        size: "16 oz",
        price: "2 for $5.50",
        sale: true,
        image: promoPhoto("reign-energy-16oz-2-for-5.50", "Reign Energy 16 oz, 2 for $5.50"),
      },
      {
        name: "Bang",
        size: "16 oz",
        price: "2 for $5.50",
        sale: true,
        image: promoPhoto("bang-energy-16oz-2-for-5.50", "Bang Energy 16 oz, 2 for $5.50"),
      },
      {
        name: "Rockstar",
        size: "16 oz",
        price: "2 for $4.50",
        sale: true,
        image: promoPhoto("rockstar-16oz-2-for-4.50", "Rockstar 16 oz, 2 for $4.50"),
      },
      {
        name: "Celsius",
        size: "16 oz",
        price: "2 for $6",
        sale: true,
        image: promoPhoto("celsius-16oz-2-for-6", "Celsius 16 oz, 2 for $6"),
      },
      {
        name: "Core Power",
        size: "14 oz",
        price: "2 for $8",
        sale: true,
        image: promoPhoto("core-power-14oz-2-for-8", "Core Power 14 oz, 2 for $8"),
      },
      {
        name: "Lean Body",
        size: "14 oz",
        price: "2 for $9",
        sale: true,
        image: promoPhoto("lean-body-14oz-2-for-9", "Lean Body 14 oz, 2 for $9"),
      },
      {
        name: "Core Water",
        size: "30.4 oz",
        price: "2 for $4.44",
        sale: true,
        image: promoPhoto("core-water-30.4oz-2-for-4.44", "Core Water 30.4 oz, 2 for $4.44"),
      },
      {
        name: "Snapple",
        size: "16 oz",
        price: "2 for $3.99",
        sale: true,
        image: promoPhoto("snapple-16oz-2-for-3.99", "Snapple 16 oz, 2 for $3.99"),
      },
      {
        name: "Vita Coco",
        size: "16.9 oz",
        price: "2 for $7.50",
        sale: true,
        image: promoPhoto("vita-coco-16.9oz-2-for-7.50", "Vita Coco 16.9 oz, 2 for $7.50"),
      },
      {
        name: "12-packs",
        size: "Big Red, Big Blue, A&W, A&W Cream Soda, 7UP",
        price: "$9.99 each",
        sale: true,
        image: promoPhoto(
          "soda-12packs-9.99-each",
          "12-packs of Big Red, Big Blue, A&W, A&W Cream Soda, and 7UP, $9.99 each",
        ),
      },
    ],
    placeholder: {
      headline: "NEW DEALS DROP JANUARY 1ST",
      text: "Fresh deals coming in the new year. Check back soon!",
      cardCount: 3,
      tag: "Soon",
      cardLabel: "Coming soon",
    },
  },

  // Off until the owner turns it on and writes the text. No prizes, contests, or entry form.
  promo: {
    enabled: false,
    eyebrow: "",
    title: "",
    text: "",
    dates: "",
  },

  social: {
    status: "placeholder",
    placeholder: "Social links coming soon",
    links: [
      { name: "Facebook", url: "", status: "placeholder" },
      { name: "Instagram", url: "", status: "placeholder" },
    ],
  },

  photos: {
    status: "placeholder",
    placeholder: "Photos coming soon",
    // Drop files in public/photos/ and put the path here, e.g. "/photos/storefront.jpg".
    // Leave a path empty to keep the illustrated graphic for that section.
    hero: "",
    storefront: "",
    deli: "",
    drinks: "",
    interior: "",
  },

  seo: {
    title: "Porky's Gas Station Beaumont | 24/7 Mobil Fuel, Deli & Cold Drinks",
    description:
      "Porky's in Beaumont, TX at 1585 Calder Ave is open 24/7 for Mobil fuel, fresh hot food, Red Diamond coffee and tea, cold beverages, international snacks, and monthly promotions.",
    locale: "en_US",
    canonical: "https://porkysgasstation.com/",
    ogImage: "/og.jpg",
  },
};

export function formattedAddress(config = site) {
  const { street, city, state, zip } = config.address;
  return `${street}, ${city}, ${state} ${zip}`;
}

export function mapsQuery(config = site) {
  return `${config.name}, ${formattedAddress(config)}`;
}
