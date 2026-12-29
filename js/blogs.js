/* Blogs listing page: search, category filter, card grid.
   Reads from BLOG_POSTS (js/blogs-data.js) — no fetch. */
(function () {
  "use strict";

  var posts = (typeof BLOG_POSTS !== "undefined" && BLOG_POSTS) || [];
  var grid = document.getElementById("posts-grid");
  var searchInput = document.getElementById("blog-search");
  var catBar = document.getElementById("blog-categories");
  if (!grid || !searchInput || !catBar) return;

  var currentCat = "All";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function formatDate(d) {
    try {
      return new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
        day: "numeric", month: "long", year: "numeric"
      });
    } catch (e) {
      return d;
    }
  }

  function categories() {
    var seen = {};
    posts.forEach(function (p) { seen[p.category] = true; });
    return Object.keys(seen);
  }

  function filtered() {
    var q = searchInput.value.trim().toLowerCase();
    return posts.filter(function (p) {
      var catOk = currentCat === "All" || p.category === currentCat;
      var qOk = !q ||
        p.title.toLowerCase().indexOf(q) !== -1 ||
        p.summary.toLowerCase().indexOf(q) !== -1 ||
        p.category.toLowerCase().indexOf(q) !== -1;
      return catOk && qOk;
    });
  }

  function cardHtml(p) {
    return '<article class="card post-card">' +
      '<div class="post-media">' +
        '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' +
        (p.isSample ? '<span class="sample-badge">Sample</span>' : "") +
      "</div>" +
      '<div class="post-body">' +
        '<div class="post-meta">' +
          '<span class="post-cat">' + esc(p.category) + "</span>" +
          '<span class="post-date">' + esc(formatDate(p.date)) + "</span>" +
        "</div>" +
        "<h2>" + esc(p.title) + "</h2>" +
        '<p class="post-summary">' + esc(p.summary) + "</p>" +
        '<button class="post-open" type="button" data-post-id="' + esc(p.id) + '">Read article &rarr;</button>' +
      "</div>" +
    "</article>";
  }

  function render() {
    var list = filtered();
    grid.innerHTML = list.length
      ? list.map(cardHtml).join("")
      : '<p class="no-results">No articles match your search. Try a different keyword or category.</p>';
  }

  // Category buttons
  var cats = ["All"].concat(categories());
  catBar.innerHTML = cats.map(function (c, i) {
    return '<button class="blog-cat-btn' + (i === 0 ? " active" : "") +
      '" type="button" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' +
      esc(c) + "</button>";
  }).join("");

  catBar.addEventListener("click", function (e) {
    var btn = e.target.closest(".blog-cat-btn");
    if (!btn) return;
    currentCat = btn.getAttribute("data-cat");
    catBar.querySelectorAll(".blog-cat-btn").forEach(function (b) {
      var active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    render();
  });

  searchInput.addEventListener("input", render);

  // Read article → blog-post.html?id=<id>
  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".post-open");
    if (!btn) return;
    window.location.href = "blog-post.html?id=" + encodeURIComponent(btn.getAttribute("data-post-id"));
  });

  render();
})();
