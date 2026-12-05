/* =========================================================================
   app.js — state, listing, filters, tab wiring.
   ========================================================================= */

const STATE = {
  stateCode: "UP",
  budgetMax: 4000000,
  quickQ: "",
  brandQ: "",
  modelQ: "",
  brands: new Set(),
  models: new Set(),
  fuels: new Set(),
  transmissions: new Set(),
  minStars: null,
  mustHave: new Set(),
  sort: "price-asc",
  compare: [],            // [{modelId, variantId}]
  planTarget: null,       // {modelId, variantId}
  insTarget: null,
  insAddOns: ["zero_dep", "rsa", "consumables", "engine_protect"],
  kmPerMonth: 1000,
  monthlyIncome: null,
  upcomingFilter: "relevant",
};

let ALL_VARIANTS_NORM = [];   // used by valueScore for normalisation

/* ---------- bootstrap ---------- */
function init() {
  recomputeNorm();
  buildFilterUI();
  wireTabs();
  wireControls();
  renderList();
  renderUpcoming();
  renderAbout();
}

function recomputeNorm() {
  ALL_VARIANTS_NORM = [];
  for (const model of CARS_DATA.cars) {
    for (const v of model.variants) {
      v.__onRoad = onRoadPrice(v, STATE.stateCode).total;
      v.__model = model;
      ALL_VARIANTS_NORM.push(v);
    }
  }
}

/* ---------- filter UI ---------- */
function buildFilterUI() {
  const fuels = new Set(), trans = new Set();
  ALL_VARIANTS_NORM.forEach(v => {
    fuels.add(v.fuelType);
    trans.add(normTrans(v.transmission));
  });

  renderBrandModelFilters();
  document.getElementById("fuelFilters").innerHTML =
    [...fuels].sort().map(f => `<span class="chip" data-kind="fuel" data-val="${esc(f)}">${esc(f)}</span>`).join("");
  document.getElementById("transFilters").innerHTML =
    [...trans].sort().map(t => `<span class="chip" data-kind="trans" data-val="${esc(t)}">${esc(t)}</span>`).join("");
  document.getElementById("safetyFilters").innerHTML =
    [5, 4].map(s => `<span class="chip" data-kind="safety" data-val="${s}">${s}★ and up</span>`).join("") +
    `<span class="chip" data-kind="safety" data-val="rated">Rated only</span>`;

  // Feature checkboxes, ordered by how many variants have them (rarest last).
  const counts = {};
  ALL_VARIANTS_NORM.forEach(v => v.features.forEach(f => counts[f] = (counts[f] || 0) + 1));
  const labels = CARS_DATA.featureLabels;
  const feats = Object.keys(counts).sort((a, b) =>
    (labels[a] || a).localeCompare(labels[b] || b));

  document.getElementById("featureFilters").innerHTML = feats.map(f => `
    <label><input type="checkbox" class="featChk" value="${esc(f)}">
      <span>${esc(labels[f] || f)}</span><span class="cnt">${counts[f]}</span></label>`).join("");
}

function normTrans(t) {
  if (/or\s*7-DCA|MT or/i.test(t)) return "MT / DCA (unconfirmed)";
  if (/Single-Speed/i.test(t)) return "Single-speed (EV)";
  if (/e-CVT/i.test(t)) return "e-CVT";
  if (/iVT/i.test(t)) return "iVT";
  if (/CVT/i.test(t)) return "CVT";
  if (/DSG/i.test(t)) return "DSG";
  if (/DCA/i.test(t)) return "DCA";
  if (/DCT|Dual/i.test(t)) return "DCT";
  if (/AMT|AGS/i.test(t)) return "AMT";
  if (/iMT/i.test(t)) return "iMT (clutchless manual)";
  if (/AT\b|Automatic/i.test(t)) return "Torque-converter AT";
  return "Manual";
}

