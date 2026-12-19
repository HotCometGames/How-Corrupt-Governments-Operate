/* =========================================================================
   Case File 07 — THE REFORMER'S GAMBIT
   Capstone simulation. As an opposition organizer from 1915 to 1918,
   commit two campaign points each year across Press, Courts, Streets,
   and Foreign Allies, then test them against the regime's next move.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("gambitGame");
  if (!root) return;

  var desk = document.getElementById("gambitDesk");
  var stage = document.getElementById("gambitStage");
  var readout = document.getElementById("gambitReadout");
  var turnEl = document.getElementById("gambitTurn");
  var apEl = document.getElementById("gambitAp");

  var START = { republic: 30, regime: 78, public: 45 };
  var AP_PER_YEAR = 2;

  var THEATERS = [
    { id: "press", name: "The Press", glyph: "PR", desc: "Independent papers, pamphlets, foreign correspondents." },
    { id: "courts", name: "The Courts", glyph: "CO", desc: "Lawyers, surviving judges, the 1871 constitution." },
    { id: "streets", name: "The Streets", glyph: "ST", desc: "Unions, students, bread queues, the general strike." },
    { id: "allies", name: "Foreign Allies", glyph: "AL", desc: "Parliamentary friends abroad, foreign press, creditors." }
  ];

  var EVENTS = [
    {
      year: "1915", title: "The Censorship Bill",
      body: "The War Ministry introduces a bill to license every newspaper and vet every dispatch. The regime is watching the Press — and so are Meridia's parliamentary friends abroad, who still believe the Consul is a wartime democrat.",
      keys: ["press", "allies"], threshold: 4,
      good: { public: 5, republic: 8, regime: -6 },
      bad: { public: -3, republic: -3, regime: 4 },
      goodText: "The amendment is defeated by one vote when three foreign papers reprint the bill's fine print. The Press keeps its presses; the regime learns that the outside world is reading.",
      badText: "The bill passes while the city watches the border. The Press Bureau opens on Monday, and the foreign correspondents file their first stories from a hotel lobby.",
      goodTie: "A free press and outside witnesses are strongest when they can quote each other.",
      badTie: "When no one can publish the bill, the bill becomes law unread."
    },
    {
      year: "1916", title: "The Packed Court",
      body: "Two High Court justices die within a month. The Consul nominates two party loyalists to replace them. The opposition needs the Press to make the nominations a scandal and the Courts to challenge the appointment procedure.",
      keys: ["courts", "press"], threshold: 6,
      good: { public: 6, republic: 9, regime: -8 },
      bad: { public: -4, republic: -7, regime: 8 },
      goodText: "Lawyers file a challenge before the third justice can be sworn. The Press prints the nominees' voting records on the morning of the hearing. The court stays the appointments, 3–2, until the Assembly can review them.",
      badText: "The nominees are confirmed in a single afternoon. By Friday the new court has dismissed three corruption cases as 'matters of policy.' The old judges' portraits are rehung in a quieter corridor.",
      goodTie: "Courts and press check each other: one supplies the forum, the other the audience.",
      badTie: "A bench chosen for loyalty does not have to announce its verdicts; its docket shows them."
    },
    {
      year: "1916", title: "The Bread Strike",
      body: "The Harbor has been on strike for nine days. The regime sends troops to the docks. If the Streets hold and the Press reports why, the strike can become the moral center of the resistance — or it can be broken as 'disorder.'",
      keys: ["streets", "press"], threshold: 8,
      good: { public: 8, republic: 8, regime: -7 },
      bad: { public: -5, republic: -4, regime: 5 },
      goodText: "Dockworkers hold the line while the Press prints the price of bread against the price of boots. The troops are withdrawn from the quays. The strike ends with a ration committee that includes the union.",
      badText: "The union hall is raided and the strike collapses in a week. The Press prints the government's version of the 'riot.' Some workers remember who stood with them, and who did not.",
      goodTie: "Street protest without information becomes disorder; information without protest becomes a letter to the editor.",
      badTie: "A strike remembered only through the government's version of it teaches workers that the law is something done to them."
    },
    {
      year: "1917", title: "The War Loan",
      body: "The Treasury quietly issues a new war loan with the party's own bank as underwriter. Foreign creditors are nervous. The Press can trace the money, but the Courts and Foreign Allies must make the case that the loan is illegal and the republic's credit is at stake.",
      keys: ["courts", "allies"], threshold: 9,
      good: { public: 5, republic: 9, regime: -8 },
      bad: { public: -4, republic: -6, regime: 7 },
      goodText: "A foreign financial paper calls the loan 'a private account dressed as a national debt.' The courts freeze the transfer pending a hearing. The Treasury's own clerks begin keeping copies.",
      badText: "The loan goes through. Foreign lenders shrug; the money is already spent. The courts decline to hear the challenge, citing 'matters of urgent state finance.'",
      goodTie: "Money is where the abstract word 'capture' becomes a transfer order.",
      badTie: "A loan no court will hear and no foreign paper will question is a transfer with a patriotic name."
    },
    {
      year: "1918", title: "The Crackdown",
      body: "The Loyalty Office has prepared a list of two hundred names. The regime plans to arrest the opposition before the spring. This is the moment — all four theaters must move at once: the Press to publish the list, the Courts to issue writs, the Streets to fill the squares, Foreign Allies to witness.",
      keys: ["press", "courts", "streets", "allies"], threshold: 13,
      good: { public: 6, republic: 14, regime: -14 },
      bad: { public: -8, republic: -12, regime: 12 },
      goodText: "The list is printed before the arrests begin. Writs arrive at the Loyalty Office at dawn, a general strike stops the trams by eight, and foreign ambassadors ask to see the prisoners by noon. The crackdown halts. The Assembly is recalled.",
      badText: "The arrests begin before your campaign can converge. The list is already in the Loyalty Office's drawers; the Press is handed a banner to print instead. By evening the squares are empty and the trains are running on time.",
      goodTie: "Institutional resilience is not one guardrail but many acting at the same hour.",
      badTie: "When the theaters move one at a time, the regime breaks them one at a time."
    }
  ];

  var state = {
    republic: START.republic, regime: START.regime, public: START.public,
    stage: 0, inv: { press: 0, courts: 0, streets: 0, allies: 0 },
    temp: { press: 0, courts: 0, streets: 0, allies: 0 },
    locked: false, finished: false, lastResult: null
  };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmt(n) { return n > 0 ? "+" + n : n < 0 ? "\u2212" + Math.abs(n) : "\u00b10"; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var CHIP_META = {
    public: { label: "Public support", goodUp: true },
    republic: { label: "Republic", goodUp: true },
    regime: { label: "Regime control", goodUp: false }
  };

  function chipsFor(effects) {
    return Object.keys(effects).map(function (k) {
      var meta = CHIP_META[k], v = effects[k];
      var good = meta.goodUp ? v > 0 : v < 0;
      return '<span class="chip ' + (good ? "chip--good" : "chip--bad") + '">' + meta.label + " " + fmt(v) + "</span>";
    }).join("");
  }

  function setMeters() {
    setOne("gambitRepublic", "gambitFillRepublic", state.republic);
    setOne("gambitRegime", "gambitFillRegime", state.regime);
    setOne("gambitPublic", "gambitFillPublic", state.public);
  }
  function setOne(textId, fillId, v) {
    var t = document.getElementById(textId), f = document.getElementById(fillId);
    if (t) t.textContent = v;
    if (f) f.style.width = clamp(v, 0, 100) + "%";
  }

  function tempSpent() {
    return THEATERS.reduce(function (sum, t) { return sum + state.temp[t.id]; }, 0);
  }
  function apLeft() { return AP_PER_YEAR - tempSpent(); }
  function strength(id) { return state.inv[id] + state.temp[id]; }
  function bonus() { return Math.round(state.public / 20) + Math.round(state.republic / 25); }
  function projectedScore(ev) {
    return ev.keys.reduce(function (sum, k) { return sum + strength(k); }, 0) + bonus();
  }
  function theaterName(id) {
    var t = THEATERS.filter(function (x) { return x.id === id; })[0];
    return t ? t.name : id;
  }

  /* ---------------------------- stage ---------------------------------- */
  function renderStage() {
    if (!stage) return;
    var ev = EVENTS[state.stage];
    var cards = THEATERS.map(function (t) {
      var total = strength(t.id);
      var canMinus = state.temp[t.id] > 0 && !state.locked && !state.finished;
      var canPlus = apLeft() > 0 && !state.locked && !state.finished;
      var pips = "";
      for (var i = 0; i < total; i++) {
        pips += '<i class="pip' + (i >= state.inv[t.id] ? " pip--pending" : "") + '"></i>';
      }
      var vulnerable = ev && ev.keys.indexOf(t.id) !== -1 && !state.locked && !state.finished;
      return '<div class="theater theater--' + t.id + (vulnerable ? " is-vulnerable" : "") + '">' +
        '<div class="theater__top"><span class="theater__glyph">' + t.glyph + "</span>" +
        '<div class="theater__name">' + esc(t.name) + "</div>" +
        '<div class="theater__num" aria-label="Strength ' + total + '">' + total + "</div></div>" +
        '<p class="theater__desc">' + esc(t.desc) + "</p>" +
        '<div class="theater__pips" aria-hidden="true">' + (pips || '<span class="theater__none">No presence yet</span>') + "</div>" +
        '<div class="theater__controls">' +
        '<button type="button" class="mini-btn" data-theater="' + t.id + '" data-delta="-1"' + (canMinus ? "" : " disabled") + ' aria-label="Remove one point from ' + esc(t.name) + '">−</button>' +
        '<span class="theater__committed">' + (state.temp[t.id] ? state.temp[t.id] + " this year" : "&nbsp;") + "</span>" +
        '<button type="button" class="mini-btn" data-theater="' + t.id + '" data-delta="1"' + (canPlus ? "" : " disabled") + ' aria-label="Add one point to ' + esc(t.name) + '">+</button>' +
        "</div></div>";
    }).join("");
    stage.innerHTML = '<div class="theater-board">' +
      '<div class="theater-board__title">The Four Theaters <span>' + (apLeft() > 0 ? apLeft() + " point" + (apLeft() === 1 ? "" : "s") + " to commit this year" : "All points committed") + "</span></div>" +
      '<div class="theater-grid">' + cards + "</div>" +
      "</div>";
  }

  /* ---------------------------- desk ----------------------------------- */
  function eventHtml(ev) {
    var proj = projectedScore(ev);
    var keysText = ev.keys.map(theaterName).join(" + ");
    var foot = apLeft() > 0
      ? "Commit " + apLeft() + " more campaign point" + (apLeft() === 1 ? "" : "s") + " on the left."
      : "All points committed. Run the campaign.";
    return '<div class="request">' +
      '<div class="request__from">The Opposition · ' + esc(ev.year) + "</div>" +
      "<h4>" + esc(ev.title) + "</h4>" +
      '<div class="request__body">' + esc(ev.body) + "</div>" +
      '<div class="campaign-preview">' +
      '<div class="campaign-preview__row"><span>Vulnerable theaters</span><b>' + esc(keysText) + "</b></div>" +
      '<div class="campaign-preview__row"><span>Regime pressure</span><b>' + ev.threshold + "</b></div>" +
      '<div class="campaign-preview__row"><span>Projected strength</span><b class="' + (proj >= ev.threshold ? "is-ahead" : "is-behind") + '">' + proj + " / " + ev.threshold + "</b></div>" +
      "</div>" +
      '<div class="dispatch__foot" id="gambitFoot">' + foot + "</div>" +
      '<div class="btn-row" style="margin-top:12px;"><button class="btn btn--primary" id="gambitRun" type="button"' + (apLeft() === 0 ? "" : " disabled") + ">Run the campaign →</button></div>" +
      "</div>";
  }

  function resultHtml(res) {
    var ev = res.ev;
    var body = res.pass ? ev.goodText : ev.badText;
    var tie = res.pass ? ev.goodTie : ev.badTie;
    return '<div class="campaign-result ' + (res.pass ? "is-win" : "is-loss") + '">' +
      '<div class="campaign-result__stamp">' + (res.pass ? "The regime yields" : "The regime holds") + "</div>" +
      '<div class="consequence__delta">Strength ' + res.score + " vs pressure " + res.threshold + "</div>" +
      "<p>" + esc(body) + "</p>" +
      '<div class="consequence__delta">' + chipsFor(res.applied) + "</div>" +
      '<span class="lesson-tie">' + esc(tie) + "</span>" +
      '<div class="btn-row" style="margin-top:14px;">' +
      '<button class="btn btn--primary btn--sm" id="gambitNext" type="button">' +
      (state.stage >= EVENTS.length - 1 ? "See what remains →" : "Next year →") + "</button></div>" +
      "</div>";
  }

  function readoutText() {
    if (state.finished) {
      if (state.republic >= 62 && state.regime <= 48) return "<b>The Republic is restored.</b> Not by one hero, but by four theaters acting at once — and by a public that kept reading.";
      if (state.regime >= 70) return "<b>The crackdown has begun.</b> The regime holds the presses, the courts, the streets, and the wires. The republic survives only in the people who remember it.";
      return "<b>The regime has not fallen — and neither have you.</b> The resistance holds a few rooms, a few newspapers, a few courtrooms. The long work continues.";
    }
    if (state.republic >= 62) return "<b>The republic is within reach.</b> Press, courts, streets, and allies are beginning to move at the same hour.";
    if (state.regime >= 85) return "<b>The regime is tightening.</b> Each failed campaign gives the Consul another excuse to govern alone.";
    return "<b>The opposition is assembling.</b> Spend each year's points where the regime is about to strike. Investments persist.";
  }

  function render() {
    var ev = EVENTS[state.stage];
    if (turnEl) turnEl.textContent = "Year " + (state.stage + 1) + " of " + EVENTS.length + " · " + ev.year;
    if (apEl) apEl.textContent = apLeft() + " point" + (apLeft() === 1 ? "" : "s") + " left to commit";
    setMeters();
    renderStage();
    if (readout) readout.innerHTML = readoutText();
    if (desk) desk.innerHTML = state.lastResult ? resultHtml(state.lastResult) : eventHtml(ev);
  }

  function adjust(theaterId, delta) {
    if (state.locked || state.finished) return;
    if (delta > 0) {
      if (apLeft() <= 0) return;
      state.temp[theaterId]++;
    } else {
      if (state.temp[theaterId] <= 0) return;
      state.temp[theaterId]--;
    }
    render();
  }

  function runCampaign() {
    if (state.locked || state.finished || apLeft() !== 0) return;
    var ev = EVENTS[state.stage];
    THEATERS.forEach(function (t) { state.inv[t.id] += state.temp[t.id]; state.temp[t.id] = 0; });
    var score = projectedScore(ev);
    var pass = score >= ev.threshold;
    var effects = pass ? ev.good : ev.bad;
    var before = { public: state.public, republic: state.republic, regime: state.regime };
    state.public = clamp(state.public + effects.public, 0, 100);
    state.republic = clamp(state.republic + effects.republic, 0, 100);
    state.regime = clamp(state.regime + effects.regime, 0, 100);
    var applied = { public: state.public - before.public, republic: state.republic - before.republic, regime: state.regime - before.regime };
    state.lastResult = { ev: ev, pass: pass, score: score, threshold: ev.threshold, applied: applied };
    state.locked = true;
    render();
  }

  function endingFor() {
    if (state.republic >= 62 && state.regime <= 48) {
      return {
        stamp: "Reclaimed", title: "The Second Founding",
        text: "The Press printed the list before the arrests; the Courts issued writs the same morning; the Streets stopped the trams; and the Allies asked to see the list. The Consul resigns before the Assembly can vote. The republic is not saved forever — it is saved for today, by people who used its guardrails before they were taken away."
      };
    }
    if (state.regime >= 70) {
      return {
        stamp: "Cracked Down", title: "The Long Night",
        text: "The Loyalty Office moves first. The presses are seized, the court is packed, the streets are cleared, and the foreign correspondents are escorted to the border. Somewhere in the provinces a handful of organizers keep meeting in kitchens. The republic is not dead, but it is no longer public."
      };
    }
    return {
      stamp: "Unbroken", title: "The Republic in Exile",
      text: "You did not restore the republic before the crackdown. You did keep its guardrails alive in enough places that the regime could not close them all. A free paper still prints in a cellar; a judge still writes dissents; a union still keeps its dues ledger. The long resistance is not a defeat. It is what recovery looks like when it takes longer than a single year."
    };
  }

  function finish() {
    state.finished = true;
    state.lastResult = null;
    if (turnEl) turnEl.textContent = "The record closes · 1918";
    if (apEl) apEl.textContent = "Campaign ended";
    setMeters();
    renderStage();
    if (readout) readout.innerHTML = readoutText();
    var e = endingFor();
    if (!desk) return;
    var solid = THEATERS.map(function (t) { return t.name + " " + state.inv[t.id]; }).join(" · ");
    desk.innerHTML = '<div class="ending">' +
      '<div class="stamp stamp--big">' + esc(e.stamp) + "</div>" +
      "<h3>" + esc(e.title) + "</h3><p>" + esc(e.text) + "</p>" +
      '<div class="ending__verdict">Republic ' + state.republic + " · Regime control " + state.regime + " · Public support " + state.public +
      "<br />" + esc(solid) + "</div>" +
      '<div class="ending__tools">' +
      '<button class="btn btn--primary btn--sm" id="gambitDebrief" type="button">Go to the Debrief →</button>' +
      '<button class="btn btn--ghost btn--sm" id="gambitAgain" type="button">Run the campaign again</button>' +
      "</div></div>";
  }

  function reset() {
    state.republic = START.republic; state.regime = START.regime; state.public = START.public;
    state.stage = 0;
    state.inv = { press: 0, courts: 0, streets: 0, allies: 0 };
    state.temp = { press: 0, courts: 0, streets: 0, allies: 0 };
    state.locked = false; state.finished = false; state.lastResult = null;
    render();
  }

  if (stage) {
    stage.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-theater]") : null;
      if (!btn || btn.disabled) return;
      adjust(btn.getAttribute("data-theater"), parseInt(btn.getAttribute("data-delta"), 10));
    });
  }

  if (desk) {
    desk.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("button") : null;
      if (!btn || btn.disabled) return;
      if (btn.id === "gambitRun") {
        runCampaign();
      } else if (btn.id === "gambitNext") {
        state.stage++;
        state.locked = false;
        state.lastResult = null;
        if (state.stage >= EVENTS.length) finish();
        else render();
      } else if (btn.id === "gambitAgain") {
        reset();
      } else if (btn.id === "gambitDebrief") {
        if (window.Archive && window.Archive.goToStep) window.Archive.goToStep(3);
      }
    });
  }

  reset();
})();
