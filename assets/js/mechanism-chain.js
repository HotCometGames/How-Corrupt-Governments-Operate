/* =========================================================================
   Case File 07 — THE MECHANISM CHAIN
   Interactive diagram of the six mechanisms of capture. Select a link in
   the chain, or step through with the previous/next buttons or the arrow
   keys. No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.getElementById("mechanismChain");
  if (!root) return;

  var detail = document.getElementById("chainDetail");
  var count = document.getElementById("chainCount");
  var links = Array.prototype.slice.call(root.querySelectorAll("[data-chain]"));
  var steps = Array.prototype.slice.call(root.querySelectorAll("[data-chain-step]"));
  if (!detail || !links.length) return;

  var LINKS = [
    {
      no: "01",
      name: "Ordinary Favors",
      file: "First seen · Case File 01 — The First Favor",
      body: "The smallest unit of capture is not a bribe. It is a favor that creates an obligation. A permit is expedited, a debt is remembered, a clerk is owed a lunch. Nobody has to ask for anything improper — the ledger of obligation keeps the account.",
      fed: "A network of officials who could be asked to look the other way. The people who later staffed the Press Bureau, signed the no-bid minutes, and renewed the emergency were not strangers; they were debtors.",
      bent: "Public tender and conflict-of-interest disclosure. When the same small circle owes favors in every direction, the rules are read by the people they were written to restrain."
    },
    {
      no: "02",
      name: "Information",
      file: "First seen · Case File 02 — The Captured Press",
      body: "Obligation could buy a signature, but not belief. The Press Bureau added the missing piece: a wartime review that decided which facts reached the public and framed the rest. No newspaper had to be closed; it only had to print what was stamped.",
      fed: "A public that saw the war through the Ministry's chosen angle — and a press that no longer carried the story of where the money was going.",
      bent: "The Press Law of 1871 — no prior restraint, no censorship before publication. Once the wire published only what was approved, the censor never had to issue another ban."
    },
    {
      no: "03",
      name: "Money",
      file: "First seen · Case File 03 — The Rigged Ledger",
      body: "Favors needed paying, and a captured press kept the payment quiet. The war budget supplied scale: a hundred million marks, only a handful of lines anyone could audit, and auditors chosen by the departments they checked.",
      fed: "Kickbacks, shell companies, and cost overruns dressed as fair prices — plus a War Ministry that had learned the ledger could be made to approve almost anything.",
      bent: "Competitive tender and independent audit. Sole-source emergency purchase, missing comparators, and watchdogs promoted to friendlier ministries."
    },
    {
      no: "04",
      name: "Fear",
      file: "First seen · Case File 04 — The Loyalty Machine",
      body: "Money bought compliance, not silence. For that the regime needed a different technology: a secret register of names, an anonymous form, and a city that could never be sure who was on the list.",
      fed: "Self-censorship, denunciation, and neighbors who stopped meeting, printing, teaching, and warning one another — because the Loyalty Office might have been reading.",
      bent: "Due process — the right to know the charge, face the accuser, and answer in open court — set aside by an emergency order renewed every six months."
    },
    {
      no: "05",
      name: "Division",
      file: "First seen · Case File 05 — The Manufactured Enemy",
      body: "Fear holds a city only when it has somewhere to point. The Ministry of Public Enlightenment took bread shortages, a failed loan, and an unread budget and gave them all a name: the Sarn — a fictional community, marked by language and quarter, made the explanation for everything.",
      fed: "A rally-round-the-flag unity that made the Consul look indispensable — and turned anyone who asked about the ledger into someone soft on the enemy.",
      bent: "Equal citizenship and the common facts a republic needs to argue with itself. A nation divided into loyal and suspect can no longer hold its government to account."
    },
    {
      no: "06",
      name: "Fake Legality",
      file: "First seen · Case File 06 — The Rubber Stamp",
      body: "Favors, money, fear, and division could seize power; to keep it without ruling by force, the regime needed the last two guardrails — the High Court and the ballot — to sign their own surrender.",
      fed: "Gerrymandered districts, suppressed turnout, a packed bench, and an election that was legal on every form and legitimate in almost no one's eyes. The loop closes: each step is now procedure.",
      bent: "Judicial independence and the impartial count. A court that owes its seat and an election run by the campaign are no longer referees; they are the scoreboard."
    }
  ];

  var current = 0;
  for (var i = 0; i < links.length; i++) {
    if (links[i].classList.contains("is-active")) {
      current = parseInt(links[i].getAttribute("data-chain"), 10) || 0;
      break;
    }
  }
  if (current < 0 || current >= LINKS.length) current = 0;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pad2(n) { return n < 10 ? "0" + n : String(n); }

  function detailHtml(item) {
    return '<div class="chain__file">' + esc(item.file) + "</div>" +
      "<h4>" + esc(item.no) + " · " + esc(item.name) + "</h4>" +
      "<p>" + esc(item.body) + "</p>" +
      '<div class="chain__grid">' +
        '<div class="chain__cell"><b>What it fed</b><span>' + esc(item.fed) + "</span></div>" +
        '<div class="chain__cell chain__cell--bent"><b>Guardrail that bent</b><span>' + esc(item.bent) + "</span></div>" +
      "</div>";
  }

  function select(index, animate) {
    if (index < 0 || index >= LINKS.length) return;
    current = index;
    links.forEach(function (btn) {
      var idx = parseInt(btn.getAttribute("data-chain"), 10);
      var on = idx === current;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    detail.innerHTML = detailHtml(LINKS[current]);
    detail.classList.remove("is-fresh");
    if (animate !== false) {
      void detail.offsetWidth;
      detail.classList.add("is-fresh");
    }
    if (count) count.textContent = pad2(current + 1) + " / " + pad2(LINKS.length);
  }

  links.forEach(function (btn) {
    btn.addEventListener("click", function () {
      select(parseInt(btn.getAttribute("data-chain"), 10), true);
    });
  });

  steps.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var delta = parseInt(btn.getAttribute("data-chain-step"), 10) || 0;
      var next = (current + delta + LINKS.length) % LINKS.length;
      select(next, true);
    });
  });

  root.addEventListener("keydown", function (e) {
    var key = e.key;
    if (key !== "ArrowLeft" && key !== "ArrowRight") return;
    var target = e.target;
    if (!target || !target.hasAttribute || !target.hasAttribute("data-chain")) return;
    e.preventDefault();
    var next = (current + (key === "ArrowRight" ? 1 : -1) + LINKS.length) % LINKS.length;
    select(next, true);
    if (links[next] && links[next].focus) links[next].focus();
  });

  select(current, false);
})();
