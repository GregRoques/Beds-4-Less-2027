import { BUSINESS } from "../config/business";
import { absoluteUrl, type RouteMeta } from "../config/routes";

const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const storeSchema = {
  "@type": "FurnitureStore",
  "@id": `${BUSINESS.url}/#store`,
  name: BUSINESS.name,
  alternateName: "Nola Beds",
  description: "Locally owned mattress store selling name brand mattresses at up to 80% off retail pricing.",
  url: BUSINESS.url,
  logo: absoluteUrl("/logos/smallLogo.png"),
  image: absoluteUrl("/images/storefront.webp"),
  telephone: "+1-504-305-4430",
  email: BUSINESS.email,
  priceRange: "$-$$$",
  paymentAccepted: "Cash, Credit Card, Financing",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.region,
    postalCode: BUSINESS.postalCode,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 30.0244693, longitude: -90.2392237 },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "18:00",
  },
  areaServed: ["New Orleans", "Kenner", "Metairie", "Jefferson Parish"],
  sameAs: [BUSINESS.facebookUrl, BUSINESS.yelpUrl],
};

const pageSchema = (meta: RouteMeta) => ({
  "@type": "WebPage",
  "@id": absoluteUrl(meta.path),
  url: absoluteUrl(meta.path),
  name: meta.title,
  description: meta.description,
  about: { "@id": storeSchema["@id"] },
});

const breadcrumbSchema = (meta: RouteMeta) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: meta.title.split(" | ")[0], item: absoluteUrl(meta.path) },
  ],
});

/** Everything in <head> that differs from page to page. */
export const renderHead = (meta: RouteMeta): string => {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = absoluteUrl(meta.path);
  const graph = [storeSchema, pageSchema(meta), ...(meta.path === "/" ? [] : [breadcrumbSchema(meta)])];
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.noindex ? "noindex" : "index, follow, max-image-preview:large"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${BUSINESS.name}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${absoluteUrl(meta.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="625" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(meta.noindex
      ? []
      : [`<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`]),
  ];
  return tags.join("\n    ");
};
