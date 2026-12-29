/* GSAP animations. Content stays visible if GSAP fails to load
   or prefers-reduced-motion is set. */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  // Navbar slides down on load
  var navbar = document.querySelector(".navbar");
  if (navbar) {
    gsap.from(navbar, {
      y: -30,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out"
    });
  }

  // Page heading / hero copy fades up
  var heading = document.querySelector(".page-header, .hero-copy");
  if (heading) {
    gsap.from(heading, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      delay: 0.15,
      ease: "power2.out"
    });
  }

  // ScrollTrigger reveals
  var reveals = gsap.utils.toArray("[data-reveal]");
  reveals.forEach(function (el) {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      }
    });
  });

  // Timeline line draws on scroll (about page)
  var timelineLine = document.querySelector(".timeline-line");
  var timeline = document.querySelector(".timeline");
  if (timelineLine && timeline) {
    gsap.set(timelineLine, { scaleY: 0 });
    gsap.to(timelineLine, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: timeline,
        start: "top 70%",
        end: "bottom 60%",
        scrub: 0.4
      }
    });
  }

  // Hero building elevation line drawing (home page only)
  var svg = document.getElementById("elevation-drawing");
  var visual = document.getElementById("hero-visual");
  if (svg && visual) {
    var shapes = svg.querySelectorAll("path, line, rect");
    var drawn = [];

    shapes.forEach(function (el) {
      try {
        var len = el.getTotalLength();
        if (!len) return;
        el.style.strokeDasharray = len;
        el.style.strokeDashoffset = len;
        drawn.push({ el: el, len: len });
      } catch (e) {
        /* element does not support getTotalLength — leave as-is */
      }
    });

    if (drawn.length) {
      var tl = gsap.timeline({ delay: 0.4 });
      drawn.forEach(function (item, i) {
        tl.to(item.el, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: "power1.inOut"
        }, i * 0.08);
      });
    }

    // Subtle parallax on mouse move — disabled on touch devices
    var finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer) {
      var xTo = gsap.quickTo(svg, "x", { duration: 0.6, ease: "power2.out" });
      var yTo = gsap.quickTo(svg, "y", { duration: 0.6, ease: "power2.out" });

      visual.addEventListener("mousemove", function (e) {
        var rect = visual.getBoundingClientRect();
        var dx = (e.clientX - rect.left) / rect.width - 0.5;
        var dy = (e.clientY - rect.top) / rect.height - 0.5;
        xTo(dx * 14);
        yTo(dy * 10);
      });

      visual.addEventListener("mouseleave", function () {
        xTo(0);
        yTo(0);
      });
    }
  }
})();
