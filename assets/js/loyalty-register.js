/* =========================================================================
   Case File 04 — THE LOYALTY REGISTER
   The Loyalty Office sends six summonses. For each name you may report,
   quietly warn, or protect. The register draws itself as a web.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("loyaltyGame");
  if (!root) return;

  var desk = document.getElementById("loyaltyDesk");
  var svg = document.getElementById("loyaltyMap");
  var readout = document.getElementById("loyaltyReadout");
  var turnEl = document.getElementById("loyaltyTurn");

  var START = { compliance: 60, fear: 25, solidarity: 50 };

  var ACTIONS = {
    report: {
      name: "report", label: "File the name. Mark them disloyal.", tone: "corrupt", mark: "A",
      effects: { compliance: 11, fear: 11, solidarity: -11 },
      tie: "A name on the list is a name the Office no longer has to investigate alone."
    },
    warn: {
      name: "warn", label: "Send a quiet warning; mark the file “insufficient evidence.”", tone: "partial", mark: "B",
      effects: { compliance: -7, fear: 3, solidarity: 7 },
      tie: "Mercy inside a machine of fear is a small, dangerous act."
    },
    protect: {
      name: "protect", label: "Vouch for them in writing.", tone: "clean", mark: "C",
      effects: { compliance: -11, fear: -4, solidarity: 10 },
      tie: "To vouch for someone is to lend them your own file."
    }
  };

  var PEOPLE = [
    {
      id: "marta", name: "Marta Oyelaran", role: "Party Clerk", glyph: "MO",
      detail: "Marta has kept the party's ledgers for nineteen years. Her son now works in the Civil Service — a post that appeared without an examination record. She has asked after your health twice this month.",
      memo: "The Oyelaran woman knows where every party mark went. Ask whether her son's post was a favor. She will understand the question.",
      report: "Marta is taken for questioning at dawn. She gives the clerks tea while they copy her address book. Her son keeps his post. The ward learns that the ledger can be read aloud by anyone.",
      warn: "A boy from the telegraph office leaves a note under her door: “They know about the post.” By evening Marta's desk is cleared out. The Office marks her file 'insufficient evidence,' and does not forget who signed it.",
      protect: "You write four lines calling Marta a loyal clerk of nineteen years. The Director reads them without expression and adds the page to a file with your name on its spine. Marta keeps her post, and worries about you."
    },
    {
      id: "emil", name: "Emil Voss", role: "Schoolmaster", glyph: "EV",
      detail: "Herr Voss teaches arithmetic and keeps a map of the old republic on his classroom wall. He asks his pupils to compare the 1871 charter with the emergency decrees of the last three years.",
      memo: "His pupils can name the articles of the constitution. They cannot name a single emergency decree. The Office would like to know what else they are learning.",
      report: "Voss is removed from his classroom on a Tuesday. His pupils are given a new lesson about civic gratitude. The map of 1871 is taken down and the wall shows a pale rectangle where it hung.",
      warn: "You send word through a cleaner: “Take the map down.” Voss replaces it with a war bond poster. He keeps teaching, though he stops asking his pupils what they notice. The Office closes its file with a shrug.",
      protect: "You write that Herr Voss teaches the law, not against it. The Director reads your page, looks at you for a long moment, and says, “We shall see.” Voss keeps his classroom. You keep a mark in your own file."
    },
    {
      id: "lena", name: "Lena Brandt", role: "Night Nurse", glyph: "LB",
      detail: "Sister Brandt has treated wounded soldiers at Harbor Hospital since the first winter. Last month she wrote to the Ledger describing a shortage of bandages, and signed her name.",
      memo: "The letter described conditions at Harbor Hospital. We would like to know who else read it, and who copied it for the ward.",
      report: "Sister Brandt is transferred to a field station near the border before the week is out. Her letter is filed as evidence of 'alarmist correspondence.' The hospital ward keeps running, short of bandages and now short of her.",
      warn: "A porter tells her the Office has her letter. She burns her copy and stops writing to the Ledger. The bandages still run short, but the Office has no one left to blame for saying so.",
      protect: "You write that Sister Brandt's letter was an act of professional conscience. The Director replies that conscience is a luxury of the well-supplied. She keeps her ward; the Office opens a file on your judgment."
    },
    {
      id: "isaak", name: "Isaak Sarn", role: "Printer", glyph: "IS",
      detail: "Isaak Sarn prints the Sarn Quarter's community bulletin in its own language: prices, births, a cricket score, a list of the dead. It has never printed a word against the government.",
      memo: "The bulletin prints no sedition — only prices, births, and a cricket score. Yet it prints them in a language the Office cannot read. That is the problem.",
      report: "Sarn's press is sealed with red wax. A notice appears in the bulletin's place: “Publication suspended pending translation.” The Sarn Quarter goes quieter than it has ever been. No one needs to read a bulletin to understand the warning.",
      warn: "A friend from the paper supply tells Sarn to stop printing for a month. The quarter notices the silence. In the kitchens people whisper that the Office has been reading the cricket scores.",
      protect: "You attach a translation of the last bulletin to your voucher: prices, births, a cricket score, a list of the dead. The Director reads it and finds nothing. Sarn keeps printing, and the Office's translator keeps a file on you."
    },
    {
      id: "roeder", name: "Capt. Roeder", role: "Paymaster", glyph: "CR",
      detail: "Captain Roeder keeps the army payroll books. He has hinted to friends that he can name the officers who signed contracts that were never tendered, and the firms that thanked them.",
      memo: "Captain Roeder can explain the boot contract in one sentence. We should prefer that he does not explain it to anyone else.",
      report: "Roeder is reassigned to a supply depot in the far north before he can be interviewed by the Assembly's auditors. His payroll books are boxed and shipped separately. The boot contract becomes, once more, a matter of paperwork.",
      warn: "You tell Roeder to keep his sentence to himself. He burns his personal ledger and asks for a transfer to a quiet posting. His evidence is gone with the smoke, but so is the Office's reason to arrest him.",
      protect: "You write that Captain Roeder's books are honest and his service long. The Director says, “Honest men are useful. Loyal men are better.” The note goes into the file. Roeder keeps his post — for now."
    },
    {
      id: "sofia", name: "Sofia Pell", role: "Journalist", glyph: "SP",
      detail: "Sofia Pell, daughter of Editor Pell, writes for the Veyra Ledger. She has asked the Office for its stationery accounts and the number of its translators. She has not yet asked about arrests.",
      memo: "Miss Pell has requested the Office's stationery accounts. A curious expenditure for a journalist. Perhaps her father should ask her to write about something else.",
      report: "Sofia is barred from the press gallery. Her editors receive a note about 'the national interest' and print a correction the next day. Her questions appear nowhere. The stationery accounts remain unread.",
      warn: "You tell Sofia, in a corridor, that her request for the accounts has been read in more than one office. She smiles, thanks you, and files a different story about the war loan. The question she did not ask is the one she will come back to.",
      protect: "You write that Miss Pell's inquiries were answered entirely within the public rules. The Director reads the page and does not look at you. At the next press briefing, she is called on first. The Office now knows exactly where you stand."
    }
  ];

  var state = {
    round: 0, compliance: START.compliance, fear: START.fear, solidarity: START.solidarity,
    status: {}, // id -> unlisted | denounced | warned | protected
    locked: false, finished: false, purged: false
  };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmt(n) { return n > 0 ? "+" + n : n < 0 ? "\u2212" + Math.abs(n) : "\u00b10"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var CHIP_META = {
    compliance: { label: "Compliance", goodUp: true },
    fear: { label: "Fear", goodUp: false },
    solidarity: { label: "Solidarity", goodUp: true }
  };

  function chipsFor(effects) {
    return Object.keys(effects).map(function (k) {
      var meta = CHIP_META[k], v = effects[k];
      var good = meta.goodUp ? v > 0 : v < 0;
      return '<span class="chip ' + (good ? "chip--good" : "chip--bad") + '">' + meta.label + " " + fmt(v) + "</span>";
    }).join("");
  }

  function setMeters() {
    setOne("loyaltyCompliance", "loyaltyFillCompliance", state.compliance);
    setOne("loyaltyFear", "loyaltyFillFear", state.fear);
    setOne("loyaltySolidarity", "loyaltyFillSolidarity", state.solidarity);
  }
  function setOne(textId, fillId, v) {
    var t = document.getElementById(textId), f = document.getElementById(fillId);
    if (t) t.textContent = v;
    if (f) f.style.width = clamp(v, 0, 100) + "%";
  }

  function statusOf(id) { return state.status[id] || "unlisted"; }

  /* ---------------------------- map ------------------------------------ */
  function renderMap() {
    if (!svg) return;
    var cx = 280, cy = 280, R = 180;
    var focusPerson = (!state.locked && !state.finished) ? PEOPLE[state.round] : null;
    var edges = "";
    var nodes = "";

    nodes += '<g class="node node--desk reg-center" transform="translate(' + cx + "," + cy + ')">' +
      '<circle class="node__ring" r="43"></circle>' +
      '<circle class="node__disc" r="33"></circle>' +
      '<text class="node__glyph" y="5">LO</text>' +
      '<text class="node__label" y="59">Loyalty Office</text>' +
      '<text class="node__role" y="74">Director Hess</text>' +
      "</g>";

    PEOPLE.forEach(function (p, i) {
      var angle = (-90 + i * 60) * Math.PI / 180;
      var x = Math.round(cx + R * Math.cos(angle));
      var y = Math.round(cy + R * Math.sin(angle));
      var status = statusOf(p.id);
      if (status !== "unlisted") {
        edges += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '" class="reg-edge reg-edge--' + status + '"></line>';
      }
      var focus = focusPerson && focusPerson.id === p.id;
      var cls = "node reg-node reg-node--" + status + (focus ? " is-focus" : "");
      nodes += '<g class="' + cls + '" transform="translate(' + x + "," + y + ')">' +
        '<circle class="node__hit" r="34"></circle>' +
        '<circle class="node__ring" r="27"></circle>' +
        '<circle class="node__disc" r="20"></circle>' +
        '<text class="node__glyph" y="4">' + esc(p.glyph) + "</text>" +
        '<text class="node__label" y="45">' + esc(p.name) + "</text>" +
        '<text class="node__role" y="59">' + esc(p.role) + "</text>" +
        (focus ? '<text class="reg-node__focus" y="-37">SUMMONED</text>' : "") +
        "</g>";
    });

    svg.innerHTML = '<g class="reg-edge-layer">' + edges + "</g>" + nodes;
  }

  /* ---------------------------- desk ----------------------------------- */
  function requestHtml(p) {
    var order = ["report", "warn", "protect"];
    var buttons = order.map(function (key) {
      var a = ACTIONS[key];
      return '<button class="response response--' + a.tone + '" type="button" data-action="' + key + '">' +
        '<span class="response__mark">' + a.mark + "</span>" +
        '<span class="response__text">' + esc(a.label) + "</span>" +
        '<span class="response__chips">' + chipsFor(a.effects) + "</span>" +
        "</button>";
    }).join("");
    return '<div class="request">' +
      '<div class="request__from">Loyalty Office · Summons ' + (state.round + 1) + " of " + PEOPLE.length + "</div>" +
      "<h4>" + esc(p.name) + " — " + esc(p.role) + "</h4>" +
      '<div class="request__body">' + esc(p.detail) + "</div>" +
      '<div class="reg-memo"><span class="reg-memo__label">Director Hess\'s note</span>“' + esc(p.memo) + '”</div>' +
      '<div class="dispatch"><div class="dispatch__label">What do you do with the name?</div>' +
      '<div class="response-stack">' + buttons + "</div>" +
      '<div class="dispatch__foot">Report, warn, or protect. The register remembers every choice.</div></div></div>';
  }

  function readoutText() {
    if (state.compliance <= 15) return "<b>Your own file is open.</b> Someone in the Office is reading your correspondence before you do.";
    if (state.fear >= 65) return "<b>The register is a web.</b> Neighbors cross the street to avoid being seen greeting the wrong person.";
    if (state.solidarity >= 60 && state.fear <= 50) return "<b>The ward still has a pulse.</b> People visit each other's kitchens. Word travels faster than the Office.";
    return "<b>The Office has your file open.</b> Six names wait on the register. Each one is a small test of what the machine can ask of you.";
  }

  function renderRound() {
    var p = PEOPLE[state.round];
    if (turnEl) turnEl.textContent = "Summons " + (state.round + 1) + " of " + PEOPLE.length;
    setMeters();
    renderMap();
    if (readout) readout.innerHTML = readoutText();
    if (desk) desk.innerHTML = requestHtml(p);
  }

  function choose(actionKey) {
    if (state.locked || state.finished) return;
    state.locked = true;
    var p = PEOPLE[state.round], a = ACTIONS[actionKey];
    var before = { compliance: state.compliance, fear: state.fear, solidarity: state.solidarity };
    state.compliance = clamp(state.compliance + a.effects.compliance, 0, 100);
    state.fear = clamp(state.fear + a.effects.fear, 0, 100);
    state.solidarity = clamp(state.solidarity + a.effects.solidarity, 0, 100);
    var d = { compliance: state.compliance - before.compliance, fear: state.fear - before.fear, solidarity: state.solidarity - before.solidarity };
    var statusMap = { report: "denounced", warn: "warned", protect: "protected" };
    state.status[p.id] = statusMap[actionKey];
    if (state.compliance <= 0) state.purged = true;

    setMeters();
    renderMap();
    if (readout) readout.innerHTML = readoutText();

    Array.prototype.forEach.call(desk.querySelectorAll(".response"), function (b) {
      b.classList.add("is-spent");
      b.disabled = true;
    });

    var cons = document.createElement("div");
    var isLast = state.round === PEOPLE.length - 1;
    cons.className = "consequence consequence--" + a.tone;
    cons.innerHTML = "<p>" + esc(p[actionKey]) + "</p>" +
      '<div class="consequence__delta">Compliance ' + fmt(d.compliance) + " &nbsp;·&nbsp; Fear " + fmt(d.fear) +
      " &nbsp;·&nbsp; Solidarity " + fmt(d.solidarity) + "</div>" +
      '<span class="lesson-tie">' + esc(a.tie) + "</span>" +
      '<div class="btn-row" style="margin-top:14px;">' +
      '<button class="btn btn--primary btn--sm" id="loyaltyNext" type="button">' +
      (state.purged ? "Face the Director →" : isLast ? "Close the register →" : "Next summons →") + "</button></div>";
    desk.appendChild(cons);
  }

  function endingFor() {
    if (state.purged || state.compliance <= 0) {
      return {
        stamp: "Purged", title: "Removed from the Register",
        text: "You protected too many people, or warned too many names, and the arithmetic of the Office caught up with you. Director Hess signs your transfer without looking up. The register closes over your name — a small entry among many. The machine did not need you to be cruel. It only needed you to be useful, and this time you were not."
      };
    }
    if (state.fear >= 62 && state.solidarity <= 38) {
      return {
        stamp: "Captured", title: "Everyone Watches Everyone",
        text: "You gave the Office its names, and the Office gave the ward a lesson. People no longer need to be watched to behave: they watch each other, and they watch themselves. The register is not full — it is a web now, and everyone is on it."
      };
    }
    if (state.solidarity >= 56 && state.fear <= 50) {
      return {
        stamp: "Unlisted", title: "The Clerk Who Kept a Circle",
        text: "You kept a small circle of names off the register — a warning here, a signature there. It did not save the republic. It kept a few people's lives intact, and it kept proof that the Office was not all-powerful. That is not nothing. In a surveillance state, an unlisted name is a small free country."
      };
    }
    return {
      stamp: "Normalized", title: "The Office's Clerk",
      text: "You answered enough of the Office's questions to keep your desk, and swallowed enough of its answers to keep your name off the list. You told yourself the difference between reporting and warning was a real one. It was — for the people you warned. For the machine, both were receipts."
    };
  }

  function finish() {
    state.finished = true;
    if (turnEl) turnEl.textContent = "Register closed";
    var e = endingFor();
    renderMap();
    if (readout) readout.innerHTML = "<b>The register is closed for the night.</b> The Office will reopen it in the morning.";
    if (!desk) return;
    var listed = Object.keys(state.status).filter(function (k) { return state.status[k] === "denounced"; }).length;
    desk.innerHTML = '<div class="ending">' +
      '<div class="stamp stamp--big">' + esc(e.stamp) + "</div>" +
      "<h3>" + esc(e.title) + "</h3><p>" + esc(e.text) + "</p>" +
      '<div class="ending__verdict">Compliance ' + state.compliance + " · Fear " + state.fear + " · Solidarity " + state.solidarity +
      "<br />Names filed: " + listed + " of " + PEOPLE.length + "</div>" +
      '<div class="ending__tools">' +
      '<button class="btn btn--primary btn--sm" id="loyaltyDebrief" type="button">Go to the Debrief →</button>' +
      '<button class="btn btn--ghost btn--sm" id="loyaltyAgain" type="button">Open the register again</button>' +
      "</div></div>";
  }

  function reset() {
    state.round = 0;
    state.compliance = START.compliance; state.fear = START.fear; state.solidarity = START.solidarity;
    state.status = {};
    state.locked = false; state.finished = false; state.purged = false;
    renderRound();
  }

  if (desk) {
    desk.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("button") : null;
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute("data-action")) {
        choose(btn.getAttribute("data-action"));
      } else if (btn.id === "loyaltyNext") {
        state.round++;
        state.locked = false;
        if (state.purged || state.round >= PEOPLE.length) finish();
        else renderRound();
      } else if (btn.id === "loyaltyAgain") {
        reset();
      } else if (btn.id === "loyaltyDebrief") {
        if (window.Archive && window.Archive.goToStep) window.Archive.goToStep(3);
      }
    });
  }

  reset();
})();
