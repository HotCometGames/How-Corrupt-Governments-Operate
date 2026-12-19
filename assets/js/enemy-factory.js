/* =========================================================================
   Case File 05 — THE ENEMY FACTORY
   Build a simulated propaganda campaign for the Ministry of Public
   Enlightenment: kicker, proof, face, rumor, decree, and finale.
   Unity rises as Empathy falls. All claims are fictional and false.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("enemyGame");
  if (!root) return;

  var desk = document.getElementById("enemyDesk");
  var posterEl = document.getElementById("enemyPoster");
  var readout = document.getElementById("enemyReadout");
  var turnEl = document.getElementById("enemyTurn");

  var START = { unity: 42, empathy: 55, truth: 60 };

  var STAGES = [
    {
      slot: "kicker", tag: "Opening", title: "Choose the Opening",
      body: "The Ministry needs a phrase to name the ward's unease — full employment, a distant war, a changing city. Before any policy, the public needs a heading to think inside.",
      choices: [
        {
          tone: "corrupt", poster: "THE SARN QUESTION",
          label: "“The Sarn Question”: name an entire community as the problem.",
          effects: { unity: 9, empathy: -10, truth: -10 },
          consequence: "The phrase is short enough to shout and vague enough to mean anything. By evening it is chalked on walls in three wards.",
          tie: "Scapegoating begins by turning a group of people into a question."
        },
        {
          tone: "partial", poster: "A CHANGING CITY",
          label: "“A changing city”: name the anxiety without naming a group.",
          effects: { unity: 4, empathy: -4, truth: -4 },
          consequence: "The phrase sounds reasonable. Everyone supplies their own answer, and it is usually the same one. The Ministry is pleased by the ambiguity.",
          tie: "Euphemism lets prejudice do the work without leaving a fingerprint."
        },
        {
          tone: "clean", poster: "THE RECORD",
          label: "“The record”: print the budget and let readers name the problem.",
          effects: { unity: -3, empathy: 6, truth: 8 },
          consequence: "The headline is dull and true. A few readers write letters about taxes. Nobody shouts the phrase in the street.",
          tie: "Not every anxiety needs an enemy; some need a ledger."
        }
      ]
    },
    {
      slot: "proof", tag: "Proof", title: "Choose the Proof",
      body: "A claim needs something that looks like evidence. The Ministry has a seized ledger with no signature, an unsigned rumor from the harbor, and a stack of boring public records that nobody has read aloud.",
      choices: [
        {
          tone: "corrupt", poster: "SEIZED LEDGER “PROVES” FOREIGN PLOT",
          label: "Print the seized ledger as a “foreign plot” — signature missing, pages dramatic.",
          effects: { unity: 8, empathy: -8, truth: -12 },
          consequence: "The ledger's numbers are actually a furniture inventory. No one checks. The word “proves” in the headline does all the work a trial would have done.",
          tie: "Evidence is not evidence of guilt; it is evidence that someone supplied the appearance of it."
        },
        {
          tone: "partial", poster: "UNVERIFIED RUMOR: “THEY” BUY UP THE HARBOR",
          label: "“Sources say”: run the rumor with a question mark at the end.",
          effects: { unity: 5, empathy: -6, truth: -8 },
          consequence: "The question mark is meant to protect the paper. Readers remember the rumor and forget the punctuation.",
          tie: "A question mark is not a shield when the headline is the only thing people repeat."
        },
        {
          tone: "clean", poster: "CITY RECORDS: SARN ENLISTMENT ABOVE AVERAGE",
          label: "Publish the public records: Sarn enlistment is above the ward average.",
          effects: { unity: -2, empathy: 4, truth: 9 },
          consequence: "The numbers do not just refuse the rumor; they show the Sarn Quarter has been filling the army's ranks while the Ministry looked for a villain. The Ministry asks for a different draft.",
          tie: "The simplest defence against a manufactured threat is the record."
        }
      ]
    },
    {
      slot: "face", tag: "Face", title: "Choose the Face",
      body: "A threat is easier to hate when it has one face. The Ministry wants a human symbol for the campaign — someone the city already knows and can recognize on a poster.",
      choices: [
        {
          tone: "corrupt", poster: "THE PRINTER: ISAAC SARN AND HIS “COMMUNITY BULLETIN”",
          label: "Put the printer Isaak Sarn on the poster: the face of the “question.”",
          effects: { unity: 7, empathy: -9, truth: -8 },
          consequence: "Sarn's bulletin printed births, prices, and a cricket score. The poster prints his photograph, his shop, and a word he never wrote: “They.”",
          tie: "Personalizing a group makes an abstract prejudice feel like a real person."
        },
        {
          tone: "partial", poster: "A “TYPICAL” SARN SHOPKEEPER, UNNAMED",
          label: "Use a “typical” shopkeeper — unnamed, drawn from the Ministry's imagination.",
          effects: { unity: 4, empathy: -5, truth: -5 },
          consequence: "The drawing is no one at all, which means readers can see anyone in it. The real shopkeepers on the Sarn Quarter find their windows painted with the same face.",
          tie: "A stereotype is easier to accept when it has no name to contradict it."
        },
        {
          tone: "clean", poster: "NO FACE — PUBLISH THE RECORDS WITHOUT A VILLAIN",
          label: "No face: publish the war-cost records without a villain.",
          effects: { unity: 0, empathy: 3, truth: 7 },
          consequence: "The Ministry's own artists complain the campaign lacks a villain. A few readers admit the war is expensive because war is expensive.",
          tie: "Refusing a villain is a choice, and it costs the story its drama."
        }
      ]
    },
    {
      slot: "rumor", tag: "Rumor", title: "Choose the Rumor",
      body: "Posters make the argument. Rumors make it ordinary. The Ministry wants a sentence neighbors will pass to each other over a fence, so that the idea travels without official theft.",
      choices: [
        {
          tone: "corrupt", poster: "WHY ARE THEIR SHOPS ALWAYS OPEN? “THEY” TAKE ORDERS FROM ELSEWHERE",
          label: "“Why are their shops always open?” — a rumor that they take orders from abroad.",
          effects: { unity: 8, empathy: -9, truth: -12 },
          consequence: "The shopkeepers are open because they are shopkeepers. No matter: the question mark does its work, and by Sunday the rumor has reached the coal belt.",
          tie: "A rumor that begins with a question can end as common knowledge."
        },
        {
          tone: "partial", poster: "THEY KEEP TO THEMSELVES — AN ODD, SEPARATE PEOPLE",
          label: "“They keep to themselves”: a polite observation about a “separate people.”",
          effects: { unity: 4, empathy: -4, truth: -4 },
          consequence: "The sentence reads like sociology. Its effect is to make the Sarn Quarter's ordinary privacy feel like a conspiracy.",
          tie: "Respectable prejudice does not sound like hate; it sounds like description."
        },
        {
          tone: "clean", poster: "THE SARN QUARTER'S SOLDIERS: A PROFILE",
          label: "“The Sarn Quarter's soldiers”: profile the neighborhood's enlisted men.",
          effects: { unity: -1, empathy: 6, truth: 8 },
          consequence: "The profile is full of names, wages, and a letter home from the eastern border. Readers can no longer picture the Sarn Quarter as a shadow.",
          tie: "Specific human detail is the natural enemy of a stereotype."
        }
      ]
    },
    {
      slot: "decree", tag: "Decree", title: "Choose the Decree",
      body: "The Ministry needs a policy to turn fear into paperwork. The War Office has prepared an internment order. The Loyalty Office has prepared a register. The courts have prepared objections nobody has read.",
      choices: [
        {
          tone: "corrupt", poster: "INTERN THE SARN QUARTER: “TEMPORARY SECURITY MEASURES”",
          label: "Intern the Sarn Quarter under “temporary security measures.”",
          effects: { unity: 9, empathy: -11, truth: -6 },
          consequence: "Soldiers seal three streets before dawn. The Ministry calls it temporary. The order has no expiry date — only an emergency.",
          tie: "Turning propaganda into policy is how a scapegoat becomes a prison."
        },
        {
          tone: "partial", poster: "REGISTER SARN RESIDENTS “FOR THEIR OWN PROTECTION”",
          label: "Register Sarn residents “for their own protection.”",
          effects: { unity: 5, empathy: -6, truth: -5 },
          consequence: "The register is a polite half-step: names, addresses, employment. Every other ward breathes easier, and the Office learns which doors open at night.",
          tie: "Lists are the bureaucracy of scapegoating. They make a target legible."
        },
        {
          tone: "clean", poster: "REFUSE THE INTERNMENT ORDER; PUBLISH THE LEGAL OBJECTION",
          label: "Refuse the internment order; publish the legal objection.",
          effects: { unity: -4, empathy: 8, truth: 9 },
          consequence: "The Director is overruled by a deputy who actually read the constitution. The order is postponed. The Ministry's allies call you soft; a Sarn printer calls you something better.",
          tie: "A single official who reads the law can be a guardrail — for a day."
        }
      ]
    },
    {
      slot: "call", tag: "Finale", title: "Choose the Finale",
      body: "One last image to close the campaign. The Ministry wants a rally at Consul Square. The printers have already set the type; they only need the final line.",
      choices: [
        {
          tone: "corrupt", poster: "ONE NATION, ONE VOICE — RALLY AT CONSUL SQUARE",
          label: "“ONE NATION, ONE VOICE” — a rally at Consul Square.",
          effects: { unity: 10, empathy: -8, truth: -5 },
          consequence: "Crowds fill the square with banners printed by the Ministry. The First Consul speaks for eleven minutes and names no policy at all. The crowd roars. It has been given a nation to belong to and a neighbor to blame.",
          tie: "Nationalism is most useful to a corrupt government when it supplies unity without accountability."
        },
        {
          tone: "partial", poster: "A QUIET “DAY OF UNITY”; THE MINISTRY PRINTS THE NUMBERS",
          label: "A quiet “Day of Unity” — the Ministry prints the crowd numbers itself.",
          effects: { unity: 4, empathy: -3, truth: -3 },
          consequence: "The Ministry reports 90,000 attendees. The police count 12,000. Both numbers are printed; readers believe whichever suits them. The campaign ends without a bang, and still works.",
          tie: "Manufactured consent does not need a stadium; it needs a number and a page."
        },
        {
          tone: "clean", poster: "A TOWN MEETING ON THE WAR BUDGET — WITH THE SARN UNION SPEAKING TOO",
          label: "A town meeting on the war budget — with the Sarn union speaking too.",
          effects: { unity: 1, empathy: 5, truth: 8 },
          consequence: "The meeting is loud, argumentative, and useful. A Sarn union delegate asks why the boot contract had no tender. The Ministry's poster artist quietly goes home.",
          tie: "Unity built on a shared argument is weaker than a rally — and far harder to break."
        }
      ]
    }
  ];

  var SLOTS = ["kicker", "proof", "face", "rumor", "decree", "call"];

  var state = { unity: START.unity, empathy: START.empathy, truth: START.truth, stage: 0, poster: {}, locked: false, finished: false };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmt(n) { return n > 0 ? "+" + n : n < 0 ? "\u2212" + Math.abs(n) : "\u00b10"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var CHIP_META = {
    unity: { label: "Unity", goodUp: false },
    empathy: { label: "Empathy", goodUp: true },
    truth: { label: "Truth", goodUp: true }
  };

  function chipsFor(effects) {
    return Object.keys(effects).map(function (k) {
      var meta = CHIP_META[k], v = effects[k];
      var good = meta.goodUp ? v > 0 : v < 0;
      return '<span class="chip ' + (good ? "chip--good" : "chip--bad") + '">' + meta.label + " " + fmt(v) + "</span>";
    }).join("");
  }

  function setMeters() {
    setOne("enemyEmpathy", "enemyFillEmpathy", state.empathy);
    setOne("enemyTruth", "enemyFillTruth", state.truth);
    setOne("enemyUnity", "enemyFillUnity", state.unity);
  }
  function setOne(textId, fillId, v) {
    var t = document.getElementById(textId), f = document.getElementById(fillId);
    if (t) t.textContent = v;
    if (f) f.style.width = clamp(v, 0, 100) + "%";
  }

  function renderPoster() {
    if (!posterEl) return;
    var tags = { kicker: "Opening", proof: "Proof", face: "Face", rumor: "Rumor", decree: "Decree", call: "Finale" };
    var lines = SLOTS.map(function (slot) {
      var val = state.poster[slot];
      var cls = "prop-line prop-line--" + slot + (val ? " is-filled" : "");
      return '<div class="' + cls + '"><span class="prop-line__tag">' + tags[slot] + "</span>" +
        '<span class="prop-line__text">' + (val ? esc(val) : "— awaiting copy —") + "</span></div>";
    }).join("");
    posterEl.innerHTML = '<div class="prop-poster">' +
      '<div class="prop-poster__mast">Ministry of Public Enlightenment · Veyra</div>' +
      '<div class="prop-poster__star">★</div>' +
      lines +
      '<div class="prop-poster__foot">Simulated propaganda · every claim above is invented and false</div>' +
      (state.finished ? '<div class="prop-poster__approved">Approved for distribution</div>' : "") +
      "</div>";
  }

  function requestHtml(s) {
    var buttons = s.choices.map(function (c, i) {
      return '<button class="response response--' + c.tone + '" type="button" data-choice="' + i + '">' +
        '<span class="response__mark">' + String.fromCharCode(65 + i) + "</span>" +
        '<span class="response__text">' + esc(c.label) + "</span>" +
        '<span class="response__chips">' + chipsFor(c.effects) + "</span>" +
        "</button>";
    }).join("");
    return '<div class="request">' +
      '<div class="request__from">Ministry of Public Enlightenment · Stage ' + (state.stage + 1) + " of " + STAGES.length + "</div>" +
      "<h4>" + esc(s.title) + "</h4>" +
      '<div class="request__body">' + esc(s.body) + "</div>" +
      '<div class="dispatch"><div class="dispatch__label">Choose the copy</div>' +
      '<div class="response-stack">' + buttons + "</div>" +
      '<div class="dispatch__foot">The poster fills in on the left. Watch Unity, Empathy, and Truth.</div></div></div>';
  }

  function readoutText() {
    if (state.empathy <= 28) return "<b>The poster has done its work.</b> Readers see a threat before they see a neighbor. The Ministry calls this clarity.";
    if (state.truth >= 68) return "<b>The record keeps interrupting.</b> Printers check the numbers; readers ask who profits from the panic.";
    if (state.unity >= 65) return "<b>The city is uniting.</b> Banners, crowds, a common enemy — and a war budget nobody has read.";
    return "<b>The campaign is taking shape.</b> Each line of copy makes the next one easier to print.";
  }

  function renderStage() {
    var s = STAGES[state.stage];
    if (turnEl) turnEl.textContent = "Stage " + (state.stage + 1) + " of " + STAGES.length;
    setMeters();
    renderPoster();
    if (readout) readout.innerHTML = readoutText();
    if (desk) desk.innerHTML = requestHtml(s);
  }

  function choose(idx) {
    if (state.locked || state.finished) return;
    state.locked = true;
    var s = STAGES[state.stage], c = s.choices[idx];
    var before = { unity: state.unity, empathy: state.empathy, truth: state.truth };
    state.unity = clamp(state.unity + (c.effects.unity || 0), 0, 100);
    state.empathy = clamp(state.empathy + (c.effects.empathy || 0), 0, 100);
    state.truth = clamp(state.truth + (c.effects.truth || 0), 0, 100);
    var d = { unity: state.unity - before.unity, empathy: state.empathy - before.empathy, truth: state.truth - before.truth };
    state.poster[s.slot] = c.poster;

    setMeters();
    renderPoster();
    if (readout) readout.innerHTML = readoutText();

    Array.prototype.forEach.call(desk.querySelectorAll(".response"), function (b) {
      b.classList.add("is-spent");
      b.disabled = true;
    });

    var cons = document.createElement("div");
    var isLast = state.stage === STAGES.length - 1;
    cons.className = "consequence consequence--" + c.tone;
    cons.innerHTML = "<p>" + esc(c.consequence) + "</p>" +
      '<div class="consequence__delta">Unity ' + fmt(d.unity) + " &nbsp;·&nbsp; Empathy " + fmt(d.empathy) +
      " &nbsp;·&nbsp; Truth " + fmt(d.truth) + "</div>" +
      '<span class="lesson-tie">' + esc(c.tie) + "</span>" +
      '<div class="btn-row" style="margin-top:14px;">' +
      '<button class="btn btn--primary btn--sm" id="enemyNext" type="button">' +
      (isLast ? "Send the poster to the presses →" : "Next piece of copy →") + "</button></div>";
    desk.appendChild(cons);
  }

  function endingFor() {
    if (state.empathy <= 30 && state.truth <= 45) {
      return {
        stamp: "Captured", title: "The Beloved Enemy",
        text: "The poster is everywhere. The Sarn Quarter has become a single face, a single question, a single threat — and the city feels simple for the first time in years. Unity built on a scapegoat is real unity, and it is borrowed against someone else's life. The Ministry did not need a lie that everyone believed. It only needed a lie that everyone repeated."
      };
    }
    if (state.truth >= 62 && state.empathy >= 62) {
      return {
        stamp: "Unbought", title: "The City That Refused the Mirror",
        text: "You held the copy to the record, and the poster never became a weapon. The Ministry is left with a pile of truthful, unexciting pages — which is another way of saying the public kept its neighbors. A nation that can tell a scapegoat from a cause is harder to capture."
      };
    }
    if (state.truth <= 38) {
      return {
        stamp: "Mobilized", title: "One Nation, One Voice",
        text: "The crowd is enormous, the flags are everywhere, and nobody remembers what the budget said. The campaign has made a nation that cheers on command — and a public that has stopped asking who is paying. Unity without truth is not a republic. It is a crowd waiting for its next order."
      };
    }
    return {
      stamp: "Compromised", title: "The Ministry's Draft",
      text: "Some lines were printed, some doubts were left in. The poster hangs in the gray space between propaganda and report: the Ministry got its image, and the record kept a few names. A half-built enemy is still a weapon lying on the table."
    };
  }

  function finish() {
    state.finished = true;
    if (turnEl) turnEl.textContent = "Poster approved";
    renderPoster();
    var e = endingFor();
    if (readout) readout.innerHTML = "<b>The presses are running.</b> The poster is finished. What it built is now in the ward.";
    if (!desk) return;
    desk.innerHTML = '<div class="ending">' +
      '<div class="stamp stamp--big">' + esc(e.stamp) + "</div>" +
      "<h3>" + esc(e.title) + "</h3><p>" + esc(e.text) + "</p>" +
      '<div class="ending__verdict">Final poster — Unity ' + state.unity + " · Empathy " + state.empathy + " · Truth " + state.truth + "</div>" +
      '<div class="ending__tools">' +
      '<button class="btn btn--primary btn--sm" id="enemyDebrief" type="button">Go to the Debrief →</button>' +
      '<button class="btn btn--ghost btn--sm" id="enemyAgain" type="button">Rebuild the poster</button>' +
      "</div></div>";
  }

  function reset() {
    state.unity = START.unity; state.empathy = START.empathy; state.truth = START.truth;
    state.stage = 0; state.poster = {}; state.locked = false; state.finished = false;
    renderStage();
  }

  if (desk) {
    desk.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("button") : null;
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute("data-choice")) {
        choose(parseInt(btn.getAttribute("data-choice"), 10));
      } else if (btn.id === "enemyNext") {
        state.stage++;
        state.locked = false;
        if (state.stage >= STAGES.length) finish();
        else renderStage();
      } else if (btn.id === "enemyAgain") {
        reset();
      } else if (btn.id === "enemyDebrief") {
        if (window.Archive && window.Archive.goToStep) window.Archive.goToStep(3);
      }
    });
  }

  reset();
})();
