/* ══════════════════════════════════════════
   GBI Partners — App Scripts
   v0.5.0
   ══════════════════════════════════════════ */

(function () {
  "use strict";

  /* ─── Sticky Nav ─── */
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 20);
  });

  /* ─── Mobile Nav Toggle ─── */
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");

  toggle.addEventListener("click", function () {
    links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(links.classList.contains("open")));
    var spans = toggle.querySelectorAll("span");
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

  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      var spans = toggle.querySelectorAll("span");
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    });
  });

  /* ─── Accordion Toggle ─── */
  document.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var accordion = this.closest(".accordion");
      var isOpen = accordion.classList.contains("open");

      // Close all others in the same group
      var group = accordion.closest(".accordion-group");
      if (group) {
        group.querySelectorAll(".accordion.open").forEach(function (openAcc) {
          if (openAcc !== accordion) {
            openAcc.classList.remove("open");
            openAcc.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
          }
        });
      }

      // Toggle this one
      accordion.classList.toggle("open", !isOpen);
      this.setAttribute("aria-expanded", !isOpen);
    });
  });

  /* ─── Project Readiness Assessment ─── */
  var readinessForm = document.getElementById("readiness-form");
  var readinessCount = document.getElementById("readiness-count");
  var readinessMessage = document.getElementById("readiness-message");

  if (readinessForm) {
    var checkboxes = readinessForm.querySelectorAll(".readiness-check");
    var total = checkboxes.length;

    function updateReadiness() {
      var checked = readinessForm.querySelectorAll(".readiness-check:checked").length;
      readinessCount.textContent = checked;

      if (checked === 0) {
        readinessMessage.textContent = "Check off what you have available to see your readiness score.";
      } else if (checked <= 4) {
        readinessMessage.textContent = "We can help you prepare before implementation. Let\u2019s start with a discovery call.";
      } else if (checked <= 8) {
        readinessMessage.textContent = "You\u2019re making progress! A few more items and you\u2019ll be ready to begin.";
      } else if (checked <= 11) {
        readinessMessage.textContent = "Almost there! You have most of what we need to get started.";
      } else {
        readinessMessage.textContent = "Great! You\u2019re ready to begin. Schedule a discovery call and let\u2019s go.";
      }
    }

    checkboxes.forEach(function (cb) {
      cb.addEventListener("change", updateReadiness);
    });
  }

  /* ─── Scroll Fade-In ─── */
  var fadeTargets = document.querySelectorAll(
    ".card, .solution-card, .portfolio-card, .platform-card, " +
    ".start-step, .trust-stat, .contact-form-wrap, .contact-info, " +
    ".section-header, .split-content, .split-visual, " +
    ".partner-card, .download-card, .accordion, .readiness-wrap, .cs-philosophy, " +
    ".gw-card, .gw-vision-text, .gw-bridge-card, " +
    ".journey-step, .philosophy-text, .philosophy-outcomes, " +
    ".improving-layout, .improving-quote"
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
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  fadeTargets.forEach(function (el) {
    observer.observe(el);
  });

  /* ─── Smooth scroll ─── */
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
