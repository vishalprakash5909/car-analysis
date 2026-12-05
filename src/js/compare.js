/* =========================================================================
   compare.js — detailed side-by-side comparison + recommendation engine.
   ========================================================================= */

function renderCompare(entries, stateCode) {
  // entries: [{ model, variant }]
  const rows = entries.map(e => {
    const or = onRoadPrice(e.variant, stateCode);
    const vs = valueScore(e.variant, e.model, stateCode, ALL_VARIANTS_NORM);
    const rc = runningCost(e.variant, STATE.kmPerMonth);
    const plan = buildLoanPlan(e.variant, stateCode, {});
    const baas = baasComparison(e.variant, stateCode, { kmPerMonth: STATE.kmPerMonth });
    return { ...e, onRoad: or, score: vs, running: rc, plan, baas };
  });

  let html = "";

  /* ---------------- headline ---------------- */
  html += `<div class="panel"><h2>Comparing ${rows.length} variants — on-road, ${rows[0].onRoad.city}</h2>
    <div class="grid3">` +
    rows.map(r => `
      <div class="stat">
        <div class="k">${esc(r.model.brand)} ${esc(r.model.model)}</div>
        <div class="v">${fmtLakh(r.onRoad.total)}</div>
        <div class="n">${esc(r.variant.name)} · ${esc(r.variant.fuelType)} · ${esc(r.variant.transmission)}</div>
      </div>`).join("") +
    `</div></div>`;

  /* ---------------- recommendation ---------------- */
  html += buildRecommendation(rows, stateCode);

  /* ---------------- full spec table ---------------- */
  html += `<div class="panel"><h2>Full specification comparison</h2>
    <table class="spec"><thead><tr><th>Parameter</th>` +
    rows.map(r => `<th>${esc(r.model.brand)} ${esc(r.model.model)}<br><span class="hint">${esc(r.variant.name)}</span></th>`).join("") +
    `</tr></thead><tbody>`;

  const specRows = [
    ["Segment", r => r.model.segment, null],
    ["Body type", r => r.model.bodyType, null],
    ["Fuel type", r => r.variant.fuelType, null],
    ["Engine", r => r.variant.engine, null],
    ["Power / torque", r => r.variant.power, null],
    ["Transmission", r => r.variant.transmission, null],
    ["Seating", r => r.model.seating + " seats", null],
    ["__SEP__Pricing", null, null],
    ["Ex-showroom", r => fmtINR(r.onRoad.exShowroom), "lowest"],
    ["Road tax", r => fmtINR(r.onRoad.roadTax + r.onRoad.cess), "lowest"],
    ["Registration", r => fmtINR(r.onRoad.registration), "lowest"],
    ["Insurance (1st yr, incl. 3-yr TP)", r => fmtINR(r.onRoad.insurance), "lowest"],
    ["Other charges (est.)", r => fmtINR(r.onRoad.otherCharges), "lowest"],
    ["<strong>On-road price</strong>", r => `<strong>${fmtINR(r.onRoad.total)}</strong>`, "lowest"],
    ["__SEP__Safety", null, null],
    ["Crash test agency", r => r.model.safety.agency, null],
    ["Adult occupant", r => r.model.safety.adultStars ? "★".repeat(r.model.safety.adultStars) + "☆".repeat(5 - r.model.safety.adultStars) + ` (${r.model.safety.adultStars}/5)` : "Not rated", "highest"],
    ["Child occupant", r => r.model.safety.childStars ? "★".repeat(r.model.safety.childStars) + "☆".repeat(5 - r.model.safety.childStars) + ` (${r.model.safety.childStars}/5)` : "Not rated", "highest"],
    ["Airbags", r => r.variant.features.includes("six_airbags") ? "6 airbags" : "2 airbags", "highest"],
    ["ESC", r => r.variant.features.includes("esc") ? "Yes" : "Not in this variant", null],
    ["Safety notes", r => r.model.safety.notes, null],
    ["__SEP__Efficiency & running cost", null, null],
    ["Claimed mileage / range", r => `${r.variant.mileage.value} ${r.variant.mileage.unit === "range" ? "" : r.variant.mileage.unit}`, "highest"],
    ["Fuel/energy cost per km", r => r.running.perKm ? "₹" + r.running.perKm.toFixed(2) : "—", "lowest"],
    [`Monthly fuel cost (${STATE.kmPerMonth} km)`, r => r.running.fuelMonthly ? fmtINR(r.running.fuelMonthly) : "—", "lowest"],
    ["Est. maintenance / year", r => fmtINR(r.running.maintenanceYearly), "lowest"],
    ["<strong>5-year running cost</strong>", r => r.running.fiveYear ? `<strong>${fmtINR(r.running.fiveYear)}</strong>` : "—", "lowest"],
    ["__SEP__Finance (25% down, 5 yr)", null, null],
    ["Down payment", r => fmtINR(r.plan.downPayment), "lowest"],
    ["Loan amount", r => fmtINR(r.plan.principal), "lowest"],
    ["Monthly EMI", r => fmtINR(r.plan.emi), "lowest"],
    ["Total interest paid", r => fmtINR(r.plan.totalInterest), "lowest"],
    ["<strong>Total cost of ownership (5 yr)</strong>", r => `<strong>${fmtINR(r.plan.totalCostOfOwnership + (r.running.fiveYear || 0))}</strong>`, "lowest"],
    ["__SEP__Battery-as-a-Service", null, null],
    ["BaaS offered?", r => r.baas ? "Yes" : (r.variant.fuelType === "Electric" ? "No — full ownership only" : "—"), null],
    ["BaaS on-road price", r => r.baas ? fmtINR(r.baas.baas.onRoad.total) : "—", "lowest"],
    ["Battery payment / month", r => r.baas
      ? fmtINR(r.baas.baas.rental.amount) + (r.baas.baas.rental.structure === "fixed" ? " (fixed)" : "")
      : "—", "lowest"],
    ["Effective battery ₹/km", r => r.baas ? "₹" + r.baas.baas.rental.effectiveRatePerKm.toFixed(2) : "—", "lowest"],
    ["BaaS break-even km/month", r => r.baas && r.baas.breakEvenKm ? Math.round(r.baas.breakEvenKm) + " km" : "—", "highest"],
    ["Cheaper: BaaS or owning?", r => r.baas
      ? (r.baas.cheaper === "baas" ? `BaaS, by ${fmtINR(r.baas.difference)}` : `Owning, by ${fmtINR(r.baas.difference)}`)
      : "—", null],
    ["__SEP__Scores", null, null],
    ["Value score (0-100)", r => `${r.score.total} <span class="valuebar"><i style="width:${r.score.total}%"></i></span>`, "highest"],
    ["Price competitiveness", r => r.score.priceScore, "highest"],
    ["Safety score", r => r.score.safetyScore, "highest"],
    ["Feature richness", r => r.score.featureScore, "highest"],
    ["Efficiency score", r => r.score.efficiencyScore, "highest"],
  ];

  for (const [label, fn, best] of specRows) {
    if (String(label).startsWith("__SEP__")) {
      html += `<tr><th colspan="${rows.length + 1}" style="padding-top:18px;color:var(--accent);font-size:12px;text-transform:uppercase;letter-spacing:.06em">${esc(label.replace("__SEP__", ""))}</th></tr>`;
      continue;
    }
    const raw = rows.map(fn);
    let winIdx = -1;
    if (best) {
      const nums = rows.map(r => numericFor(label, r));
      const valid = nums.filter(n => n !== null);
      if (valid.length === rows.length) {
        const target = best === "lowest" ? Math.min(...nums) : Math.max(...nums);
        if (nums.filter(n => n === target).length === 1) winIdx = nums.indexOf(target);
      }
    }
    html += `<tr><th>${label}</th>` +
      raw.map((v, i) => `<td class="${i === winIdx ? "win" : ""}">${v}</td>`).join("") + `</tr>`;
  }
  html += `</tbody></table>
    <p class="hint" style="margin-top:12px">Green = best of the compared set on that row. Feature rows reflect trim-tier estimates — confirm against the brochure.</p>
  </div>`;

  /* ---------------- feature diff ---------------- */
  html += buildFeatureDiff(rows);

  return html;

  function numericFor(label, r) {
    const map = {
      "Ex-showroom": r.onRoad.exShowroom,
      "Road tax": r.onRoad.roadTax + r.onRoad.cess,
      "Registration": r.onRoad.registration,
      "Insurance (1st yr, incl. 3-yr TP)": r.onRoad.insurance,
      "Other charges (est.)": r.onRoad.otherCharges,
      "<strong>On-road price</strong>": r.onRoad.total,
      "Adult occupant": r.model.safety.adultStars || 0,
      "Child occupant": r.model.safety.childStars || 0,
      "Airbags": r.variant.features.includes("six_airbags") ? 6 : 2,
      "Claimed mileage / range": typeof r.variant.mileage.value === "number" ? r.variant.mileage.value : parseFloat(String(r.variant.mileage.value).replace(/[^\d.]/g, "")) || 0,
      "Fuel/energy cost per km": r.running.perKm,
      "Est. maintenance / year": r.running.maintenanceYearly,
      "<strong>5-year running cost</strong>": r.running.fiveYear,
      "Down payment": r.plan.downPayment,
      "Loan amount": r.plan.principal,
      "Monthly EMI": r.plan.emi,
      "Total interest paid": r.plan.totalInterest,
      "<strong>Total cost of ownership (5 yr)</strong>": r.plan.totalCostOfOwnership + (r.running.fiveYear || 0),
      "BaaS on-road price": r.baas ? r.baas.baas.onRoad.total : null,
      "Battery payment / month": r.baas ? r.baas.baas.rental.amount : null,
      "Effective battery ₹/km": r.baas ? r.baas.baas.rental.effectiveRatePerKm : null,
      "BaaS break-even km/month": r.baas && r.baas.breakEvenKm ? r.baas.breakEvenKm : null,
      "Value score (0-100)": r.score.total,
      "Price competitiveness": r.score.priceScore,
      "Safety score": r.score.safetyScore,
      "Feature richness": r.score.featureScore,
      "Efficiency score": r.score.efficiencyScore,
    };
    if (label.startsWith("Monthly fuel cost")) return r.running.fuelMonthly;
    const v = map[label];
    return v === undefined || v === null || isNaN(v) ? null : v;
  }
}

