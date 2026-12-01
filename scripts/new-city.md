# Adding a city page (RentalCarSoldOut)

Used by the nightly city-page routine. One airport per night.

1. Pick a busy leisure/event airport not yet in `data/cities/` (candidates: Orlando MCO, Denver DEN, Phoenix PHX, Nashville BNA, Austin AUS, Miami MIA, Honolulu HNL, Salt Lake City SLC).
2. From the airport's own rental-car page, copy the list of on-airport companies, the rental center address, and shuttle directions. Cite that page on every listing.
3. For hours, use each company's own location page (Avis/Budget/Payless pages and SIXT branch pages are readable with curl; others may need a browser). If you cannot read the hours on an official page, leave `hours` out — the page then says "Not published on the source page — call first". Never guess.
4. Create `data/cities/<st>-<city-slug>.json` from `scripts/city.template.json` (file name must match `state` + `citySlug`). Every listing needs `sources` (https) and `lastChecked`.
5. `npm run check` must pass. Commit as the site identity (no personal names), push to `main`, then ping IndexNow for the new URL.
