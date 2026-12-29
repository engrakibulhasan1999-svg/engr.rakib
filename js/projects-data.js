/* ============================================================
   PROJECTS DATA
   ------------------------------------------------------------
   All projects on the site live in this array. To add a project:
     1. Copy an existing object and give it a unique `id`.
     2. Set `isSample: true` while using placeholder images/text,
        or `false` once it is a real, approved project.
     3. `cover`  = path to the card image (assets/images/...).
        `gallery` = array of image paths for the details modal.
     4. `software` = array of tool names shown on the card/modal.
     5. `category` must be one of: "Architectural", "Interior",
        "Structural", "3D", "Estimation", "Survey" — these match
        the filter buttons on projects.html.
   To replace a project: edit its fields or delete the object.
   No client names, locations, budgets or completion claims
   unless they are real and approved.
   ============================================================ */

const PROJECTS = [
  {
    id: "riverside-residence-concept",
    title: "Riverside Residence — Concept Plans",
    category: "Architectural",
    description: "Sample architectural concept: floor plans, elevations and working drawings for a two-storey residential building. Shown here as a placeholder to demonstrate the projects layout.",
    software: ["AutoCAD", "Photoshop"],
    cover: "assets/images/service-architecture.webp",
    gallery: [
      "assets/images/service-architecture.webp",
      "assets/images/architecture.webp",
      "assets/images/hero.webp"
    ],
    isSample: true
  },
  {
    id: "commercial-floor-plans",
    title: "Commercial Building — Floor Plans",
    category: "Architectural",
    description: "Sample set of architectural floor plans for a commercial building, including space planning and room layouts. Placeholder project for layout demonstration.",
    software: ["AutoCAD", "SketchUp"],
    cover: "assets/images/architecture.webp",
    gallery: [
      "assets/images/architecture.webp",
      "assets/images/service-architecture.webp"
    ],
    isSample: true
  },
  {
    id: "modern-apartment-interior",
    title: "Modern Apartment — Interior Design",
    category: "Interior",
    description: "Sample interior design package: living room, bedroom and kitchen layouts with furniture arrangement and lighting notes. Placeholder project for layout demonstration.",
    software: ["SketchUp", "3ds Max", "V-Ray"],
    cover: "assets/images/interior.webp",
    gallery: [
      "assets/images/interior.webp",
      "assets/images/service-interior.webp"
    ],
    isSample: true
  },
  {
    id: "office-interior-layout",
    title: "Office Interior — Space Planning",
    category: "Interior",
    description: "Sample office interior layout covering workstations, meeting areas, false ceiling and lighting design. Placeholder project for layout demonstration.",
    software: ["AutoCAD", "SketchUp", "Lumion"],
    cover: "assets/images/service-interior.webp",
    gallery: [
      "assets/images/service-interior.webp",
      "assets/images/interior.webp"
    ],
    isSample: true
  },
  {
    id: "residential-rcc-drawings",
    title: "Residential RCC — Structural Drawings",
    category: "Structural",
    description: "Sample structural drawing set: column and beam layout, slab design and reinforcement detailing for a residential building. Placeholder project for layout demonstration.",
    software: ["AutoCAD", "ETABS"],
    cover: "assets/images/service-structural.webp",
    gallery: [
      "assets/images/service-structural.webp",
      "assets/images/construction.webp"
    ],
    isSample: true
  },
  {
    id: "foundation-beam-layout",
    title: "Foundation & Beam Layout",
    category: "Structural",
    description: "Sample foundation and beam layout drawings with RCC detailing. Placeholder project for layout demonstration.",
    software: ["AutoCAD"],
    cover: "assets/images/construction.webp",
    gallery: [
      "assets/images/construction.webp",
      "assets/images/service-structural.webp"
    ],
    isSample: true
  },
  {
    id: "exterior-visualization",
    title: "Exterior Visualization — Residential",
    category: "3D",
    description: "Sample 3D exterior visualization render of a residential building, including material and lighting studies. Placeholder project for layout demonstration.",
    software: ["3ds Max", "V-Ray", "Lumion"],
    cover: "assets/images/service-visualization.webp",
    gallery: [
      "assets/images/service-visualization.webp",
      "assets/images/architecture.webp"
    ],
    isSample: true
  },
  {
    id: "residential-boq-estimation",
    title: "Residential Project — BOQ & Estimation",
    category: "Estimation",
    description: "Sample quantity take-off and cost estimation package: BOQ, material calculation and budgeting worksheets. Placeholder project for layout demonstration.",
    software: ["AutoCAD", "Excel"],
    cover: "assets/images/service-estimation.webp",
    gallery: [
      "assets/images/service-estimation.webp",
      "assets/images/construction.webp"
    ],
    isSample: true
  },
  {
    id: "land-survey-approval",
    title: "Land Survey — Building Approval Support",
    category: "Survey",
    description: "Sample land and topographic survey documentation prepared in support of a building approval submission. Placeholder project for layout demonstration.",
    software: ["AutoCAD", "Excel"],
    cover: "assets/images/service-survey.webp",
    gallery: [
      "assets/images/service-survey.webp",
      "assets/images/hero.webp"
    ],
    isSample: true
  }
];
