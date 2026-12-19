/* Shared archive behaviours — no dependencies, file:// safe. */
(function () {
  "use strict";

  // Stamp the current year into any [data-year] element (archive flavour).
  document.querySelectorAll("[data-year]").forEach(function (el) {
    if (!el.textContent.trim()) el.textContent = new Date().getFullYear();
  });

  // Gentle fade-in for cards on the landing and index pages.
  // (Only opacity, so CSS rotations/transforms are preserved.)
  var revealTargets = document.querySelectorAll(".tile, .file-card");
  if ("IntersectionObserver" in window && revealTargets.length) {
    revealTargets.forEach(function (el) {
      el.style.opacity = "0";
      el.style.transition = "opacity .55s ease";
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  // Keyboard "j" / "k" to move between sub-lessons on chapter pages.
  window.Archive = window.Archive || {};
  window.Archive.onStepKeys = function (prev, next) {
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "button" || tag === "select") return;
      if (e.key === "ArrowRight" && typeof next === "function") next();
      if (e.key === "ArrowLeft" && typeof prev === "function") prev();
    });
  };
})();