/* =========================================================================
   THE RECOMMENDATION ENGINE
   ========================================================================= */
function buildRecommendation(rows, stateCode) {
  const sorted = [...rows].sort((a, b) => b.score.total - a.score.total);
  const winner = sorted[0];
  const runnerUp = sorted[1];

  const cheapest = [...rows].sort((a, b) => a.onRoad.total - b.onRoad.total)[0];
  const priciest = [...rows].sort((a, b) => b.onRoad.total - a.onRoad.total)[0];
  const priceGap = priciest.onRoad.total - cheapest.onRoad.total;
  const gapPct = (priceGap / cheapest.onRoad.total) * 100;

  const safest = [...rows].sort((a, b) => (b.model.safety.adultStars || 0) - (a.model.safety.adultStars || 0))[0];
  const cheapestToRun = [...rows].filter(r => r.running.fiveYear)
    .sort((a, b) => a.running.fiveYear - b.running.fiveYear)[0];
  const mostFeatures = [...rows].sort((a, b) => b.variant.features.length - a.variant.features.length)[0];

  let h = `<div class="panel"><h2>Recommendation</h2>`;

  /* --- overall pick --- */
  h += `<div class="verdict good">
    <h3>Overall pick: ${esc(winner.model.brand)} ${esc(winner.model.model)} ${esc(winner.variant.name)}</h3>
    <p>Value score <strong>${winner.score.total}/100</strong>${runnerUp ? `, ahead of the ${esc(runnerUp.model.model)} ${esc(runnerUp.variant.name)} at ${runnerUp.score.total}` : ""}.
    It lands at <strong>${fmtLakh(winner.onRoad.total)}</strong> on-road in ${esc(winner.onRoad.city)},
    with ${winner.model.safety.adultStars ? `a ${winner.model.safety.adultStars}-star ${esc(winner.model.safety.agency)} adult-occupant rating` : "no Bharat NCAP rating yet"},
    ${winner.variant.mileage.value}${winner.variant.mileage.unit === "range" ? " claimed range" : " " + winner.variant.mileage.unit} claimed,
    and an estimated 5-year running cost of ${winner.running.fiveYear ? fmtINR(winner.running.fiveYear) : "—"}.</p>
    <p>${esc(winnerRationale(winner, rows))}</p>
  </div>`;

  /* --- is the price difference worth it? --- */
  if (rows.length > 1 && priceGap > 0) {
    const worthIt = isGapWorthIt(cheapest, priciest, priceGap);
    h += `<div class="verdict ${worthIt.verdict === "yes" ? "good" : worthIt.verdict === "no" ? "warn" : ""}">
      <h3>Is the ${fmtINR(priceGap)} price difference worth it?</h3>
      <p>The ${esc(priciest.model.model)} ${esc(priciest.variant.name)} costs <strong>${fmtINR(priceGap)} more</strong> on-road
      (${gapPct.toFixed(1)}% more) than the ${esc(cheapest.model.model)} ${esc(cheapest.variant.name)}.
      Financed at 25% down over 5 years that gap alone adds roughly <strong>${fmtINR(emiFor(priceGap * 0.75, F().lenders[0].rateFrom, 5))}/month</strong> to your EMI
      and about ${fmtINR(priceGap * 0.75 * 0.23)} in extra interest over the loan.</p>
      <p>${esc(worthIt.reason)}</p>
    </div>`;
  }

  /* --- what each car is for --- */
  h += `<div class="verdict"><h3>Which one serves what purpose</h3><ul class="clean">`;
  for (const r of rows) {
    h += `<li><strong>${esc(r.model.brand)} ${esc(r.model.model)} ${esc(r.variant.name)}</strong> — ${esc(purposeFor(r, rows, { cheapest, safest, cheapestToRun, mostFeatures, priciest }))}</li>`;
  }
  h += `</ul></div>`;

  /* --- value for money within segment --- */
  h += buildSegmentAlternatives(rows, stateCode);

  /* --- deal-breakers / watch-outs --- */
  const warnings = collectWarnings(rows);
  if (warnings.length) {
    h += `<div class="verdict warn"><h3>Watch-outs before you sign</h3><ul class="clean">` +
      warnings.map(w => `<li>${esc(w)}</li>`).join("") + `</ul></div>`;
  }

  h += `</div>`;
  return h;
}