/* ---------- wiring ---------- */
function wireTabs() {
  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tabpanel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
      if (btn.dataset.tab === "compare") renderCompareTab();
      if (btn.dataset.tab === "plan") renderPlanTab();
      if (btn.dataset.tab === "insurance") renderInsuranceTab();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function wireControls() {
  document.getElementById("stateSelect").addEventListener("change", e => {
    STATE.stateCode = e.target.value;
    document.querySelectorAll(".stateLabel").forEach(el => el.textContent = e.target.value === "UP" ? "UP" : "KA");
    recomputeNorm();
    renderList(); renderCompareTab(); renderPlanTab(); renderInsuranceTab();
  });

  const budget = document.getElementById("budgetMax");
  budget.addEventListener("input", e => {
    STATE.budgetMax = parseFloat(e.target.value) * 100000;
    document.getElementById("budgetOut").textContent = parseFloat(e.target.value).toFixed(1);
    renderList();
  });

  document.querySelector(".filters").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    chip.classList.toggle("on");
    const { kind, val } = chip.dataset;
    if (kind === "fuel") toggleSet(STATE.fuels, val);
    if (kind === "trans") toggleSet(STATE.transmissions, val);
    if (kind === "safety") {
      document.querySelectorAll('[data-kind="safety"]').forEach(c => { if (c !== chip) c.classList.remove("on"); });
      STATE.minStars = chip.classList.contains("on") ? val : null;
    }
    renderList();
  });

  document.getElementById("quickSearch").addEventListener("input", e => {
    STATE.quickQ = e.target.value.trim().toLowerCase(); renderList();
  });
  document.getElementById("showResults").addEventListener("click", () => document.getElementById("filterClose").click());
  document.getElementById("brandSearch").addEventListener("input", e => {
    STATE.brandQ = e.target.value.trim().toLowerCase(); renderBrandModelFilters(); renderList();
  });
  document.getElementById("modelSearch").addEventListener("input", e => {
    STATE.modelQ = e.target.value.trim().toLowerCase(); renderBrandModelFilters(); renderList();
  });
  document.getElementById("brandList").addEventListener("change", e => {
    if (!e.target.matches("input[type=checkbox]")) return;
    toggleSet(STATE.brands, e.target.value, e.target.checked);
    if (STATE.brands.size) for (const id of [...STATE.models]) {
      const m = CARS_DATA.cars.find(c => c.id === id);
      if (!m || !STATE.brands.has(m.brand)) STATE.models.delete(id);
    }
    renderBrandModelFilters(); renderList();
  });
  document.getElementById("modelList").addEventListener("change", e => {
    if (!e.target.matches("input[type=checkbox]")) return;
    toggleSet(STATE.models, e.target.value, e.target.checked);
    renderBrandModelFilters(); renderList();
  });

  document.getElementById("featureFilters").addEventListener("change", e => {
    if (!e.target.classList.contains("featChk")) return;
    toggleSet(STATE.mustHave, e.target.value, e.target.checked);
    renderList();
  });

  document.getElementById("sortSelect").addEventListener("change", e => {
    STATE.sort = e.target.value; renderList();
  });

  document.getElementById("clearFilters").addEventListener("click", () => {
    STATE.fuels.clear(); STATE.transmissions.clear(); STATE.mustHave.clear();
    STATE.brands.clear(); STATE.models.clear();
    document.getElementById("brandSearch").value = ""; document.getElementById("modelSearch").value = "";
    STATE.brandQ = ""; STATE.modelQ = ""; STATE.quickQ = ""; document.getElementById("quickSearch").value = "";
    renderBrandModelFilters();
    STATE.minStars = null; STATE.budgetMax = 4000000;
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("on"));
    document.querySelectorAll(".featChk").forEach(c => c.checked = false);
    budget.value = 40; document.getElementById("budgetOut").textContent = "40.0";
    renderList();
  });

  document.getElementById("upcomingFilter").addEventListener("change", e => {
    STATE.upcomingFilter = e.target.value; renderUpcoming();
  });

  // Delegated actions from the car list.
  document.getElementById("carList").addEventListener("click", e => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const { act, model, variant } = btn.dataset;
    if (act === "compare") toggleCompare(model, variant);
    if (act === "plan") { STATE.planTarget = { modelId: model, variantId: variant }; gotoTab("plan"); }
    if (act === "ins") { STATE.insTarget = { modelId: model, variantId: variant }; gotoTab("insurance"); }
  });
}

