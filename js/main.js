/* GSAP load animations. Content stays visible if GSAP fails to load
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

  // Heading fades up
  var heading = document.querySelector(".page-header");
  if (heading) {
    gsap.from(heading, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      delay: 0.15,
      ease: "power2.out"
    });
  }
})();