function winnerRationale(w, rows) {
  const bits = [];
  const others = rows.filter(r => r !== w);
  if (w.model.safety.adultStars === 5) bits.push("it carries a full 5-star Bharat NCAP adult rating, which is the one spec you cannot upgrade later");
  const cheapestOnRoad = Math.min(...rows.map(r => r.onRoad.total));
  if (w.onRoad.total === cheapestOnRoad) bits.push("it is also the cheapest of the set on-road, so you are not paying a premium for the win");
  else bits.push(`it is ${fmtINR(w.onRoad.total - cheapestOnRoad)} more than the cheapest here, but earns it back on ${w.score.safetyScore >= 90 ? "safety" : w.score.featureScore >= 80 ? "equipment" : "efficiency"}`);
  const bestRun = Math.min(...rows.filter(r => r.running.fiveYear).map(r => r.running.fiveYear));
  if (w.running.fiveYear === bestRun) bits.push("and it is the cheapest of the three to actually run over five years");
  return "In short: " + bits.join("; ") + ".";
}

function isGapWorthIt(cheap, pricey, gap) {
  const safetyGain = (pricey.model.safety.adultStars || 0) - (cheap.model.safety.adultStars || 0);
  const featureGain = pricey.variant.features.length - cheap.variant.features.length;
  const runningDelta = (cheap.running.fiveYear || 0) - (pricey.running.fiveYear || 0); // positive = pricey is cheaper to run
  const netGap = gap - Math.max(0, runningDelta);

  if (safetyGain > 0 && featureGain > 3) {
    return { verdict: "yes", reason: `Yes — you are buying ${safetyGain} extra crash-test star${safetyGain > 1 ? "s" : ""} AND ${featureGain} additional features. Safety is not retrofittable and neither is a structurally stronger body. This is one of the few times paying up is genuinely defensible.` };
  }
  if (runningDelta > gap * 0.6) {
    return { verdict: "yes", reason: `Yes, on the maths — the pricier car saves about ${fmtINR(runningDelta)} in running costs over five years, which recovers most of the ${fmtINR(gap)} premium. Effective real gap: roughly ${fmtINR(netGap)}. If you keep the car 7+ years it pulls ahead outright.` };
  }
  if (featureGain > 6 && safetyGain === 0) {
    return { verdict: "maybe", reason: `Only if you'll use the kit. You're paying ${fmtINR(gap)} for ${featureGain} extra features and no additional safety. A sunroof and ventilated seats are nice, but ${fmtINR(gap)} is roughly ${Math.round(gap / 60000)} years of fuel. Buy up only if ADAS, ventilated seats or the bigger screen are things you'd genuinely miss daily.` };
  }
  if (safetyGain > 0 && featureGain <= 3) {
    return { verdict: "yes", reason: `Lean yes — the extra ${safetyGain} star${safetyGain > 1 ? "s" : ""} of adult occupant protection is worth ${fmtINR(gap)} on a car you'll keep 7-10 years. Feature gap is small, so you're essentially paying for structure and airbags. That's the right thing to pay for.` };
  }
  return { verdict: "no", reason: `Hard to justify. You're paying ${fmtINR(gap)} more for no additional crash-test stars, ${featureGain <= 0 ? "no more" : "only " + featureGain} extra features, and ${runningDelta > 0 ? "only " + fmtINR(runningDelta) : "no"} of running-cost saving. Take the cheaper one and put the difference toward a longer extended warranty or a bigger down payment.` };
}