function toggleSet(set, val, force) {
  const want = force === undefined ? !set.has(val) : force;
  want ? set.add(val) : set.delete(val);
}
function gotoTab(name) { document.querySelector(`.tab[data-tab="${name}"]`).click(); }

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t.__timer);
  t.__timer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- compare selection ---------- */
function toggleCompare(modelId, variantId) {
  const i = STATE.compare.findIndex(c => c.variantId === variantId);
  if (i >= 0) { STATE.compare.splice(i, 1); toast("Removed from comparison"); }
  else {
    if (STATE.compare.length >= 3) { toast("You can compare up to 3 at a time"); return; }
    STATE.compare.push({ modelId, variantId });
    toast(`Added — ${STATE.compare.length} selected${STATE.compare.length >= 2 ? ". Open the Compare tab." : ""}`);
  }
  document.getElementById("compareCount").textContent = STATE.compare.length;
  renderList();
}

/* ---------- brand / model multi-select ---------- */
function renderBrandModelFilters() {
  const cars = CARS_DATA.cars;
  const bq = STATE.brandQ;
  const mq = STATE.modelQ;
  const brandCounts = {};
  cars.forEach(c => { brandCounts[c.brand] = (brandCounts[c.brand] || 0) + c.variants.length; });
  const brands = Object.keys(brandCounts).sort().filter(b => !bq || b.toLowerCase().includes(bq) || STATE.brands.has(b));
  document.getElementById("brandList").innerHTML = brands.map(b =>
    `<label><input type="checkbox" value="${esc(b)}" ${STATE.brands.has(b) ? "checked" : ""}> ${esc(b)} <span class="n">${brandCounts[b]}</span></label>`).join("")
    || `<div class="none">No brand matches</div>`;
  const models = cars.filter(c => (!STATE.brands.size || STATE.brands.has(c.brand)) &&
      (!mq || `${c.brand} ${c.model}`.toLowerCase().includes(mq) || STATE.models.has(c.id)))
    .sort((a, b) => (a.brand + a.model).localeCompare(b.brand + b.model));
  document.getElementById("modelList").innerHTML = models.map(c =>
    `<label><input type="checkbox" value="${esc(c.id)}" ${STATE.models.has(c.id) ? "checked" : ""}> ${esc(c.brand)} ${esc(c.model)} <span class="n">${c.variants.length}</span></label>`).join("")
    || `<div class="none">No model matches</div>`;
  document.getElementById("brandCount").textContent = STATE.brands.size ? `(${STATE.brands.size} selected)` : "";
  document.getElementById("modelCount").textContent = STATE.models.size ? `(${STATE.models.size} selected)` : "";
}

/* ---------- listing ---------- */
function passesFilters(v, model) {
  if (v.__onRoad > STATE.budgetMax) return false;
  if (STATE.brands.size && !STATE.brands.has(model.brand)) return false;
  if (STATE.quickQ && !`${model.brand} ${model.model} ${v.name} ${v.fuelType}`.toLowerCase().includes(STATE.quickQ)) return false;
  if (STATE.brandQ && !model.brand.toLowerCase().includes(STATE.brandQ)) return false;
  if (STATE.modelQ && !`${model.brand} ${model.model} ${v.name}`.toLowerCase().includes(STATE.modelQ)) return false;
  if (STATE.models.size && !STATE.models.has(model.id)) return false;
  if (STATE.fuels.size && !STATE.fuels.has(v.fuelType)) return false;
  if (STATE.transmissions.size && !STATE.transmissions.has(normTrans(v.transmission))) return false;
  if (STATE.minStars) {
    const s = model.safety.adultStars;
    if (STATE.minStars === "rated") { if (!s) return false; }
    else if (!s || s < parseInt(STATE.minStars, 10)) return false;
  }
  for (const f of STATE.mustHave) if (!v.features.includes(f)) return false;
  return true;
}

