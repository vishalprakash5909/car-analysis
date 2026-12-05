/* =========================================================================
   plans.js — Buying Plan (down payment / EMI / tenure / lender) and
   Insurance Buying Plan.
   ========================================================================= */

function renderBuyingPlan(model, variant, stateCode, opts) {
  const rules = F().buyingPlanRules;
  const o = Object.assign({
    downPaymentPercent: rules.recommendedDownPaymentPercent,
    tenureYears: rules.recommendedTenureYears,
    ratePct: F().lenders[0].rateFrom,
    monthlyIncome: STATE.monthlyIncome || null,
  }, opts || {});

  const plan = buildLoanPlan(variant, stateCode, o);
  const or = plan.onRoad;
  const rc = runningCost(variant, STATE.kmPerMonth);

  let h = "";

  /* ---------- header + controls ---------- */
  h += `<div class="panel">
    <h2>Buying plan — ${esc(model.brand)} ${esc(model.model)} ${esc(variant.name)}</h2>
    <p class="hint">${esc(variant.fuelType)} · ${esc(variant.engine)} · ${esc(variant.transmission)} · registering in ${esc(or.city)}, ${esc(or.stateName)}</p>
    <div class="controls">
      <div class="ctrl"><label>Down payment %</label>
        <input type="number" id="planDown" min="0" max="90" step="1" value="${o.downPaymentPercent}"></div>
      <div class="ctrl"><label>Tenure (years)</label>
        <select id="planTenure">${[1,2,3,4,5,6,7,8].map(y => `<option value="${y}" ${y === o.tenureYears ? "selected" : ""}>${y} year${y > 1 ? "s" : ""}</option>`).join("")}</select></div>
      <div class="ctrl"><label>Interest rate % p.a.</label>
        <input type="number" id="planRate" min="5" max="20" step="0.05" value="${o.ratePct}"></div>
      <div class="ctrl"><label>Monthly take-home (optional)</label>
        <input type="number" id="planIncome" step="5000" placeholder="e.g. 90000" value="${o.monthlyIncome || ""}"></div>
      <div class="ctrl"><label>Driving (km/month)</label>
        <input type="number" id="planKm" step="100" value="${STATE.kmPerMonth}"></div>
    </div>
  </div>`;

  /* ---------- headline numbers ---------- */
  h += `<div class="panel"><h2>Your numbers</h2><div class="grid3">
    <div class="stat"><div class="k">On-road price</div><div class="v">${fmtLakh(or.total)}</div><div class="n">${fmtINR(or.total)} in ${esc(or.city)}</div></div>
    <div class="stat"><div class="k">Down payment (${o.downPaymentPercent}%)</div><div class="v">${fmtLakh(plan.downPayment)}</div><div class="n">Cash you need on day one</div></div>
    <div class="stat"><div class="k">Monthly EMI</div><div class="v">${fmtINR(plan.emi)}</div><div class="n">${o.tenureYears} yrs @ ${o.ratePct}% on ${fmtLakh(plan.principal)}</div></div>
    <div class="stat"><div class="k">Total interest</div><div class="v">${fmtINR(plan.totalInterest)}</div><div class="n">The real cost of borrowing</div></div>
    <div class="stat"><div class="k">Processing fee (est.)</div><div class="v">${fmtINR(plan.processingFee)}</div><div class="n">Negotiable — ask for a waiver</div></div>
    <div class="stat"><div class="k">All-in over ${o.tenureYears} yrs</div><div class="v">${fmtLakh(plan.totalCostOfOwnership + (rc.totalYearly ? rc.totalYearly * o.tenureYears : 0))}</div><div class="n">Car + interest + fuel + servicing</div></div>
  </div></div>`;

  /* ---------- verdicts ---------- */
  h += `<div class="panel"><h2>What I'd actually advise</h2>`;

  // Down payment
  const dpVerdict = o.downPaymentPercent >= 25 ? "good" : o.downPaymentPercent >= 20 ? "" : "warn";
  h += `<div class="verdict ${dpVerdict}"><h3>Down payment: ${o.downPaymentPercent}% = ${fmtINR(plan.downPayment)}</h3>
    <p>${esc(rules.downPaymentNote)}</p>
    <p>${o.downPaymentPercent < 20
      ? `At ${o.downPaymentPercent}% you'll be underwater — owing more than the car is worth — for most of the first three years. If the car is written off in an accident, insurance pays IDV and you still owe the bank the difference. Push to at least 20%.`
      : o.downPaymentPercent >= 25
        ? `You're in the right zone. Going beyond ~35% has diminishing returns — cash in hand is worth something too, and car loan rates (${o.ratePct}%) are cheaper than most other borrowing you'd do.`
        : `20% is the floor, and you're on it. If you can find another ${fmtINR(or.total * 0.05)}, moving to 25% saves you about ${fmtINR(emiFor(or.total * 0.05, o.ratePct, o.tenureYears) * o.tenureYears * 12 - or.total * 0.05)} in interest.`}</p>
  </div>`;

  // Tenure
  const tenureVerdict = o.tenureYears <= 5 ? "good" : "warn";
  h += `<div class="verdict ${tenureVerdict}"><h3>Tenure: ${o.tenureYears} years</h3>
    <p>${esc(rules.tenureNote)}</p>
    <table class="spec" style="margin-top:10px"><thead><tr><th>Tenure</th><th>Monthly EMI</th><th>Total interest</th><th>vs 5-year</th></tr></thead><tbody>` +
    plan.tenureTable.map(t => {
      const base = plan.tenureTable.find(x => x.years === 5);
      const diff = t.totalInterest - base.totalInterest;
      return `<tr><th>${t.years} years${t.years === o.tenureYears ? " (yours)" : ""}</th>
        <td>${fmtINR(t.emi)}</td><td>${fmtINR(t.totalInterest)}</td>
        <td class="${diff > 0 ? "lose" : diff < 0 ? "win" : ""}">${diff === 0 ? "—" : (diff > 0 ? "+" : "") + fmtINR(diff)}</td></tr>`;
    }).join("") + `</tbody></table>
    <p class="hint" style="margin-top:8px">Stretching from 5 to 7 years drops your EMI by ${fmtINR(plan.tenureTable.find(t=>t.years===5).emi - plan.tenureTable.find(t=>t.years===7).emi)}/month but costs you ${fmtINR(plan.tenureTable.find(t=>t.years===7).totalInterest - plan.tenureTable.find(t=>t.years===5).totalInterest)} extra in interest. That's the trade.</p>
  </div>`;

  // Affordability
  if (plan.affordability) {
    const a = plan.affordability;
    const ok = a.emiPct <= a.limitPct;
    h += `<div class="verdict ${ok ? "good" : "warn"}"><h3>Affordability: EMI is ${a.emiPct.toFixed(1)}% of your take-home</h3>
      <p>${esc(rules.emiToIncomeNote)}</p>
      <p>${ok
        ? `You're comfortably inside the ${a.limitPct}% guideline. Add fuel (${fmtINR(rc.fuelMonthly || 0)}/mo) and you're at about ${(((plan.emi + (rc.fuelMonthly || 0) + rc.maintenanceYearly / 12) / STATE.monthlyIncome) * 100).toFixed(1)}% of income on this car all-in — that's healthy.`
        : `That's above the ${a.limitPct}% guideline. Options: increase the down payment, drop one trim level, or pick a cheaper variant. Stretching the tenure to fix this is the wrong lever — it hides the problem and costs you more.`}</p>
    </div>`;
  } else {
    h += `<div class="verdict"><h3>Affordability check</h3>
      <p>Enter your monthly take-home above and I'll check this EMI against the ${rules.emiToIncomeMaxPercent}% rule. As a quick benchmark: to carry this ${fmtINR(plan.emi)} EMI comfortably you'd want a take-home of about <strong>${fmtINR(plan.emi / (rules.emiToIncomeMaxPercent / 100))}/month</strong> or more.</p>
      <p class="hint">${esc(rules.twentyFourTenRule)}</p>
    </div>`;
  }

  h += `</div>`;

  /* ---------- lender table ---------- */
  h += `<div class="panel"><h2>Where to take the loan from</h2>
    <p class="hint">Same loan of ${fmtLakh(plan.principal)} over ${o.tenureYears} years, ranked by total interest paid. Rates are 'starting from' for a CIBIL 750+ borrower.</p>
    <table class="spec"><thead><tr><th>Lender</th><th>Rate</th><th>EMI</th><th>Total interest</th><th>Max tenure</th><th>Notes</th></tr></thead><tbody>` +
    plan.lenderTable.map((l, i) => `<tr>
      <th>${i === 0 ? "🏆 " : ""}${esc(l.name)}</th>
      <td>${l.rate}%</td>
      <td class="${i === 0 ? "win" : ""}">${fmtINR(l.emi)}</td>
      <td class="${i === 0 ? "win" : ""}">${fmtINR(l.totalInterest)}</td>
      <td>${l.maxTenureYears} yrs</td>
      <td class="hint" style="font-variant-numeric:normal">${esc(l.notes)}</td>
    </tr>`).join("") + `</tbody></table>
    <div class="verdict good" style="margin-top:14px"><h3>How to actually get the best rate</h3>
    <ul class="clean">
      <li>Get a sanctioned offer from your own bank <em>before</em> walking into the showroom. Dealer finance desks earn commission — they are not neutral.</li>
      <li>Then ask the dealer to beat it. They often can, because manufacturers subsidise rates during festive periods.</li>
      <li>The difference between ${plan.lenderTable[0].rate}% and ${plan.lenderTable[plan.lenderTable.length-1].rate}% on this loan is <strong>${fmtINR(plan.lenderTable[plan.lenderTable.length-1].totalInterest - plan.lenderTable[0].totalInterest)}</strong>. That is worth two phone calls.</li>
      <li>Ask specifically about: processing fee waiver, prepayment/foreclosure charges (PSU banks usually have none on floating rate), and whether the rate is fixed or floating.</li>
      <li>Never let the loan be bundled with an insurance policy you didn't choose — that's where dealer margin hides.</li>
    </ul></div>
  </div>`;

  /* ---------- BaaS ---------- */
  h += renderBaasSection(model, variant, stateCode, o);

  /* ---------- running cost ---------- */
  h += `<div class="panel"><h2>Running cost — the number people forget</h2>
    <div class="grid3">
      <div class="stat"><div class="k">Cost per km</div><div class="v">${rc.perKm ? "₹" + rc.perKm.toFixed(2) : "—"}</div><div class="n">${esc(rc.basis)}</div></div>
      <div class="stat"><div class="k">Fuel / month</div><div class="v">${rc.fuelMonthly ? fmtINR(rc.fuelMonthly) : "—"}</div><div class="n">at ${STATE.kmPerMonth} km/month</div></div>
      <div class="stat"><div class="k">Servicing / year</div><div class="v">${fmtINR(rc.maintenanceYearly)}</div><div class="n">Estimate, outside warranty claims</div></div>
    </div>
    <p style="margin-top:14px">True monthly cost of this car — EMI + fuel + amortised servicing — is about
    <strong>${fmtINR(plan.emi + (rc.fuelMonthly || 0) + rc.maintenanceYearly / 12)}</strong>.
    That is the number to budget against, not the EMI alone.</p>
  </div>`;

  return h;
}

/* =========================================================================
   INSURANCE BUYING PLAN
   ========================================================================= */
function renderInsurancePlan(model, variant, stateCode, chosenAddOns) {
  const ins = F().insurance;
  const chosen = chosenAddOns || ["zero_dep", "rsa", "consumables", "engine_protect"];
  const calc = insuranceFirstYear(variant, chosen);
  const minimal = insuranceFirstYear(variant, []);
  const everything = insuranceFirstYear(variant, ins.addOns.map(a => a.id));

  let h = "";

  h += `<div class="panel">
    <h2>Insurance plan — ${esc(model.brand)} ${esc(model.model)} ${esc(variant.name)}</h2>
    <p class="hint">${esc(variant.engine)} · estimated ${calc.engineCC || "—"}cc · IDV set at ${ins.idvAsPercentOfExShowroom * 100}% of ex-showroom</p>
    <div class="grid3">
      <div class="stat"><div class="k">IDV (insured value)</div><div class="v">${fmtLakh(calc.idv)}</div><div class="n">What you'd be paid on total loss</div></div>
      <div class="stat"><div class="k">Your 1st-year premium</div><div class="v">${fmtINR(calc.total)}</div><div class="n">With ${chosen.length} add-on${chosen.length === 1 ? "" : "s"}, incl. 18% GST</div></div>
      <div class="stat"><div class="k">Bare minimum</div><div class="v">${fmtINR(minimal.total)}</div><div class="n">No add-ons — not recommended on a new car</div></div>
    </div>
  </div>`;

  /* ---------- breakup ---------- */
  h += `<div class="panel"><h2>Where the premium goes</h2>
    <table class="spec"><tbody>
      <tr><th>Own damage (${(ins.ownDamageRateOfIDV * 100).toFixed(1)}% of IDV)</th><td>${fmtINR(calc.ownDamage)}</td><td class="hint" style="font-variant-numeric:normal">Covers your car. This is the part insurers discount — shop it.</td></tr>
      <tr><th>Third party (3 yrs, mandatory)</th><td>${fmtINR(calc.thirdParty)}</td><td class="hint" style="font-variant-numeric:normal">${fmtINR(calc.thirdPartyPerYear)}/yr × 3. Fixed by IRDAI — identical at every insurer. ${esc(ins.thirdPartyNote)}</td></tr>
      <tr><th>Add-ons selected</th><td>${fmtINR(calc.addOnTotal)}</td><td class="hint" style="font-variant-numeric:normal">${calc.addOnDetail.map(a => esc(a.label)).join(", ") || "None"}</td></tr>
      <tr><th>GST @ 18%</th><td>${fmtINR(calc.gst)}</td><td class="hint" style="font-variant-numeric:normal">Non-negotiable.</td></tr>
      <tr><th><strong>Total year 1</strong></th><td><strong>${fmtINR(calc.total)}</strong></td><td></td></tr>
    </tbody></table>
  </div>`;

  /* ---------- add-on advisor ---------- */
  h += `<div class="panel"><h2>Which add-ons to actually buy</h2>
    <p class="hint">Tick to recost. My default selection is marked — these are the ones that earn their money on a new car.</p>
    <table class="spec"><thead><tr><th style="width:40px"></th><th>Add-on</th><th>Cost</th><th>When</th><th>Why it matters</th></tr></thead><tbody>` +
    ins.addOns.map(a => {
      const cost = calc.idv * a.rateOfIDV;
      const on = chosen.includes(a.id);
      return `<tr>
        <th><input type="checkbox" class="insAddOn" data-id="${a.id}" ${on ? "checked" : ""}></th>
        <th style="width:auto">${esc(a.label)}</th>
        <td>${fmtINR(cost)}</td>
        <td class="hint" style="font-variant-numeric:normal;width:170px">${esc(a.recommendedYears)}</td>
        <td class="hint" style="font-variant-numeric:normal">${esc(a.why)}</td>
      </tr>`;
    }).join("") + `</tbody></table>
    <p class="hint" style="margin-top:10px">Everything ticked would cost ${fmtINR(everything.total)}. Nothing ticked, ${fmtINR(minimal.total)}. The gap between "sensible" and "everything" is ${fmtINR(everything.total - calc.total)} — mostly add-ons with narrow use cases.</p>
  </div>`;

  /* ---------- strategy ---------- */
  const isEV = variant.fuelType === "Electric";
  h += `<div class="panel"><h2>Insurance buying strategy</h2>

  <div class="verdict good"><h3>Year 1: do not buy the dealer's policy without comparing</h3>
    <p>The dealer's insurance desk is a commission channel. Their quote is typically 15-30% above what you'd pay going direct or through an aggregator for the <em>same</em> cover. Get quotes from at least three insurers on the identical IDV and add-on set, then either buy direct or show the dealer the quote and ask them to match.</p>
    <p>One caveat worth paying for: if you finance through the dealer, some lenders insist on their bundled policy for year 1. Read that clause before you sign — and if it's there, negotiate the loan rate down to compensate.</p>
  </div>

  <div class="verdict"><h3>Set your IDV deliberately, not by default</h3>
    <p>IDV is what you get paid if the car is stolen or written off. Insurers often quote a low IDV to show you a cheaper premium. On a ${fmtLakh(variant.exShowroomPrice)} car, accepting an IDV of ${fmtLakh(calc.idv * 0.85)} instead of ${fmtLakh(calc.idv)} saves you maybe ${fmtINR(calc.idv * 0.15 * ins.ownDamageRateOfIDV)} in premium and costs you ${fmtINR(calc.idv * 0.15)} if the worst happens. Always take the highest IDV offered in year 1.</p>
  </div>

  <div class="verdict ${isEV ? "warn" : ""}"><h3>${isEV ? "EV-specific: check the battery clause" : "Zero depreciation is the one add-on to never skip in years 1-5"}</h3>
    <p>${isEV
      ? `On an EV the battery is 40-50% of the car's value. Confirm in writing that the policy covers battery damage from water ingress and from charging faults, and that a battery replacement is not depreciated. Not every insurer treats this the same way — this single clause matters more than every other add-on combined on an EV.`
      : `Without it, the insurer depreciates plastic and fibre parts by up to 50% at claim time — so a ₹40,000 bumper-and-fender repair can leave you paying ₹15,000-20,000 out of pocket. At ${fmtINR(calc.idv * 0.0055)}/yr on this car, one claim pays for five years of the add-on.`}</p>
  </div>

  <div class="verdict"><h3>The 5-year picture</h3>
    <p>Your third-party cover is prepaid for 3 years, so years 2 and 3 are own-damage-only renewals (roughly ${fmtINR((calc.ownDamage + calc.addOnTotal) * 1.18 * 0.9)} and ${fmtINR((calc.ownDamage + calc.addOnTotal) * 1.18 * 0.82)} as IDV depreciates). From year 4 the third-party premium comes back annually.</p>
    <p>Rough 5-year insurance budget for this car: <strong>${fmtINR(calc.total + (calc.ownDamage + calc.addOnTotal) * 1.18 * (0.9 + 0.82) + (calc.ownDamage + calc.addOnTotal + calc.thirdPartyPerYear) * 1.18 * (0.74 + 0.67))}</strong>. Build that into the ownership cost — it's roughly ${fmtINR((calc.total + (calc.ownDamage + calc.addOnTotal) * 1.18 * 1.72) / 60)}/month.</p>
    <p class="hint">Claim discipline matters: don't claim for scratches under ~₹15,000. Each claim wipes your No Claim Bonus, which reaches 50% off own-damage premium by year 5 — often worth more than the small claim itself.</p>
  </div>
  </div>`;

  return h;
}

/* =========================================================================
   BaaS SECTION — "should I rent the battery or own it?"
   ========================================================================= */
function renderBaasSection(model, variant, stateCode, o) {
  const cmp = baasComparison(variant, stateCode, {
    downPaymentPercent: o.downPaymentPercent, tenureYears: o.tenureYears,
    ratePct: o.ratePct, kmPerMonth: STATE.kmPerMonth,
  });
  if (!cmp) {
    if (variant.fuelType === "Electric") {
      return `<div class="panel"><h2>Battery-as-a-Service</h2>
        <p class="hint">${esc(model.brand)} does not offer BaaS on the ${esc(model.model)} as of the latest data refresh (Dec 2026) — this car is full-ownership only.
        If a lower upfront price matters to you, the BaaS filter in <strong>Browse &amp; Filter</strong> shows the ${countBaasModels()} models that do offer it.</p></div>`;
    }
    return "";
  }

  const b = cmp.baas.terms;
  const r = cmp.baas.rental;
  const fixed = r.structure === "fixed";
  const km = cmp.kmPerMonth;

  let h = `<div class="panel"><h2>Battery-as-a-Service — rent the battery, or own it?</h2>
    <p class="hint">Comparing at <strong>${km} km/month</strong>, ${o.downPaymentPercent}% down, ${o.tenureYears}-year loan @ ${o.ratePct}%. Change km/month in the controls above.</p>

    <div class="grid2">
      <div class="stat"><div class="k">Full ownership — true monthly cost</div>
        <div class="v">${fmtINR(cmp.own.monthlyTrue)}</div>
        <div class="n">EMI ${fmtINR(cmp.own.emi)} + energy + servicing · on-road ${fmtLakh(cmp.own.onRoad.total)}</div></div>
      <div class="stat"><div class="k">BaaS — true monthly cost</div>
        <div class="v">${fmtINR(cmp.baas.monthlyTrue)}</div>
        <div class="n">EMI ${fmtINR(cmp.baas.emi)} + battery ${fmtINR(r.amount)} + energy + servicing · on-road ${fmtLakh(cmp.baas.onRoad.total)}</div></div>
    </div>

    <table class="spec" style="margin-top:16px">
      <thead><tr><th>&nbsp;</th><th>Own the battery</th><th>BaaS (rent the battery)</th></tr></thead>
      <tbody>
        <tr><th>Ex-showroom</th><td>${fmtINR(cmp.own.onRoad.exShowroom)}</td>
            <td class="win">${fmtINR(cmp.baas.onRoad.exShowroom)}</td></tr>
        <tr><th>On-road price</th><td>${fmtINR(cmp.own.onRoad.total)}</td>
            <td class="win">${fmtINR(cmp.baas.onRoad.total)}</td></tr>
        <tr><th>Down payment (${o.downPaymentPercent}%)</th><td>${fmtINR(cmp.own.down)}</td>
            <td class="win">${fmtINR(cmp.baas.down)}</td></tr>
        <tr><th>Monthly EMI</th><td>${fmtINR(cmp.own.emi)}</td>
            <td class="win">${fmtINR(cmp.baas.emi)}</td></tr>
        <tr><th>Monthly battery payment</th><td class="lose">— none, you own it</td>
            <td>${fmtINR(r.amount)}${fixed ? " (fixed)" : ` (${r.billedKm} km × ₹${b.ratePerKm})`}</td></tr>
        <tr><th>Energy + servicing / month</th><td>${fmtINR(cmp.energyMonthly + cmp.maintMonthly)}</td>
            <td>${fmtINR(cmp.energyMonthly + cmp.maintMonthly)}</td></tr>
        <tr><th><strong>True monthly cost</strong></th>
            <td class="${cmp.own.monthlyTrue <= cmp.baas.monthlyTrue ? "win" : ""}"><strong>${fmtINR(cmp.own.monthlyTrue)}</strong></td>
            <td class="${cmp.baas.monthlyTrue < cmp.own.monthlyTrue ? "win" : ""}"><strong>${fmtINR(cmp.baas.monthlyTrue)}</strong></td></tr>
        <tr><th>Cost per km (all-in)</th>
            <td class="${cmp.costPerKmOwn <= cmp.costPerKmBaas ? "win" : ""}">₹${cmp.costPerKmOwn.toFixed(2)}</td>
            <td class="${cmp.costPerKmBaas < cmp.costPerKmOwn ? "win" : ""}">₹${cmp.costPerKmBaas.toFixed(2)}</td></tr>
        <tr><th><strong>Total over ${o.tenureYears} years</strong></th>
            <td class="${cmp.cheaper === "own" ? "win" : ""}"><strong>${fmtINR(cmp.own.total)}</strong></td>
            <td class="${cmp.cheaper === "baas" ? "win" : ""}"><strong>${fmtINR(cmp.baas.total)}</strong></td></tr>
        <tr><th>After the loan ends</th><td>Car is yours. Zero monthly cost beyond fuel/servicing.</td>
            <td>Battery payments continue for the subscription term.</td></tr>
      </tbody>
    </table>`;

  /* ---- the verdict ---- */
  const winner = cmp.cheaper === "baas" ? "BaaS" : "Full ownership";
  h += `<div class="verdict ${cmp.cheaper === "own" ? "" : "good"}" style="margin-top:16px">
    <h3>At ${km} km/month: ${esc(winner)} wins by ${fmtINR(cmp.difference)} over ${o.tenureYears} years</h3>
    <p>BaaS puts <strong>${fmtINR(cmp.upfrontSaving)} less</strong> on the table upfront and cuts your down payment by ${fmtINR(cmp.own.down - cmp.baas.down)} and your EMI by ${fmtINR(cmp.emiSaving)}/month. The question is whether the battery payment of ${fmtINR(r.amount)}/month costs you more than that saves.</p>
    <p>${cmp.cheaper === "baas"
      ? `At your mileage it does not — you come out ${fmtINR(cmp.difference)} ahead over ${o.tenureYears} years, and you never carry the risk of the battery degrading, since it is not your asset.`
      : `At your mileage it does — the battery payment exceeds the EMI saving, so you pay ${fmtINR(cmp.difference)} more over ${o.tenureYears} years for the privilege of a smaller upfront cheque. BaaS here is a cash-flow tool, not a savings one.`}</p>
  </div>`;

  /* ---- structure warning: fixed vs per-km ---- */
  if (fixed) {
    h += `<div class="verdict warn"><h3>Read this before you believe the "₹${b.ratePerKm}/km" headline</h3>
      <p>${esc(model.brand)}'s scheme is <strong>not a per-km meter</strong>. It is a twin-EMI structure: a <strong>fixed ${fmtINR(r.amount)}/month</strong> battery payment regardless of how far you drive. The "₹${b.ratePerKm}/km" figure is ${esc(model.brand)}'s own back-calculation assuming about ${b.minKmPerMonth} km/month.</p>
      <p>So at your ${km} km/month, your <em>real</em> battery cost is <strong>₹${r.effectiveRatePerKm.toFixed(2)}/km</strong>, not ₹${b.ratePerKm}. ${km < (b.minKmPerMonth || 0)
        ? `Because you drive less than their assumption, you are paying <strong>${((r.effectiveRatePerKm / b.ratePerKm - 1) * 100).toFixed(0)}% more per km</strong> than the advertised rate. Driving less saves you nothing here.`
        : `You drive more than their assumption, so you are actually beating the advertised rate — this structure rewards high mileage.`}</p>
    </div>`;
  } else {
    const minKm = r.minKmPerMonth;
    h += `<div class="verdict ${r.payingForUnusedKm > 0 ? "warn" : ""}">
      <h3>The minimum-km rule: ${minKm ? minKm + " km/month" : "none"}${b.minKmPublished ? "" : " (NOT officially published — assumption)"}</h3>
      ${r.payingForUnusedKm > 0
        ? `<p>You drive ${km} km/month but the plan bills a minimum of ${minKm} km. You are paying for <strong>${r.payingForUnusedKm} km you never drive — ${fmtINR(r.unusedKmCost)} every month, ${fmtINR(r.unusedKmCost * 12)} a year</strong>.</p>
           <p>That pushes your effective battery rate from the advertised ₹${b.ratePerKm}/km up to <strong>₹${r.effectiveRatePerKm.toFixed(2)}/km</strong> — ${((r.effectiveRatePerKm / b.ratePerKm - 1) * 100).toFixed(0)}% worse than the number on the brochure. This is the single most commonly missed cost in BaaS.</p>`
        : `<p>You drive ${km} km/month, comfortably above the ${minKm} km minimum, so you are billed on actual usage at the full advertised ₹${b.ratePerKm}/km with nothing wasted. Good fit.</p>`}
      ${!b.minKmPublished ? `<p class="hint"><strong>Verify this one.</strong> ${esc(model.brand)} has not published the minimum-km rule for this car — the ${minKm} km figure above is an assumption based on comparable schemes. Ask the dealer for it in writing; at ₹${b.ratePerKm}/km a wrong assumption here is worth ${fmtINR(500 * b.ratePerKm)}+/month.</p>` : ""}
    </div>`;

    if (cmp.breakEvenKm) {
      h += `<div class="verdict"><h3>Your break-even is ${Math.round(cmp.breakEvenKm)} km/month</h3>
        <p>Below <strong>${Math.round(cmp.breakEvenKm)} km/month</strong>, the battery rental costs less than the EMI you save by not buying the battery — BaaS wins. Above it, ownership wins and the gap widens with every extra kilometre.</p>
        <p>${km < cmp.breakEvenKm
          ? `You are at ${km} km/month, which is ${Math.round(cmp.breakEvenKm - km)} km below break-even. BaaS is the right call at your usage — but if your driving grows past ${Math.round(cmp.breakEvenKm)} km/month, it flips.`
          : `You are at ${km} km/month, which is ${Math.round(km - cmp.breakEvenKm)} km <em>above</em> break-even. Own the battery.`}</p>
        ${minKm ? `<p class="hint">Note the floor: below ${minKm} km/month your bill stops falling, so the "cheaper if you drive less" logic stops working there.</p>` : ""}
      </div>`;
    }
  }

  /* ---- terms and the resale catch ---- */
  h += `<div class="verdict warn"><h3>The terms nobody puts on the poster</h3>
    <ul class="clean">
      <li><strong>Tax and insurance are computed on the FULL car value</strong>, not the discounted BaaS price — that is the documented treatment (explicitly stated for MG). So your on-road saving is exactly the ex-showroom gap of ${fmtINR(cmp.upfrontSaving)} and not a rupee more: you get no road-tax or insurance relief for the battery you don't own. Practice varies by dealer and insurer — if yours levies on the reduced value instead, you'd save roughly <strong>${fmtINR(cmp.upfrontSaving * 0.2)} more</strong>. Worth one question at the desk.</li>
      <li><strong>GST asymmetry.</strong> The car shell is taxed at 5% as an EV, but the battery rental is a service taxed at 18%. You are paying a higher tax rate on the rented portion for the life of the subscription.</li>
      <li><strong>Resale is the real catch.</strong> BaaS contracts are typically NOT transferable. A used-car buyer must sign a fresh agreement with the financier, or you must clear the outstanding battery dues before selling. That is friction a normal EV does not have, and it shows up in what you can get for the car.</li>
      <li><strong>Subscription term:</strong> ${b.tenureYears} years indicated. Confirm the lock-in and the early-exit cost before signing — exiting usually means paying off the battery balance.</li>
      ${b.financiers ? `<li><strong>Financiers:</strong> ${esc(b.financiers)}. Terms differ between them — shop the BaaS plan the same way you'd shop the loan.</li>` : ""}
    </ul>
    <p class="hint" style="margin-top:8px">${esc(b.notes)}</p>
  </div>`;

  h += `</div>`;
  return h;
}

function countBaasModels() {
  return CARS_DATA.cars.filter(c => c.baasSummary).length;
}
