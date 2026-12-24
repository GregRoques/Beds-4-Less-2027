import { BUSINESS } from "./business";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  image: string;
  /** Pages kept out of search results and the sitemap. */
  noindex?: boolean;
}

export const ROUTES = {
  home: {
    path: "/",
    title: "Beds 4 Less | Mattresses Up to 80% Off Retail | Kenner, LA",
    description:
      "Name brand mattresses at up to 80% off retail pricing. Locally owned mattress store in Kenner serving Greater New Orleans. Call (504) 305-4430.",
    image: "/socialLink.png",
  },
  products: {
    path: "/about",
    title: "Mattresses, Frames & Pillows | Beds 4 Less, Kenner LA",
    description:
      "Brand name mattresses, foundations, steel bed frames, pillows and mattress protectors at outlet prices from Beds 4 Less in Kenner, Louisiana.",
    image: "/socialLink.png",
  },
  shop: {
    path: "/shop",
    title: "Mattress Shopping Guide: Sizes & Comfort | Beds 4 Less",
    description:
      "How to choose a mattress: when to replace yours, mattress sizes and dimensions, comfort levels, key terms and care tips from Beds 4 Less.",
    image: "/socialLink.png",
  },
  sleep: {
    path: "/sos",
    title: "The Science of Sleep: Facts & Better Sleep Tips | Beds 4 Less",
    description:
      "Sleep facts, how stress and your mattress affect rest, and practical tips for a better night's sleep from Beds 4 Less in Kenner, LA.",
    image: "/socialLink.png",
  },
  contact: {
    path: "/contact",
    title: "Contact, Hours & Directions | Beds 4 Less, Kenner LA",
    description:
      "Visit Beds 4 Less at 3729 Williams Blvd, Kenner, LA 70065. Open Tuesday to Saturday, 10am to 6pm. Call (504) 305-4430 or send a message.",
    image: "/socialLink.png",
  },
  review: {
    path: "/review",
    title: "Leave a Review | Beds 4 Less",
    description: "Thank you for shopping at Beds 4 Less. Tell others about your new mattress.",
    image: "/socialLink.png",
    noindex: true,
  },
} as const satisfies Record<string, RouteMeta>;

export const NOT_FOUND: RouteMeta = {
  path: "/404",
  title: "Page Not Found | Beds 4 Less",
  description: "This page could not be found.",
  image: "/socialLink.png",
  noindex: true,
};

export const ALL_ROUTES: readonly RouteMeta[] = Object.values(ROUTES);

export const NAV_ITEMS = [
  { to: ROUTES.home.path, label: "Home" },
  { to: ROUTES.products.path, label: "Our Products" },
  { to: ROUTES.shop.path, label: "Shopping Guide" },
  { to: ROUTES.sleep.path, label: "Science of Sleep" },
  { to: ROUTES.contact.path, label: "Contact" },
] as const;

const normalize = (pathname: string): string => pathname.replace(/\/+$/, "") || "/";

export const findRouteMeta = (pathname: string): RouteMeta =>
  ALL_ROUTES.find((route) => route.path === normalize(pathname)) ?? NOT_FOUND;

export const absoluteUrl = (path: string): string => `${BUSINESS.url}${path}`;
