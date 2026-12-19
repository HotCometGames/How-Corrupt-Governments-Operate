/* =========================================================================
   Chapter page navigation — shared by Case Files 02–07.
   Exposes Archive.goToStep so simulations can hand off to the debrief.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var lessons = Array.prototype.slice.call(document.querySelectorAll(".lesson"));
  var stepBtns = Array.prototype.slice.call(document.querySelectorAll("[data-step-btn]"));
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var nextHref = nextBtn ? nextBtn.getAttribute("data-next-href") : null;
  var nextLabel = nextBtn ? nextBtn.getAttribute("data-next-label") : null;
  var railPos = document.getElementById("railPos");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 0;
  if (!lessons.length) return;

  function show(i, doScroll) {
    if (i < 0 || i >= lessons.length) return;
    current = i;
    lessons.forEach(function (sec, idx) { sec.classList.toggle("is-active", idx === i); });
    stepBtns.forEach(function (b, idx) {
      b.classList.toggle("is-active", idx === i);
      b.classList.toggle("is-done", idx < i);
    });
    if (prevBtn) prevBtn.disabled = (i === 0);
    if (nextBtn) {
      var last = (i === lessons.length - 1);
      nextBtn.disabled = last && !nextHref;
      nextBtn.textContent = last
        ? (nextHref ? (nextLabel || "Continue →") : "End of File")
        : "Next →";
    }
    if (railPos) railPos.textContent = "Sub-lesson " + (i + 1) + " of " + lessons.length;
    if (doScroll !== false) {
      var body = document.querySelector(".chapter__body");
      if (body) {
        var y = body.getBoundingClientRect().top + window.pageYOffset - 74;
        window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
  }

  stepBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      show(parseInt(b.getAttribute("data-step-btn"), 10));
    });
  });
  if (prevBtn) prevBtn.addEventListener("click", function () { show(current - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () {
    if (current === lessons.length - 1 && nextHref) {
      window.location.href = nextHref;
      return;
    }
    show(current + 1);
  });

  window.Archive = window.Archive || {};
  window.Archive.goToStep = show;

  if (window.Archive.onStepKeys) {
    window.Archive.onStepKeys(
      function () { show(current - 1); },
      function () { show(current + 1); }
    );
  }

  show(0, false);
})();
