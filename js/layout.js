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
      '      <a class="btn btn-primary" href="assets/resume/resume.pdf" download="Rakibul-Hasan-Resume.pdf">Download Resume</a>',
      '      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">',
      '        <span></span><span></span><span></span>',
      "      </button>",
      "    </div>",
      "  </div>",
      '  <div class="mobile-menu" id="mobile-menu" hidden>',
      "    " + links,
      '    <div class="mobile-actions">',
      '      <a class="btn btn-primary" href="assets/resume/resume.pdf" download="Rakibul-Hasan-Resume.pdf">Download Resume</a>',
      "    </div>",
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

  initMobileMenu();
  initThemeToggle();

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
