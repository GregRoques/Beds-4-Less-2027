export const BUSINESS = {
  name: "Beds 4 Less",
  url: "https://www.nolabeds.com",
  phone: "(504) 305-4430",
  phoneHref: "tel:+15043054430",
  email: "jason@nolabeds.com",
  street: "3729 Williams Blvd",
  city: "Kenner",
  region: "LA",
  postalCode: "70065",
  landmark: "2 blocks from W. Esplanade",
  financingUrl: "https://consumer.snapfinance.com/#/?mid=37257",
  facebookUrl: "https://www.facebook.com/Beds4Less",
  yelpUrl: "https://www.yelp.com/biz/beds-4-less-kenner",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Beds+4+Less%2C+3729+Williams+Blvd%2C+Kenner%2C+LA+70065",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13817.726965072845!2d-90.2392237!3d30.0244693!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb1330ab9517646aa!2sBeds%204%20Less!5e0!3m2!1sen!2sus!4v1586300941605!5m2!1sen!2sus",
  videoId: "eLzLlBRnOts",
} as const;

/** Store hours in local (Central) time. Days use 0 = Sunday. */
export const HOURS = {
  timeZone: "America/Chicago",
  openDays: [2, 3, 4, 5, 6] as readonly number[],
  opensAt: 10,
  closesAt: 18,
  label: "10:00 AM – 6:00 PM",
} as const;
