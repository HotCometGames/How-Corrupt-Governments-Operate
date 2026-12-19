/* =========================================================================
   Case File 01 — THE FAVOR NETWORK
   A map of the Seventh Ward. Choose a response; the favor travels across the
   ward as a thread, officials and institutions change state, and the ledger
   records the debt.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var svg = document.getElementById("favorMap");
  var requestArea = document.getElementById("requestArea");
  var simTurn = document.getElementById("simTurn");
  var ledgerList = document.getElementById("ledgerList");
  var ledgerCount = document.getElementById("ledgerCount");
  var restartBtn = document.getElementById("restartBtn");
  var mapReadout = document.getElementById("mapReadout");
  if (!svg || !requestArea) return;

  var NS = "http://www.w3.org/2000/svg";

  var START = { integrity: 72, influence: 38, obligation: 6 };

  var NODE_DATA = {
    desk:        { label: "Your Office",      role: "Councilor · Seventh Ward", kind: "desk",        glyph: "WO", x: 265, y: 285 },
    marta:       { label: "Marta Oyelaran",   role: "Party Clerk",              kind: "person",      glyph: "MO", x: 130, y: 90 },
    civil:       { label: "Civil Service",    role: "Examinations Board",       kind: "institution", glyph: "CS", x: 400, y: 90 },
    brandt:      { label: "Herr Brandt",      role: "Road Contractor",          kind: "person",      glyph: "HB", x: 670, y: 90 },
    contracts:   { label: "Contracts Office", role: "Public Works",             kind: "institution", glyph: "PW", x: 670, y: 220 },
    pell:        { label: "Editor Pell",      role: "The Veyra Ledger",         kind: "person",      glyph: "EP", x: 130, y: 220 },
    harbor:      { label: "Harbor Committee", role: "Council",                  kind: "institution", glyph: "HC", x: 400, y: 220 },
    treasurer:   { label: "Party Treasurer",  role: "Party HQ",                 kind: "person",      glyph: "PT", x: 130, y: 350 },
    treasury:    { label: "Municipal Treasury", role: "Public Funds",           kind: "institution", glyph: "MT", x: 400, y: 350 },
    rusk:        { label: "Col. Rusk",        role: "War Procurement",          kind: "person",      glyph: "CR", x: 670, y: 350 },
    aide:        { label: "Consul's Aide",    role: "Executive Office",         kind: "person",      glyph: "CA", x: 130, y: 480 },
    loyalty:     { label: "Loyalty Office",   role: "Registry",                 kind: "institution", glyph: "LO", x: 400, y: 480 },
    procurement: { label: "Procurement Board", role: "War Office",              kind: "institution", glyph: "PB", x: 670, y: 480 }
  };

  var DISTRICTS = [
    { id: "north", label: "NORTH WARD",   x: 40,  y: 38,  w: 320, h: 140, members: ["marta", "civil"] },
    { id: "east",  label: "EAST QUARTER", x: 380, y: 38,  w: 380, h: 140, members: ["brandt"] },
    { id: "middle", label: "CIVIC QUARTER", x: 40, y: 194, w: 720, h: 220, members: ["pell", "harbor", "treasurer", "treasury", "rusk", "contracts"] },
    { id: "south", label: "RAIL YARD",   x: 40,  y: 430, w: 720, h: 112, members: ["aide", "loyalty", "procurement"] }
  ];

  var REQUESTS = [
    {
      from: "marta",
      fromLabel: "Marta Oyelaran · Party Clerk",
      target: "civil",
      title: "The Clerk's Son",
      body: "Marta has kept the party's ledgers for nineteen years. Her son failed the civil-service examination by two marks. A junior clerkship sits vacant during the hiring freeze, and she asks you — quietly — to “make a call.”",
      choices: [
        { label: "Keep the boy on the rolls, exam or no exam.", short: "Hired Marta's son without the exam", tone: "corrupt", effects: { integrity: -9, influence: 7, obligation: 10 }, consequence: "He starts Monday. Marta weeps with gratitude. The payroll clerk notices a name with no examination record, and says nothing — this time.", tie: "Mechanism: patronage — a public job traded for personal loyalty." },
        { label: "Write him a strong reference, but honor the exam rule.", short: "Wrote a reference only", tone: "partial", effects: { integrity: 2, influence: -2, obligation: 0 }, consequence: "Marta thanks you thinly. The reference is sincere, and useless against the freeze. She will remember which call you did not make.", tie: "The line between ordinary help and patronage is drawn by the power you use." },
        { label: "Refuse. The exam is the exam.", short: "Refused to bend the exam", tone: "clean", effects: { integrity: 7, influence: -8, obligation: 0 }, consequence: "“I see,” Marta says, and returns to her ledger. Word travels that you are not a man who helps. In a city of favors, that is a reputation with a cost.", tie: "Integrity is cheap to praise and expensive to practice." }
      ]
    },
    {
      from: "brandt",
      fromLabel: "Herr Brandt · Road Contractor",
      target: "contracts",
      title: "The Contractor's Case",
      body: "Brandt's firm paved the east quarter on time and under budget. He calls it a point of pride. He leaves behind a case of wine and a sealed envelope — “for the councilor's discretionary fund. A thank-you, nothing more.”",
      choices: [
        { label: "Accept the wine and the envelope.", short: "Took the contractor's envelope", tone: "corrupt", effects: { integrity: -11, influence: 8, obligation: 12 }, consequence: "You do not open the envelope until you are home. It is more than you expected. Nothing is written down, which is how you know it is not a thank-you.", tie: "Mechanism: the kickback — a gift whose real purpose arrives later." },
        { label: "Decline the envelope; keep the wine.", short: "Kept the wine, returned the envelope", tone: "partial", effects: { integrity: -4, influence: 2, obligation: 4 }, consequence: "Brandt smiles as though you have agreed to something. The wine sits unopened on your shelf. Every time you see it, you remember that you did not say no to all of it.", tie: "Partial refusal often launders a relationship rather than ending it." },
        { label: "Return both, with a formal note.", short: "Returned the gift entirely", tone: "clean", effects: { integrity: 6, influence: -5, obligation: 0 }, consequence: "Brandt's firm bids on three more contracts and wins none. The note goes in a file. Somewhere, a clerk decides you are difficult.", tie: "Conflict-of-interest rules exist precisely to remove the judgment call." }
      ]
    },
    {
      from: "pell",
      fromLabel: "Editor Pell · The Veyra Ledger",
      target: "harbor",
      title: "The Editor's Bargain",
      body: "Pell wants an early tip on the harbor committee's vote — before the public knows it is happening. In exchange, he will “make sure the councilor's good work is seen.” He says this as if it were a favor to you.",
      choices: [
        { label: "Give him the tip before the vote.", short: "Leaked the committee vote", tone: "corrupt", effects: { integrity: -8, influence: 11, obligation: 6 }, consequence: "The story runs with your name spelled correctly. The harbor deal closes before anyone can object. You have not lied to the public; you have simply let a friend tell the story first.", tie: "Mechanism: media capture through access — information traded for favorable coverage." },
        { label: "Offer a public statement after the vote.", short: "Offered a statement, after the fact", tone: "partial", effects: { integrity: 3, influence: 1, obligation: 0 }, consequence: "“After the vote there is no story,” Pell says, and prints a smaller one. He is not wrong. Timing is most of politics.", tie: "Who controls the timing of information controls much of its meaning." },
        { label: "Refuse all special access.", short: "Refused special access", tone: "clean", effects: { integrity: 5, influence: -6, obligation: 0 }, consequence: "For two months the Ledger spells your name wrong and calls your committee “troubled.” Neutrality is not the same as safety.", tie: "A captured press can punish independence as easily as it rewards loyalty." }
      ]
    },
    {
      from: "rusk",
      fromLabel: "Col. E. Rusk · War Procurement",
      target: "procurement",
      title: "The Boot Contract",
      body: "The army needs forty thousand boots before winter. The lowest bidder is a small firm with no war experience. The second bidder belongs to Rusk's brother-in-law. Rusk asks you to “put in a good word” with the evaluation board.",
      choices: [
        { label: "Put in the word.", short: "Steered the boot contract", tone: "corrupt", effects: { integrity: -15, influence: 13, obligation: 16 }, consequence: "The boots arrive. By the third snowfall, a third of them have split at the seam. The ledger records the contract. It does not record the cold.", tie: "Mechanism: procurement fraud — public money routed through private relationships." },
        { label: "Recuse yourself, and say why in writing.", short: "Recused from the contract", tone: "clean", effects: { integrity: 9, influence: -7, obligation: 0 }, consequence: "Rusk calls you naive at a dinner you are no longer invited to. The board chooses the lowest bidder. The boots hold. It is a small, unglamorous victory.", tie: "Recusal is a guardrail: it removes temptation instead of resisting it." },
        { label: "Put in the word — but demand an inspection clause.", short: "Backed the bid with a clause", tone: "partial", effects: { integrity: -6, influence: 6, obligation: 9 }, consequence: "The clause is buried in an annex nobody reads. The boots still fail. You told yourself you had fixed it, and that belief was the most useful thing you gave the machine.", tie: "Half-measures can legitimize a bad deal by making it look supervised." }
      ]
    },
    {
      from: "aide",
      fromLabel: "The First Consul's Aide",
      target: "loyalty",
      title: "The Loyalty Pledge",
      body: "With the war going badly, the Consul's office circulates a private loyalty pledge. Signatories are also asked to “note the names of colleagues whose commitment may be in doubt.” The aide assures you it is purely administrative.",
      choices: [
        { label: "Sign it, and supply the names.", short: "Signed and named colleagues", tone: "corrupt", effects: { integrity: -16, influence: 15, obligation: 13 }, consequence: "Two colleagues are reassigned by Friday without explanation. Your signature becomes a kind of insurance — and a kind of leash. The Office now knows what you are willing to do.", tie: "Mechanism: denunciation — loyalty tests that turn fear into a system." },
        { label: "Sign, but supply no names.", short: "Signed without names", tone: "partial", effects: { integrity: -5, influence: 4, obligation: 6 }, consequence: "The aide reads the page, looks up, and says, “We'll come back to you.” You have kept your hands clean and your name on the list. That is not the same as being free.", tie: "Partial compliance is still compliance; the state records the difference for later." },
        { label: "Refuse to sign.", short: "Refused the loyalty pledge", tone: "clean", effects: { integrity: 11, influence: -13, obligation: 0 }, consequence: "Your name goes on a different list. You begin to notice the meetings you are no longer told about, the memos that stop arriving. Refusal has a price, and the price is paid in silence.", tie: "The cost of refusal is set by the institution — which is why captured institutions make refusal ruinous." }
      ]
    },
    {
      from: "treasurer",
      fromLabel: "Party Treasurer · Confidential",
      target: "treasury",
      title: "The Election Fund",
      body: "The party faces a close election. The treasurer asks you to move municipal funds into the party's election account — “just until the vote, then it goes back, all of it.” He slides a transfer form across the desk. It is already signed by someone above you.",
      choices: [
        { label: "Move the funds.", short: "Diverted municipal funds", tone: "corrupt", effects: { integrity: -19, influence: 16, obligation: 18 }, consequence: "The party wins. The money is “returned” through six accounts over nine months. Nobody can point to a single missing coin, which is the point. You have learned the difference between theft and accounting.", tie: "Mechanism: embezzlement and laundering — public money made to look private, then public again." },
        { label: "Stall, and keep copies of everything.", short: "Stalled and kept records", tone: "partial", effects: { integrity: 3, influence: -4, obligation: 2 }, consequence: "Nothing happens for a week. Then a man from the treasury visits your office and asks, pleasantly, to see the books. You have become a person with evidence — and evidence is a kind of liability.", tie: "Whistleblowing is a process, not a moment; protect the record." },
        { label: "Refuse, and report it.", short: "Refused and reported it", tone: "clean", effects: { integrity: 16, influence: -16, obligation: 0 }, consequence: "An inquiry opens. You are praised in private and avoided in public. The party loses the seat it was trying to buy. You are told, kindly, that you have no future in it.", tie: "Integrity at the point of capture often costs the career it was meant to protect." }
      ]
    }
  ];

  var TONE_HEAT = { clean: -1, partial: 1, corrupt: 2 };

  var state = {
    integrity: START.integrity,
    influence: START.influence,
    obligation: START.obligation,
    turn: 0,
    log: [],
    edges: [],
    nodes: {},
    locked: false,
    finished: false,
    tracing: false
  };

  /* ---------------------------- helpers -------------------------------- */
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmt(n) { return n > 0 ? "+" + n : n < 0 ? "\u2212" + Math.abs(n) : "\u00b10"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function el(tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }

  function toneLabel(tone) {
    return tone === "corrupt" ? "Favor called in" : tone === "partial" ? "Half-measure" : "Guardrail held";
  }

  /* ---------------------------- map build ------------------------------ */
  function buildMap() {
    svg.innerHTML = "";

    var defs = el("defs");
    var pat = el("pattern", { id: "hatch", width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
    pat.appendChild(el("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: "#7c1d1d", "stroke-width": 2, opacity: 0.35 }));
    defs.appendChild(pat);
    var shadow = el("filter", { id: "nodeShadow", x: "-40%", y: "-40%", width: "180%", height: "180%" });
    shadow.appendChild(el("feDropShadow", { dx: 1, dy: 2, stdDeviation: 2, "flood-color": "#241f19", "flood-opacity": 0.35 }));
    defs.appendChild(shadow);
    svg.appendChild(defs);

    var districtLayer = el("g", { id: "districtLayer", class: "district-layer" });
    DISTRICTS.forEach(function (d) {
      var g = el("g", { class: "district district--clean", "data-district": d.id });
      g.appendChild(el("rect", { x: d.x, y: d.y, width: d.w, height: d.h, rx: 2, class: "district__plate" }));
      g.appendChild(el("rect", { x: d.x, y: d.y, width: d.w, height: d.h, rx: 2, class: "district__capture" }));
      var t = el("text", { x: d.x + 10, y: d.y + 18, class: "district__label" }, d.label);
      g.appendChild(t);
      districtLayer.appendChild(g);
    });
    svg.appendChild(districtLayer);

    var roads = el("g", { class: "road-layer", "aria-hidden": "true" });
    roads.appendChild(el("line", { x1: 40, y1: 190, x2: 760, y2: 190, class: "road" }));
    roads.appendChild(el("line", { x1: 40, y1: 426, x2: 760, y2: 426, class: "road" }));
    roads.appendChild(el("line", { x1: 370, y1: 38, x2: 370, y2: 542, class: "road road--minor" }));
    roads.appendChild(el("line", { x1: 640, y1: 38, x2: 640, y2: 542, class: "road road--minor" }));
    roads.appendChild(el("path", { d: "M 40 520 L 760 468", class: "rail" }));
    svg.appendChild(roads);

    svg.appendChild(el("g", { id: "edgeLayer", class: "edge-layer" }));
    svg.appendChild(el("g", { id: "nodeLayer", class: "node-layer" }));
    svg.appendChild(el("g", { id: "sparkLayer", class: "spark-layer" }));
  }

  function heatClass(v) { return v >= 2 ? "captured" : v === 1 ? "obliged" : "clean"; }

  function edgePath(edge) {
    var d = state.nodes.desk, a = state.nodes[edge.from], b = state.nodes[edge.to];
    return "M " + d.x + " " + d.y + " L " + a.x + " " + a.y + " L " + b.x + " " + b.y;
  }

  function renderEdges() {
    var layer = svg.querySelector("#edgeLayer");
    if (!layer) return;
    layer.innerHTML = "";
    state.edges.forEach(function (edge, i) {
      var p = el("path", {
        d: edgePath(edge),
        class: "edge edge--" + edge.tone + (edge.traced ? " is-traced" : ""),
        "data-edge": i
      });
      layer.appendChild(p);
    });
  }

  function nodeMarkup(id) {
    var n = NODE_DATA[id], s = state.nodes[id];
    var cls = "node node--" + n.kind + " node--" + heatClass(s.heat);
    if (id === state.targetId && !state.locked && !state.finished) cls += " is-target";
    var badge = heatClass(s.heat) === "captured" ? "\u00d7" : heatClass(s.heat) === "obliged" ? "!" : "\u00b7";
    return '<g class="' + cls + '" data-node-id="' + id + '" transform="translate(' + s.x + ',' + s.y + ')">' +
      '<circle class="node__hit" r="42"></circle>' +
      '<circle class="node__ring" r="33"></circle>' +
      '<circle class="node__disc" r="25"></circle>' +
      '<text class="node__glyph" y="5">' + esc(n.glyph) + '</text>' +
      '<text class="node__badge" x="20" y="-17">' + badge + '</text>' +
      '<text class="node__label" y="49">' + esc(n.label) + '</text>' +
      '<text class="node__role" y="65">' + esc(n.role) + '</text>' +
      (id === state.targetId && !state.locked && !state.finished ? '<text class="node__deliver" y="-44">DECISION LANDS HERE</text>' : "") +
      "</g>";
  }

  function renderNodes() {
    var layer = svg.querySelector("#nodeLayer");
    if (!layer) return;
    layer.innerHTML = Object.keys(NODE_DATA).map(nodeMarkup).join("");
  }

  function renderDistricts() {
    DISTRICTS.forEach(function (d) {
      var g = svg.querySelector('[data-district="' + d.id + '"]');
      if (!g) return;
      var avg = d.members.reduce(function (sum, id) { return sum + state.nodes[id].heat; }, 0) / d.members.length;
      var c = heatClass(Math.round(avg));
      g.setAttribute("class", "district district--" + c);
    });
  }

  function renderMap() {
    renderDistricts();
    renderEdges();
    renderNodes();
    updateReadout();
  }

  function updateReadout(line) {
    if (!mapReadout) return;
    if (line) { mapReadout.innerHTML = line; return; }
    var inst = Object.keys(NODE_DATA).filter(function (id) { return NODE_DATA[id].kind === "institution"; });
    var cap = inst.filter(function (id) { return state.nodes[id].heat >= 2; });
    var obl = inst.filter(function (id) { return state.nodes[id].heat === 1; });
    if (!state.edges.length) {
      mapReadout.innerHTML = "<b>The ward is quiet.</b> No favors recorded. Every office still answers to the public record.";
      return;
    }
    mapReadout.innerHTML = "<b>" + state.edges.length + " thread" + (state.edges.length === 1 ? "" : "s") +
      " across the ward.</b> " +
      (cap.length ? cap.length + " institution" + (cap.length === 1 ? "" : "s") + " captured — " + cap.map(function (id) { return NODE_DATA[id].label; }).join(", ") + ". " : "No institution captured yet. ") +
      (obl.length ? obl.length + " obligated: " + obl.map(function (id) { return NODE_DATA[id].label; }).join(", ") + "." : "No office half-obliged.");
  }

  /* ---------------------------- animation ------------------------------ */
  function travel(edge, i) {
    var layer = svg.querySelector("#sparkLayer");
    if (!layer) return;
    var path = svg.querySelector('[data-edge="' + i + '"]');
    if (!path) return;
    var dot = el("circle", { r: 5, class: "spark spark--" + edge.tone, cx: state.nodes.desk.x, cy: state.nodes.desk.y });
    layer.appendChild(dot);
    var len = path.getTotalLength();
    var t0 = null;
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / 850);
      var pt = path.getPointAtLength(len * p);
      dot.setAttribute("cx", pt.x);
      dot.setAttribute("cy", pt.y);
      dot.setAttribute("opacity", p > 0.85 ? String((1 - p) / 0.15) : "1");
      if (p < 1) requestAnimationFrame(frame);
      else if (dot.parentNode) dot.parentNode.removeChild(dot);
    }
    requestAnimationFrame(frame);
  }

  function traceWeb(btn) {
    if (state.tracing) return;
    state.tracing = true;
    btn.disabled = true;
    var remaining = state.edges.slice();
    state.edges.forEach(function (e) { e.traced = false; });
    renderEdges();
    var step = function () {
      if (!remaining.length) {
        state.tracing = false;
        btn.disabled = false;
        btn.textContent = "Trace the web again";
        updateReadout("<b>End of the record.</b> Follow the threads: each one was a decision. None of them was a coup.");
        return;
      }
      var edge = remaining.shift();
      var idx = state.edges.indexOf(edge);
      edge.traced = true;
      var path = svg.querySelector('[data-edge="' + idx + '"]');
      if (path) path.classList.add("is-traced");
      travel(edge, idx);
      updateReadout("Thread " + (idx + 1) + ": " + esc(edge.label) + " — " + toneLabel(edge.tone) + ".");
      setTimeout(step, 900);
    };
    step();
  }

  /* ---------------------------- responses ------------------------------ */
  function bindResponse(btn, idx) {
    btn.addEventListener("click", function () {
      if (state.locked || state.finished) return;
      choose(idx);
    });
  }

  /* ---------------------------- render UI ------------------------------ */
  function chipsFor(e) {
    var out = "";
    if (e.integrity) out += '<span class="chip ' + (e.integrity > 0 ? "chip--up-i" : "chip--dn-i") + '">Integrity ' + fmt(e.integrity) + "</span>";
    if (e.influence) out += '<span class="chip ' + (e.influence > 0 ? "chip--up-f" : "chip--dn-f") + '">Influence ' + fmt(e.influence) + "</span>";
    if (e.obligation) out += '<span class="chip ' + (e.obligation > 0 ? "chip--up-o" : "chip") + '">Obligation ' + fmt(e.obligation) + "</span>";
    return out;
  }

  function setMeters() {
    [["mIntegrity", "fillIntegrity", state.integrity],
     ["mInfluence", "fillInfluence", state.influence],
     ["mObligation", "fillObligation", state.obligation]].forEach(function (a) {
      var t = document.getElementById(a[0]), f = document.getElementById(a[1]);
      if (t) t.textContent = a[2];
      if (f) f.style.width = a[2] + "%";
    });
  }

  function renderLedger() {
    if (!ledgerList || !ledgerCount) return;
    ledgerCount.textContent = state.log.length + (state.log.length === 1 ? " entry" : " entries");
    if (!state.log.length) {
      ledgerList.innerHTML = '<li class="ledger__empty">No entries yet. The page is clean. It will not stay that way.</li>';
      return;
    }
    ledgerList.innerHTML = state.log.map(function (row) {
      var d = [];
      if (row.di) d.push("I " + fmt(row.di));
      if (row.df) d.push("F " + fmt(row.df));
      if (row.dO) d.push("O " + fmt(row.dO));
      return '<li><span class="who">' + esc(row.who) + '<span class="deed">' + esc(row.deed) + "</span></span>" +
        '<span class="delta">' + d.join(" · ") + "</span></li>";
    }).join("");
  }

  function renderRequest() {
    var req = REQUESTS[state.turn];
    if (!req) { showEnding(); return; }
    state.targetId = req.target;
    if (simTurn) simTurn.textContent = "Request " + (state.turn + 1) + " of " + REQUESTS.length;
    renderNodes();

    var html = '<div class="request">';
    html += '<div class="request__from">From: ' + esc(req.fromLabel) + "</div>";
    html += "<h4>" + esc(req.title) + "</h4>";
    html += '<div class="request__body">' + req.body + "</div>";
    html += '<div class="request__target">This decision lands on <b>' + esc(NODE_DATA[req.target].label) + "</b> — its pin is highlighted on the map.</div>";
    html += '<div class="dispatch"><div class="dispatch__label">Choose a response</div><div class="response-stack">';
    req.choices.forEach(function (c, i) {
      html += '<button class="response response--' + c.tone + '" type="button" data-choice="' + i + '">' +
        '<span class="response__mark">' + String.fromCharCode(65 + i) + "</span>" +
        '<span class="response__text">' + esc(c.label) + "</span>" +
        '<span class="response__chips">' + chipsFor(c.effects) + "</span>" +
        "</button>";
    });
    html += '</div><div class="dispatch__foot" id="dispatchFoot">Click a response to deliver it to the highlighted office.</div></div>';
    html += '<div class="consequence" id="consequence" hidden></div></div>';
    requestArea.innerHTML = html;

    Array.prototype.forEach.call(requestArea.querySelectorAll(".response"), function (b) {
      bindResponse(b, parseInt(b.getAttribute("data-choice"), 10));
    });
  }

  function choose(idx) {
    if (state.locked || state.finished) return;
    state.locked = true;
    var req = REQUESTS[state.turn], choice = req.choices[idx], e = choice.effects;
    var before = { i: state.integrity, f: state.influence, o: state.obligation };

    state.integrity = clamp(state.integrity + (e.integrity || 0), 0, 100);
    state.influence = clamp(state.influence + (e.influence || 0), 0, 100);
    state.obligation = clamp(state.obligation + (e.obligation || 0), 0, 100);

    var di = state.integrity - before.i, df = state.influence - before.f, dO = state.obligation - before.o;
    state.log.push({ who: req.fromLabel, deed: choice.short || choice.label, di: di, df: df, dO: dO });
    state.edges.push({ from: req.from, to: req.target, tone: choice.tone, label: choice.short, traced: false });
    var heat = TONE_HEAT[choice.tone];
    state.nodes[req.target].heat = clamp(state.nodes[req.target].heat + heat, 0, 3);
    state.nodes[req.from].heat = clamp(state.nodes[req.from].heat + (heat > 0 ? 1 : 0), 0, 3);

    setMeters();
    renderLedger();
    renderMap();
    travel(state.edges[state.edges.length - 1], state.edges.length - 1);

    Array.prototype.forEach.call(requestArea.querySelectorAll(".response"), function (b) {
      b.classList.add("is-spent");
      b.disabled = true;
    });

    var cons = document.getElementById("consequence");
    var isLast = state.turn === REQUESTS.length - 1;
    cons.className = "consequence consequence--" + choice.tone;
    cons.hidden = false;
    cons.innerHTML = "<p>" + choice.consequence + "</p>" +
      '<div class="consequence__delta">Integrity ' + fmt(di) + " &nbsp;·&nbsp; Influence " + fmt(df) +
      " &nbsp;·&nbsp; Obligation " + fmt(dO) + "</div>" +
      '<span class="lesson-tie">' + choice.tie + "</span>" +
      '<div class="btn-row" style="margin-top:14px;">' +
      '<button class="btn btn--primary btn--sm" id="continueBtn" type="button">' +
      (isLast ? "Close the file →" : "Send the next request →") + "</button></div>";
    document.getElementById("continueBtn").addEventListener("click", function () {
      state.turn++;
      state.locked = false;
      if (state.turn >= REQUESTS.length) showEnding();
      else renderRequest();
      var sim = document.querySelector(".sim");
      if (sim) window.scrollTo({ top: sim.getBoundingClientRect().top + window.pageYOffset - 80, behavior: "smooth" });
    });
  }

  function getEnding() {
    if (state.integrity >= 60) return {
      stamp: "Reformer", title: "The Reformer",
      text: "You kept the republic's promise. You also learned what keeping it costs: the favors you refused became the alliances you never had. You may be remembered well. You may not be re-elected. Both things are true, and the republic is slightly better for the first one."
    };
    if (state.integrity >= 32) return {
      stamp: "Survivor", title: "The Machine Politician",
      text: "You survived. Each favor was a little smaller than the last, you told yourself — or a little more necessary. The machine did not need you to be wicked. It only needed you to be useful. Most people who serve a corrupt system are not villains. That is exactly what makes it a system."
    };
    return {
      stamp: "Captured", title: "The Captured Clerk",
      text: "You are part of the machine now. The debts have names, and the names have expectations. You did not decide to become corrupt; you decided, six times, that this once was reasonable. The ledger balances. It always does."
    };
  }

  function showEnding() {
    state.finished = true;
    state.targetId = null;
    if (simTurn) simTurn.textContent = "File closed";
    var ending = getEnding();
    var inst = Object.keys(NODE_DATA).filter(function (id) { return NODE_DATA[id].kind === "institution"; });
    var cap = inst.filter(function (id) { return state.nodes[id].heat >= 2; });
    var obl = inst.filter(function (id) { return state.nodes[id].heat === 1; });

    var html = '<div class="ending">' +
      '<div class="stamp stamp--big">' + ending.stamp + "</div>" +
      "<h3>" + ending.title + "</h3><p>" + ending.text + "</p>" +
      '<div class="ending__verdict">Final ledger — Integrity ' + state.integrity + " &nbsp;·&nbsp; Influence " +
      state.influence + " &nbsp;·&nbsp; Obligation " + state.obligation + "<br />" +
      (cap.length ? "Captured: " + cap.map(function (id) { return NODE_DATA[id].label; }).join(", ") + ". " : "No office fully captured. ") +
      (obl.length ? "Obligated: " + obl.map(function (id) { return NODE_DATA[id].label; }).join(", ") + "." : "") +
      "</div></div>";

    html += '<div class="ending__tools">' +
      '<button class="btn btn--ghost btn--sm" id="traceBtn" type="button">Trace the web on the map →</button>' +
      '<button class="btn btn--ghost btn--sm" id="playAgain" type="button">Play again</button>' +
      '<button class="btn btn--primary" id="toDebrief" type="button">Go to the Debrief →</button></div>';
    html += '<div class="callout" style="margin-top:16px;"><div class="callout__label">Now name it</div>' +
      "Whatever you chose, you have just practiced the first mechanism of capture: turning a favor into an obligation. " +
      "Follow the threads on the map, then continue to the debrief to connect your web to the concepts.</div>";
    requestArea.innerHTML = html;

    var traceBtn = document.getElementById("traceBtn");
    if (traceBtn) traceBtn.addEventListener("click", function () {
      traceWeb(traceBtn);
      var map = document.getElementById("mapFrame");
      if (map) map.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    var toDebrief = document.getElementById("toDebrief");
    if (toDebrief && window.Archive && window.Archive.goToStep) toDebrief.addEventListener("click", function () { window.Archive.goToStep(3); });
    var playAgain = document.getElementById("playAgain");
    if (playAgain) playAgain.addEventListener("click", resetGame);
    renderNodes();
  }

  function resetGame() {
    state.integrity = START.integrity;
    state.influence = START.influence;
    state.obligation = START.obligation;
    state.turn = 0;
    state.log = [];
    state.edges = [];
    state.nodes = {};
    Object.keys(NODE_DATA).forEach(function (id) {
      state.nodes[id] = { x: NODE_DATA[id].x, y: NODE_DATA[id].y, heat: 0 };
    });
    state.locked = false;
    state.finished = false;
    state.tracing = false;
    setMeters();
    renderLedger();
    renderMap();
    renderRequest();
  }

  if (restartBtn) restartBtn.addEventListener("click", resetGame);

  buildMap();
  resetGame();
})();
