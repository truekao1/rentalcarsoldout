/**
 * Site-wide config. `url` is the deploy switch (no trailing slash).
 * Affiliate `url` stays empty until a program issues a tracked link;
 * templates then fall back to `publicUrl` as a plain link.
 */
const url = "https://truekao1.github.io/rentalcarsoldout";

export default {
  name: "RentalCarSoldOut",
  logoMark: "RC",
  url,
  pathPrefix: "/rentalcarsoldout/",
  updated: "2026-12-01",
  email: "azb31pt9@mail.grokbot.com",
  tagline: "Airport rental counters, late hours, and backups when the cars are gone.",
  eyebrow: "Airport rental cars · counter hours from official pages",
  homeHeading: "Rental cars sold out, or landing after the counter closes?",
  description:
    "Airport rental-car centers city by city: which companies operate there, the counter hours each company publishes, and what to try when the cars are sold out. Copied from airport and rental-company pages and dated.",
  listingNoun: "Airport rental car counters",
  schemaType: "AutoRental",
  listingCaveat:
    "Counter hours and company lists are copied from the airport's and each company's own pages on the date shown. They do not show live inventory; a reservation is not a guarantee that a car is on the lot.",
  homeHow: [
    "Every holiday weekend brings the same posts: a reservation made weeks ago, a midnight arrival, and a counter that says there are no cars. This site lists, for each airport, the rental companies at the rental-car center and the hours each one publishes, so you can see who is open when you land and who is closed.",
    "When the airport lot is empty, the usual fixes are a comparison search across all brands (inventory differs by company), an off-airport branch in town, or a peer-to-peer car. Our guide walks through the order to try them."
  ],
  about: [
    "RentalCarSoldOut is an independent directory. It is not a rental company and does not take bookings.",
    "Company lists come from the airport's own rental-car page; hours come from each company's own location page. Anything we could not confirm on an official page says so."
  ],
  listYourBusiness:
    "Run a rental counter or an off-airport branch that serves one of our airports? We list locations that publish their hours and address on a public page.",
  footerNote:
    "Independent directory, not affiliated with any rental company or airport. Hours are copied from official pages on the date shown and can change; call the location before you rely on it.",
  ctaHeading: "Search every company at once",
  ctaText:
    "Inventory differs by brand, and the airport's own search sometimes misses smaller companies. A comparison search checks many at once:",
  disclosure:
    "RentalCarSoldOut may earn a commission if you book through an approved affiliate link, at no extra cost to you. Until a program approves us, the link below goes to the company's public website and is not an affiliate link.",
  affiliates: {
    discoverCars: {
      name: "DiscoverCars.com",
      url: "",
      publicUrl: "https://www.discovercars.com/",
      programUrl: "https://www.discovercars.com/affiliate",
      blurb: "compares rental cars from many companies at the same airport.",
    },
  },
  guide: {
    url: "/guides/what-to-do-when-rental-cars-are-sold-out/",
    title: "What to do when rental cars are sold out",
    navLabel: "Sold-out guide",
  },
};
