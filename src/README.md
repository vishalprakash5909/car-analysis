# Car Buying Analysis

A personal car-buying research tool. Runs entirely offline in your browser — no server, no install.

**To open it:** double-click `index.html`.

---

## What's inside

**Browse & Filter** — every variant of every car in the dataset with ex-showroom price, computed on-road price, claimed mileage, Bharat NCAP safety rating and a 0-100 value score. Filter by budget, fuel, transmission, safety rating, and a strict must-have feature checklist (tick "6 airbags + sunroof + ADAS" and only variants with all three survive).

**Compare** — pick 2 or 3 variants and get a full spec-by-spec table (pricing breakdown, safety, efficiency, running cost, finance, scores), a feature-by-feature diff, and a recommendation that answers: which is better and why, which one serves what purpose, whether the price difference is actually worth it, and whether something else in your list is better value at the same money.

**Buying Plan** — down payment, EMI, tenure and interest rate for any variant, with a tenure comparison table (what stretching to 7 years really costs), an affordability check against your take-home, a lender comparison ranked by total interest, and negotiation tactics.

**Insurance Plan** — IDV, premium breakup, an add-on-by-add-on advisor with costs and reasons, and a 5-year insurance budget.

**Upcoming Cars** — launches with expected dates and prices, flagged by whether they're a genuine alternative to your shortlist.

**Data & Sources** — how every number is calculated, and the honest limitations.

---

## Current dataset (September 2026)

**46 models, 467 variants, 9 with Battery-as-a-Service.**

| Model | Variants | Bharat NCAP | BaaS |
|---|---|---|---|
| BYD Atto 3 | 3 | Not BNCAP tested | — |
| BYD eMAX 7 | 5 | Not BNCAP tested | — |
| Citroen Basalt X | 11 | 4★ / 4★ | — |
| Citroen eC3X | 3 | Not BNCAP tested | ₹2.26/km, min 2000 km/mo |
| Honda City | 8 | Not BNCAP tested | — |
| Hyundai Creta | 12 | Not BNCAP tested | — |
| Hyundai Creta Electric | 12 | Not BNCAP tested | ₹3.9/km, min 1500 km/mo |
| Hyundai Exter | 10 | Not BNCAP tested | — |
| Hyundai Venue | 13 | 5★ / 5★ | — |
| Hyundai Verna | 11 | Not BNCAP tested | — |
| Hyundai i20 | 9 | Not BNCAP tested | — |
| Kia Seltos | 12 | 5★ / 5★ | — |
| Kia Sonet | 10 | Not BNCAP tested | — |
| Kia Syros | 9 | 5★ / 5★ | — |
| MG Comet EV | 6 | Not BNCAP tested | ₹3.2/km, min 1500 km/mo |
| MG Windsor EV | 5 | Not BNCAP tested | ₹3.5/km, min 1500 km/mo |
| MG ZS EV | 4 | Not BNCAP tested | ₹4.5/km, min 1500 km/mo |
| Mahindra BE 6 | 9 | 5★ / 5★ | ₹6,975/mo fixed |
| Mahindra Scorpio N | 9 | Not BNCAP tested | — |
| Mahindra Thar Roxx | 9 | 5★ / 5★ | — |
| Mahindra XEV 9e | 10 | 5★ / 5★ | ₹6,975/mo fixed |
| Mahindra XUV 3XO | 12 | 5★ / 5★ | — |
| Mahindra XUV 7XO (XUV700) | 8 | Not BNCAP tested | — |
| Maruti Suzuki Baleno | 9 | 4★ / 3★ | — |
| Maruti Suzuki Brezza | 10 | 5★ / 5★ | — |
| Maruti Suzuki Dzire | 9 | 5★ / 5★ | — |
| Maruti Suzuki Fronx | 14 | Not BNCAP tested | — |
| Maruti Suzuki Grand Vitara | 12 | Not BNCAP tested | — |
| Maruti Suzuki Swift | 10 | Not BNCAP tested | — |
| Renault Duster (2026) | 15 | 5★ / 5★ | — |
| Skoda Kylaq | 10 | 5★ / 5★ | — |
| Skoda Slavia | 9 | Not BNCAP tested | — |
| Tata Altroz | 11 | 5★ / 5★ | — |
| Tata Curvv | 29 | 5★ / 5★ | — |
| Tata Curvv EV | 3 | 5★ / 5★ | — |
| Tata Harrier | 9 | 5★ / 5★ | — |
| Tata Nexon | 28 | 5★ / 5★ | — |
| Tata Nexon EV | 15 | 5★ / 5★ | — |
| Tata Punch | 12 | 5★ / 5★ | — |
| Tata Punch EV | 6 | 5★ / 5★ | ₹4,688/mo fixed |
| Tata Safari | 9 | 5★ / 5★ | — |
| Tata Sierra | 21 | 5★ / 5★ | — |
| Tata Tiago EV | 4 | Not BNCAP tested | ₹2.6/km, min 1200 km/mo |
| Tata Tigor EV | 4 | Not BNCAP tested | — |
| Toyota Urban Cruiser Hyryder | 10 | Not BNCAP tested | — |
| Volkswagen Virtus | 8 | Not BNCAP tested | — |