function renderList() {
  const container = document.getElementById("carList");
  let total = 0, shownModels = 0;
  let html = "";

  const models = CARS_DATA.cars.map(model => {
    const vs = model.variants.filter(v => passesFilters(v, model));
    return { model, variants: vs };
  }).filter(g => g.variants.length);

  // Sort models by the best variant they contain under the current sort.
  models.sort((a, b) => sortKeyForModel(a) - sortKeyForModel(b));

  for (const g of models) {
    shownModels++;
    total += g.variants.length;
    const sorted = [...g.variants].sort(compareVariants);
    const cheapest = Math.min(...sorted.map(v => v.__onRoad));
    const s = g.model.safety;
    const starPill = s.adultStars
      ? `<span class="pill green">${"★".repeat(s.adultStars)} ${s.adultStars}/5 adult · ${s.childStars}/5 child</span>`
      : `<span class="pill warn">Not crash-tested (BNCAP)</span>`;
    const bs = g.model.baasSummary;
    const baasPill = bs
      ? `<span class="pill">BaaS ${bs.fixedMonthlyEmi
            ? "from " + fmtINR(bs.fixedMonthlyEmi) + "/mo (fixed)"
            : "₹" + bs.ratePerKm + "/km" + (bs.minKmPerMonth ? ", min " + bs.minKmPerMonth + " km/mo" : "")}</span>`
      : "";

    html += `<div class="model-card">
      <div class="model-head">
        <div>
          <div class="model-title">
            <h3>${esc(g.model.brand)} ${esc(g.model.model)}</h3>
            <span class="pill">${esc(g.model.segment)}</span>
            ${starPill}
            ${baasPill}
          </div>
          <p class="hint" style="margin:6px 0 0">${esc(s.notes)}</p>
          ${g.model.aliasNote ? `<p class="hint" style="margin:4px 0 0;color:var(--warn)">${esc(g.model.aliasNote)}</p>` : ""}
        </div>
        <div class="model-meta">
          <div>${g.variants.length} variant${g.variants.length > 1 ? "s" : ""} match</div>
          <strong>from ${fmtLakh(cheapest)}</strong>
          <div>on-road, ${esc(STATE.stateCode === "UP" ? "Lucknow" : "Bengaluru")}</div>
        </div>
      </div>
      <table class="variants">
        <thead><tr>
          <th>Variant</th><th>Fuel</th><th>Engine</th><th>Trans</th>
          <th class="num">Mileage</th><th class="num">Ex-showroom</th><th class="num">On-road</th>
          <th class="num">Value</th><th></th>
        </tr></thead><tbody>` +
      sorted.map(v => {
        const sc = valueScore(v, g.model, STATE.stateCode, ALL_VARIANTS_NORM);
        const inCompare = STATE.compare.some(c => c.variantId === v.id);
        return `<tr>
          <td class="vname">${esc(v.name)}${v.isSpecialEdition ? ' <span class="pill warn">Special Ed.</span>' : ""}</td>
          <td data-l="Fuel">${esc(v.fuelType)}</td>
          <td data-l="Engine" class="hint">${esc(v.engine)}</td>
          <td data-l="Trans">${esc(normTrans(v.transmission))}</td>
          <td data-l="Mileage" class="num">${esc(v.mileage.value)}${v.mileage.unit === "range" ? "" : " " + esc(v.mileage.unit)}</td>
          <td data-l="Ex-showroom" class="num">${fmtLakh(v.exShowroomPrice)}${v.officialConfirmed ? ' <span class="pmark ok" title="Confirmed on the manufacturer\'s own website">✓</span>' : v.priceEstimated ? ' <span class="pmark est" title="Estimate: December price revision applied by us, not published by the manufacturer">≈</span>' : ''}</td>
          <td data-l="On-road" class="num onroad">${fmtLakh(v.__onRoad)}</td>
          <td data-l="Value" class="num">${sc.total} <span class="valuebar"><i style="width:${sc.total}%"></i></span></td>
          <td class="actcell"><div class="actions">
            <button class="btn ${inCompare ? "on" : ""}" data-act="compare" data-model="${esc(g.model.id)}" data-variant="${esc(v.id)}">${inCompare ? "✓ Comparing" : "Compare"}</button>
            <button class="btn" data-act="plan" data-model="${esc(g.model.id)}" data-variant="${esc(v.id)}">Buying Plan</button>
            <button class="btn" data-act="ins" data-model="${esc(g.model.id)}" data-variant="${esc(v.id)}">Insurance</button>
          </div></td>
        </tr>`;
      }).join("") + `</tbody></table></div>`;
  }

  container.innerHTML = html || `<div class="empty"><h2>Nothing matches those filters</h2>
    <p>Try loosening the must-have features or raising the budget. The feature filters are strict — a variant must have <em>every</em> ticked feature to show up.</p></div>`;

  document.getElementById("resultCount").textContent =
    `${total} variant${total === 1 ? "" : "s"} across ${shownModels} model${shownModels === 1 ? "" : "s"}`;
  document.getElementById("showCount").textContent = total;
  document.getElementById("resultHint").textContent =
    `On-road prices for ${STATE.stateCode === "UP" ? "Lucknow, Uttar Pradesh" : "Bengaluru, Karnataka"} · includes road tax, registration, 1st-year insurance and typical handling charges · ✓ = ex-showroom confirmed on the manufacturer's site · ≈ = our estimate · no mark = third-party source, not manufacturer-confirmed`;
}

