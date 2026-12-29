/* ============================================================
   BLOG POSTS DATA
   ------------------------------------------------------------
   All blog posts live in this array. To add a post:
     1. Copy an existing object and give it a unique `id` (used in
        the URL: blog-post.html?id=<id>).
     2. `category` should match one of the filter buttons on
        blogs.html (or add a new button there too).
     3. `image`   = path to the card/hero image (assets/images/...).
        `content` = paragraph text; use "\n\n" between paragraphs.
     4. Keep posts general — no design values, prices or code
        clauses unless verified. Mark placeholders clearly.
   ============================================================ */

const BLOG_POSTS = [
  {
    id: "planning-small-residential-floor-plan",
    title: "Planning a Small Residential Floor Plan: Where to Start",
    category: "Architecture",
    date: "2026-01-10",
    summary: "A practical walkthrough of how a small residential floor plan comes together — from room priorities to circulation and future flexibility.",
    image: "assets/images/service-architecture.webp",
    imageLarge: "assets/images/service-architecture-lg.webp",
    content: "Planning a small residential floor plan is less about squeezing rooms in and more about making every square foot work for daily life.\n\nStart with how the household actually lives. List the spaces that must exist — bedrooms, kitchen, bathrooms, living areas — and mark which ones need privacy and which benefit from openness. A small plan usually wins when private zones are grouped together and shared spaces flow into each other.\n\nCirculation matters more than people expect. Corridors and awkward junctions eat usable area, so keeping paths short and direct frees up room for furniture and movement. Think about furniture placement early, not at the end — a beautiful plan that cannot fit a bed or a dining table is not a good plan.\n\nFinally, leave room for change. Life evolves: families grow, work patterns shift, hobbies change. Flexible spaces — a study that can become a guest room, a wall that can be opened later — make a small home feel bigger over time.\n\nThis is a general guide. Every site, family and budget is different, and local building regulations always apply.",
    isSample: true
  },
  {
    id: "why-soil-testing-matters",
    title: "Why Soil Testing Matters Before Foundation Design",
    category: "Structural",
    date: "2026-01-24",
    summary: "The ground beneath a building decides how it should be founded — a plain-language look at why soil testing comes first.",
    image: "assets/images/service-survey.webp",
    imageLarge: "assets/images/service-survey-lg.webp",
    content: "A foundation is only as good as the ground it sits on. Before any structural drawing is finalized, understanding the soil is one of the most important steps in the whole process.\n\nDifferent soils behave very differently under load. Some soils are strong and stable; others compress, swell or shift with moisture. A foundation designed without this knowledge can settle unevenly, crack walls or fail outright — problems that are expensive and disruptive to fix later.\n\nSoil testing typically involves boreholes or test pits, sampling at depth, and laboratory checks on properties like density, moisture and bearing capacity. The results tell the engineer what kind of foundation the site needs — shallow or deep, wide or narrow — and how much load the ground can safely carry.\n\nIt is also relatively inexpensive compared to the cost of a foundation problem. Skipping or economizing on soil investigation is one of the most common false economies in construction.\n\nThis article is a general introduction. Actual testing requirements depend on the site, structure and local authority rules.",
    isSample: true
  },
  {
    id: "what-a-boq-includes",
    title: "What a Bill of Quantities (BOQ) Actually Includes",
    category: "Estimation",
    date: "2026-02-07",
    summary: "A BOQ is the backbone of construction costing — here is what goes into one and why accuracy matters.",
    image: "assets/images/service-estimation.webp",
    imageLarge: "assets/images/service-estimation-lg.webp",
    content: "A Bill of Quantities — usually called a BOQ — is the detailed list of work items and quantities needed to build a project. It is the bridge between drawings and money: it tells everyone what will be built, how much of it, and roughly what it will cost.\n\nA typical BOQ is organized by trade or section: excavation, concrete, masonry, reinforcement, finishes, services and so on. Each item has a clear description, a unit of measurement — cubic meter, square meter, running meter — and a quantity worked out from the drawings.\n\nAccuracy is everything. A BOQ built on incomplete drawings or guessed dimensions produces estimates that drift badly as the project proceeds. That is why estimation works best alongside good documentation: the better the drawings, the sharper the quantities.\n\nBeyond pricing, a BOQ also helps with procurement, progress measurement and contract administration. When every party measures work the same way, disputes become much easier to resolve.\n\nThis is a general overview. BOQ formats and measurement conventions vary by project type, client and local practice.",
    isSample: true
  }
];
