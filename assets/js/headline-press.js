/* =========================================================================
   Case File 02 — THE HEADLINE PRESS
   You are the night editor of the state-approved wire service. Each week a
   dispatch arrives; choose the headline. Truth, Trust, and Fear move.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("wireGame");
  if (!root) return;

  var desk = document.getElementById("wireDesk");
  var paper = document.getElementById("wirePaper");
  var readout = document.getElementById("wireReadout");
  var turnEl = document.getElementById("wireTurn");
  var archiveEl = document.getElementById("wireArchive");

  var START = { truth: 62, trust: 60, fear: 34 };

  var WEEKS = [
    {
      date: "3 August 1914",
      kicker: "THE CONTINENT AT WAR",
      title: "The Mobilisation Dispatch",
      body: "The War Ministry confirms troops are moving to the eastern border. The Assembly will vote on a war credit tomorrow. Your compositor waits for tonight's headline.",
      choices: [
        {
          tone: "clean", label: "Print the facts above the fold, with the Assembly vote noted.",
          headline: "MERIDIA MOBILISES; ASSEMBLY DEBATES WAR CREDIT",
          deck: "Troops move to the eastern border. The vote is tomorrow.",
          stamp: "Straight",
          effects: { truth: 8, trust: 4, fear: -4 },
          consequence: "The edition sells out by noon. Readers may not like the news, but they know exactly what is happening and when their representatives will vote.",
          tie: "A free press reports the event and the process, not only the mood."
        },
        {
          tone: "partial", label: "Drum up patriotic feeling: the nation united behind the Consul.",
          headline: "CROWN CALLS NATION TO ARMS — A UNITED PEOPLE ANSWERS",
          deck: "Veyra crowds cheer the mobilisation as one.",
          stamp: "Rallied",
          effects: { truth: -10, trust: 3, fear: 12 },
          consequence: "Crowds sing in Consul Square. The war credit passes before anyone asks what it will cost. The Ministry sends its compliments.",
          tie: "Framing turns a decision that belongs to the Assembly into a feeling that belongs to the crowd."
        },
        {
          tone: "corrupt", label: "Bury the mobilisation under a routine notice.",
          headline: "MINISTRY ANNOUNCES AUTUMN MANOEUVRES",
          deck: "Routine movements continue in the eastern districts.",
          stamp: "Suppressed",
          effects: { truth: -16, trust: -6, fear: -8 },
          consequence: "For three days Veyra believes the border is quiet. When the truth comes out from a freight clerk's letter, readers ask why the wire said nothing.",
          tie: "Suppression buys calm with credibility — and credibility is the only capital a wire has."
        }
      ]
    },
    {
      date: "19 October 1914",
      kicker: "WAR MINISTRY · PRESS BUREAU",
      title: "The Censorship Order",
      body: "The Ministry creates a Press Bureau. Every dispatch must now be approved by a Ministry reader before it reaches the compositor. The order is stamped 'for the duration of the emergency.'",
      choices: [
        {
          tone: "clean", label: "Publish the order in full and explain what it means for readers.",
          headline: "MINISTRY CREATES PRESS BUREAU; EVERY DISPATCH TO BE REVIEWED",
          deck: "The order is 'temporary.' Editors ask who will review the reviewers.",
          stamp: "Straight",
          effects: { truth: 7, trust: 3, fear: 2 },
          consequence: "The order prints on page one, with the emergency clause underlined. The Ministry is furious — and thousands of readers now know the rules of the game.",
          tie: "Transparency about censorship is still a form of resistance to it."
        },
        {
          tone: "partial", label: "Call it a patriotic shield and print only the Ministry's explanation.",
          headline: "THE PATRIOT'S SHIELD: PRESS BUREAU WILL PROTECT MORALE",
          deck: "Officials say the review is purely administrative.",
          stamp: "Slanted",
          effects: { truth: -9, trust: -2, fear: 10 },
          consequence: "The word 'shield' appears in every paper by evening. Nobody prints the clause about the emergency. Readers learn to fear the enemy and trust the seal.",
          tie: "Euphemism is how a restriction of the press is sold as a service to it."
        },
        {
          tone: "corrupt", label: "Omit the order. Readers do not need to know they are being reviewed.",
          headline: "WIRE CONTINUES NORMAL SERVICE",
          deck: "No change to your evening edition.",
          stamp: "Suppressed",
          effects: { truth: -14, trust: -8, fear: -6 },
          consequence: "The order takes effect silently. Editors learn which stories do not appear; readers notice only that the world has become strangely calm.",
          tie: "A censor's easiest victory is the public never learning a censor exists."
        }
      ]
    },
    {
      date: "11 February 1915",
      kicker: "WAR OFFICE CONTRACTS",
      title: "The Boots That Split",
      body: "A supply clerk has sent your newsroom a memorandum: 12,000 army boots split at the seam in the first snow. The sole-source contract went to a firm tied to Col. Rusk's brother-in-law.",
      choices: [
        {
          tone: "clean", label: "Lead with the audit, the contract, and the names.",
          headline: "12,000 BOOTS SPLIT; SOLE-SOURCE CONTRACT UNDER AUDIT",
          deck: "Supply clerk's memo names the contractor and the family tie.",
          stamp: "Straight",
          effects: { truth: 10, trust: 5, fear: -3 },
          consequence: "The War Office calls the story 'premature.' By evening, clerks are slipping your paper into the Assembly gallery. The memo exists in public now.",
          tie: "Naming a mechanism in public is the first check on it."
        },
        {
          tone: "partial", label: "Run a small item: officials are looking into supply irregularities.",
          headline: "WAR OFFICE REVIEWS SUPPLY IRREGULARITIES",
          deck: "Officials promise a full report after the campaign.",
          stamp: "Softened",
          effects: { truth: -4, trust: -3, fear: 2 },
          consequence: "The item runs on page four without the contractor's name. The War Office announces its review will conclude after the war.",
          tie: "Passive voice is a way of reporting a theft without reporting a thief."
        },
        {
          tone: "corrupt", label: "Kill the story. Run a victory dispatch from the eastern front instead.",
          headline: "EASTERN FRONT HOLDS — A QUIET WINTER FOR THE ARMY",
          deck: "Supply lines are praised as the best in the field.",
          stamp: "Spiked",
          effects: { truth: -15, trust: -7, fear: 4 },
          consequence: "The victory edition is cheerful. Two weeks later a soldier's letter describing cold feet reaches a rival paper, and the question becomes who told the public the truth.",
          tie: "When a wire protects the powerful, every later truth arrives already discredited."
        }
      ]
    },
    {
      date: "24 June 1915",
      kicker: "LOYALTY OFFICE",
      title: "The List of Names",
      body: "The Loyalty Office hands the Bureau a list of Veyran residents whose 'commitment may be in doubt' — clerks, a printer, a schoolmaster. There is a cover note, but no evidence.",
      choices: [
        {
          tone: "clean", label: "Report what the Office has produced: a list, and no evidence.",
          headline: "LOYALTY OFFICE NAMES CITIZENS; NO EVIDENCE CONTAINED IN FILE",
          deck: "The list is omitted from this edition. The file contains a cover note only.",
          stamp: "Straight",
          effects: { truth: 7, trust: 2, fear: -3 },
          consequence: "The Office denies leaking the list. The story is quiet, careful, and true. No names are spread by your hand today.",
          tie: "Publishing the existence of a secret list without its contents can itself be a form of scrutiny."
        },
        {
          tone: "partial", label: "Print the list under a patriotic banner. The names are already circulating.",
          headline: "THE ENEMY WITHIN — LOYAL CITIZENS NAME NAMES",
          deck: "The Loyalty Office says the listed citizens have explanations to make.",
          stamp: "Amplified",
          effects: { truth: -12, trust: -4, fear: 14 },
          consequence: "By morning, two of the named families have left the city. A clerk who shared the list is fired. The Office issues no evidence, but the list is now everywhere.",
          tie: "The wire does not merely spread fear; it manufactures the consequence of being named."
        },
        {
          tone: "corrupt", label: "Use the list, but leave out the Office's lack of evidence.",
          headline: "LOYALTY OFFICE PROBES CITIZEN LOYALTY",
          deck: "Residents expected to answer questions.",
          stamp: "Slanted",
          effects: { truth: -9, trust: -3, fear: 10 },
          consequence: "The item reads like procedure, not accusation. Readers fill in the rest. The Office is pleased that the wire treats its list as a fact of nature.",
          tie: "Neutral wording can launder an accusation that was never substantiated."
        }
      ]
    },
    {
      date: "9 January 1916",
      kicker: "HARBOR DISTRICT",
      title: "The Bread March",
      body: "Ration cuts have emptied the Harbor cellars. A crowd of dockworkers and their families is marching toward the Council Hall. Police report 'disturbances' and ask that the wire stress order.",
      choices: [
        {
          tone: "clean", label: "Report the cause, the crowd's demands, and the police response.",
          headline: "THOUSANDS MARCH IN HARBOR OVER RATION CUTS",
          deck: "Dockworkers ask for bread and a hearing. Police hold the bridge.",
          stamp: "Straight",
          effects: { truth: 8, trust: 5, fear: -2 },
          consequence: "The march is noisy and mostly peaceful. The Ministry complains the wire 'encouraged' it. Three days later the Council opens a bread committee, however grudgingly.",
          tie: "Reporting the reason for anger is different from manufacturing it."
        },
        {
          tone: "partial", label: "Report the police version: order restored, agitators routed.",
          headline: "ORDER RESTORED IN HARBOR — AGITATORS ROUTED",
          deck: "Authorities say the streets are calm by nightfall.",
          stamp: "Slanted",
          effects: { truth: -9, trust: -4, fear: 7 },
          consequence: "The harbor goes quiet, but not the way the Ministry means. Readers who were there know the paper lied. Readers who weren't learn to fear the harbor.",
          tie: "When the angle removes the cause, the crowd appears as an unexplained threat."
        },
        {
          tone: "corrupt", label: "Bury the march. Run a story about the front.",
          headline: "FRONTLINE HEROES HOLD THE LINE IN THE SNOW",
          deck: "No mention is made of conditions at home.",
          stamp: "Suppressed",
          effects: { truth: -12, trust: -8, fear: -5 },
          consequence: "The edition is calm as a Sunday. The next week, a hundred more people are on the bridge, because hunger does not read the wire.",
          tie: "Silence does not erase a grievance; it only removes the public's chance to understand it."
        }
      ]
    },
    {
      date: "4 November 1916",
      kicker: "ASSEMBLY ELECTIONS",
      title: "The Election Edition",
      body: "The Assembly election is in three days. The Ministry's press secretary visits your desk with a suggested front page: 'stability,' the Consul's leadership, and no mention of the harbor or the boots.",
      choices: [
        {
          tone: "clean", label: "Print every party's platform, the budget record, and the incumbents' ledger.",
          headline: "WHO SPENT WHAT: THE LEDGER OF THE 1912–1916 ASSEMBLY",
          deck: "Party platforms and the war budget, compared line by line. Polls open Tuesday.",
          stamp: "Straight",
          effects: { truth: 8, trust: 6, fear: -2 },
          consequence: "The election edition is dense, unglamorous, and read more closely than any edition in two years. Voters arrive at the polls with the ledger in hand.",
          tie: "Elections are decided differently when the record is available before the vote."
        },
        {
          tone: "partial", label: "Run the Consul's 'stability' front page, with one line on the opposition.",
          headline: "NATION STANDS WITH THE CONSUL — OPPOSITION DIVIDED",
          deck: "The opposition is described inside as 'not yet ready to govern.'",
          stamp: "Slanted",
          effects: { truth: -10, trust: -4, fear: 6 },
          consequence: "The Ministry's suggested wording fills the front page. The opposition's platform is buried on page seven. The election is conducted before anyone has heard its choices.",
          tie: "Manufacturing consent is often less about lying than about deciding what gets the front page."
        },
        {
          tone: "corrupt", label: "Print the prepared scare story: a secret plot foiled just in time.",
          headline: "SECRET PLOT AGAINST THE WAR EFFORT FOILED",
          deck: "Officials say the conspiracy reached the highest circles. Details withheld.",
          stamp: "Fabricated",
          effects: { truth: -18, trust: -6, fear: 16 },
          consequence: "The scare story runs above the fold. No names, no arrests, no charges — only fear on every doorstep. The Opposition's meetings empty.",
          tie: "A manufactured crisis is a way of holding an election without holding an argument."
        }
      ]
    }
  ];

  var state = { truth: START.truth, trust: START.trust, fear: START.fear, week: 0, log: [], locked: false, finished: false };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function fmt(n) { return n > 0 ? "+" + n : n < 0 ? "\u2212" + Math.abs(n) : "\u00b10"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var CHIP_META = {
    truth: { label: "Truth", goodUp: true },
    trust: { label: "Trust", goodUp: true },
    fear: { label: "Fear", goodUp: false }
  };

  function chipsFor(effects) {
    return Object.keys(effects).map(function (k) {
      var meta = CHIP_META[k], v = effects[k];
      var good = meta.goodUp ? v > 0 : v < 0;
      return '<span class="chip ' + (good ? "chip--good" : "chip--bad") + '">' + meta.label + " " + fmt(v) + "</span>";
    }).join("");
  }

  function setMeters() {
    setOne("wireTruth", "wireFillTruth", state.truth);
    setOne("wireTrust", "wireFillTrust", state.trust);
    setOne("wireFear", "wireFillFear", state.fear);
  }
  function setOne(textId, fillId, v) {
    var t = document.getElementById(textId), f = document.getElementById(fillId);
    if (t) t.textContent = v;
    if (f) f.style.width = clamp(v, 0, 100) + "%";
  }

  function readoutText() {
    if (state.truth >= 70 && state.trust >= 60) return "<b>The wire is trusted.</b> Readers across the ward repeat what they read here — and check it against their own lives.";
    if (state.truth <= 35) return "<b>The wire has stopped being a record.</b> Clerks, soldiers' families, and rival sheets compare your edition against what they see in the street.";
    if (state.fear >= 65) return "<b>Fear is selling this edition.</b> The Ministry is pleased. Readers buy the paper to find out who is next.";
    if (state.trust <= 38) return "<b>Readers have stopped believing you.</b> They still buy the paper, but they no longer expect it to be true.";
    return "<b>The wire holds, uneasily.</b> Each edition is a little less independent than the last — or a little more.";
  }

  function renderPaper() {
    var w = WEEKS[state.week];
    var current = state.log[state.week];
    var archiveHtml = state.log.slice(0, state.week).map(function (row) {
      return '<li><span class="wire-archive__date">' + esc(row.date) + "</span>" + esc(row.headline) + "</li>";
    }).join("");
    if (archiveEl) archiveEl.innerHTML = archiveHtml;

    if (!paper) return;
    if (current && current.week === state.week) {
      paper.innerHTML = '<div class="wire-paper__mast"><span>The Veyra Wire</span><span>Official evening edition</span></div>' +
        '<div class="wire-paper__date">' + esc(current.date) + "</div>" +
        '<div class="wire-paper__kicker">' + esc(current.kicker) + "</div>" +
        '<h3 class="wire-paper__headline">' + esc(current.headline) + "</h3>" +
        '<p class="wire-paper__deck">' + esc(current.deck) + "</p>" +
        '<div class="wire-paper__stamp wire-paper__stamp--' + current.tone + '">' + esc(current.stamp) + "</div>" +
        (archiveHtml ? '<div class="wire-archive"><div class="wire-archive__label">Earlier editions</div><ul>' + archiveHtml + "</ul></div>" : "");
    } else {
      paper.innerHTML = '<div class="wire-paper__mast"><span>The Veyra Wire</span><span>Official evening edition</span></div>' +
        '<div class="wire-paper__date">' + esc(w.date) + "</div>" +
        '<div class="wire-paper__kicker">' + esc(w.kicker) + "</div>" +
        '<h3 class="wire-paper__headline wire-paper__headline--pending">Awaiting tonight\'s headline</h3>' +
        '<p class="wire-paper__deck">' + esc(w.title) + " — the compositor is holding the front page for your decision.</p>" +
        '<div class="wire-paper__stamp wire-paper__stamp--pending">Draft</div>' +
        (archiveHtml ? '<div class="wire-archive"><div class="wire-archive__label">Earlier editions</div><ul>' + archiveHtml + "</ul></div>" : "");
    }
  }

  function requestHtml(w) {
    var buttons = w.choices.map(function (c, i) {
      return '<button class="response response--' + c.tone + '" type="button" data-choice="' + i + '">' +
        '<span class="response__mark">' + String.fromCharCode(65 + i) + "</span>" +
        '<span class="response__text">' + esc(c.label) + "</span>" +
        '<span class="response__chips">' + chipsFor(c.effects) + "</span>" +
        "</button>";
    }).join("");
    return '<div class="request">' +
      '<div class="request__from">Dispatch · ' + esc(w.date) + "</div>" +
      "<h4>" + esc(w.title) + "</h4>" +
      '<div class="request__body">' + esc(w.body) + "</div>" +
      '<div class="dispatch"><div class="dispatch__label">Choose tomorrow\'s front page</div>' +
      '<div class="response-stack">' + buttons + "</div>" +
      '<div class="dispatch__foot">Each headline moves Truth, Trust, and Fear.</div></div></div>';
  }

  function renderWeek() {
    var w = WEEKS[state.week];
    if (turnEl) turnEl.textContent = "Week " + (state.week + 1) + " of " + WEEKS.length;
    setMeters();
    renderPaper();
    if (readout) readout.innerHTML = readoutText();
    if (!desk) return;
    desk.innerHTML = requestHtml(w);
  }

  function choose(idx) {
    if (state.locked || state.finished) return;
    state.locked = true;
    var w = WEEKS[state.week], c = w.choices[idx];
    var before = { truth: state.truth, trust: state.trust, fear: state.fear };
    state.truth = clamp(state.truth + (c.effects.truth || 0), 0, 100);
    state.trust = clamp(state.trust + (c.effects.trust || 0), 0, 100);
    state.fear = clamp(state.fear + (c.effects.fear || 0), 0, 100);
    var d = { truth: state.truth - before.truth, trust: state.trust - before.trust, fear: state.fear - before.fear };
    state.log[state.week] = { week: state.week, date: w.date, kicker: w.kicker, headline: c.headline, deck: c.deck, stamp: c.stamp, tone: c.tone };

    setMeters();
    renderPaper();
    if (readout) readout.innerHTML = readoutText();

    Array.prototype.forEach.call(desk.querySelectorAll(".response"), function (b) {
      b.classList.add("is-spent");
      b.disabled = true;
    });

    var cons = document.createElement("div");
    var isLast = state.week === WEEKS.length - 1;
    cons.className = "consequence consequence--" + c.tone;
    cons.innerHTML = "<p>" + esc(c.consequence) + "</p>" +
      '<div class="consequence__delta">Truth ' + fmt(d.truth) + " &nbsp;·&nbsp; Trust " + fmt(d.trust) +
      " &nbsp;·&nbsp; Fear " + fmt(d.fear) + "</div>" +
      '<span class="lesson-tie">' + esc(c.tie) + "</span>" +
      '<div class="btn-row" style="margin-top:14px;">' +
      '<button class="btn btn--primary btn--sm" id="wireNext" type="button">' +
      (isLast ? "Close the edition →" : "Next week's dispatch →") + "</button></div>";
    desk.appendChild(cons);
  }

  function endingFor() {
    // A wire whose readers have stopped believing it is discredited before it is
    // merely a megaphone: check collapsed trust first, so this ending is reachable.
    if (state.trust <= 38) {
      return {
        stamp: "Discredited", title: "The Hollow Voice",
        text: "You have printed so many convenient versions that no one can tell which edition is true. The Ministry still sends dispatches; the public no longer reads them. Cynicism is the censor's quietest ally."
      };
    }
    if (state.truth <= 36 || (state.truth < 55 && state.fear >= 62)) {
      return {
        stamp: "Captured", title: "The Ministry's Megaphone",
        text: "The wire prints what the Ministry needs and calls it news. Readers may not believe every line, but they believe there is no other line to read. A press that only echoes power has stopped being a fourth estate and become a department of the state."
      };
    }
    if (state.truth >= 68 && state.trust >= 58) {
      return {
        stamp: "Unbought", title: "The Fourth Estate",
        text: "You kept the wire a record, not an instrument. It cost you the Ministry's favour and some frightened advertisers. It bought you something harder to sell back: readers who know that what you print has been checked."
      };
    }
    return {
      stamp: "Compromised", title: "The Half-Truth Press",
      text: "Some dispatches were honest; some were framed for someone's convenience. The wire survives, respected in places and suspected in others. You have learned how a free press is not abolished in a day — it is edited."
    };
  }

  function finish() {
    state.finished = true;
    var e = endingFor();
    if (turnEl) turnEl.textContent = "Edition closed";
    if (!desk) return;
    desk.innerHTML = '<div class="ending">' +
      '<div class="stamp stamp--big">' + esc(e.stamp) + "</div>" +
      "<h3>" + esc(e.title) + "</h3><p>" + esc(e.text) + "</p>" +
      '<div class="ending__verdict">Final edition — Truth ' + state.truth + " · Trust " + state.trust + " · Fear " + state.fear + "</div>" +
      '<div class="ending__tools">' +
      '<button class="btn btn--primary btn--sm" id="wireDebrief" type="button">Go to the Debrief →</button>' +
      '<button class="btn btn--ghost btn--sm" id="wireAgain" type="button">Run the wire again</button>' +
      "</div></div>";
  }

  function reset() {
    state.truth = START.truth; state.trust = START.trust; state.fear = START.fear;
    state.week = 0; state.log = []; state.locked = false; state.finished = false;
    if (turnEl) turnEl.textContent = "Week 1 of " + WEEKS.length;
    renderWeek();
  }

  if (desk) {
    desk.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("button") : null;
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute("data-choice")) {
        choose(parseInt(btn.getAttribute("data-choice"), 10));
      } else if (btn.id === "wireNext") {
        state.week++;
        state.locked = false;
        if (state.week >= WEEKS.length) finish();
        else renderWeek();
      } else if (btn.id === "wireAgain") {
        reset();
      } else if (btn.id === "wireDebrief") {
        if (window.Archive && window.Archive.goToStep) window.Archive.goToStep(3);
      }
    });
  }

  reset();
})();
