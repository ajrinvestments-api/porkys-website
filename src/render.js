import { formattedAddress, mapsQuery, site as defaultSite } from "../site.config.js";

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function phoneReady(site) {
  return site.phone.status === "confirmed" && site.phone.tel && site.phone.display;
}

function emailReady(site) {
  return site.email.status === "confirmed" && site.email.display;
}

function socialLinks(site) {
  return site.social.links.filter((link) => link.status === "confirmed" && link.url);
}

function photo(site, key) {
  const src = site.photos?.[key];
  return typeof src === "string" && src.trim() ? src.trim() : "";
}

function activeDeals(site) {
  return (site.deals?.items || []).filter((deal) => deal && String(deal.name || "").trim());
}

function everydayDeals(site) {
  return activeDeals(site).filter((deal) => deal.everyday === true);
}

function monthlyDeals(site) {
  return activeDeals(site).filter((deal) => deal.everyday !== true);
}

function promoReady(site) {
  const promo = site.promo || {};
  return promo.enabled === true && Boolean(String(promo.title || promo.text || "").trim());
}

function logoImg(site, { large = false, className = "logo", decorative = false } = {}) {
  const png = large ? site.brand.logoLarge : site.brand.logo;
  const webp = large ? site.brand.logoLargeWebp : site.brand.logoWebp;
  const size = large ? 512 : 256;
  const alt = decorative ? "" : site.brand.alt;
  return `<picture>
    <source srcset="${escapeHtml(webp)}" type="image/webp" />
    <img class="${className}" src="${escapeHtml(png)}" alt="${escapeHtml(alt)}" width="${size}" height="${size}" />
  </picture>`;
}

function tileArt(kind) {
  const arts = {
    hot: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#0a57b3"/><circle cx="118" cy="28" r="34" fill="#ff5d7a"/><path d="M28 78c8-28 28-42 52-42s44 14 52 42" fill="#f0c48a"/><rect x="24" y="76" width="112" height="16" rx="8" fill="#ff5d7a"/><rect x="36" y="92" width="88" height="10" rx="5" fill="#06356e"/></svg>`,
    breakfast: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#06356e"/><circle cx="78" cy="62" r="34" fill="#fff6ee"/><circle cx="78" cy="62" r="16" fill="#f0c48a"/><rect x="108" y="34" width="28" height="10" rx="4" fill="#ff5d7a" transform="rotate(28 122 39)"/><rect x="112" y="52" width="30" height="10" rx="4" fill="#ff5d7a" transform="rotate(28 127 57)"/></svg>`,
    coffee: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#ff5d7a"/><path d="M46 42h52v38a18 18 0 0 1-18 18H64a18 18 0 0 1-18-18V42z" fill="#fff6ee"/><path d="M98 50h14a12 12 0 0 1 0 24H98" fill="none" stroke="#fff6ee" stroke-width="8"/><path d="M62 24c0 8 8 8 8 16M80 20c0 8 8 8 8 16" fill="none" stroke="#f0c48a" stroke-width="5" stroke-linecap="round"/></svg>`,
    frozen: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#0a57b3"/><path d="M58 28h44l-8 70H66L58 28z" fill="#f0c48a"/><rect x="54" y="22" width="52" height="12" rx="4" fill="#fff6ee"/><path d="M80 34v58" stroke="#ff5d7a" stroke-width="6"/><circle cx="108" cy="36" r="10" fill="#ff5d7a"/></svg>`,
    fuel: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#06356e"/><rect x="28" y="22" width="62" height="78" rx="8" fill="#0a57b3"/><rect x="40" y="34" width="38" height="24" rx="4" fill="#f0c48a"/><rect x="48" y="70" width="22" height="8" rx="4" fill="#fff6ee"/><path d="M90 40h22a12 12 0 0 1 12 12v28a8 8 0 0 0 8 8" fill="none" stroke="#ff5d7a" stroke-width="8" stroke-linecap="round"/></svg>`,
    snacks: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#06356e"/><rect x="22" y="28" width="36" height="68" rx="8" fill="#ff5d7a"/><rect x="30" y="40" width="20" height="8" rx="4" fill="#fff6ee"/><rect x="62" y="22" width="38" height="76" rx="8" fill="#f0c48a"/><rect x="72" y="36" width="18" height="18" rx="4" fill="#0a57b3"/><rect x="106" y="34" width="34" height="62" rx="8" fill="#0a57b3"/><circle cx="123" cy="58" r="10" fill="#ff5d7a"/></svg>`,
    beer: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#0a57b3"/><rect x="46" y="34" width="28" height="64" rx="6" fill="#f0c48a"/><rect x="50" y="22" width="20" height="16" rx="3" fill="#fff6ee"/><rect x="86" y="30" width="30" height="68" rx="6" fill="#fff6ee"/><rect x="90" y="18" width="22" height="16" rx="3" fill="#f0c48a"/><rect x="52" y="58" width="16" height="22" rx="3" fill="#ff5d7a"/><rect x="92" y="54" width="18" height="24" rx="3" fill="#06356e"/></svg>`,
    beverages: `<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" fill="#06356e"/><rect x="24" y="30" width="26" height="66" rx="8" fill="#ff5d7a"/><rect x="58" y="24" width="22" height="72" rx="7" fill="#f0c48a"/><rect x="88" y="34" width="24" height="62" rx="8" fill="#fff6ee"/><path d="M122 40h18l-4 56h-10z" fill="#0a57b3"/><rect x="120" y="34" width="22" height="10" rx="3" fill="#f0c48a"/></svg>`,
    water: `<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="220" fill="#e8f4ff"/><ellipse cx="160" cy="198" rx="40" ry="8" fill="#c5ddf2"/><rect x="146" y="24" width="28" height="18" rx="4" fill="#0a57b3"/><path d="M150 42h20v22c16 8 26 22 26 40v68c0 14-12 26-26 26h-20c-14 0-26-12-26-26v-68c0-18 10-32 26-40V42z" fill="#d7eefc" stroke="#0a57b3" stroke-width="6" stroke-linejoin="round"/><path d="M142 108c8 18 8 36 0 54" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/></svg>`,
  };
  return arts[kind] || arts.hot;
}