> **Note on "New Saltos":** there's no India-market car by that name. The closest match is the **Citroën Basalt X**, a coupe-SUV, which is what's in the dataset. If you meant something else, say so and it'll be swapped.

> **Curvv EV update:** Tata now sells the Curvv EV *only* as the three Series X (55 kWh) variants. The old 45 kWh line and the non-X trims have been discontinued — CarDekho flags those SKUs as expired. Prices here include Tata's September 2026 hike.

> **Nexon CAMO:** the full per-trim × engine × transmission price matrix is in, cross-verified across three sources. 'PS' trims get the panoramic sunroof; ADAS is only on the top Fearless+ A PS DCT.

---

## Battery-as-a-Service

Two structures exist in India and they are **not** the same product:

**True per-km** — MG Windsor / Comet / ZS, Citroën eC3X, Hyundai Creta Electric. Billed on `max(your km, minimum km) × rate`. Driving less saves money, down to the minimum floor.

**Fixed twin-EMI** — Mahindra BE 6 / XEV 9e, Tata Punch EV / Tiago EV. A flat monthly battery payment. The advertised "₹3.75/km" is the maker's own back-calculation at ~60 km/day, not a meter. **Driving less saves you nothing.**

The Buying Plan shows, for any BaaS car: true monthly cost both ways, all-in cost per km, the 5-year total, your effective ₹/km after the minimum-km floor, and the break-even km/month above which owning the battery wins.

Rates range from **₹2.26/km** (Citroën eC3X — but with the highest minimum, 2,000 km/month) to **₹4.5/km** (MG ZS EV). Where a maker hasn't published its minimum-km rule, the app says so instead of presenting a guess as fact.

Three things the brochures don't say, all flagged in the app: road tax and insurance are levied on the **full** car value even under BaaS; the battery rental is a service taxed at **18% GST** while the car shell gets the 5% EV rate; and BaaS contracts are typically **not transferable on resale**.

---

## On-road pricing

On-road = ex-showroom + road tax + registration + first-year insurance + typical handling charges.

- **Uttar Pradesh (Lucknow):** 3% / 6% / 8% / 9% road tax by price slab. **EVs are fully exempt** from road tax and registration until October 2027.
- **Karnataka (Bengaluru):** 13% / 14% / 17% / 18% by slab — the highest in India — plus ~11% cess on the tax. Karnataka **ended** its EV exemption on 1 April 2026; EVs now pay 5% / 8% / 10%.

Use the state selector at the top right to flip between them. On an EV the gap is over a lakh.

---

## Editing the data

The app reads `data/*.js` (plain JSON wrapped in a `window.X =` assignment — this is what lets it run from `file://` without a server).

Two ways to edit:

1. **Quick:** edit `data/cars.js` / `data/finance.js` / `data/upcoming.js` directly and reload the page.
2. **Clean:** edit the matching `.json` file, then run `python3 refresh_data.py` to regenerate the `.js` wrappers.

Things worth tuning in `data/finance.json`:
- Fuel and electricity prices for your city (`runningCostAssumptions`)
- Bank interest rates (`lenders`)
- Insurance add-on rates and the own-damage rate (`insurance`)
- Down payment / tenure / EMI-to-income guidance (`buyingPlanRules`)

Value score weights (30% price, 28% safety, 24% features, 18% efficiency) live near the bottom of `js/pricing.js`.

---

## Adding more cars

Add another object to the `cars` array in `data/cars.js` with the same shape. Everything — listing, filters, comparison, buying plan, insurance, value scoring — picks it up automatically. No code changes.

Or just ask Claude: *"add the Hyundai Creta and Kia Seltos to my car_analysis app"* — or *"refresh the Nexon prices"*.

---

## Files

```
car_analysis/
├── index.html            the app
├── css/style.css         styling (light + dark, follows your system theme)
├── js/pricing.js         on-road price, EMI, insurance, running cost, value score
├── js/compare.js         comparison table + recommendation engine
├── js/plans.js           buying plan + insurance plan pages
├── js/app.js             state, listing, filters, tab wiring
├── data/cars.json/.js    car + variant dataset
├── data/finance.json/.js RTO rules, lenders, insurance config
├── data/upcoming.json/.js upcoming launches
├── build_data.py         regenerates cars.json from source tables
└── refresh_data.py       regenerates .js wrappers from .json
```

---

## Honest limitations

- **Feature flags are trim-tier estimates**, not brochure-verified per-SKU lists. Use them to shortlist; verify the exact variant against the official brochure before you buy.
- **Prices move.** These are September 2026 figures from CarDekho, Team-BHP, Autocar India and manufacturer sites. Festive discounts and revisions happen — ask for a refresh.
- **"Other charges" (₹6,000)** is a typical estimate for HSRP, fastag, temporary registration and handling. Dealers vary a lot. Always demand an itemised on-road quote.
- **This is not financial advice.** The EMI, insurance and affordability guidance is general information. Get written quotes from lenders and insurers before committing.
