# casaclue
Compare property prices, track price changes, and estimate what to offer before you buy

## MVP

CasaClue is a dependency-free, mobile-friendly property price workbench. It calculates asking and closed-sale signals separately, reports every comparable's exclusion reason, and only suggests a modeled opening offer at three eligible closed sales. It requires buyer-supplied evidence and usable areas; it does not verify the evidence or fetch listings.

Run `npm start` using Node.js 20 or newer, then open http://127.0.0.1:4173 and select **Load fictional example**. Nothing is stored or submitted, and no live landlord, agent, or listing connection exists. All currency is EUR. Price history is not implemented in this first MVP.

A comparable needs a consistent property/unit ID, an HTTPS source, positive price and usable area, and a date no more than 365 days old. A matching unit ID or normalized source identifies duplicate evidence; for repeated properties, closing evidence is preferred to asking evidence and more recent records take priority within a category. Shared paging or search URLs are not suitable as property-level sources. Use distinct source URLs pointing to each property or record. A closed sale is a claim by the person who entered it, not independently verified. Comparability and condition still need human review.

The opening scenario starts with median closed-sale €/m², multiplies by subject usable area, deducts renovation needed to match comparable condition, bounds the result by the asking price and optional purchase cap, and then applies the entered opening discount. Closing costs and finance are not included. This is not an appraisal or a submitted offer.

- `npm test`: domain and local HTTP entrypoint tests; no dependencies.
- `npm run test:browser`: boot local server and exercise the real app in Chromium. Requires Playwright installed (e.g. `npm install --no-save --package-lock=false playwright` and `npx playwright install chromium`) or available in `NODE_PATH`; set `CHROMIUM_PATH` if using an existing Chromium binary.
