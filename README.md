# Porky's — Beaumont

Public marketing site for Porky's, the gas station and convenience store at 1585 Calder Ave, Beaumont, Texas.

Most visitors are on a phone looking for hours, directions, fuel, and food. The first screen shows the headline, the cowboy-hat pig logo, the Open 24/7 badge, Call, and Directions.

## Edit business facts

Every public fact lives in [`site.config.js`](site.config.js). Change that file, then refresh the dev server or run `npm run build`.

The page copy, Call button, map links, search tags, and schema.org JSON-LD all read from that file.

Production SEO uses `https://porkysgasstation.com`. The canonical URL, Open Graph tags, Twitter cards, and GasStation JSON-LD are generated at build time. `public/sitemap.xml` lists the homepage, and `public/robots.txt` points crawlers at `https://porkysgasstation.com/sitemap.xml`.

## Confirmed by the owner

- Hours: open 24 hours, 7 days a week
- Phone: (409) 767-7020 (`tel:+14097677020`)
- Email: porkys.calder@gmail.com

## Still easy to update

These are shown from public listings or left as placeholders. They are marked in `site.config.js`.

| Item | Status | Where to edit |
| --- | --- | --- |
| Address, 1585 Calder Ave, Beaumont, TX 77701 | to-confirm | `address` |
| Map pin coordinates | to-confirm | `geo` |
| Gasoline, diesel, six dispensers | to-confirm | `fuel` |
| Mobil fuel, Mobil rewards, fleet cards | to-confirm | `fuel` |
| About 5,500 sq ft store | to-confirm | `store` |
| Email, porkys.calder@gmail.com | confirmed | `email` |
| Social links | placeholder — "Social links coming soon" | `social.links` |
| Store photos | placeholder — illustrated graphics until files are added | `photos` |
| Deli menu items | placeholder — "Menu coming soon" | `offerings.deli.menuItems` |
| Hot food, breakfast burrito, frozen drinks photos and Red Diamond logo | owner-provided images | `offerings.deli.tiles` |
| International Snacks & Drinks, Cold Beer, Cold Beverages | owner photos and captions | `highlights` |
| Crystal Geyser Water everyday deal | owner-provided price and photos | `deals.items` |
| January promotions, good through 2/28/27 | owner promo images and prices | `deals.items` |
| Promo banner | off | `promo` |
| Uber Eats delivery | coming soon, no store link yet | `uberEats` |

Do not invent prices, reviews, awards, products, or promotions.

### Monthly promotions

Monthly Promotions is the only deals section. It sits directly below the hero. The Crystal Geyser Water deal stays at the top because it has `everyday: true`: 1 Liter or Sports Bottle, 2 for $3.00, every day, all year. The lead card uses `crystal-geyser-2-for-3` and the label "Every day".

The January promotions follow in a grid. Each card shows the product, size, and price, and the image can be tapped or clicked to enlarge. The note under the grid is `deals.monthlyNote`: "January promotions good through 2/28/27 while supplies last." Promo images live in `public/photos/promos/`. If every monthly item is removed, the coming-soon placeholder from `deals.placeholder` shows again. Add an entry like this:

```js
{
  name: "Item name",
  size: "16 oz",
  price: "$0.00",
  sale: true,
  image: {
    jpg: "/photos/promos/deal.jpg",
    webp: "/photos/promos/deal.webp",
    alt: "Item name, size, and price",
    width: 1024,
    height: 1024,
  },
}
```

Put the image in `public/photos/` first. Leave `sale` false if the item is not on sale. Do not add a price the owner has not given.

### Food photos and store sections

The hot food, breakfast, and frozen drinks tiles use owner photos in `public/photos/`, each sized to 960×720 with WebP and AVIF versions. The coffee tile shows `public/photos/red-diamond-logo.png` as provided, on a light background. Tile text stays as written in `site.config.js`. These photos do not add menu items, flavors, brands, or prices.

International Snacks & Drinks, Cold Beer, and Cold Beverages are edited in `highlights`. Each gallery is a list of `{ image, caption }` entries, so another photo can be added later. Cold Beer includes the note "Must be 21+ with valid ID to purchase alcohol." Cold Beverages goes straight into Energy Drinks, then Sodas, then Sports Drinks.

Product photos are cropped to a matching 3:4 card. Before adding a photo, blur or cover every shelf price so no dollar amount is readable, and keep the product recognizable. Do not put prices in the snack, beer, or drink galleries.

### Promo banner

Uber Eats delivery is announced as coming soon in `uberEats`. The official logo is `public/uber-eats-logo.svg`. There is no store link yet. Set `uberEats.enabled` to `false` to hide the callout.

`promo.enabled` is `false` by default. To show a banner, set `enabled` to `true` and fill in the owner's own `title`, `text`, and `dates`. The banner only displays that text. It does not run a contest, spin wheel, or entry form.

To add a photo, put the file in `public/photos/` and set the matching path in `site.config.js`, for example `"/photos/storefront.jpg"`. An empty path keeps the illustrated graphic.

The fuel section shows the Mobil logo from `public/mobil-logo.svg`, unaltered, on a white background. Fuel details stay in `fuel` in `site.config.js`.

## Logo

The official logo is cropped to the blue ring, with the black padding removed.

- `public/logo.png` and `public/logo.webp` — 512px, used in the hero
- `public/logo-256.png` and `public/logo-256.webp` — header and footer
- `public/favicon-32.png`, `public/favicon-48.png`, `public/apple-touch-icon.png`
- `public/og.jpg` — link preview card

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Contact section

The contact section is display only. It does not include a form and does not store visitor data.

## Free ice or fountain drink signup

`/signup` lets a customer claim one free bag of ice or one free fountain drink. The coupon shows a 6-character code and a Code 128 barcode. Cashiers redeem codes at `/redeem`, which is not linked from the site navigation. After a successful redeem, the cashier screen shows the matching Passport UPC-A barcode. Those codes live in `site.config.js` as `offers.iceUpc` (`400000090016`, WEB FREE ICE $0.00) and `offers.fountainUpc` (`400000090023`, WEB FREE FOUNTAIN $0.00).

Signup and redeem run as Cloudflare Pages Functions under `/functions`, using the preview D1 binding `OFFERS_DB` and the preview secret `REDEEM_PIN`. Do not add a committed Wrangler file that would override those dashboard bindings.
