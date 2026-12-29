/* Blog post page: renders one article from ?id= using BLOG_POSTS.
   Shows a friendly message for unknown ids. */
(function () {
  "use strict";

  var root = document.getElementById("article-root");
  if (!root) return;

  var posts = (typeof BLOG_POSTS !== "undefined" && BLOG_POSTS) || [];
  var id = new URLSearchParams(window.location.search).get("id");
  var post = null;
  for (var i = 0; i < posts.length; i++) {
    if (posts[i].id === id) { post = posts[i]; break; }
  }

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

  var backLink = '<a class="article-back" href="blogs.html">&larr; Back to all articles</a>';

  if (!post) {
    root.innerHTML = backLink +
      '<div class="card" style="padding:32px;text-align:center">' +
        "<h1>Article not found</h1>" +
        '<p style="color:var(--muted);margin-top:8px">The article you are looking for does not exist or may have been moved.</p>' +
      "</div>";
    document.title = "Article not found — Engr. Rakibul Hasan";
    return;
  }

  var paragraphs = String(post.content || "")
    .split(/\n\s*\n/)
    .map(function (p) { return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>"; })
    .join("");

  root.innerHTML = backLink +
    '<article class="article">' +
      '<div class="article-hero">' +
        '<img src="' + esc(post.imageLarge || post.image) + '" alt="' + esc(post.title) + '">' +
      "</div>" +
      "<h1>" + esc(post.title) + "</h1>" +
      '<div class="article-meta">' +
        '<span class="article-cat">' + esc(post.category) + "</span>" +
        "<span>" + esc(formatDate(post.date)) + "</span>" +
        (post.isSample ? '<span class="article-cat">Sample</span>' : "") +
      "</div>" +
      '<div class="article-body">' + paragraphs + "</div>" +
      (post.isSample ?
        '<p class="article-sample-note">This is a sample article published as a placeholder. Content is general information and will be replaced with original posts.</p>'
        : "") +
    "</article>";

  document.title = post.title + " — Engr. Rakibul Hasan";
})();