function purposeFor(r, rows, sup) {
  const tags = [];
  if (r === sup.cheapest && rows.length > 1) tags.push("the budget-sane choice — lowest cash out the door and the smallest EMI");
  if (r === sup.safest && r.model.safety.adultStars === 5) tags.push("the family car of the group, with the best crash protection");
  if (r === sup.cheapestToRun) tags.push("the cheapest to feed — best pick if you do high mileage");
  if (r === sup.mostFeatures && rows.length > 1) tags.push("the best-equipped, if you want the toys");
  if (r.variant.fuelType === "Electric") tags.push("makes sense only if you can charge at home and mostly drive in the city; running cost is unbeatable, resale is the open question");
  if (r.variant.fuelType === "Diesel") tags.push("worth it only above roughly 1,200-1,500 km/month — below that the price and maintenance premium never pays back");
  if (r.variant.fuelType === "CNG") tags.push("lowest running cost among fuel cars, at the price of boot space and some performance");
  if (String(r.variant.transmission).match(/DCT|DSG|DCA|CVT|IVT|AT|AMT|AGS|Automatic/i)) tags.push("automatic, so worth the premium if you drive in heavy city traffic daily");
  if (!tags.length) tags.push("a balanced middle option — no single standout, no glaring weakness");
  return tags.join("; ") + ".";
}

