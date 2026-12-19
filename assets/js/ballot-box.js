/* =========================================================================
   Case File 06 — THE BALLOT BOX
   Run the Consul's 1918 election across six districts. Clean campaigns
   win few seats and keep Legitimacy; shortcuts win seats and drain it.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("ballotGame");
  if (!root) return;

  var desk = document.getElementById("ballotDesk");
  var stage = document.getElementById("ballotStage");
  var readout = document.getElementById("ballotReadout");
  var turnEl = document.getElementById("ballotTurn");

  var MAJORITY = 51;
  // The Consul's bloc opens 27 seats short of a majority: clean campaigns alone
  // win 21 more and lose the Assembly (Defeated); shortcuts are needed to reach 51.
  var START = { seats: 24, legitimacy: 72, rule: 66 };

  var ROUNDS = [
    {
      district: "Harbor Ward",
      body: "Dockworkers' ward. The opposition holds both harbor seats and the union hall. The bread committee meets every Thursday and nobody in it likes the Consul.",
      choices: [
        {
          tone: "clean", label: "Campaign on the ward's bread committee and hold a clean rally.",
          short: "Clean rally in the Harbor",
          effects: { seats: 3, legitimacy: 4, rule: 2 },
          consequence: "The rally is small and loud. The dockworkers argue with your speakers, then vote for two of them anyway. The ward stays opposition — but the vote is one nobody can call stolen.",
          tie: "A fair loss in one ward protects your standing in every other."
        },
        {
          tone: "partial", label: "Redraw the ward line so the dock streets join three inland parishes.",
          short: "Gerrymandered the harbor",
          effects: { seats: 7, legitimacy: -5, rule: -7 },
          consequence: "The new map looks like a lizard wearing a top hat. It is published in the official gazette at six in the morning, in fine print. The dockworkers are now outvoted in three separate districts.",
          tie: "Gerrymandering lets the map choose the voters' future before they reach the poll."
        },
        {
          tone: "corrupt", label: "Shut the dockworkers' halls on polling day “for public order.”",
          short: "Closed the dockworkers' halls",
          effects: { seats: 11, legitimacy: -11, rule: -12 },
          consequence: "Polling day in the Harbor is orderly as a drill yard. Two seats fall to your bloc. On Friday the union's newspaper prints a list of everyone who did not vote, and the list is long.",
          tie: "Suppression does not need to change a mind; it only needs to keep a body home."
        }
      ]
    },
    {
      district: "The Coal Belt",
      body: "Mining towns west of the city. A strike has run for six weeks. The miners' union voted against the war credit, and their candidates are popular and loud.",
      choices: [
        {
          tone: "clean", label: "Print the strike's demands and let the miners' candidates stand.",
          short: "Let the miners stand",
          effects: { seats: 4, legitimacy: 4, rule: 2 },
          consequence: "The miners' speeches are printed verbatim in the Ledger. Your candidate loses two pits and wins one, mostly on the war pension. Even the losing miners concede the vote was counted straight.",
          tie: "Allowing opponents to speak is expensive; it is also the price of consent."
        },
        {
          tone: "partial", label: "Postpone the strike vote until after the election; call it a “cooling-off period.”",
          short: "Postponed the strike vote",
          effects: { seats: 8, legitimacy: -6, rule: -8 },
          consequence: "The strike ballot is delayed 'at the request of the employer.' The miners' candidates spend the campaign explaining the calendar. Three seats turn your way in an atmosphere of grim suspicion.",
          tie: "Manipulating the timing of a vote is quieter than changing it — and just as effective."
        },
        {
          tone: "corrupt", label: "Declare the miners' union “foreign-funded” and seize its ballot lists.",
          short: "Seized the union's lists",
          effects: { seats: 12, legitimacy: -10, rule: -10 },
          consequence: "The union's office is padlocked, its lists piled in a police van. The seats come home. In the pit villages, the word 'election' stops meaning anything pleasant.",
          tie: "When the state labels its critics foreign, it turns disagreement into treason."
        }
      ]
    },
    {
      district: "The Sarn Quarter",
      body: "A printing and trading quarter. Nine thousand voters, a community bulletin in its own language, and a turnout the Interior Ministry has always been happy to ignore.",
      choices: [
        {
          tone: "clean", label: "Translate every platform and register voters at the community bulletin.",
          short: "Translated the platforms",
          effects: { seats: 2, legitimacy: 5, rule: 3 },
          consequence: "For the first time, every party's platform appears in the Sarn Quarter's own script. Turnout doubles. The quarter's two seats split, and a lot of people learn how a polling station works.",
          tie: "Inclusive elections cost the incumbent the ease of ignoring the excluded."
        },
        {
          tone: "partial", label: "Move the Sarn polling station outside the quarter; “administrative convenience.”",
          short: "Moved the polling station",
          effects: { seats: 6, legitimacy: -7, rule: -6 },
          consequence: "The new station is an hour's walk along a road with no shade. Turnout in the quarter falls by half. The turnout is legally fine; the people who did not appear are legally absent.",
          tie: "Voter suppression can work through distance, forms, and hours — not only through force."
        },
        {
          tone: "corrupt", label: "Split the Sarn Quarter across three rural districts.",
          short: "Split the Sarn Quarter",
          effects: { seats: 8, legitimacy: -7, rule: -9 },
          consequence: "The quarter's nine thousand voters wake up in three districts they have never visited. Their two seats disappear. A newspaper calls the new lines 'a tribute to administrative tidiness.'",
          tie: "Gerrymandering is most corrosive when it targets a community that can be made invisible."
        }
      ]
    },
    {
      district: "The Universities",
      body: "Students and professors have been holding meetings about the war budget. They are noisy, they read the ledger, and the Consul wants them quiet until polling day.",
      choices: [
        {
          tone: "clean", label: "Answer the students' questions at a public forum on the war budget.",
          short: "Faced the students",
          effects: { seats: 3, legitimacy: 4, rule: 3 },
          consequence: "The forum is hostile and useful. You lose the university's two seats, but a professor tells the Ledger you answered every question. The word 'honest' appears in print beside your name.",
          tie: "A government that can be questioned in public is harder to accuse of hiding the books."
        },
        {
          tone: "partial", label: "Withhold the university's maintenance grant until after the vote.",
          short: "Held back the grant",
          effects: { seats: 7, legitimacy: -6, rule: -7 },
          consequence: "The grant is 'under review.' Three professors stop speaking to the press; one stops speaking to students. The meetings become smaller, which was the point.",
          tie: "Using money the public already owes is a soft form of blackmail, and it works."
        },
        {
          tone: "corrupt", label: "Ask the High Court to disqualify the student league as “a foreign association.”",
          short: "Disqualified the student league",
          effects: { seats: 10, legitimacy: -10, rule: -14 },
          consequence: "Two friendly justices agree to hear the case on Monday and rule on Tuesday. The league is struck from the ballot. Three of its organizers are told they were never candidates.",
          tie: "Captured courts turn political attacks into completed legal formalities."
        }
      ]
    },
    {
      district: "Old Town",
      body: "Merchants and shopkeepers. They do not love the Consul and they do not love the opposition. They will follow whichever side looks like order.",
      choices: [
        {
          tone: "clean", label: "Publish the full war ledger and debate the merchants in the guildhall.",
          short: "Debated the ledger",
          effects: { seats: 5, legitimacy: 3, rule: 2 },
          consequence: "The guildhall debate runs three hours. The ledger is not pretty, but the merchants appreciate seeing it. Two of Old Town's four seats come your way on the strength of the accounting.",
          tie: "Transparency can win votes, not only lose them — when the alternative is mystery."
        },
        {
          tone: "partial", label: "Buy newspaper endorsements with the public information budget.",
          short: "Bought endorsements",
          effects: { seats: 8, legitimacy: -8, rule: -6 },
          consequence: "Three papers endorse your list in identical words on the same morning. The compositors notice the invoices and tell their friends. The seats come in; so does the word 'paid' on every doorstep.",
          tie: "Buying the press with public money is corruption with a receipt."
        },
        {
          tone: "corrupt", label: "Run a “secret plot” scare story in the party press on the eve of the vote.",
          short: "Ran the scare story",
          effects: { seats: 9, legitimacy: -9, rule: -8 },
          consequence: "The scare edition is printed at the party's own press on Thursday night. No one can name the plotters. Old Town wakes frightened enough to vote for the one man who says he will keep them safe.",
          tie: "Fear can win an election without changing how a single vote is cast."
        }
      ]
    },
    {
      district: "Veyra Central",
      body: "The capital's counting houses. On election night the whole republic reads the numbers as they arrive. This is the district where the result is made true — or made to look true.",
      choices: [
        {
          tone: "clean", label: "Let party agents and the press watch every box opened and counted.",
          short: "Open count",
          effects: { seats: 4, legitimacy: 4, rule: 3 },
          consequence: "The count takes until three in the morning. Every box is opened under the eyes of both parties' tellers. Your bloc falls one seat short in the capital and the republic believes the numbers.",
          tie: "A count everyone watches is worth more than one everyone is asked to trust."
        },
        {
          tone: "partial", label: "Appoint party men as poll watchers in the capital's poorer wards.",
          short: "Partisan poll watchers",
          effects: { seats: 7, legitimacy: -6, rule: -7 },
          consequence: "The party's ward captains check names, challenge voters, and mark tiny numbered lists. Turnout in the poor wards falls quietly. The capital's count is orderly and one-sided.",
          tie: "Making it harder for your opponents to vote is the oldest form of winning."
        },
        {
          tone: "corrupt", label: "Count the capital's ballots behind closed doors “for security.”",
          short: "Sealed the count",
          effects: { seats: 13, legitimacy: -16, rule: -17 },
          consequence: "The doors of the counting house close at nine and open at midnight with a result already typed. Veyra Central gives your bloc every seat. The city gives the result a name it will remember.",
          tie: "An election counted in secret is a ritual, not a choice."
        }
      ]
    }
  ];

  var state = { seats: START.seats, legitimacy: START.legitimacy, rule: START.rule, round: 0, log: [], locked: false, finished: false };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmt(n) { return n > 0 ? "+" + n : n < 0 ? "\u2212" + Math.abs(n) : "\u00b10"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var CHIP_META = {
    seats: { label: "Seats", goodUp: true },
    legitimacy: { label: "Legitimacy", goodUp: true },
    rule: { label: "Rule of law", goodUp: true }
  };

  function chipsFor(effects) {
    return Object.keys(effects).map(function (k) {
      var meta = CHIP_META[k], v = effects[k];
      var good = meta.goodUp ? v > 0 : v < 0;
      return '<span class="chip ' + (good ? "chip--good" : "chip--bad") + '">' + meta.label + " " + fmt(v) + "</span>";
    }).join("");
  }

  function setMeters() {
    setOne("ballotSeats", "ballotFillSeats", state.seats);
    setOne("ballotLegitimacy", "ballotFillLegitimacy", state.legitimacy);
    setOne("ballotRule", "ballotFillRule", state.rule);
  }
  function setOne(textId, fillId, v) {
    var t = document.getElementById(textId), f = document.getElementById(fillId);
    if (t) t.textContent = v;
    if (f) f.style.width = clamp(v, 0, 100) + "%";
  }

  /* ---------------------------- stage ---------------------------------- */
  function renderStage() {
    if (!stage) return;
    var seats = clamp(state.seats, 0, 100);
    var minor = Math.min(100 - seats, Math.max(4, Math.round((100 - seats) * 0.16)));
    var opp = 100 - seats - minor;
    var cells = "";
    for (var i = 0; i < 100; i++) {
      var cls = i < seats ? "seat seat--bloc" : i < seats + opp ? "seat seat--opp" : "seat seat--minor";
      if (i === MAJORITY - 1) cls += " seat--threshold";
      cells += '<i class="' + cls + '" title="Seat ' + (i + 1) + '"></i>';
    }
    stage.innerHTML = '<div class="ballot-board">' +
      '<div class="ballot-board__head"><span>The 100-seat Assembly</span><span>Majority: ' + MAJORITY + "</span></div>" +
      '<div class="seat-grid" aria-hidden="true">' + cells + "</div>" +
      '<div class="seat-legend">' +
      '<span><i class="seat-key seat--bloc"></i>Your bloc <b>' + seats + "</b></span>" +
      '<span><i class="seat-key seat--opp"></i>Opposition <b>' + opp + "</b></span>" +
      '<span><i class="seat-key seat--minor"></i>Minor parties <b>' + minor + "</b></span>" +
      "</div>" +
      '<div class="ballot-tally"><span>Your seats: <b>' + seats + "</b></span><span>Needed: <b>" + MAJORITY + "</b></span>" +
      '<span>' + (seats >= MAJORITY ? "Majority reached" : (MAJORITY - seats) + " seats short") + "</span></div>" +
      "</div>";
  }

  function requestHtml(r) {
    var buttons = r.choices.map(function (c, i) {
      return '<button class="response response--' + c.tone + '" type="button" data-choice="' + i + '">' +
        '<span class="response__mark">' + String.fromCharCode(65 + i) + "</span>" +
        '<span class="response__text">' + esc(c.label) + "</span>" +
        '<span class="response__chips">' + chipsFor(c.effects) + "</span>" +
        "</button>";
    }).join("");
    return '<div class="request">' +
      '<div class="request__from">Interior Ministry · District ' + (state.round + 1) + " of " + ROUNDS.length + " · " + esc(r.district) + "</div>" +
      "<h4>" + esc(r.district) + "</h4>" +
      '<div class="request__body">' + esc(r.body) + "</div>" +
      '<div class="dispatch"><div class="dispatch__label">How will you win this district?</div>' +
      '<div class="response-stack">' + buttons + "</div>" +
      '<div class="dispatch__foot">Every shortcut buys seats and spends legitimacy.</div></div></div>';
  }

  function readoutText() {
    if (state.finished) {
      if (state.seats < MAJORITY) return "<b>The count is in.</b> Your bloc fell short of a majority. The Consul's allies in the courts are already looking for another way to hold on.";
      if (state.legitimacy <= 35 || state.rule <= 30) return "<b>The count is in — and the city knows what it was.</b> The government has its majority; the republic has lost the habit of believing elections.";
      if (state.legitimacy >= 60 && state.rule >= 55) return "<b>The count is in and accepted.</b> You won a majority and the republic kept its referee. Both can be true at once.";
      return "<b>The count is in.</b> You have the seats. The crowd outside the counting house is not cheering.";
    }
    if (state.legitimacy <= 35) return "<b>The majority is being built on paper.</b> People are already saying the result is decided before the vote.";
    if (state.rule <= 35) return "<b>The courts are no longer pretending.</b> Every ruling now arrives pre-written.";
    if (state.seats >= MAJORITY) return "<b>A majority sits within reach.</b> The question is what kind of country wakes up to it.";
    return "<b>The Assembly has 100 seats.</b> Your bloc holds " + state.seats + ". " + (MAJORITY - state.seats) + " seats short of a majority.";
  }

  function renderRound() {
    var r = ROUNDS[state.round];
    if (turnEl) turnEl.textContent = "District " + (state.round + 1) + " of " + ROUNDS.length;
    setMeters();
    renderStage();
    if (readout) readout.innerHTML = readoutText();
    if (desk) desk.innerHTML = requestHtml(r);
  }

  function choose(idx) {
    if (state.locked || state.finished) return;
    state.locked = true;
    var r = ROUNDS[state.round], c = r.choices[idx];
    var before = { seats: state.seats, legitimacy: state.legitimacy, rule: state.rule };
    state.seats = clamp(state.seats + (c.effects.seats || 0), 0, 100);
    state.legitimacy = clamp(state.legitimacy + (c.effects.legitimacy || 0), 0, 100);
    state.rule = clamp(state.rule + (c.effects.rule || 0), 0, 100);
    var d = { seats: state.seats - before.seats, legitimacy: state.legitimacy - before.legitimacy, rule: state.rule - before.rule };
    state.log.push({ district: r.district, short: c.short, tone: c.tone });

    setMeters();
    renderStage();
    if (readout) readout.innerHTML = readoutText();

    Array.prototype.forEach.call(desk.querySelectorAll(".response"), function (b) {
      b.classList.add("is-spent");
      b.disabled = true;
    });

    var cons = document.createElement("div");
    var isLast = state.round === ROUNDS.length - 1;
    cons.className = "consequence consequence--" + c.tone;
    cons.innerHTML = "<p>" + esc(c.consequence) + "</p>" +
      '<div class="consequence__delta">Seats ' + fmt(d.seats) + " &nbsp;·&nbsp; Legitimacy " + fmt(d.legitimacy) +
      " &nbsp;·&nbsp; Rule of law " + fmt(d.rule) + "</div>" +
      '<span class="lesson-tie">' + esc(c.tie) + "</span>" +
      '<div class="btn-row" style="margin-top:14px;">' +
      '<button class="btn btn--primary btn--sm" id="ballotNext" type="button">' +
      (isLast ? "Watch the count →" : "Next district →") + "</button></div>";
    desk.appendChild(cons);
  }

  function endingFor() {
    if (state.seats < MAJORITY) {
      return {
        stamp: "Defeated", title: "The Count Goes Against You",
        text: "You kept your hands clean enough in enough places, and it cost you the Assembly. The Consul's circle does not intend to lose the government along with the vote. In the next file, the courts and the counting houses finish what the campaign could not. Losing an election is not the same as handing over power."
      };
    }
    if (state.legitimacy <= 35 || state.rule <= 30) {
      return {
        stamp: "Rigged", title: "The Election That Wasn't",
        text: "You hold the seats. The map, the halls, the watchers, and the sealed count did their quiet work. On paper it is a victory; in the wards it is a word people spit. A government that must rig every election has already lost the consent it needs to govern without force."
      };
    }
    if (state.legitimacy >= 60 && state.rule >= 55) {
      return {
        stamp: "Legitimate", title: "The Election That Held",
        text: "You fought hard, lost some wards, and let the count be watched. The republic still has a referee, and the losers believe the result. That is not weakness in a government; it is the only reason a government can be turned out of office without a coup."
      };
    }
    return {
      stamp: "Contested", title: "The Borrowed Majority",
      text: "You have the seats — and half the city thinks the count arranged them. The Assembly will pass your laws. The streets, the courts, and the next election will remember how you got there. A borrowed majority works until the lender asks for it back."
    };
  }

  function finish() {
    state.finished = true;
    if (turnEl) turnEl.textContent = "Count complete";
    setMeters();
    renderStage();
    if (readout) readout.innerHTML = readoutText();
    var e = endingFor();
    if (!desk) return;
    var seats = clamp(state.seats, 0, 100);
    desk.innerHTML = '<div class="ending">' +
      '<div class="stamp stamp--big">' + esc(e.stamp) + "</div>" +
      "<h3>" + esc(e.title) + "</h3><p>" + esc(e.text) + "</p>" +
      '<div class="ending__verdict">Seats ' + seats + " / 100 · Legitimacy " + state.legitimacy + " · Rule of law " + state.rule + "</div>" +
      '<div class="ending__tools">' +
      '<button class="btn btn--primary btn--sm" id="ballotDebrief" type="button">Go to the Debrief →</button>' +
      '<button class="btn btn--ghost btn--sm" id="ballotAgain" type="button">Run the election again</button>' +
      "</div></div>";
  }

  function reset() {
    state.seats = START.seats; state.legitimacy = START.legitimacy; state.rule = START.rule;
    state.round = 0; state.log = []; state.locked = false; state.finished = false;
    renderRound();
  }

  if (desk) {
    desk.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("button") : null;
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute("data-choice")) {
        choose(parseInt(btn.getAttribute("data-choice"), 10));
      } else if (btn.id === "ballotNext") {
        state.round++;
        state.locked = false;
        if (state.round >= ROUNDS.length) finish();
        else renderRound();
      } else if (btn.id === "ballotAgain") {
        reset();
      } else if (btn.id === "ballotDebrief") {
        if (window.Archive && window.Archive.goToStep) window.Archive.goToStep(3);
      }
    });
  }

  reset();
})();