function callControl(site, className, label) {
  if (!phoneReady(site)) {
    return `<span class="${className} is-disabled" aria-disabled="true">${escapeHtml(site.phone.placeholder)}</span>`;
  }
  const text = label || `Call ${site.phone.display}`;
  return `<a class="${className}" href="tel:${escapeHtml(site.phone.tel)}">${escapeHtml(text)}</a>`;
}

function directionsLinks(site) {
  const query = encodeURIComponent(mapsQuery(site));
  const google = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  const apple = `https://maps.apple.com/?daddr=${query}`;
  return { google, apple };
}

function siteUrl(site) {
  return String(site.url || "https://porkysgasstation.com").replace(/\/$/, "");
}

function canonicalUrl(site) {
  return site.seo?.canonical || `${siteUrl(site)}/`;
}

function absoluteUrl(site, path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteUrl(site)}${path.startsWith("/") ? path : `/${path}`}`;
}

function googleMapsUrl(site) {
  const query = encodeURIComponent(mapsQuery(site));
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function jsonLd(site) {
  const data = {
    "@context": "https://schema.org",
    "@type": ["GasStation", "ConvenienceStore"],
    name: site.name,
    url: siteUrl(site),
    description: site.seo.description,
    image: absoluteUrl(site, site.seo?.ogImage || site.brand?.logoLarge || "/logo.png"),
    telephone: phoneReady(site) ? site.phone.schema || site.phone.tel : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: googleMapsUrl(site),
    openingHours: `Mo-Su ${site.hours.opens}-${site.hours.closes}`,
    openingHoursSpecification: site.hours.days.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: site.hours.opens,
      closes: site.hours.closes,
    })),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Gasoline", value: site.fuel.gasoline },
      { "@type": "LocationFeatureSpecification", name: "Diesel", value: site.fuel.diesel },
    ],
  };

  if (emailReady(site)) data.email = site.email.display;
  const sameAs = socialLinks(site).map((link) => link.url);
  if (sameAs.length) data.sameAs = sameAs;

  return JSON.stringify(data, null, 2).replaceAll("<", "\\u003c");
}

function menuBlock(site) {
  const items = site.offerings.deli.menuItems || [];
  if (!items.length) {
    return `<p class="menu-note">${escapeHtml(site.offerings.deli.menuPlaceholder)}. Stop in or call for what is on the counter today.</p>`;
  }
  return `<ul class="menu-list">${items
    .map((item) => {
      const note = item.note ? `<span>${escapeHtml(item.note)}</span>` : "";
      return `<li><strong>${escapeHtml(item.name)}</strong>${note}</li>`;
    })
    .join("")}</ul>`;
}

function uberEatsLogo(site, className) {
  const uber = site.uberEats || {};
  if (!uber.logo) return "";
  return `<img class="${className}" src="${escapeHtml(uber.logo)}" alt="${escapeHtml(uber.logoAlt || "Uber Eats")}" width="${escapeHtml(uber.logoWidth || 146)}" height="${escapeHtml(uber.logoHeight || 24)}" />`;
}

function uberEatsBanner(site) {
  const uber = site.uberEats || {};
  if (uber.enabled !== true || !String(uber.headline || "").trim()) return "";
  return `<section class="uber-banner" aria-label="Uber Eats">
    <div class="wrap uber-banner-inner">
      ${uberEatsLogo(site, "uber-logo")}
      <p>${escapeHtml(uber.headline)}</p>
    </div>
  </section>`;
}

function uberEatsNote(site, text, className) {
  const uber = site.uberEats || {};
  if (uber.enabled !== true || !String(text || "").trim()) return "";
  return `<p class="${className}">${uberEatsLogo(site, "uber-logo uber-logo-small")}<span>${escapeHtml(text)}</span></p>`;
}

function promoBanner(site) {
  if (!promoReady(site)) return "";
  const promo = site.promo;
  return `<section class="promo" id="promo" aria-labelledby="promo-title">
    <div class="wrap promo-inner">
      ${promo.eyebrow ? `<p class="eyebrow">${escapeHtml(promo.eyebrow)}</p>` : ""}
      ${promo.title ? `<h2 id="promo-title">${escapeHtml(promo.title)}</h2>` : `<h2 id="promo-title" class="visually-hidden">Store announcement</h2>`}
      ${promo.dates ? `<p class="promo-dates">${escapeHtml(promo.dates)}</p>` : ""}
      ${promo.text ? `<p>${escapeHtml(promo.text)}</p>` : ""}
    </div>
  </section>`;
}

function tileMedia(tile) {
  const image = tile.image;
  if (!image) return `<div class="food-art">${tileArt(tile.art)}</div>`;

  const src = image.jpg || image.src;
  const sources = [
    image.avif ? `<source srcset="${escapeHtml(image.avif)}" type="image/avif" />` : "",
    image.webp ? `<source srcset="${escapeHtml(image.webp)}" type="image/webp" />` : "",
  ].join("");
  const fit = tile.imageFit === "contain" ? " food-art-contain" : " food-art-cover";
  const background = tile.imageBackground === "light" ? " food-art-light" : "";
  const picture = sources
    ? `<picture>${sources}<img src="${escapeHtml(src)}" alt="${escapeHtml(image.alt || tile.name)}" width="${escapeHtml(image.width || 960)}" height="${escapeHtml(image.height || 720)}" loading="lazy" decoding="async" /></picture>`
    : `<img src="${escapeHtml(src)}" alt="${escapeHtml(image.alt || tile.name)}" width="${escapeHtml(image.width || 200)}" height="${escapeHtml(image.height || 120)}" loading="lazy" decoding="async" />`;

  return `<div class="food-art${fit}${background}">${picture}</div>`;
}

function photoPicture(image, fallbackAlt = "") {
  if (!image) return "";
  const src = typeof image === "string" ? image : image.jpg || image.src;
  if (!src) return "";
  const alt = typeof image === "string" ? fallbackAlt : image.alt || fallbackAlt;
  const width = typeof image === "string" ? 900 : image.width || 900;
  const height = typeof image === "string" ? 1200 : image.height || 1200;
  const sources =
    typeof image === "string"
      ? ""
      : [
          image.avif ? `<source srcset="${escapeHtml(image.avif)}" type="image/avif" />` : "",
          image.webp ? `<source srcset="${escapeHtml(image.webp)}" type="image/webp" />` : "",
        ].join("");
  const img = `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="${escapeHtml(width)}" height="${escapeHtml(height)}" loading="lazy" decoding="async" />`;
  return sources ? `<picture>${sources}${img}</picture>` : img;
}

function galleryGrid(items) {
  if (!items?.length) return "";
  return `<div class="gallery">${items
    .map(
      (item) => `<figure class="gallery-card">
        ${photoPicture(item.image, item.caption)}
        <figcaption>${escapeHtml(item.caption)}</figcaption>
      </figure>`,
    )
    .join("")}</div>`;
}

function featureFigure(feature) {
  if (!feature?.image) return "";
  return `<figure class="gallery-feature">
    ${photoPicture(feature.image, feature.caption)}
    <figcaption>${escapeHtml(feature.caption || "")}</figcaption>
  </figure>`;
}

function subsectionBlocks(subsections) {
  return (subsections || [])
    .map(
      (section) => `<div class="subsection">
        <h3>${escapeHtml(section.title)}</h3>
        ${section.detail ? `<p class="lede">${escapeHtml(section.detail)}</p>` : ""}
        ${galleryGrid(section.gallery)}
      </div>`,
    )
    .join("");
}

function highlightSections(site) {
  return (site.highlights || [])
    .map((item, index) => {
      const alt = index % 2 === 1 ? " section-alt" : "";
      const note = item.note ? `<p class="age-note">${escapeHtml(item.note)}</p>` : "";
      const hasGallery = Boolean(item.gallery?.length || item.feature || item.subsections?.length);
      if (!hasGallery) {
        return `<section class="section highlight${alt}" id="${escapeHtml(item.id)}">
        <div class="wrap split">
          <div>
            <p class="eyebrow">${escapeHtml(item.eyebrow || "In the store")}</p>
            <h2>${escapeHtml(item.title)}</h2>
            <p class="lede">${escapeHtml(item.detail)}</p>
            ${note}
          </div>
          <div class="panel-art" aria-hidden="true">${tileArt(item.art)}</div>
        </div>
      </section>`;
      }

      return `<section class="section highlight${alt}" id="${escapeHtml(item.id)}">
        <div class="wrap">
          <p class="eyebrow">${escapeHtml(item.eyebrow || "In the store")}</p>
          <h2>${escapeHtml(item.title)}</h2>
          <p class="lede">${escapeHtml(item.detail)}</p>
          ${note}
          ${featureFigure(item.feature)}
          ${galleryGrid(item.gallery)}
          ${subsectionBlocks(item.subsections)}
        </div>
      </section>`;
    })
    .join("");
}

function dealMedia(deal) {
  if (deal.image) {
    const alt = typeof deal.image === "string" ? deal.imageAlt || deal.name : deal.image.alt || deal.name;
    return photoPicture(deal.image, alt);
  }
  if (deal.art) return `<div class="deal-art">${tileArt(deal.art)}</div>`;
  return `<div class="deal-fallback" aria-hidden="true"></div>`;
}

function dealCard(deal) {
  const tagLabel = deal.tag || (deal.everyday ? "Every day" : "");
  const tag = tagLabel ? `<span class="sale-tag">${escapeHtml(tagLabel)}</span>` : "";
  const size = deal.size ? `<p class="deal-size">${escapeHtml(deal.size)}</p>` : "";
  const price = deal.price ? `<p class="deal-price">${escapeHtml(deal.price)}</p>` : "";
  const note = deal.note ? `<p class="deal-note">${escapeHtml(deal.note)}</p>` : "";
  const cardClass = deal.everyday ? "deal-card deal-card-everyday" : "deal-card";
  const image = deal.image && typeof deal.image === "object" ? deal.image : null;
  const fullSrc = image?.jpg || image?.src || "";
  const label = [deal.name, deal.size, deal.price].filter(Boolean).join(", ");
  const media = fullSrc
    ? `<button class="deal-enlarge" type="button" data-enlarge-src="${escapeHtml(fullSrc)}" data-enlarge-alt="${escapeHtml(image.alt || label)}" data-enlarge-caption="${escapeHtml(label)}" aria-label="Enlarge ${escapeHtml(label)}">${dealMedia(deal)}</button>`
    : dealMedia(deal);
  return `<article class="${cardClass}">
    <div class="deal-media">${tag}${media}</div>
    <div class="deal-body">
      <h3>${escapeHtml(deal.name)}</h3>
      ${size}
      ${price}
      ${note}
    </div>
  </article>`;
}

function placeholderDealCards(site) {
  const placeholder = site.deals?.placeholder || {};
  const count = Math.max(1, Number(placeholder.cardCount) || 3);
  const tag = placeholder.tag || "Soon";
  const label = placeholder.cardLabel || "Coming soon";
  return Array.from({ length: count }, () => `<article class="deal-card deal-card-soon">
    <div class="deal-media">
      <span class="sale-tag">${escapeHtml(tag)}</span>
      <div class="deal-fallback deal-fallback-soon" aria-hidden="true"></div>
    </div>
    <div class="deal-body">
      <h3>${escapeHtml(label)}</h3>
    </div>
  </article>`).join("");
}

function dealsSection(site) {
  const everyday = everydayDeals(site);
  const monthly = monthlyDeals(site);
  const placeholder = site.deals?.placeholder || {};
  const showingPlaceholder = monthly.length === 0;
  const everydayCards = everyday.length
    ? `<div class="deal-grid deal-grid-featured">${everyday.map(dealCard).join("")}</div>`
    : "";
  const monthlyCards = monthly.length
    ? `<div class="deal-grid deal-grid-promos">${monthly.map(dealCard).join("")}</div>`
    : "";
  const monthlyNote = monthly.length && site.deals?.monthlyNote
    ? `<p class="promo-valid">${escapeHtml(site.deals.monthlyNote)}</p>`
    : "";
  const placeholderBlock = showingPlaceholder
    ? `<div class="deals-soon">
        <h3>${escapeHtml(placeholder.headline || "NEW DEALS DROP JANUARY 1ST")}</h3>
        <p class="lede">${escapeHtml(placeholder.text || "Fresh deals coming in the new year. Check back soon!")}</p>
        <div class="deal-grid">${placeholderDealCards(site)}</div>
      </div>`
    : "";

  if (!everydayCards && !monthlyCards && !placeholderBlock) return "";

  return `<section class="section section-deals" id="promotions">
    <div class="wrap">
      <p class="eyebrow">Monthly promotions</p>
      <h2>${escapeHtml(site.deals?.title || "Monthly Promotions")}</h2>
      ${everydayCards}
      ${monthlyCards}
      ${monthlyNote}
      ${placeholderBlock}
    </div>
  </section>`;
}

export function renderPage(site = defaultSite, { includeOgImage = false } = {}) {
  const address = formattedAddress(site);
  const { google, apple } = directionsLinks(site);
  const phoneLabel = phoneReady(site) ? site.phone.display : site.phone.placeholder;
  const emailLabel = emailReady(site) ? site.email.display : site.email.placeholder;
  const social = socialLinks(site);
  const lat = site.geo.latitude;
  const lon = site.geo.longitude;
  const delta = 0.008;
  const osmEmbed = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lon}`;
  const osmLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;
  const headline = (site.hero?.headlineLines || ["GAS.", "GRUB.", "GO."])
    .map((line, index) => `<span class="${index === 1 ? "headline-accent" : ""}">${escapeHtml(line)}</span>`)
    .join("");

  const pageUrl = canonicalUrl(site);
  const ogImage = includeOgImage ? absoluteUrl(site, site.seo?.ogImage || "/og.jpg") : "";
  const ogImageTags = includeOgImage
    ? `
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
    : `
    <meta name="twitter:card" content="summary" />`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(site.seo.title)}</title>
    <meta name="description" content="${escapeHtml(site.seo.description)}" />
    <meta name="theme-color" content="#06356e" />
    <link rel="canonical" href="${escapeHtml(pageUrl)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta property="og:locale" content="${escapeHtml(site.seo.locale)}" />
    <meta property="og:url" content="${escapeHtml(pageUrl)}" />
    <meta property="og:title" content="${escapeHtml(site.seo.title)}" />
    <meta property="og:description" content="${escapeHtml(site.seo.description)}" />
    <meta name="twitter:title" content="${escapeHtml(site.seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(site.seo.description)}" />${ogImageTags}
    <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Nunito:wght@600;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/styles.css" />
    <script type="application/ld+json">
${jsonLd(site)}
    </script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>

    <header class="site-header">
      <div class="wrap header-inner">
        <a class="wordmark" href="#top" aria-label="${escapeHtml(site.name)} home">
          ${logoImg(site, { decorative: true })}
          <span>
            <strong>${escapeHtml(site.name)}</strong>
            <small>Beaumont, Texas</small>
          </span>
        </a>
        <nav class="nav" aria-label="Page">
          <a href="#promotions">Promotions</a>
          <a href="#food">Food</a>
          <a href="#fuel">Fuel</a>
          <a href="#store">Store</a>
          ${(site.highlights || [])
            .map((item) => `<a href="#${escapeHtml(item.id)}">${escapeHtml(item.navLabel || item.title)}</a>`)
            .join("")}
          <a href="#visit">Hours</a>
        </nav>
        ${callControl(site, "header-call")}
      </div>
    </header>

    <main id="main">
      <section class="hero" id="top">
        <div class="wrap hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Porky's · Beaumont</p>
            <h1>${headline}</h1>
            <p class="tagline">${escapeHtml(site.hero?.support || site.tagline)}</p>
            <div class="hero-actions">
              ${callControl(site, "btn btn-primary")}
              <a class="btn btn-secondary" href="${escapeHtml(google)}" data-directions="google">Get directions</a>
            </div>
            <p class="hero-address">${escapeHtml(address)}</p>
            <ul class="chip-row" aria-label="At Porky's">
              ${(site.chips || [])
                .map((chip) => `<li>${escapeHtml(chip)}</li>`)
                .join("")}
            </ul>
          </div>
          <div class="hero-visual">
            ${logoImg(site, { large: true, className: "logo logo-hero" })}
          </div>
        </div>
      </section>

      ${uberEatsBanner(site)}

      ${promoBanner(site)}

      ${dealsSection(site)}

      <section class="section section-food" id="food">
        <div class="wrap">
          <p class="eyebrow">From the counter</p>
          <h2>${escapeHtml(site.offerings.deli.title)}</h2>
          <p class="lede">${escapeHtml(site.offerings.deli.summary)}</p>
          ${uberEatsNote(site, site.uberEats?.foodNote, "uber-food-note")}
          <div class="food-grid">
            ${(site.offerings.deli.tiles || [])
              .map(
                (tile) => `<article class="food-tile">
              ${tileMedia(tile)}
              <div class="food-copy">
                <h3>${escapeHtml(tile.name)}</h3>
                <p>${escapeHtml(tile.detail)}</p>
              </div>
            </article>`,
              )
              .join("")}
          </div>
          ${menuBlock(site)}
        </div>
      </section>

      <section class="section" id="fuel">
        <div class="wrap split">
          <div>
            <p class="eyebrow">At the pumps</p>
            <h2>Fuel</h2>
            <p>Gasoline and diesel, with ${escapeHtml(String(site.fuel.dispenserCount))} fuel dispensers for a quick fill-up.</p>
            <p>${escapeHtml(site.fuel.brandMention)}</p>
            <ul class="fact-list">
              <li>Gasoline</li>
              <li>Diesel</li>
              <li>${escapeHtml(String(site.fuel.dispenserCount))} dispensers</li>
              <li>Mobil fuel</li>
            </ul>
          </div>
          <div class="fuel-logo">
            <img src="/mobil-logo.svg" alt="Mobil" width="300" height="92" />
          </div>
        </div>
      </section>

      <section class="section section-alt" id="store">
        <div class="wrap">
          <p class="eyebrow">Inside the store</p>
          <h2>${escapeHtml(site.offerings.inStore.title)}</h2>
          <p class="lede">${escapeHtml(site.offerings.inStore.summary)} ${escapeHtml(site.store.squareFeetLabel)} of convenience-store space.</p>
          <div class="card-grid">
            ${site.offerings.inStore.items
              .map((item) => {
                const badge = item.badge
                  ? `<span class="card-badge">${escapeHtml(item.badge)}</span>`
                  : "";
                return `<article class="card">
              ${badge}
              <h3>${escapeHtml(item.name)}</h3>
              <p>${escapeHtml(item.detail)}</p>
            </article>`;
              })
              .join("")}
          </div>
        </div>
      </section>

      ${highlightSections(site)}

      <section class="section section-alt" id="rewards">
        <div class="wrap">
          <p class="eyebrow">Pay and save</p>
          <h2>Rewards &amp; Fleet</h2>
          <p class="lede">${escapeHtml(site.fuel.rewardsMention)}</p>
          <ul class="fact-list">
            <li>Mobil rewards</li>
            <li>Fleet cards accepted</li>
          </ul>
        </div>
      </section>

      <section class="section section-alt" id="visit">
        <div class="wrap visit-grid">
          <div>
            <p class="eyebrow">Find us</p>
            <h2>Hours &amp; Location</h2>
            <p class="hours-line">${escapeHtml(site.hours.summary)}</p>
            <p>${escapeHtml(site.hours.note)}</p>
            <address>
              ${escapeHtml(site.name)}<br />
              ${escapeHtml(site.address.street)}<br />
              ${escapeHtml(site.address.city)}, ${escapeHtml(site.address.state)} ${escapeHtml(site.address.zip)}
            </address>
            <div class="hero-actions">
              <a class="btn btn-primary" href="${escapeHtml(google)}">Google Maps</a>
              <a class="btn btn-secondary" href="${escapeHtml(apple)}">Apple Maps</a>
            </div>
            <p class="map-credit"><a href="${escapeHtml(osmLink)}">View a larger map</a></p>
          </div>
          <div class="map-frame">
            <iframe
              title="Map of ${escapeHtml(site.name)} at ${escapeHtml(address)}"
              src="${escapeHtml(osmEmbed)}"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      <section class="section" id="contact">
        <div class="wrap contact-card">
          <p class="eyebrow">Say hello</p>
          <h2>Contact</h2>
          <p>Call the store or stop by. This page does not collect messages.</p>
          <dl class="contact-list">
            <div>
              <dt>Phone</dt>
              <dd>${phoneReady(site) ? `<a href="tel:${escapeHtml(site.phone.tel)}">${escapeHtml(phoneLabel)}</a>` : escapeHtml(phoneLabel)}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>${emailReady(site) ? `<a href="mailto:${escapeHtml(site.email.display)}">${escapeHtml(emailLabel)}</a>` : escapeHtml(emailLabel)}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>${escapeHtml(address)}</dd>
            </div>
            <div>
              <dt>Social</dt>
              <dd>${
                social.length
                  ? social
                      .map((link) => `<a href="${escapeHtml(link.url)}">${escapeHtml(link.name)}</a>`)
                      .join(" · ")
                  : escapeHtml(site.social.placeholder)
              }</dd>
            </div>
          </dl>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="wrap footer-inner">
        <a class="wordmark" href="#top">
          ${logoImg(site, { decorative: true })}
          <span>
            <strong>${escapeHtml(site.name)}</strong>
            <small>${escapeHtml(site.hours.badge)}</small>
          </span>
        </a>
        <p>${escapeHtml(address)}</p>
        <p>${phoneReady(site) ? `<a href="tel:${escapeHtml(site.phone.tel)}">${escapeHtml(phoneLabel)}</a>` : escapeHtml(phoneLabel)}</p>
        <p>${emailReady(site) ? `<a href="mailto:${escapeHtml(site.email.display)}">${escapeHtml(emailLabel)}</a>` : escapeHtml(emailLabel)}</p>
        ${uberEatsNote(site, site.uberEats?.footerNote, "uber-footer-note")}
        <p class="fine">Owned and run by ${escapeHtml(site.owner.name)}.</p>
      </div>
    </footer>

    <div class="mobile-bar" role="navigation" aria-label="Quick actions">
      ${callControl(site, "btn btn-primary", "Call")}
      <a class="btn btn-secondary" href="${escapeHtml(google)}" data-directions="google">Directions</a>
    </div>

    <dialog class="promo-lightbox" id="promo-lightbox" aria-label="Enlarged promotion">
      <form method="dialog">
        <button class="promo-lightbox-close" type="submit">Close</button>
      </form>
      <img alt="" />
      <p class="promo-lightbox-caption"></p>
    </dialog>

    <script type="module" src="/main.js"></script>
  </body>
</html>`;
}
