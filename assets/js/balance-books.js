/* =========================================================================
   Case File 03 — BALANCE THE BOOKS
   Allocate the 1916 war budget across four departments, sign it, then
   spend three audits on a ledger that hides theft among ordinary costs.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("budgetGame");
  if (!root) return;

  var desk = document.getElementById("budgetDesk");
  var stage = document.getElementById("budgetStage");
  var readout = document.getElementById("budgetReadout");
  var turnEl = document.getElementById("budgetTurn");
  var phaseHint = document.getElementById("budgetPhaseHint");

  var BUDGET = 100;
  var STEP = 2;
  var AUDITS = 3;

  var DEPTS = [
    { id: "ordnance", name: "Ordnance", role: "Rifles, shells, signal gear", request: 34, assigned: 34, max: 44, note: "Helix Arms is the only bidder on record. Its unit price has risen 210% since 1910." },
    { id: "quarter", name: "Quartermaster", role: "Boots, blankets, rations", request: 28, assigned: 28, max: 38, note: "The lowest bidder was passed over. The contract went to a firm owned by Col. Rusk's brother-in-law." },
    { id: "works", name: "Works & Fortifications", role: "Rail, roads, concrete", request: 22, assigned: 22, max: 32, note: "A new company, registered three weeks ago, asks for full payment in advance." },
    { id: "medical", name: "Field Medical", role: "Hospitals, bandages, nurses", request: 16, assigned: 16, max: 26, note: "Standard competitive tender. Honest, under-equipped, and first to be cut every year." }
  ];

  var LEDGER_ROWS = [
    { id: "boots", label: "Boots & winter kit — 12,000 pairs", vendor: "Rusk family firm · sole source", amount: 18, anomaly: true, note: "No tender. Twelve marks a pair return as a 'consulting' fee." },
    { id: "rifles", label: "Rifles — 20,000 units", vendor: "Helix Arms · price 3× 1910", amount: 24, anomaly: true, note: "The unit price schedule was altered after the bid closed." },
    { id: "gravel", label: "Fortification gravel — advance payment", vendor: "Veyra Materials Ltd. · registered 19 days ago", amount: 12, anomaly: true, note: "No yard, no workers, one bank account." },
    { id: "rations", label: "Harbor rations — duplicate invoice", vendor: "Harbor Provision Co.", amount: 9, anomaly: true, note: "Invoice #4417 appears twice, nine days apart." },
    { id: "bandages", label: "Field bandages — competitive tender", vendor: "Lowest of four sealed bids", amount: 7, anomaly: false, note: "Price checked against 1914 schedule." },
    { id: "clerks", label: "Payroll — clerks' overtime", vendor: "Treasury payroll ledger", amount: 4, anomaly: false, note: "Receipts attached. Hours match the duty roster." }
  ];

  var START = { supply: 50, oversight: 55, integrity: 62 };

  var state = {
    phase: "allocate", // allocate | audit | result
    supply: START.supply,
    oversight: START.oversight,
    integrity: START.integrity,
    selected: [],
    results: null,
    ended: false
  };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmt(n) { return n > 0 ? "+" + n : n < 0 ? "\u2212" + Math.abs(n) : "\u00b10"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function totalAssigned() { return DEPTS.reduce(function (sum, d) { return sum + d.assigned; }, 0); }
  function reserve() { return BUDGET - totalAssigned(); }

  function setMeters() {
    setOne("budgetSupply", "budgetFillSupply", state.supply);
    setOne("budgetOversight", "budgetFillOversight", state.oversight);
    setOne("budgetIntegrity", "budgetFillIntegrity", state.integrity);
  }
  function setOne(textId, fillId, v) {
    var t = document.getElementById(textId), f = document.getElementById(fillId);
    if (t) t.textContent = v;
    if (f) f.style.width = clamp(v, 0, 100) + "%";
  }

  /* ---------------------------- stage ---------------------------------- */
  function renderStage() {
    if (!stage) return;
    if (state.phase === "allocate") {
      var total = totalAssigned();
      var segs = DEPTS.map(function (d) {
        return '<span class="budget-bar__seg budget-bar__seg--' + d.id + '" style="width:' + (d.assigned / BUDGET * 100) + '%" title="' + esc(d.name) + ": " + d.assigned + 'M"></span>';
      }).join("");
      var rows = DEPTS.map(function (d) {
        return '<div class="budget-line">' +
          '<span class="budget-line__name">' + esc(d.name) + "</span>" +
          '<span class="budget-line__amt">' + d.assigned + "M <small>of " + d.request + "M asked</small></span>" +
          "</div>";
      }).join("");
      stage.innerHTML = '<div class="budget-sheet">' +
        '<div class="budget-sheet__title">1916 War Budget <span>' + BUDGET + " million marks</span></div>" +
        '<div class="budget-bar">' + segs + "</div>" +
        '<div class="budget-total"><span>Allocated <b>' + total + "M</b></span><span>Unassigned reserve <b>" + (BUDGET - total) + "M</b></span></div>" +
        '<div class="budget-lines">' + rows + "</div>" +
        '<p class="budget-hint">The Bureau of Audits can examine only <b>' + AUDITS + " line items</b> after you sign. Read the request notes; not every cost is theft.</p>" +
        "</div>";
    } else if (state.phase === "audit") {
      var ledger = LEDGER_ROWS.map(function (r) {
        var on = state.selected.indexOf(r.id) !== -1;
        return '<button type="button" class="audit-row' + (on ? " is-flagged" : "") + '" data-audit-row="' + r.id + '" aria-pressed="' + on + '">' +
          '<span class="audit-row__box">' + (on ? "⚑" : "") + "</span>" +
          '<span class="audit-row__main"><b>' + esc(r.label) + "</b><small>" + esc(r.vendor) + "</small></span>" +
          '<span class="audit-row__amt">' + r.amount + "M</span>" +
          "</button>";
      }).join("");
      stage.innerHTML = '<div class="audit-sheet">' +
        '<div class="audit-sheet__title">Signed Ledger — Selected Line Items <span>Flag up to ' + AUDITS + "</span></div>" +
        ledger +
        '<p class="budget-hint">Click a line to flag it for audit. Expensive is not the same as stolen.</p>' +
        "</div>";
    } else {
      var res = state.results || [];
      var rowsHtml = LEDGER_ROWS.map(function (r) {
        var item = res.filter(function (x) { return x.id === r.id; })[0] || { outcome: "clean" };
        var label, cls;
        if (item.outcome === "caught") { label = "FRAUD CAUGHT · recovered"; cls = "is-caught"; }
        else if (item.outcome === "missed") { label = "MISSED · paid out"; cls = "is-missed"; }
        else if (item.outcome === "false") { label = "FALSE FLAG · auditors wasted"; cls = "is-false"; }
        else { label = "CLEAN · left alone"; cls = "is-clean"; }
        return '<div class="audit-row audit-row--static ' + cls + '">' +
          '<span class="audit-row__box">' + (item.outcome === "caught" ? "✓" : item.outcome === "missed" ? "!" : item.outcome === "false" ? "×" : "·") + "</span>" +
          '<span class="audit-row__main"><b>' + esc(r.label) + "</b><small>" + esc(r.note) + "</small></span>" +
          '<span class="audit-row__amt">' + r.amount + "M</span>" +
          '<span class="audit-row__verdict">' + label + "</span>" +
          "</div>";
      }).join("");
      stage.innerHTML = '<div class="audit-sheet audit-sheet--result">' +
        '<div class="audit-sheet__title">Audit Report <span>Signed &amp; filed</span></div>' +
        rowsHtml +
        "</div>";
    }
  }

  /* ---------------------------- desk ----------------------------------- */
  function deptHtml(d) {
    var canMinus = d.assigned > 0;
    var canPlus = d.assigned < d.max && reserve() >= STEP;
    return '<div class="budget-dept">' +
      '<div class="budget-dept__top"><div><b>' + esc(d.name) + "</b><small>" + esc(d.role) + "</small></div>" +
      '<div class="budget-dept__amt">' + d.assigned + "M</div></div>" +
      '<p class="budget-dept__note">' + esc(d.note) + "</p>" +
      '<div class="budget-dept__controls">' +
      '<button type="button" class="mini-btn" data-budget-dept="' + d.id + '" data-budget-delta="-' + STEP + '"' + (canMinus ? "" : " disabled") + ' aria-label="Cut ' + esc(d.name) + ' by ' + STEP + ' million">−' + STEP + "M</button>" +
      '<span class="budget-dept__req">asked ' + d.request + "M · max " + d.max + "M</span>" +
      '<button type="button" class="mini-btn" data-budget-dept="' + d.id + '" data-budget-delta="' + STEP + '"' + (canPlus ? "" : " disabled") + ' aria-label="Add ' + STEP + ' million to ' + esc(d.name) + '">+' + STEP + "M</button>" +
      "</div></div>";
  }

  function renderDesk() {
    if (!desk) return;
    if (state.phase === "allocate") {
      var total = totalAssigned();
      desk.innerHTML = '<div class="request">' +
        '<div class="request__from">Treasury · War Cabinet · January 1916</div>' +
        "<h4>Allocate the War Budget</h4>" +
        '<div class="request__body">One hundred million marks sit in the war chest. Each department has asked for its full request. You may trim one to fund another, or leave the difference in reserve. Then sign.</div>' +
        '<div class="budget-depts">' + DEPTS.map(deptHtml).join("") + "</div>" +
        '<div class="dispatch__foot" id="budgetFoot">Allocated <b>' + total + "M</b> of " + BUDGET + "M · reserve " + reserve() + "M. Auditors can examine " + AUDITS + " line items after signing.</div>" +
        '<div class="btn-row" style="margin-top:14px;"><button class="btn btn--primary" id="budgetSign" type="button">Sign the war budget →</button></div>' +
        "</div>";
    } else if (state.phase === "audit") {
      desk.innerHTML = '<div class="request">' +
        '<div class="request__from">Bureau of Audits · February 1916</div>' +
        "<h4>The Books Are Signed. Now Audit Them.</h4>" +
        '<div class="request__body">Your auditors can examine only <strong>' + AUDITS + ' line items</strong>. Flag the entries that look like theft — not merely expensive. A false flag wastes the Bureau\'s time; a missed fraud keeps its kickback.</div>' +
        '<div class="audit-selected" id="budgetSelected">' + state.selected.length + " of " + AUDITS + " line items flagged</div>" +
        '<div class="dispatch__foot">' + auditHint() + "</div>" +
        '<div class="btn-row" style="margin-top:14px;"><button class="btn btn--primary" id="budgetAudit" type="button"' + (state.selected.length ? "" : " disabled") + '>Open the audit →</button></div>' +
        "</div>";
    } else {
      var caught = state.results.filter(function (r) { return r.outcome === "caught"; }).length;
      var missed = state.results.filter(function (r) { return r.outcome === "missed"; }).length;
      var wrong = state.results.filter(function (r) { return r.outcome === "false"; }).length;
      var e = endingFor();
      desk.innerHTML = '<div class="ending">' +
        '<div class="stamp stamp--big">' + esc(e.stamp) + "</div>" +
        "<h3>" + esc(e.title) + "</h3><p>" + esc(e.text) + "</p>" +
        '<div class="ending__verdict">Supply ' + state.supply + " · Oversight " + state.oversight + " · Integrity " + state.integrity +
        "<br />Fraud caught: " + caught + " · Missed: " + missed + " · False flags: " + wrong + "</div>" +
        '<div class="ending__tools">' +
        '<button class="btn btn--primary btn--sm" id="budgetDebrief" type="button">Go to the Debrief →</button>' +
        '<button class="btn btn--ghost btn--sm" id="budgetAgain" type="button">Balance again</button>' +
        "</div></div>";
    }
  }

  function auditHint() {
    if (!state.selected.length) return "Select line items from the signed ledger on the left.";
    if (state.selected.length < AUDITS) return (AUDITS - state.selected.length) + " audit slot" + (AUDITS - state.selected.length === 1 ? "" : "s") + " still open.";
    return "All three auditors are assigned. Open the audit when ready.";
  }

  function updateReadout() {
    if (!readout) return;
    if (state.phase === "allocate") {
      readout.innerHTML = "<b>The war chest is still open.</b> " + totalAssigned() + "M allocated, " + reserve() + "M unassigned. The army is waiting; so are the contractors.";
    } else if (state.phase === "audit") {
      readout.innerHTML = "<b>The budget is signed.</b> The ledger contains ordinary costs and quiet thefts. Flag up to " + AUDITS + " lines and open the audit.";
    } else {
      var caught = state.results.filter(function (r) { return r.outcome === "caught"; }).length;
      var missed = state.results.filter(function (r) { return r.outcome === "missed"; }).length;
      readout.innerHTML = "<b>The audit is filed.</b> " + caught + " fraud" + (caught === 1 ? "" : "s") + " caught, " + missed + " missed. The ledger records what the Bureau was able to see.";
    }
  }

  function updateMeta() {
    if (turnEl) {
      turnEl.textContent = state.phase === "allocate" ? "Stage 1 of 2 · Allocate" :
        state.phase === "audit" ? "Stage 2 of 2 · Audit" : "Audit closed";
    }
    if (phaseHint) {
      phaseHint.textContent = state.phase === "allocate" ? "Set the department totals" :
        state.phase === "audit" ? "Flag up to three lines" : "The audit report";
    }
  }

  function render() {
    setMeters();
    updateMeta();
    renderStage();
    renderDesk();
    updateReadout();
  }

  /* ---------------------------- actions -------------------------------- */
  function adjust(deptId, delta) {
    if (state.phase !== "allocate") return;
    var d = DEPTS.filter(function (x) { return x.id === deptId; })[0];
    if (!d) return;
    var next = clamp(d.assigned + delta, 0, d.max);
    if (delta > 0 && totalAssigned() + (next - d.assigned) > BUDGET) return;
    d.assigned = next;
    render();
  }

  function sign() {
    if (state.phase !== "allocate") return;
    var total = totalAssigned();
    if (total < 30) {
      var foot = document.getElementById("budgetFoot");
      if (foot) { foot.textContent = "The War Cabinet rejects a budget under 30M — the army cannot march on nothing."; foot.classList.add("is-error"); }
      return;
    }
    state.supply = clamp(15 + Math.round(total * 0.65), 0, 100);
    state.phase = "audit";
    render();
  }

  function toggleRow(rowId) {
    if (state.phase !== "audit") return;
    var i = state.selected.indexOf(rowId);
    if (i !== -1) state.selected.splice(i, 1);
    else if (state.selected.length < AUDITS) state.selected.push(rowId);
    else return;
    setMeters();
    renderStage();
    renderDesk();
  }

  function runAudit() {
    if (state.phase !== "audit" || !state.selected.length) return;
    var results = [];
    var caught = 0, missed = 0, wrong = 0;
    LEDGER_ROWS.forEach(function (r) {
      var flagged = state.selected.indexOf(r.id) !== -1;
      var outcome;
      if (flagged && r.anomaly) { outcome = "caught"; caught++; }
      else if (!flagged && r.anomaly) { outcome = "missed"; missed++; }
      else if (flagged && !r.anomaly) { outcome = "false"; wrong++; }
      else outcome = "clean";
      results.push({ id: r.id, outcome: outcome, anomaly: r.anomaly });
    });
    state.results = results;
    state.integrity = clamp(state.integrity + caught * 5 - missed * 7, 0, 100);
    state.oversight = clamp(state.oversight + caught * 3 - wrong * 5, 0, 100);
    state.phase = "result";
    render();
  }

  function endingFor() {
    if (state.integrity >= 70 && state.oversight >= 60 && state.supply >= 55) {
      return {
        stamp: "Audited", title: "The Ledger Holds",
        text: "You funded the army and still found the theft inside its bills. The contractors will complain that you are difficult; the Bureau of Audits will remember that its reports were read. Oversight is not a single heroic act — it is an audit that is allowed to finish."
      };
    }
    if (state.integrity <= 42) {
      return {
        stamp: "Cooked", title: "The Quartermaster's Books",
        text: "The war was supplied, and the kickbacks were supplied with it. Every overpriced boot looked like patriotism on the ledger because no one compared it to a baseline. The books balance. That is what makes them dangerous."
      };
    }
    return {
      stamp: "Compromised", title: "The Balanced Ledger",
      text: "Some theft was caught and some walked out past the auditors. The machinery of oversight is not a switch; it is a budget, a staff, and a habit of asking for the receipts. You kept it alive, barely, until the next war credit."
    };
  }

  function reset() {
    DEPTS.forEach(function (d) { d.assigned = d.request; });
    state.phase = "allocate";
    state.supply = START.supply;
    state.oversight = START.oversight;
    state.integrity = START.integrity;
    state.selected = [];
    state.results = null;
    state.ended = false;
    render();
  }

  if (desk) {
    desk.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("button") : null;
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute("data-budget-dept")) {
        adjust(btn.getAttribute("data-budget-dept"), parseInt(btn.getAttribute("data-budget-delta"), 10));
      } else if (btn.id === "budgetSign") {
        sign();
      } else if (btn.id === "budgetAudit") {
        runAudit();
      } else if (btn.id === "budgetAgain") {
        reset();
      } else if (btn.id === "budgetDebrief") {
        if (window.Archive && window.Archive.goToStep) window.Archive.goToStep(3);
      }
    });
  }

  if (stage) {
    stage.addEventListener("click", function (e) {
      var row = e.target.closest ? e.target.closest("[data-audit-row]") : null;
      if (row) toggleRow(row.getAttribute("data-audit-row"));
    });
  }

  reset();
})();