function buildSegmentAlternatives(rows, stateCode) {
  // Look across the whole dataset for a better-value variant in the same price band.
  const suggestions = [];
  for (const r of rows) {
    const band = r.onRoad.total;
    let best = null;
    for (const model of window.CARS_DATA.cars) {
      for (const v of model.variants) {
        if (v.id === r.variant.id) continue;
        const or = onRoadPrice(v, stateCode);
        if (or.total > band * 1.04) continue;          // must not cost meaningfully more
        if (or.total < band * 0.80) continue;          // and must be in the same league
        const sc = valueScore(v, model, stateCode, ALL_VARIANTS_NORM);
        if (sc.total > r.score.total + 4 && (!best || sc.total > best.score.total)) {
          best = { model, variant: v, onRoad: or, score: sc };
        }
      }
    }
    if (best) {
      suggestions.push(`Instead of the <strong>${esc(r.model.model)} ${esc(r.variant.name)}</strong> (${fmtLakh(r.onRoad.total)}, score ${r.score.total}),
        look at the <strong>${esc(best.model.brand)} ${esc(best.model.model)} ${esc(best.variant.name)}</strong> at ${fmtLakh(best.onRoad.total)} — score ${best.score.total},
        ${best.model.safety.adultStars ? best.model.safety.adultStars + "-star safety" : "unrated safety"},
        ${best.variant.mileage.value}${best.variant.mileage.unit === "range" ? " range" : " " + best.variant.mileage.unit}.
        ${best.onRoad.total < r.onRoad.total ? `It's ${fmtINR(r.onRoad.total - best.onRoad.total)} cheaper too.` : "Effectively the same money."}`);
    }
  }
  if (!suggestions.length) {
    return `<div class="verdict good"><h3>Better value elsewhere in the list?</h3>
      <p>No — nothing else currently in your dataset beats these on value at the same price. The variants you've picked are the right ones to be looking at in this band.</p></div>`;
  }
  return `<div class="verdict"><h3>Better value elsewhere in the list</h3><ul class="clean">` +
    suggestions.map(s => `<li>${s}</li>`).join("") + `</ul>
    <p class="hint">Based on the value score (30% price, 28% safety, 24% features, 18% efficiency). Adjust the weights in <code>js/pricing.js</code> if your priorities differ.</p></div>`;
}

function collectWarnings(rows) {
  const w = [];
  for (const r of rows) {
    if (!r.model.safety.adultStars) {
      w.push(`${r.model.brand} ${r.model.model}: no Bharat NCAP rating yet. If safety is a priority, that's a real unknown — don't assume it's safe because it feels solid.`);
    }
    if (r.model.safety.adultStars && r.model.safety.adultStars < 5) {
      w.push(`${r.model.brand} ${r.model.model} scores ${r.model.safety.adultStars}/5 for adult protection — one star behind the best in this set.`);
    }
    if (r.variant.fuelType === "Electric" && r.onRoad.stateName === "Karnataka") {
      w.push(`Karnataka ended its EV road tax exemption on 1 April 2026 — this EV now pays ${fmtINR(r.onRoad.roadTax + r.onRoad.cess)} in lifetime tax. The same car registered in UP pays ₹0 if the exemption applies to it (runs to Oct 2027; some reports say UP-made EVs only: confirm with the RTO). That's a ${fmtINR(r.onRoad.roadTax + r.onRoad.cess)} swing purely on where you register it.`);
    }
    if (r.variant.fuelType === "Diesel" && STATE.kmPerMonth < 1200) {
      w.push(`${r.model.model} ${r.variant.name} is a diesel, but you've set ${STATE.kmPerMonth} km/month. Below ~1,200 km/month the diesel price premium and higher servicing cost typically never pay back. Also note the 10-year diesel age cap in NCR.`);
    }
    if (!r.variant.features.includes("six_airbags")) {
      w.push(`${r.model.model} ${r.variant.name} is estimated to have 2 airbags, not 6. Check the brochure — this is the single most common reason to step up one trim level.`);
    }
    if (r.plan.emi > 0 && r.variant.exShowroomPrice > 1800000) {
      w.push(`${r.model.model} ${r.variant.name} is above ₹18L ex-showroom, which pushes it into the higher road-tax slab in both states. Dropping one trim can save more than the feature gap is worth.`);
    }
  }
  return [...new Set(w)];
}

/* =========================================================================
   FEATURE DIFF
   ========================================================================= */
function buildFeatureDiff(rows) {
  const labels = window.CARS_DATA.featureLabels;
  const all = new Set();
  rows.forEach(r => r.variant.features.forEach(f => all.add(f)));
  const list = [...all].sort((a, b) => (labels[a] || a).localeCompare(labels[b] || b));

  const shared = list.filter(f => rows.every(r => r.variant.features.includes(f)));
  const differing = list.filter(f => !shared.includes(f));

  let h = `<div class="panel"><h2>Feature differences</h2>`;
  if (!differing.length) {
    h += `<p>These variants have an identical estimated feature set. The decision comes down to price, safety and running cost.</p>`;
  } else {
    h += `<table class="spec"><thead><tr><th>Feature</th>` +
      rows.map(r => `<th>${esc(r.model.model)}<br><span class="hint">${esc(r.variant.name)}</span></th>`).join("") +
      `</tr></thead><tbody>`;
    // "2 Airbags" is not a feature you want — never mark it as the winning cell.
    const negativeFeatures = ["dual_airbags", "manual_ac", "fabric_seats", "power_windows_front"];
    for (const f of differing) {
      const good = !negativeFeatures.includes(f);
      h += `<tr><th>${esc(labels[f] || f)}</th>` +
        rows.map(r => r.variant.features.includes(f)
          ? `<td class="${good ? "win" : ""}">✓ Yes</td>` : `<td class="lose">— No</td>`).join("") + `</tr>`;
    }
    h += `</tbody></table>`;
  }
  h += `<p class="hint" style="margin-top:12px"><strong>${shared.length}</strong> features are common to all of them: ${shared.map(f => esc(labels[f] || f)).join(", ") || "none"}.</p></div>`;
  return h;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