function compareVariants(a, b) {
  switch (STATE.sort) {
    case "price-desc": return b.__onRoad - a.__onRoad;
    case "mileage-desc": return mileageNum(b) - mileageNum(a);
    case "safety-desc": return (b.__model.safety.adultStars || 0) - (a.__model.safety.adultStars || 0) || a.__onRoad - b.__onRoad;
    case "value-desc": return valueScore(b, b.__model, STATE.stateCode, ALL_VARIANTS_NORM).total
      - valueScore(a, a.__model, STATE.stateCode, ALL_VARIANTS_NORM).total;
    default: return a.__onRoad - b.__onRoad;
  }
}
function mileageNum(v) {
  const m = v.mileage.value;
  return typeof m === "number" ? m : parseFloat(String(m).replace(/[^\d.]/g, "")) || 0;
}
function sortKeyForModel(g) {
  if (STATE.sort === "price-desc") return -Math.max(...g.variants.map(v => v.__onRoad));
  if (STATE.sort === "mileage-desc") return -Math.max(...g.variants.map(mileageNum));
  if (STATE.sort === "safety-desc") return -(g.model.safety.adultStars || 0);
  if (STATE.sort === "value-desc") return -Math.max(...g.variants.map(v => valueScore(v, g.model, STATE.stateCode, ALL_VARIANTS_NORM).total));
  return Math.min(...g.variants.map(v => v.__onRoad));
}

/* ---------- lookups ---------- */
function findModel(id) { return CARS_DATA.cars.find(m => m.id === id); }
function findVariant(modelId, variantId) {
  const m = findModel(modelId);
  return m ? m.variants.find(v => v.id === variantId) : null;
}

