# Engr. Rakibul Hasan — Portfolio

A fast, dependency-free personal portfolio built with HTML5, CSS3 and vanilla
JavaScript. No frameworks, no build step — the site works by opening
`index.html` directly or by serving the folder with any static host.

## Project structure

```
index.html          Home
about.html          About (resume download, education timeline, skills)
services.html       Services (sticky chips, 6 service sections)
projects.html       Projects (filters + details modal)
blogs.html          Blog listing (search + category filter)
blog-post.html      Single article view (?id=<post id>)
contact.html        Contact details + form (?service=<id> preselect)
404.html            Custom not-found page
css/
  variables.css     Design tokens — ALL colors live here
  base.css          Reset, typography, blueprint grid background
  components.css    Navbar, buttons, cards, footer, mobile menu
  home.css          Home page sections
  about.css         About page sections
  services.css      Services page sections
  projects.css      Projects grid + modal
  blogs.css         Blog listing + article
  contact.css       Contact form + details
js/
  theme.js          Day/night theme (runs in <head>, no flash)
  layout.js         Injects shared navbar + footer
  main.js           GSAP animations, scroll reveals, chips, timeline
  projects-data.js  Project data array (see header comment)
  projects.js       Renders projects grid, filters, modal, home featured
  blogs-data.js     Blog post data array (see header comment)
  blogs.js          Blog listing: search, filters, cards
  blog-post.js      Renders one article from ?id=
  contact.js        Contact form: validation, Web3Forms submit
assets/
  images/           WebP photos (credits in CREDITS.md)
  resume/resume.pdf Placeholder resume — replace with the real file
  favicon.svg       Site icon
```

## How to edit content

### Projects (`js/projects-data.js`)
Add or edit objects in the `PROJECTS` array. Fields: `id`, `title`,
`category` (must be one of: Architectural, Interior, Structural, 3D,
Estimation, Survey), `description`, `software` (array), `cover`,
`gallery` (array of image paths), `isSample`. The home page "Featured
work" section automatically shows the first 3 entries.

### Blog posts (`js/blogs-data.js`)
Add objects to `BLOG_POSTS`: `id` (used in `blog-post.html?id=`),
`title`, `category`, `date` (YYYY-MM-DD), `summary`, `content`
(paragraphs separated by a blank line), `image`, optional
`imageLarge` (bigger hero image), `isSample`.

### Resume
Replace `assets/resume/resume.pdf` with the real PDF. All "Download
Resume" buttons point there already.

### Profile photo
Replace `assets/images/profile.webp` on the About page (update
`CREDITS.md` if the source changes).

### Contact details
Edit the placeholders in `contact.html` (email, phone, WhatsApp,
location) — also update the same values in `js/contact.js` (mailto
fallbacks) and `js/layout.js` (footer links).

### Contact form (Web3Forms)
1. Get a free access key at https://web3forms.com (tied to your email).
2. Paste it into `WEB3FORMS_ACCESS_KEY` in `js/contact.js` — the one
   clearly marked constant.
3. Until a key is set, the form shows a "not configured" notice and
   offers a mailto fallback instead of submitting.

### Colors and fonts
All colors are CSS variables in `css/variables.css` (light + dark
themes). Never hard-code colors elsewhere. Fonts are loaded in each
page `<head>` (Space Grotesk headings, Inter body).

## Deploying

### GitHub Pages
1. Push this folder to a GitHub repository.
2. Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)`.
3. Site is live at `https://<username>.github.io/<repo>/` in ~1 minute.

### Netlify
1. Drag the project folder onto https://app.netlify.com/drop, or
2. Connect the repo — no build command needed; publish directory is the
   repo root.

Both hosts serve `404.html` automatically.

## Remaining placeholders / samples (replace before launch)

- `assets/images/profile.webp` — stock portrait, needs real photo
- `assets/resume/resume.pdf` — placeholder PDF
- Contact details — `hello@example.com`, `+880 0000-000000`,
  "Bangladesh" (in `contact.html`, `js/contact.js`, `js/layout.js` footer)
- Social links in footer — all `href="#"`
- `WEB3FORMS_ACCESS_KEY` in `js/contact.js` — empty (form shows
  not-configured state until set)
- 9 sample projects in `js/projects-data.js` — all `isSample: true`
  with placeholder descriptions and stock images
- 3 sample blog posts in `js/blogs-data.js` — all `isSample: true`
- Experience section on About — generic summary only; real roles/dates
  needed (marked with a TODO comment in `about.html`)
- `og:image` tags use relative paths — set absolute URLs after deploy
