/* =========================================================================
   Case File 08 — THE NEXT MORNING
   Cinematic epilogue: scroll reveals and a reading-progress rule.
   Progressive enhancement only. No dependencies. Works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var reveals = Array.prototype.slice.call(document.querySelectorAll("[data-cine-reveal]"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;

  if (!reveals.length || reduceMotion || !canObserve) {
    root.classList.remove("cine-anim");
    reveals.forEach(function (el) { el.classList.add("is-seen"); });
    window.__cineReady = true;
  } else {
    try {
      // Stagger each scene's reveal slightly, so a scene arrives like a sequence
      // of shots rather than all at once. Hero and end card included. Keep the
      // stagger short so text never feels like it is waiting on an animation.
      document.querySelectorAll(".cine-hero, .cine-scene, .cine-end").forEach(function (scene) {
        var items = Array.prototype.slice.call(scene.querySelectorAll("[data-cine-reveal]"));
        items.forEach(function (el, i) {
          el.style.setProperty("--rd", Math.min(i * 35, 140) + "ms");
        });
      });

      // Reveal as soon as an item is anywhere near the viewport: a little
      // before it enters (bottom margin) and with no visibility threshold, so
      // text in the lower half of the screen appears immediately.
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-seen");
          io.unobserve(entry.target);
        });
      }, { threshold: 0, rootMargin: "0px 0px 15% 0px" });

      reveals.forEach(function (el) { io.observe(el); });
      // Only mark ready once observation is actually armed. If anything above
      // throws, the inline failsafe in chapter-8.html reveals the page instead.
      window.__cineReady = true;
    } catch (err) {
      // If observation fails for any reason, show the page rather than hide it.
      root.classList.remove("cine-anim");
      reveals.forEach(function (el) { el.classList.add("is-seen"); });
      window.__cineReady = true;
    }
  }

  /* ------------------------- reading progress ------------------------- */
  var bar = document.getElementById("cineProgress");
  var ticking = false;

  function update() {
    ticking = false;
    if (!bar) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.pageYOffset || document.documentElement.scrollTop || 0) / max : 0;
    pct = Math.max(0, Math.min(1, pct));
    bar.style.width = (pct * 100).toFixed(2) + "%";
  }

  function queue() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  window.addEventListener("load", update);
  update();
})();