/* ---------- compare tab ---------- */
function renderCompareTab() {
  const empty = document.getElementById("compareEmpty");
  const box = document.getElementById("compareContent");
  const entries = STATE.compare
    .map(c => ({ model: findModel(c.modelId), variant: findVariant(c.modelId, c.variantId) }))
    .filter(e => e.model && e.variant);

  if (entries.length < 2) {
    empty.style.display = "";
    box.innerHTML = entries.length === 1
      ? `<p class="hint" style="text-align:center">1 variant selected — pick at least one more.</p>` : "";
    return;
  }
  empty.style.display = "none";
  box.innerHTML = `<div class="controls" style="margin-bottom:0">
      <div class="ctrl"><label>Driving (km/month)</label>
        <input type="number" id="cmpKm" step="100" value="${STATE.kmPerMonth}"></div>
      <div class="ctrl"><label>&nbsp;</label>
        <button class="btn" id="cmpClear">Clear comparison</button></div>
    </div>` + renderCompare(entries, STATE.stateCode);

  document.getElementById("cmpKm").addEventListener("change", e => {
    STATE.kmPerMonth = parseInt(e.target.value, 10) || 1000; renderCompareTab();
  });
  document.getElementById("cmpClear").addEventListener("click", () => {
    STATE.compare = []; document.getElementById("compareCount").textContent = "0";
    renderList(); renderCompareTab();
  });
}

/* ---------- plan tab ---------- */
function renderPlanTab() {
  const empty = document.getElementById("planEmpty");
  const box = document.getElementById("planContent");
  if (!STATE.planTarget) { empty.style.display = ""; box.innerHTML = ""; return; }
  const model = findModel(STATE.planTarget.modelId);
  const variant = findVariant(STATE.planTarget.modelId, STATE.planTarget.variantId);
  if (!model || !variant) { empty.style.display = ""; box.innerHTML = ""; return; }
  empty.style.display = "none";

  box.innerHTML = renderBuyingPlan(model, variant, STATE.stateCode, STATE.planOpts || {});

  const rerender = () => {
    STATE.planOpts = {
      downPaymentPercent: parseFloat(document.getElementById("planDown").value) || 25,
      tenureYears: parseInt(document.getElementById("planTenure").value, 10) || 5,
      ratePct: parseFloat(document.getElementById("planRate").value) || 8.15,
      monthlyIncome: parseFloat(document.getElementById("planIncome").value) || null,
    };
    STATE.monthlyIncome = STATE.planOpts.monthlyIncome;
    STATE.kmPerMonth = parseInt(document.getElementById("planKm").value, 10) || 1000;
    renderPlanTab();
  };
  ["planDown", "planTenure", "planRate", "planIncome", "planKm"]
    .forEach(id => document.getElementById(id).addEventListener("change", rerender));
}

/* ---------- insurance tab ---------- */
function renderInsuranceTab() {
  const empty = document.getElementById("insEmpty");
  const box = document.getElementById("insContent");
  if (!STATE.insTarget) { empty.style.display = ""; box.innerHTML = ""; return; }
  const model = findModel(STATE.insTarget.modelId);
  const variant = findVariant(STATE.insTarget.modelId, STATE.insTarget.variantId);
  if (!model || !variant) { empty.style.display = ""; box.innerHTML = ""; return; }
  empty.style.display = "none";

  box.innerHTML = renderInsurancePlan(model, variant, STATE.stateCode, STATE.insAddOns);
  box.querySelectorAll(".insAddOn").forEach(chk => {
    chk.addEventListener("change", () => {
      STATE.insAddOns = [...box.querySelectorAll(".insAddOn:checked")].map(c => c.dataset.id);
      renderInsuranceTab();
    });
  });
}

