/* Projects page + home featured section.
   Reads from window.PROJECTS (js/projects-data.js) — no fetch,
   so everything works when index.html is opened directly. */
(function () {
  "use strict";

  // `const PROJECTS` in projects-data.js is a lexical global (not a
  // window property), so reference it directly with a typeof guard.
  var projects = (typeof PROJECTS !== "undefined" && PROJECTS) || [];
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function softwareList(sw) {
    return (sw || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  }

  function sampleBadge(p) {
    return p.isSample ? '<span class="sample-badge">Sample</span>' : "";
  }

  /* ---------- Card markup (shared by grid + home featured) ---------- */

  function cardHtml(p, variant) {
    if (variant === "work") {
      // Home page "Featured work" card style
      return '<article class="card work-card" data-project-id="' + esc(p.id) + '">' +
        '<div class="work-media">' +
          '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" loading="lazy">' +
          sampleBadge(p) +
        "</div>" +
        '<div class="work-body">' +
          "<h3>" + esc(p.title) + "</h3>" +
          "<p>" + esc(p.category) + "</p>" +
          '<a class="card-link" href="projects.html">View project &rarr;</a>' +
        "</div>" +
      "</article>";
    }

    // Projects page grid card
    return '<article class="card project-card" data-project-id="' + esc(p.id) + '">' +
      '<div class="project-media">' +
        '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" loading="lazy">' +
        sampleBadge(p) +
      "</div>" +
      '<div class="project-body">' +
        "<h3>" + esc(p.title) + "</h3>" +
        '<p class="project-cat">' + esc(p.category) + "</p>" +
        '<p class="project-sw">' + esc((p.software || []).join(", ")) + "</p>" +
        '<button class="btn btn-ghost project-open" type="button" data-project-id="' + esc(p.id) + '">View Details</button>' +
      "</div>" +
    "</article>";
  }

  function findProject(id) {
    for (var i = 0; i < projects.length; i++) {
      if (projects[i].id === id) return projects[i];
    }
    return null;
  }

  /* ---------- Featured work on home page ---------- */

  function renderFeatured() {
    var root = document.getElementById("featured-grid");
    if (!root) return;
    var featured = projects.slice(0, 3);
    root.innerHTML = featured.map(function (p) { return cardHtml(p, "work"); }).join("");
    root.querySelectorAll(".work-open").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = findProject(btn.getAttribute("data-project-id"));
        if (p) openModal(p);
      });
    });
  }

  /* ---------- Projects grid + filters ---------- */

  var grid = document.getElementById("projects-grid");
  var filterBar = document.getElementById("project-filters");
  var currentFilter = "All";

  function visibleProjects() {
    if (currentFilter === "All") return projects;
    return projects.filter(function (p) { return p.category === currentFilter; });
  }

  function renderGrid(animate) {
    if (!grid) return;
    var list = visibleProjects();

    function apply() {
      grid.innerHTML = list.length
        ? list.map(function (p) { return cardHtml(p); }).join("")
        : '<p class="empty-msg">No projects in this category yet.</p>';
      bindOpenButtons(grid);
    }

    if (animate && !reduced && typeof gsap !== "undefined") {
      gsap.to(grid, {
        opacity: 0,
        y: 12,
        duration: 0.18,
        onComplete: function () {
          apply();
          gsap.fromTo(grid,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
          animateCards();
        }
      });
    } else {
      apply();
      if (animate) animateCards();
    }
  }

  function animateCards() {
    if (reduced || typeof gsap === "undefined" || !grid) return;
    gsap.from(grid.querySelectorAll(".project-card"), {
      y: 20,
      opacity: 0,
      duration: 0.45,
      stagger: 0.05,
      ease: "power2.out",
      clearProps: "all"
    });
  }

  function bindOpenButtons(root) {
    root.querySelectorAll(".project-open, .work-open").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = findProject(btn.getAttribute("data-project-id"));
        if (p) openModal(p, btn);
      });
    });
  }

  function initFilters() {
    if (!filterBar || !grid) return;

    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      currentFilter = btn.getAttribute("data-filter");
      filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderGrid(true);
    });

    renderGrid(false);
  }

  /* ---------- Details modal ---------- */

  var modal = null;
  var modalProject = null;
  var modalIndex = 0;
  var lastTrigger = null;
  var touchStartX = null;

  function buildModal() {
    modal = document.createElement("div");
    modal.className = "modal";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Project details");
    modal.innerHTML =
      '<div class="modal-backdrop" data-close></div>' +
      '<div class="modal-panel">' +
        '<button class="modal-close" type="button" aria-label="Close dialog">&times;</button>' +
        '<div class="modal-gallery">' +
          '<button class="modal-nav modal-prev" type="button" aria-label="Previous image">&#8249;</button>' +
          '<figure class="modal-figure">' +
            '<img class="modal-img" src="" alt="">' +
            '<figcaption class="modal-counter"></figcaption>' +
          '</figure>' +
          '<button class="modal-nav modal-next" type="button" aria-label="Next image">&#8250;</button>' +
        "</div>" +
        '<div class="modal-info">' +
          '<h2 class="modal-title"></h2>' +
          '<p class="modal-cat"></p>' +
          '<p class="modal-desc"></p>' +
          '<div class="modal-sw"><span class="modal-sw-label">Software:</span><ul class="modal-sw-list"></ul></div>' +
          '<a class="btn btn-primary modal-cta" href="contact.html">Request this service</a>' +
        "</div>" +
      "</div>";
    document.body.appendChild(modal);

    modal.querySelector(".modal-close").addEventListener("click", closeModal);
    modal.querySelector("[data-close]").addEventListener("click", closeModal);
    modal.querySelector(".modal-prev").addEventListener("click", function () { showImage(modalIndex - 1); });
    modal.querySelector(".modal-next").addEventListener("click", function () { showImage(modalIndex + 1); });

    // Swipe support
    var fig = modal.querySelector(".modal-figure");
    fig.addEventListener("touchstart", function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    fig.addEventListener("touchend", function (e) {
      if (touchStartX === null) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) showImage(modalIndex + (dx < 0 ? 1 : -1));
      touchStartX = null;
    }, { passive: true });
  }

  function showImage(i) {
    if (!modalProject) return;
    var g = modalProject.gallery || [];
    if (!g.length) return;
    modalIndex = (i + g.length) % g.length;
    var img = modal.querySelector(".modal-img");
    img.src = g[modalIndex];
    img.alt = modalProject.title + " — image " + (modalIndex + 1);
    modal.querySelector(".modal-counter").textContent =
      (modalIndex + 1) + " / " + g.length;
  }

  function openModal(p, trigger) {
    if (!modal) buildModal();
    lastTrigger = trigger || null;
    modalProject = p;
    modalIndex = 0;

    modal.querySelector(".modal-title").textContent = p.title;
    modal.querySelector(".modal-cat").textContent = p.category + (p.isSample ? " · Sample project" : "");
    modal.querySelector(".modal-desc").textContent = p.description;
    modal.querySelector(".modal-sw-list").innerHTML = softwareList(p.software);
    showImage(0);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    lastTrigger = null;
    modalProject = null;
  }

  function trapFocus(e) {
    if (!modal || modal.hidden || e.key !== "Tab") return;
    var focusables = modal.querySelectorAll(
      'button, [href], img[tabindex], [tabindex]:not([tabindex="-1"])'
    );
    focusables = Array.prototype.filter.call(focusables, function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function initModalKeys() {
    document.addEventListener("keydown", function (e) {
      if (!modal || modal.hidden) return;
      if (e.key === "Escape") { closeModal(); return; }
      if (modalProject && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        showImage(modalIndex + (e.key === "ArrowRight" ? 1 : -1));
        return;
      }
      trapFocus(e);
    });
  }

  /* ---------- Boot ---------- */

  renderFeatured();
  initFilters();
  initModalKeys();
  bindOpenButtons(document);
})();
