/* =========================================================================
   Case File 01 — THE EVIDENCE BOARD
   Drag concept labels from the drawer onto the documents they explain.
   Threads are drawn as each concept is filed; the debrief reveals the
   reasoning behind every match. No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var board = document.getElementById("evidenceBoard");
  if (!board) return;

  var pool = document.getElementById("conceptPool");
  var cardsEl = document.getElementById("evidenceCards");
  var threadSvg = document.getElementById("boardThreads");
  var progress = document.getElementById("boardProgress");
  var result = document.getElementById("quizResult");
  var gradeBtn = document.getElementById("gradeBtn");
  var shuffleBtn = document.getElementById("shuffleBtn");

  var DEFAULT_EVIDENCE = [
    {
      id: "favors",
      label: "Ordinary Favors",
      sub: "Reciprocity · the first currency",
      text: "“Make a call.” A junior clerkship appears for a son who failed the exam by two marks. Everyone agrees it is a small kindness.",
      explain: "The record shows corruption arriving as small, defensible favors. Dramatic coups and single bribes are the rare, cinematic version — the slower, more common path is reciprocity."
    },
    {
      id: "clientelism",
      label: "Clientelism",
      sub: "Patron ↔ client",
      text: "A party clerk keeps the ledgers for nineteen years. In return, the clerk's son is placed on the payroll. Both sides know exactly what was exchanged, and neither writes it down.",
      explain: "Clientelism is the patron–client relationship: the powerful provide favors, jobs, or benefits, and the client returns loyalty and political support."
    },
    {
      id: "normalization",
      label: "Normalization",
      sub: "The slippery slope",
      text: "By the fifth request no one asks whether this is still acceptable. The only questions are who is owed what, and when it will be called in.",
      explain: "A bribe is a single transaction. A favor is a relationship. The relationship creates continuing obligation and normalizes each next step — which is harder to resist and harder to see."
    },
    {
      id: "obligation",
      label: "Obligation",
      sub: "The invisible debt",
      text: "The ledger records no amount owed. It does not need to. The people who were helped remember, and the officials who helped them remember too.",
      explain: "Obligation is the invisible debt a favor creates. It has no paperwork — which is precisely what makes it a powerful tool of capture."
    },
    {
      id: "guardrails",
      label: "Guardrails",
      sub: "Recusal · independent oversight",
      text: "One official stepped away from the boot contract and put the reason in writing. The lowest bidder won. The boots held through the winter.",
      explain: "Rules that force officials to step away from decisions where they have a private interest — plus independent review — protect against capture better than trusting anyone's character."
    }
  ];

  var CONFIG = window.ARCHIVE_EVIDENCE || {};
  var EVIDENCE = CONFIG.evidence || DEFAULT_EVIDENCE;
  var ROMAN = CONFIG.roman || ["I", "II", "III", "IV", "V"];
  var RECOVERED = CONFIG.recovered || "Recovered 1918";
  var SLOT_TEXT = CONFIG.slotText || "Drop the concept that explains this document";
  var order = EVIDENCE.map(function (_, i) { return i; });
  var selected = null;
  var dragConcept = null;

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function shuffle() {
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = order[i]; order[i] = order[j]; order[j] = t;
    }
  }

  function render() {
    pool.innerHTML = order.map(function (i) {
      var e = EVIDENCE[i];
      return '<button class="concept-chip" type="button" data-concept="' + e.id + '">' +
        "<b>" + esc(e.label) + "</b><span>" + esc(e.sub) + "</span></button>";
    }).join("");

    cardsEl.innerHTML = EVIDENCE.map(function (e, i) {
      return '<article class="evidence-card" data-evidence="' + e.id + '">' +
        '<div class="evidence-card__top"><span>Exhibit ' + ROMAN[i] + "</span><span>" + esc(RECOVERED) + "</span></div>" +
        '<p class="evidence-card__text">' + esc(e.text) + "</p>" +
        '<div class="evidence-card__slot" data-slot="' + e.id + '"><span>' + esc(SLOT_TEXT) + "</span></div>" +
        '<div class="explain" data-explain="' + e.id + '">' + esc(e.explain) + "</div>" +
        "</article>";
    }).join("");

    bindChips();
    bindCards();
    updateProgress();
  }

  function bindChips() {
    Array.prototype.forEach.call(pool.querySelectorAll(".concept-chip"), function (chip) {
      chip.addEventListener("click", function () {
        if (chip.disabled) return;
        if (selected === chip.getAttribute("data-concept")) {
          selected = null;
          chip.classList.remove("is-selected");
          return;
        }
        selected = chip.getAttribute("data-concept");
        Array.prototype.forEach.call(pool.querySelectorAll(".concept-chip"), function (c) { c.classList.remove("is-selected"); });
        chip.classList.add("is-selected");
      });

      chip.addEventListener("pointerdown", function (e) {
        if (chip.disabled) return;
        var sx = e.clientX, sy = e.clientY, moved = false, ghost = null;
        dragConcept = chip.getAttribute("data-concept");
        var move = function (ev) {
          if (!moved && Math.sqrt(Math.pow(ev.clientX - sx, 2) + Math.pow(ev.clientY - sy, 2)) > 7) {
            moved = true;
            ghost = document.createElement("div");
            ghost.className = "concept-ghost";
            ghost.textContent = chip.querySelector("b").textContent;
            document.body.appendChild(ghost);
            document.body.classList.add("is-dragging-token");
          }
          if (moved) {
            ghost.style.left = ev.clientX + "px";
            ghost.style.top = ev.clientY + "px";
            var under = document.elementFromPoint(ev.clientX, ev.clientY);
            var card = under && under.closest ? under.closest(".evidence-card") : null;
            Array.prototype.forEach.call(cardsEl.querySelectorAll(".evidence-card"), function (c) { c.classList.remove("is-drop"); });
            if (card && !card.getAttribute("data-assigned")) card.classList.add("is-drop");
          }
        };
        var up = function (ev) {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          var under = document.elementFromPoint(ev.clientX, ev.clientY);
          var card = moved && under && under.closest ? under.closest(".evidence-card") : null;
          if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
          document.body.classList.remove("is-dragging-token");
          Array.prototype.forEach.call(cardsEl.querySelectorAll(".evidence-card"), function (c) { c.classList.remove("is-drop"); });
          dragConcept = null;
          if (card) assign(dragConcept || chip.getAttribute("data-concept"), card);
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      });
    });
  }

  function bindCards() {
    Array.prototype.forEach.call(cardsEl.querySelectorAll(".evidence-card"), function (card) {
      card.addEventListener("click", function () {
        var concept = dragConcept || selected;
        if (!concept || card.getAttribute("data-assigned")) return;
        assign(concept, card);
      });
    });
  }

  function assign(conceptId, card) {
    if (!conceptId || card.getAttribute("data-assigned")) return;
    var chip = pool.querySelector('[data-concept="' + conceptId + '"]');
    if (!chip || chip.disabled) return;
    card.setAttribute("data-assigned", conceptId);
    var label = chip.querySelector("b").textContent;
    card.querySelector(".evidence-card__slot").innerHTML = '<span class="filed-stamp">FILED · ' + esc(label) + "</span>";
    chip.disabled = true;
    chip.classList.add("is-used", "is-selected");
    selected = null;
    result.classList.remove("is-shown");
    drawThreads();
    updateProgress();
  }

  function updateProgress() {
    var n = cardsEl.querySelectorAll('[data-assigned]').length;
    if (progress) progress.textContent = n + " / " + EVIDENCE.length + " filed";
  }

  function drawThreads() {
    if (!threadSvg) return;
    var br = board.getBoundingClientRect();
    threadSvg.setAttribute("viewBox", "0 0 " + br.width + " " + br.height);
    threadSvg.innerHTML = "";
    Array.prototype.forEach.call(cardsEl.querySelectorAll('[data-assigned]'), function (card) {
      var chip = pool.querySelector('[data-concept="' + card.getAttribute("data-assigned") + '"]');
      var slot = card.querySelector(".evidence-card__slot");
      if (!chip || !slot) return;
      var a = chip.getBoundingClientRect(), b = slot.getBoundingClientRect();
      var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", a.right - br.left);
      line.setAttribute("y1", a.top + a.height / 2 - br.top);
      line.setAttribute("x2", b.left + 14 - br.left);
      line.setAttribute("y2", b.top + b.height / 2 - br.top);
      line.setAttribute("class", "thread");
      threadSvg.appendChild(line);
      var dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", b.left + 14 - br.left);
      dot.setAttribute("cy", b.top + b.height / 2 - br.top);
      dot.setAttribute("r", 3);
      dot.setAttribute("class", "thread-dot");
      threadSvg.appendChild(dot);
    });
  }

  function grade() {
    var score = 0;
    Array.prototype.forEach.call(cardsEl.querySelectorAll(".evidence-card"), function (card) {
      var assigned = card.getAttribute("data-assigned");
      var correct = assigned === card.getAttribute("data-evidence");
      card.classList.add(correct ? "is-correct" : "is-wrong");
      if (correct) score++;
      if (!correct && assigned) {
        var chip = pool.querySelector('[data-concept="' + card.getAttribute("data-evidence") + '"]');
        if (chip) card.querySelector(".evidence-card__slot").innerHTML =
          '<span class="filed-stamp">SHOULD BE · ' + esc(chip.querySelector("b").textContent) + "</span>";
      }
      var ex = card.querySelector(".explain");
      if (ex) ex.classList.add("is-shown");
    });
    result.textContent = "File sealed — " + score + " of " + EVIDENCE.length + " concepts matched correctly. " +
      (score === EVIDENCE.length ? "The record is in order." : "Read the notes attached to each exhibit, then file them again.");
    result.classList.add("is-shown");
  }

  function clear() {
    selected = null;
    Array.prototype.forEach.call(pool.querySelectorAll(".concept-chip"), function (c) {
      c.disabled = false;
      c.classList.remove("is-used", "is-selected");
    });
    Array.prototype.forEach.call(cardsEl.querySelectorAll(".evidence-card"), function (card) {
      card.removeAttribute("data-assigned");
      card.classList.remove("is-correct", "is-wrong", "is-drop");
      card.querySelector(".evidence-card__slot").innerHTML = "<span>" + esc(SLOT_TEXT) + "</span>";
      var ex = card.querySelector(".explain");
      if (ex) ex.classList.remove("is-shown");
    });
    result.classList.remove("is-shown");
    drawThreads();
    updateProgress();
  }

  if (gradeBtn) gradeBtn.addEventListener("click", grade);
  if (shuffleBtn) shuffleBtn.addEventListener("click", function () { clear(); shuffle(); render(); });
  window.addEventListener("resize", drawThreads);

  shuffle();
  render();
})();