/* ---------- upcoming tab ---------- */
function renderUpcoming() {
  const data = UPCOMING_DATA;
  document.getElementById("upcomingNote").textContent = data.note;
  let cars = data.cars;
  if (STATE.upcomingFilter === "relevant") {
    cars = cars.filter(c => c.relevance === "direct-alternative" || c.relevance === "budget");
  } else if (STATE.upcomingFilter === "electric") {
    cars = cars.filter(c => /Electric|Hybrid/i.test(c.fuel));
  }
  cars = [...cars].sort((a, b) => a.expectedLaunch.localeCompare(b.expectedLaunch));

  document.getElementById("upcomingList").innerHTML = cars.map(c => {
    const d = new Date(c.expectedLaunch + "T00:00:00");
    const days = Math.ceil((d - new Date()) / 86400000);
    const relPill = { "direct-alternative": ["green", "Direct alternative"], "budget": ["green", "Budget option"],
                      "premium": ["", "Above your bracket"], "luxury": ["grey", "Luxury"] }[c.relevance] || ["", ""];
    return `<div class="up-card">
      <h3>${esc(c.brand)} ${esc(c.model)}</h3>
      <div class="up-date">${d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}${days > 0 ? ` · in ${days} day${days === 1 ? "" : "s"}` : " · expected"}</div>
      <div class="up-price">${fmtLakh(c.expectedPriceMin)}${c.expectedPriceMax && c.expectedPriceMax !== c.expectedPriceMin ? " – " + fmtLakh(c.expectedPriceMax) : ""}</div>
      <p class="hint" style="margin:6px 0">${esc(c.segment)} · ${esc(c.fuel)}</p>
      <span class="pill ${relPill[0]}">${esc(relPill[1])}</span>
      ${c.notes ? `<p style="margin-top:10px;font-size:13.5px">${esc(c.notes)}</p>` : ""}
    </div>`;
  }).join("") || `<div class="empty"><h2>Nothing in this filter</h2><p>Switch to "Everything" to see the full list.</p></div>`;
}

