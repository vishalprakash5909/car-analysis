/* =========================================================================
   pricing.js — on-road price, EMI, insurance and running-cost maths.
   All money values are plain rupees (integers) unless noted.
   ========================================================================= */

const F = () => window.FINANCE_DATA;

/* ---------- formatting helpers ---------- */
function fmtINR(n) {
  if (n === null || n === undefined || isNaN(n)) return "—";
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
function fmtLakh(n) {
  if (n === null || n === undefined || isNaN(n)) return "—";
  return "₹" + (n / 100000).toFixed(2) + " L";
}
function slabRate(slabs, price) {
  for (const s of slabs) {
    if (s.upTo === null || price <= s.upTo) return s.rate;
  }
  return slabs[slabs.length - 1].rate;
}
function engineCC(variant) {
  const e = (variant.engine || "").toLowerCase();
  if (variant.fuelType === "Electric") return 0;
  const ccMatch = e.match(/(\d{3,4})\s*cc/);
  if (ccMatch) return parseInt(ccMatch[1], 10);
  const lMatch = e.match(/(\d\.\d)\s*l/);
  if (lMatch) return Math.round(parseFloat(lMatch[1]) * 1000);
  return 1200;
}

/* =========================================================================
   ON-ROAD PRICE
   on-road = ex-showroom + road tax (+ cess) + registration + insurance + other
   ========================================================================= */
function onRoadPrice(variant, stateCode, useBaas) {
  const rules = F().rtoRules[stateCode];
  const fullEx = variant.exShowroomPrice;
  // Under BaaS you pay a reduced ex-showroom price (battery excluded), BUT the
  // documented MG treatment is that road tax, insurance and TCS are still levied
  // on the FULL vehicle value. We compute it that way (conservative) and say so.
  const onBaas = !!(useBaas && variant.baas && variant.baas.available);
  const ex = onBaas ? variant.baas.exShowroomWithoutBattery : fullEx;
  const taxBase = fullEx;
  const isEV = variant.fuelType === "Electric";

  let roadTax;
  if (isEV) {
    if (rules.evRoadTaxSlabs) roadTax = taxBase * slabRate(rules.evRoadTaxSlabs, taxBase);
    else roadTax = taxBase * (rules.evRoadTaxRate ?? 0);
  } else {
    roadTax = taxBase * slabRate(rules.roadTaxSlabs, taxBase);
  }
  const cess = rules.cessOnRoadTax ? roadTax * rules.cessOnRoadTax : 0;

  const regFee = isEV && rules.evRoadTaxRate === 0 ? 0 : rules.registrationFee;
  const ins = insuranceFirstYear(variant);
  const other = rules.otherCharges;

  const total = ex + roadTax + cess + regFee + ins.total + other;
  return {
    exShowroom: ex,
    fullExShowroom: fullEx,
    onBaas: onBaas,
    roadTax: roadTax,
    cess: cess,
    registration: regFee,
    insurance: ins.total,
    insuranceBreakup: ins,
    otherCharges: other,
    total: total,
    stateName: rules.stateName,
    city: rules.city,
    isEV: isEV,
    evNote: isEV ? rules.evNote : null,
  };
}

/* =========================================================================
   BaaS — BATTERY AS A SERVICE
   Two structures exist in India and they behave completely differently:
     1. TRUE PER-KM (MG, Citroen, Hyundai): billed on max(actual km, minimum km).
        Driving less saves money, down to the minimum floor.
     2. FIXED TWIN-EMI (Mahindra, Tata): a flat monthly battery EMI. The
        advertised "Rs X/km" is the manufacturer's own back-calculation at an
        assumed daily distance. Driving less saves you NOTHING.
   ========================================================================= */
function baasMonthlyRental(variant, kmPerMonth) {
  const b = variant.baas;
  if (!b || !b.available) return null;
  const km = kmPerMonth || 1000;

  if (b.fixedMonthlyEmi) {
    return {
      structure: "fixed",
      amount: b.fixedMonthlyEmi,
      billedKm: null,
      minKmPerMonth: b.minKmPerMonth,
      effectiveRatePerKm: b.fixedMonthlyEmi / km,
      payingForUnusedKm: 0,
      minKmPublished: b.minKmPublished,
    };
  }
  const minKm = b.minKmPerMonth || 0;
  const billedKm = Math.max(km, minKm);
  const amount = billedKm * b.ratePerKm;
  return {
    structure: "perKm",
    amount,
    billedKm,
    minKmPerMonth: minKm,
    ratePerKm: b.ratePerKm,
    effectiveRatePerKm: amount / km,
    payingForUnusedKm: Math.max(0, minKm - km),
    unusedKmCost: Math.max(0, minKm - km) * b.ratePerKm,
    minKmPublished: b.minKmPublished,
  };
}

/**
 * Full BaaS vs full-ownership comparison for one variant.
 * This is the "proper ownership rate" calculation: it puts the lower EMI of the
 * BaaS car and its monthly battery rental on the same footing as owning outright.
 */
function baasComparison(variant, stateCode, opts) {
  const b = variant.baas;
  if (!b || !b.available) return null;
  const rules = F().buyingPlanRules;
  const o = Object.assign({
    downPaymentPercent: rules.recommendedDownPaymentPercent,
    tenureYears: rules.recommendedTenureYears,
    ratePct: F().lenders[0].rateFrom,
    kmPerMonth: 1000,
  }, opts || {});

  const own = onRoadPrice(variant, stateCode, false);
  const baasOr = onRoadPrice(variant, stateCode, true);
  const rc = runningCost(variant, o.kmPerMonth);

  const ownDown = own.total * (o.downPaymentPercent / 100);
  const ownPrincipal = own.total - ownDown;
  const ownEmi = emiFor(ownPrincipal, o.ratePct, o.tenureYears);

  const baasDown = baasOr.total * (o.downPaymentPercent / 100);
  const baasPrincipal = baasOr.total - baasDown;
  const baasEmi = emiFor(baasPrincipal, o.ratePct, o.tenureYears);

  const rental = baasMonthlyRental(variant, o.kmPerMonth);
  const emiSaving = ownEmi - baasEmi;

  const months = o.tenureYears * 12;
  const downSaving = ownDown - baasDown;

  // Break-even km/month. BaaS is cheaper while:
  //   rental*n  <  downSaving + emiSaving*n
  // so the monthly rental budget is emiSaving plus the amortised down-payment saving.
  // (Ignoring the down payment here would contradict the 5-year total below.)
  let breakEvenKm = null;
  if (rental.structure === "perKm") {
    const monthlyBudget = emiSaving + downSaving / months;
    breakEvenKm = monthlyBudget / b.ratePerKm;
  }

  const energyMonthly = rc.fuelMonthly || 0;
  const maintMonthly = rc.maintenanceYearly / 12;

  const ownMonthlyTrue = ownEmi + energyMonthly + maintMonthly;
  const baasMonthlyTrue = baasEmi + rental.amount + energyMonthly + maintMonthly;

  const ownTotal = ownDown + ownEmi * months + (energyMonthly + maintMonthly) * months;
  const baasTotal = baasDown + baasEmi * months + rental.amount * months
                    + (energyMonthly + maintMonthly) * months;

  return {
    own: { onRoad: own, down: ownDown, principal: ownPrincipal, emi: ownEmi,
           monthlyTrue: ownMonthlyTrue, total: ownTotal },
    baas: { onRoad: baasOr, down: baasDown, principal: baasPrincipal, emi: baasEmi,
            rental, monthlyTrue: baasMonthlyTrue, total: baasTotal, terms: b },
    emiSaving, downSaving, breakEvenKm, kmPerMonth: o.kmPerMonth, tenureYears: o.tenureYears,
    energyMonthly, maintMonthly,
    cheaper: baasTotal < ownTotal ? "baas" : "own",
    difference: Math.abs(baasTotal - ownTotal),
    upfrontSaving: own.total - baasOr.total,
    costPerKmOwn: ownMonthlyTrue / o.kmPerMonth,
    costPerKmBaas: baasMonthlyTrue / o.kmPerMonth,
  };
}

/* =========================================================================
   INSURANCE
   ========================================================================= */
function insuranceFirstYear(variant, addOnIds) {
  const ins = F().insurance;
  const idv = variant.exShowroomPrice * ins.idvAsPercentOfExShowroom;
  const od = idv * ins.ownDamageRateOfIDV;

  const cc = engineCC(variant);
  let tp = ins.thirdPartyByEngineCC[ins.thirdPartyByEngineCC.length - 1].premium;
  for (const s of ins.thirdPartyByEngineCC) {
    if (s.upToCC === null || cc <= s.upToCC) { tp = s.premium; break; }
  }
  // New cars must buy 3 years of third-party cover upfront.
  const tpTotal = tp * ins.newCarBundleYears.thirdParty;

  const chosen = addOnIds || ["zero_dep", "rsa", "consumables"];
  let addOnTotal = 0;
  const addOnDetail = [];
  for (const a of ins.addOns) {
    if (chosen.includes(a.id)) {
      const cost = idv * a.rateOfIDV;
      addOnTotal += cost;
      addOnDetail.push({ ...a, cost });
    }
  }

  const preGst = od + tpTotal + addOnTotal;
  const gst = preGst * ins.gstRate;
  return {
    idv, ownDamage: od, thirdPartyPerYear: tp, thirdParty: tpTotal,
    addOnTotal, addOnDetail, gst, total: preGst + gst, engineCC: cc,
  };
}

/* =========================================================================
   EMI
   ========================================================================= */
function emiFor(principal, annualRatePct, years) {
  const r = annualRatePct / 12 / 100;
  const n = years * 12;
  if (r === 0) return principal / n;
  return principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
}

function buildLoanPlan(variant, stateCode, opts) {
  const rules = F().buyingPlanRules;
  const or = onRoadPrice(variant, stateCode);
  const o = Object.assign({
    downPaymentPercent: rules.recommendedDownPaymentPercent,
    tenureYears: rules.recommendedTenureYears,
    ratePct: F().lenders[0].rateFrom,
    monthlyIncome: null,
  }, opts || {});

  const down = or.total * (o.downPaymentPercent / 100);
  const principal = or.total - down;
  const emi = emiFor(principal, o.ratePct, o.tenureYears);
  const totalPaid = emi * o.tenureYears * 12;
  const totalInterest = totalPaid - principal;
  const processingFee = principal * (rules.processingFeePercent / 100);

  // Compare tenures so the cost of stretching the loan is visible.
  const tenureTable = [3, 4, 5, 6, 7].map(y => {
    const e = emiFor(principal, o.ratePct, y);
    return { years: y, emi: e, totalInterest: e * y * 12 - principal, totalPaid: e * y * 12 };
  });

  // Compare lenders at the chosen tenure.
  const lenderTable = F().lenders.map(l => {
    const e = emiFor(principal, l.rateFrom, o.tenureYears);
    return {
      name: l.name, rate: l.rateFrom, emi: e,
      totalInterest: e * o.tenureYears * 12 - principal,
      maxTenureYears: l.maxTenureYears, maxLTV: l.maxLTV, notes: l.notes,
    };
  }).sort((a, b) => a.totalInterest - b.totalInterest);

  const affordability = o.monthlyIncome
    ? { emiPct: (emi / o.monthlyIncome) * 100, limitPct: rules.emiToIncomeMaxPercent }
    : null;

  return {
    onRoad: or, downPayment: down, downPaymentPercent: o.downPaymentPercent,
    principal, ratePct: o.ratePct, tenureYears: o.tenureYears, emi,
    totalPaid, totalInterest, processingFee, tenureTable, lenderTable, affordability,
    totalCostOfOwnership: or.total + totalInterest + processingFee,
  };
}

/* =========================================================================
   RUNNING COST
   ========================================================================= */
function runningCost(variant, kmPerMonth) {
  const rc = F().buyingPlanRules.runningCostAssumptions;
  const maint = F().buyingPlanRules.maintenanceEstimatePerYear;
  const km = kmPerMonth || 1000;
  const m = variant.mileage || {};
  let perKm = null, basis = "";

  if (variant.fuelType === "Electric") {
    perKm = (rc.evConsumptionKwhPer100km / 100) * rc.electricityPerUnit;
    basis = `${rc.evConsumptionKwhPer100km} kWh/100km @ ₹${rc.electricityPerUnit}/unit (home charging)`;
  } else if (m.unit === "km/kg") {
    perKm = rc.cngPricePerKg / m.value;
    basis = `${m.value} km/kg @ ₹${rc.cngPricePerKg}/kg`;
  } else if (m.unit === "kmpl" && typeof m.value === "number") {
    const price = variant.fuelType === "Diesel" ? rc.dieselPricePerLitre : rc.petrolPricePerLitre;
    perKm = price / m.value;
    basis = `${m.value} kmpl @ ₹${price}/L`;
  }

  const fuelMonthly = perKm ? perKm * km : null;
  const maintYear = maint[variant.fuelType] ?? maint["Petrol"];
  return {
    perKm, basis, kmPerMonth: km,
    fuelMonthly, fuelYearly: fuelMonthly ? fuelMonthly * 12 : null,
    maintenanceYearly: maintYear,
    totalYearly: fuelMonthly ? fuelMonthly * 12 + maintYear : null,
    fiveYear: fuelMonthly ? (fuelMonthly * 12 + maintYear) * 5 : null,
  };
}

/* =========================================================================
   VALUE SCORE — used for sorting and for the comparison recommendation.
   0-100. Rewards safety, mileage, features and low price relative to peers.
   ========================================================================= */
function valueScore(variant, model, stateCode, allVariantsForNorm) {
  const or = onRoadPrice(variant, stateCode);
  const price = or.total;

  // Price: cheaper is better, normalised across the whole dataset.
  const prices = allVariantsForNorm.map(v => v.__onRoad);
  const pMin = Math.min(...prices), pMax = Math.max(...prices);
  const priceScore = pMax === pMin ? 50 : (1 - (price - pMin) / (pMax - pMin)) * 100;

  // Safety: Bharat NCAP adult stars out of 5. Untested is penalised, not zeroed.
  const stars = model.safety?.adultStars;
  const safetyScore = stars ? (stars / 5) * 100 : 45;

  // Features: fraction of the richest feature set in the dataset.
  const maxFeat = Math.max(...allVariantsForNorm.map(v => v.features.length));
  const featureScore = (variant.features.length / maxFeat) * 100;

  // Efficiency: normalised within fuel type so EVs don't distort petrol cars.
  const effScore = efficiencyScore(variant);

  const total = priceScore * 0.30 + safetyScore * 0.28 + featureScore * 0.24 + effScore * 0.18;
  return {
    total: Math.round(total),
    priceScore: Math.round(priceScore),
    safetyScore: Math.round(safetyScore),
    featureScore: Math.round(featureScore),
    efficiencyScore: Math.round(effScore),
  };
}

function efficiencyScore(variant) {
  const m = variant.mileage || {};
  if (variant.fuelType === "Electric") return 95; // cheapest per km by a wide margin
  if (m.unit === "km/kg") return Math.min(100, (m.value / 30) * 100);
  if (m.unit === "kmpl" && typeof m.value === "number") {
    return Math.min(100, (m.value / 25) * 100);
  }
  return 50;
}
