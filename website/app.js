/* ══════════════════════════════════════════
   GBI Digital Gateway — App Scripts
   Prototype v0.3.0
   ══════════════════════════════════════════ */

(function () {
  "use strict";

  /* ─── Sticky Nav ─── */
  const nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 20);
  });

  /* ─── Mobile Nav Toggle ─── */
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");

  toggle.addEventListener("click", function () {
    links.classList.toggle("open");
    // Animate hamburger to X
    const spans = toggle.querySelectorAll("span");
    if (links.classList.contains("open")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });

  // Close mobile nav on link click
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      const spans = toggle.querySelectorAll("span");
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    });
  });

  /* ─── Scroll Fade-In ─── */
  // Add .fade-in to all major content blocks
  var fadeTargets = document.querySelectorAll(
    ".card, .dash-card, .intake-step, .workflow-card, .roadmap-item, " +
    ".security-item, .portal-preview, .split-visual, .section-header"
  );
  fadeTargets.forEach(function (el) {
    el.classList.add("fade-in");
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  fadeTargets.forEach(function (el) {
    observer.observe(el);
  });

  /* ─── Dashboard Counter Animation ─── */
  function animateCounter(elementId, target, suffix, duration) {
    var el = document.getElementById(elementId);
    if (!el) return;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var ease = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(start + (target - start) * ease);
      el.textContent = current + (suffix || "");
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function animateBar(elementId, targetWidth, delay) {
    setTimeout(function () {
      var el = document.getElementById(elementId);
      if (el) el.style.width = targetWidth;
    }, delay || 200);
  }

  // Trigger dashboard animations when section scrolls into view
  var dashSection = document.getElementById("dashboard");
  var dashAnimated = false;

  if (dashSection) {
    var dashObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !dashAnimated) {
            dashAnimated = true;
            animateCounter("docs-count", 47, "", 1200);
            animateCounter("open-count", 8, "", 1000);
            animateCounter("workflow-pct", 67, "%", 1400);
            animateBar("docs-bar", "90%", 300);
            animateBar("open-bar", "35%", 400);
            animateBar("workflow-bar", "67%", 500);
            dashObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    dashObserver.observe(dashSection);
  }

  /* ─── Smooth scroll for all anchor links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

})();
