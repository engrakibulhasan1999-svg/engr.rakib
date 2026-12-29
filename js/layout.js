/* Injects the shared navbar and footer on every page.
   Active page is highlighted via body[data-page]. */
(function () {
  "use strict";

  var NAV_LINKS = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "about.html", label: "About", key: "about" },
    { href: "services.html", label: "Services", key: "services" },
    { href: "projects.html", label: "Projects", key: "projects" },
    { href: "blogs.html", label: "Blogs", key: "blogs" },
    { href: "contact.html", label: "Contact", key: "contact" }
  ];

  var currentPage = document.body.getAttribute("data-page") || "home";

  function isActive(key) {
    return key === currentPage ? " active" : "";
  }

  function linkHtml(l) {
    return '<a class="nav-link' + isActive(l.key) + '" href="' + l.href + '">' + l.label + "</a>";
  }

  function navHtml() {
    var links = NAV_LINKS.map(linkHtml).join("\n        ");
    return [
      '<header class="navbar" data-animate="nav">',
      '  <div class="navbar-inner">',
      '    <a class="nav-logo" href="index.html">Engr. <span class="logo-accent">Rakibul Hasan</span></a>',
      '    <nav class="nav-links" aria-label="Primary">',
      "        " + links,
      "    </nav>",
      '    <div class="nav-actions">',
      '      <button class="theme-toggle" type="button" aria-label="Toggle dark mode" title="Toggle theme">',
      '        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
      '        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
      "      </button>",
      '      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">',
      '        <span></span><span></span><span></span>',
      "      </button>",
      "    </div>",
      "  </div>",
      '  <div class="mobile-menu" id="mobile-menu" hidden>',
      "    " + links,
      "  </div>",
      "</header>"
    ].join("\n");
  }

  function footerHtml() {
    var footerLinks = NAV_LINKS.map(function (l) {
      return '<a class="footer-link' + isActive(l.key) + '" href="' + l.href + '">' + l.label + "</a>";
    }).join("\n        ");
    return [
      '<footer class="footer">',
      '  <div class="footer-inner">',
      '    <div>',
      '      <h4>Engr. Rakibul Hasan</h4>',
      "      <p>Civil engineering professional specializing in drafting, 3D visualization, estimation and site work.</p>",
      "    </div>",
      "    <div>",
      "      <h4>Quick Links</h4>",
      "        " + footerLinks,
      "    </div>",
      "    <div>",
      "      <h4>Contact</h4>",
      '      <p>Email: <a href="mailto:hello@example.com">hello@example.com</a></p>',
      '      <p>Phone: <a href="tel:+880000000000">+880 0000-000000</a></p>',
      "    </div>",
      "    <div>",
      "      <h4>Follow</h4>",
      '      <p><a href="#" rel="noopener">LinkedIn</a></p>',
      '      <p><a href="#" rel="noopener">Facebook</a></p>',
      '      <p><a href="#" rel="noopener">GitHub</a></p>',
      "    </div>",
      "  </div>",
      '  <div class="footer-bottom">',
      "    <p>&copy; " + new Date().getFullYear() + " Engr. Rakibul Hasan. All rights reserved.</p>",
      "  </div>",
      "</footer>"
    ].join("\n");
  }

  var navSlot = document.getElementById("site-nav");
  var footerSlot = document.getElementById("site-footer");

  if (navSlot) navSlot.innerHTML = navHtml();
  if (footerSlot) footerSlot.innerHTML = footerHtml();

  injectTopoBackground();
  initNavbarScrollState();
  initMobileMenu();
  initThemeToggle();

  /* Soft topographic contour lines — organic survey-map curves,
     concentrated near the edges, behind all content. */
  function injectTopoBackground() {
    if (document.querySelector(".topo-bg")) return;
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "topo-bg");
    svg.setAttribute("viewBox", "0 0 1440 900");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    var paths = [
      // left edge cluster
      "M-20,120 C80,100 140,160 220,140 S380,185 460,160",
      "M-20,265 C90,245 160,305 250,285 S400,325 480,305",
      "M-20,425 C100,405 170,465 260,445 S420,485 500,465",
      "M-20,600 C110,580 180,645 270,625 S430,665 520,645",
      // right edge cluster
      "M1460,85 C1380,105 1330,62 1250,82 S1100,42 1020,62",
      "M1460,245 C1370,265 1320,222 1240,242 S1080,212 1000,232",
      "M1460,435 C1380,455 1330,412 1250,432 S1100,402 1020,422",
      "M1460,645 C1370,665 1320,622 1240,642 S1080,612 1000,632",
      // top corners
      "M0,0 C120,32 240,10 360,42 S600,62 720,32",
      "M1440,0 C1320,42 1200,20 1080,52 S840,72 720,42",
      // bottom corners
      "M0,900 C140,858 300,892 460,856 S760,828 900,860",
      "M1440,900 C1300,852 1160,886 1020,848 S740,822 600,856"
    ];

    paths.forEach(function (d) {
      var p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });

    document.body.insertBefore(svg, document.body.firstChild);
  }

  /* Solid surface + shadow once the page is scrolled */
  function initNavbarScrollState() {
    var navbar = document.querySelector(".navbar");
    if (!navbar) return;
    var onScroll = function () {
      navbar.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    function setMenuOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("open", open);
      menu.hidden = !open;
    }
  }

  function initThemeToggle() {
    var btn = document.querySelector(".theme-toggle");
    if (!btn || typeof window.toggleTheme !== "function") return;
    btn.addEventListener("click", function () {
      window.toggleTheme();
    });
  }
})();
