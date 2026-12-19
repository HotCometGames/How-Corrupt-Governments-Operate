/* =========================================================================
   Case File 01 — sub-lesson navigation.
   Exposes Archive.goToStep so the simulations can hand off to the debrief.
   No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var lessons = Array.prototype.slice.call(document.querySelectorAll(".lesson"));
  var stepBtns = Array.prototype.slice.call(document.querySelectorAll("[data-step-btn]"));
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var railPos = document.getElementById("railPos");
  var current = 0;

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
      nextBtn.disabled = (i === lessons.length - 1);
      nextBtn.textContent = (i === lessons.length - 1) ? "End of File" : "Next →";
    }
    if (railPos) railPos.textContent = "Sub-lesson " + (i + 1) + " of " + lessons.length;
    if (doScroll !== false) {
      var body = document.querySelector(".chapter__body");
      if (body) {
        var y = body.getBoundingClientRect().top + window.pageYOffset - 74;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }

  stepBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      show(parseInt(b.getAttribute("data-step-btn"), 10));
    });
  });
  if (prevBtn) prevBtn.addEventListener("click", function () { show(current - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { show(current + 1); });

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
