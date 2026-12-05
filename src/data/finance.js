/* AUTO-GENERATED from data/finance.json by refresh_data.py — edit the .json, not this file. */
window.FINANCE_DATA = {
  "generatedDate": "2026-12-04",
  "note": "Rates refreshed Dec 2026 where a source was found (marked); others are Sep 2026 and not re-verified. Bank rates are 'starting from' for a CIBIL 750+ borrower. Repo rate 5.25% (last confirmed Feb 2026). Always get 2-3 written quotes.",
  "rtoRules": {
    "UP": {
      "stateName": "Uttar Pradesh",
      "city": "Lucknow",
      "roadTaxSlabs": [
        {
          "upTo": 600000,
          "rate": 0.03
        },
        {
          "upTo": 1000000,
          "rate": 0.06
        },
        {
          "upTo": 2000000,
          "rate": 0.08
        },
        {
          "upTo": null,
          "rate": 0.09
        }
      ],
      "evRoadTaxRate": 0.0,
      "evNote": "UP grants 100% exemption on road tax and registration for pure EVs bought 14 Oct 2025 - 13 Oct 2027 per most sources, BUT some reports say it applies only to EVs made in UP. The condition is unconfirmed: get the RTO estimate before relying on Rs 0 road tax.",
      "registrationFee": 3000,
      "otherCharges": 6000,
      "otherChargesNote": "Approximate: smart card, HSRP number plate, fastag, temporary registration and handling. Dealers vary; ask for an itemised quote.",
      "source": "Go Digit UP road tax guide"
    },
    "KA": {
      "stateName": "Karnataka",
      "city": "Bengaluru",
      "roadTaxSlabs": [
        {
          "upTo": 500000,
          "rate": 0.13
        },
        {
          "upTo": 1000000,
          "rate": 0.14
        },
        {
          "upTo": 2000000,
          "rate": 0.17
        },
        {
          "upTo": null,
          "rate": 0.18
        }
      ],
      "evRoadTaxSlabs": [
        {
          "upTo": 1000000,
          "rate": 0.05
        },
        {
          "upTo": 2500000,
          "rate": 0.08
        },
        {
          "upTo": null,
          "rate": 0.1
        }
      ],
      "evNote": "Karnataka ENDED its 100% EV road tax exemption effective 1 April 2026. EVs now pay 5%/8%/10% lifetime tax by price slab \u2014 this is a major cost difference vs UP if you are buying an EV.",
      "registrationFee": 1500,
      "otherCharges": 6000,
      "otherChargesNote": "Approximate: HSRP, fastag, temporary registration, handling. Karnataka also levies a small cess on road tax at some RTOs.",
      "cessOnRoadTax": 0.11,
      "cessNote": "Karnataka adds an infrastructure + urban transport cess of roughly 11% ON THE ROAD TAX AMOUNT (not on car price). Included in the estimate.",
      "source": "Go Digit Bangalore road tax guide, Karnataka Motor Vehicles Taxation Act"
    }
  },
  "insurance": {
    "ownDamageRateOfIDV": 0.032,
    "ownDamageRateNote": "Own-damage premium typically runs 2.5%-3.5% of IDV for a new car. 3.2% used as the mid estimate.",
    "idvAsPercentOfExShowroom": 0.95,
    "idvNote": "For a brand new car, IDV is typically set at 95% of ex-showroom price.",
    "thirdPartyByEngineCC": [
      {
        "upToCC": 1000,
        "premium": 2094
      },
      {
        "upToCC": 1500,
        "premium": 3416
      },
      {
        "upToCC": null,
        "premium": 7897
      }
    ],
    "thirdPartyNote": "Third-party premium is fixed by IRDAI and is identical across every insurer \u2014 never let anyone tell you they can discount it. TP rates (Rs 2,094 / 3,416 / 7,897) were re-confirmed on 2026 insurer pages but not against the IRDAI notification. From 15 Dec 2026 IRDAI requires a four-layer policy (third-party, occupant legal liability, personal accident, own damage); the premium impact has not been published, so quotes after that date may differ.",
    "gstRate": 0.18,
    "newCarBundleYears": {
      "ownDamage": 1,
      "thirdParty": 3,
      "note": "New cars in India must buy a 3-year third-party policy upfront (bundled). Own-damage cover is annual and renewable."
    },
    "addOns": [
      {
        "id": "zero_dep",
        "label": "Zero Depreciation (Nil Dep)",
        "rateOfIDV": 0.0055,
        "recommendedYears": "Years 1-5",
        "why": "Insurer pays full part replacement cost with no depreciation deduction. On a new car this is the single most valuable add-on \u2014 a bumper + fender claim without it can cost you 30-50% out of pocket."
      },
      {
        "id": "engine_protect",
        "label": "Engine Protection Cover",
        "rateOfIDV": 0.0015,
        "recommendedYears": "Strongly recommended in UP/flood-prone or waterlogging areas",
        "why": "Standard comprehensive policies EXCLUDE engine damage from water ingress and hydrostatic lock. If you drive through waterlogged roads in monsoon, this is essential \u2014 an engine rebuild is Rs 1-2 lakh."
      },
      {
        "id": "rsa",
        "label": "24x7 Roadside Assistance",
        "rateOfIDV": 0.0006,
        "recommendedYears": "All years",
        "why": "Cheap. Covers towing, flat tyre, jump start, fuel delivery, lockout. Often bundled free in year 1."
      },
      {
        "id": "consumables",
        "label": "Consumables Cover",
        "rateOfIDV": 0.0008,
        "recommendedYears": "Years 1-5",
        "why": "Covers engine oil, coolant, nuts, bolts, lubricants during a claim \u2014 these are excluded by default and add up to Rs 5,000-15,000 on a real claim."
      },
      {
        "id": "return_to_invoice",
        "label": "Return to Invoice (RTI)",
        "rateOfIDV": 0.001,
        "recommendedYears": "Years 1-3 only",
        "why": "On total loss or theft, pays the full invoice value (incl. road tax + registration) instead of just IDV. Worth it in the first 3 years when the depreciation gap is widest \u2014 after that, skip it."
      },
      {
        "id": "key_replacement",
        "label": "Key & Lock Replacement",
        "rateOfIDV": 0.0003,
        "recommendedYears": "Optional",
        "why": "Smart keys cost Rs 8,000-20,000 to replace. Cheap add-on, decent value on cars with keyless entry."
      },
      {
        "id": "tyre_protect",
        "label": "Tyre Protection",
        "rateOfIDV": 0.0006,
        "recommendedYears": "Optional \u2014 worth it on low-profile tyres",
        "why": "Covers tyre cuts/bulges from potholes, which comprehensive policies exclude. More relevant on 17\"+ alloys with low-profile rubber."
      },
      {
        "id": "ncb_protect",
        "label": "NCB Protection",
        "rateOfIDV": 0.0004,
        "recommendedYears": "Year 2 onwards",
        "why": "Lets you make one claim without losing your accumulated No Claim Bonus discount (which reaches 50% by year 5). Only useful once you've built up NCB."
      }
    ]
  },
  "lenders": [
    {
      "name": "Canara Bank",
      "rateFrom": 7.45,
      "maxTenureYears": 7,
      "maxLTV": 90,
      "notes": "Lowest advertised new-car rate in India per BankBazaar (7.45%, as of Jun 2026, not re-verified in Dec). Fee waivers seen in 2025 have likely expired."
    },
    {
      "name": "HDFC Bank",
      "rateFrom": 8.15,
      "maxTenureYears": 7,
      "maxLTV": 100,
      "notes": "Among the lowest advertised new-car rates. Strong dealer tie-ups, fast disbursal. Best if you already bank with them. [Dec 2026: BankBazaar lists 8.15% onward]"
    },
    {
      "name": "Bank of Baroda",
      "rateFrom": 7.6,
      "maxTenureYears": 7,
      "maxLTV": 90,
      "notes": "Lowest floating rate available (7.60% floating / 8.50% fixed). PSU processing is slower but the rate saving over 5-7 years is real money. [Rate is a Sep 2026 figure, not re-verified in Dec]"
    },
    {
      "name": "Punjab National Bank",
      "rateFrom": 7.6,
      "maxTenureYears": 7,
      "maxLTV": 90,
      "notes": "Matches BoB on floating rate (7.60% floating / 8.60% fixed). Good option if you have a salary account with them. [Rate is a Sep 2026 figure, not re-verified in Dec]"
    },
    {
      "name": "ICICI Bank",
      "rateFrom": 8.4,
      "maxTenureYears": 7,
      "maxLTV": 100,
      "notes": "Competitive, quick digital approval, often pre-approved offers for existing customers. [Dec 2026: BankBazaar lists 8.40% onward]"
    },
    {
      "name": "State Bank of India",
      "rateFrom": 8.55,
      "maxTenureYears": 8,
      "maxLTV": 90,
      "notes": "Longest tenure (up to 8 years) and no prepayment penalty. Rate is higher but terms are the most borrower-friendly. [Dec 2026: SBI site (updated 15 Oct 2026) lists 8.55%-9.50% fixed; green EV loan from 8.45%]"
    },
    {
      "name": "Axis Bank",
      "rateFrom": 8.95,
      "maxTenureYears": 7,
      "maxLTV": 100,
      "notes": "Aggressive on dealer-tied offers; check for festive schemes. [Rate is a Sep 2026 figure, not re-verified in Dec]"
    },
    {
      "name": "Kotak Mahindra Bank",
      "rateFrom": 9.0,
      "maxTenureYears": 7,
      "maxLTV": 100,
      "notes": "Higher rate \u2014 use as a negotiating benchmark rather than a first choice. [Rate is a Sep 2026 figure, not re-verified in Dec]"
    }
  ],
  "buyingPlanRules": {
    "recommendedDownPaymentPercent": 25,
    "minimumDownPaymentPercent": 20,
    "downPaymentNote": "Put down at least 20% of on-road price. 25-30% is the sweet spot: it keeps you from going underwater (owing more than the car is worth) in years 1-3 when depreciation is steepest, and materially cuts total interest.",
    "recommendedTenureYears": 5,
    "maxSensibleTenureYears": 5,
    "tenureNote": "5 years or less. A 7-year loan lowers the monthly EMI but you pay far more total interest and stay underwater for most of the loan. If you can only afford the car on a 7-year tenure, that is a signal the car is above your budget.",
    "emiToIncomeMaxPercent": 15,
    "emiToIncomeNote": "Keep the car EMI under 15% of your monthly take-home. Total of ALL EMIs (home + car + personal) should stay under 40-45%.",
    "twentyFourTenRule": "The classic sanity check: 20% down, 4 years max tenure, all vehicle costs (EMI + fuel + insurance + maintenance) under 10% of monthly income.",
    "processingFeePercent": 0.5,
    "processingFeeNote": "Processing fee is typically 0.25%-1% of loan amount (often capped). It is negotiable \u2014 ask for it to be waived, especially during festive season.",
    "runningCostAssumptions": {
      "petrolPricePerLitre": 103,
      "dieselPricePerLitre": 96,
      "cngPricePerKg": 90,
      "electricityPerUnit": 9,
      "evConsumptionKwhPer100km": 14,
      "note": "Approximate city averages from early Sep 2026 reports (petrol: Delhi 102.1, Lucknow ~102, Bengaluru 111.7; diesel: Delhi 95.2, Bengaluru 99.6; CNG Delhi 83, Lucknow 95.8, Bengaluru 90-95). Not available for Dec 2026; check your local rate. Edit in data/finance.json."
    },
    "maintenanceEstimatePerYear": {
      "Petrol": 9000,
      "Turbo-Petrol": 11000,
      "Diesel": 14000,
      "CNG": 11000,
      "Electric": 5000,
      "note": "Rough annual service cost estimates outside warranty claims. Diesel and turbo engines cost more to maintain; EVs are cheapest (no oil changes, fewer moving parts)."
    }
  }
};