/* ---------- about tab ---------- */
function renderAbout() {
  const d = CARS_DATA;
  document.getElementById("aboutContent").innerHTML = `
    <h2>What this app is</h2>
    <p>A personal car-buying analysis tool: every variant of your shortlisted cars with real ex-showroom prices, computed on-road prices for Uttar Pradesh and Karnataka, Bharat NCAP safety data, claimed mileage, a strict feature filter, a full comparison engine with an opinionated recommendation, an EMI/down-payment planner, and an insurance planner.</p>
    <p><strong>Data generated:</strong> ${esc(d.generatedDate)}. Ask Claude to refresh any model's prices at any time.</p>

    <h2>Read this before you trust a number</h2>
    <ul class="clean">${d.dataNotes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>

    <h2>Sources (refreshed ${esc(d.generatedDate)})</h2>
    <ul class="clean">${(d.sources||[]).map(x => `<li><a href="${esc(x[1])}" target="_blank" rel="noopener noreferrer">${esc(x[0])}</a></li>`).join("")}</ul>

    <h2>How the on-road price is calculated</h2>
    <p>On-road = ex-showroom + road tax (state slab on ex-showroom price) + registration + first-year insurance (own damage + 3-year third party + add-ons + 18% GST) + typical handling/HSRP/fastag charges.</p>
    <ul class="clean">
      <li><strong>Uttar Pradesh:</strong> 3% up to ₹6L, 6% to ₹10L, 8% to ₹20L, 9% above. EVs are <em>exempt</em> from road tax and registration until October 2027 per most sources, but some reports say only UP-made EVs qualify: confirm with the RTO estimate before relying on ₹0.</li>
      <li><strong>Karnataka:</strong> 13% up to ₹5L, 14% to ₹10L, 17% to ₹20L, 18% above — the highest in India — plus roughly 11% cess on the tax amount. Karnataka <em>ended</em> its EV exemption on 1 April 2026; EVs now pay 5%/8%/10% by slab.</li>
      <li>This is the single biggest reason the same car costs very differently in the two states. Toggle the state selector at the top right to see it.</li>
    </ul>

    <h2>Battery-as-a-Service (BaaS) — how it's modelled</h2>
    <p>${d.cars.filter(c => c.baasSummary).length} models in this dataset offer BaaS. Two completely different structures exist in India and the app treats them differently, because they behave differently:</p>
    <ul class="clean">
      <li><strong>True per-km billing</strong> (MG Windsor / Comet / ZS, Citroën eC3X, Hyundai Creta Electric): you're billed <code>max(your km, the minimum km) × rate</code>. Driving less saves money — but only down to the minimum floor. Below that floor you're paying for kilometres you never drove, and the app shows you exactly what that costs.</li>
      <li><strong>Fixed twin-EMI</strong> (Mahindra BE 6 / XEV 9e, Tata Punch EV / Tiago EV): a flat monthly battery payment. The advertised "₹3.75/km" is the manufacturer's own back-calculation at an assumed ~60 km/day — it is <em>not</em> a meter. Driving less saves you nothing. The app flags this and shows your real effective rate.</li>
    </ul>
    <p>The Buying Plan computes the true monthly cost both ways (EMI + battery + energy + servicing), the all-in cost per km, the 5-year total, and the break-even km/month — the point above which owning the battery is cheaper. The break-even accounts for the lower down payment as well as the lower EMI.</p>
    <p>Road tax and insurance are computed on the <strong>full</strong> vehicle value even under BaaS, which is the documented treatment. Where a manufacturer hasn't published its minimum-km rule, the app says so rather than presenting an assumption as fact.</p>

    <h2>How the value score works</h2>
    <p>Each variant gets 0-100: <strong>30%</strong> price competitiveness (cheaper on-road scores higher, normalised across the whole dataset), <strong>28%</strong> safety (Bharat NCAP adult stars; untested cars get a penalised 45, not a zero), <strong>24%</strong> feature richness, <strong>18%</strong> efficiency. Change the weights near the bottom of <code>js/pricing.js</code> if your priorities differ.</p>

    <h2>Per-model source notes</h2>
    <ul class="clean">${d.cars.map(c => `<li><strong>${esc(c.brand)} ${esc(c.model)}</strong> — ${esc(c.sourceNotes || "")}</li>`).join("")}</ul>

    <h2>Adding more cars</h2>
    <p>Edit <code>data/cars.js</code> (plain JSON inside a <code>window.CARS_DATA =</code> wrapper) and add another entry to the <code>cars</code> array with the same shape. Or just ask Claude: "add the Hyundai Creta and Kia Seltos to my car_analysis app" — the whole listing, filters, comparison and planners pick up new models automatically with no code changes.</p>
    <p>Tune the finance and insurance assumptions — fuel prices, bank rates, insurance add-on rates, maintenance estimates — in <code>data/finance.js</code>.</p>

    <h2>Honest limitations</h2>
    <ul class="clean">
      <li>Feature flags are trim-tier estimates, not brochure-verified per-SKU lists. Use them to shortlist, then verify the exact variant against the official brochure.</li>
      <li>Ex-showroom prices move with festive offers, dealer discounts and periodic revisions. Brands with an announced December 2026 revision (Maruti, Tata, Hyundai) are scaled by that estimate; every other price is a Sep 2026 figure that was not re-verified model by model.</li>
      <li>"Other charges" (₹6,000) is a typical estimate for HSRP, fastag, temporary registration and handling. Dealers vary widely — always ask for an itemised on-road quote.</li>
      <li>Nothing here is financial advice. The EMI, insurance and affordability guidance is general information — get a written quote from lenders and insurers before committing.</li>
    </ul>`;
}

document.addEventListener("DOMContentLoaded", init);


/* ---- mobile filter drawer ---- */
(function () {
  const f = document.querySelector(".filters"), btn = document.getElementById("filterToggle"),
        bd = document.getElementById("filterBackdrop"), close = document.getElementById("filterClose");
  if (!f || !btn) return;
  const set = o => { f.classList.toggle("open", o); bd.classList.toggle("show", o); document.body.classList.toggle("noscroll", o); };
  btn.addEventListener("click", () => set(true));
  bd.addEventListener("click", () => set(false));
  close.addEventListener("click", () => set(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
})();
