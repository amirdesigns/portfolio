/* =====================================================================
   KANDUNGAN WEBSITE — anda hanya perlu edit fail ini untuk kemas kini
   projek, skills, FYP dan contact. Panduan penuh: PANDUAN.md
   - Nilai kosong ("") akan dipaparkan sebagai placeholder.
   - Laluan gambar bermula dari folder utama, cth:
     "assets/images/projects/photography/nature-01.jpg"
   ===================================================================== */
window.SITE = {

  categories: [
    { id: "graphic",     label: "Graphic Design",              short: "Graphic" },
    { id: "photography", label: "Photography",                 short: "Photography" },
    { id: "3d",          label: "3D Modelling & Animation",    short: "3D" },
    { id: "animation",   label: "2D Animation",                short: "2D Animation" },
    { id: "game",        label: "Game Development",            short: "Games" },
    { id: "interactive", label: "Interactive Media & UI/UX",   short: "Interactive & UI/UX" }
  ],

  /* PROJEK
     show:false      = disorok (tukar kepada true bila sudah ada hasil kerja)
     cover           = thumbnail
     images          = gambar tambahan dalam modal
     video           = "assets/videos/x.mp4" atau pautan YouTube
     software        = cth ["Adobe Photoshop", "Adobe Illustrator"]
     link            = pautan luar (Behance, demo game, prototype Figma)
  */
  projects: [
    {"show": true, "category": "graphic", "title": "Mai La Kedah! Infographic Poster", "description": "An A3 infographic poster introducing Kedah Darul Aman: its landmarks, local food and culture, presented in a paper-cut illustration style.", "software": ["Adobe Photoshop"], "cover": "assets/images/projects/graphic-design/kedah-infographic.jpg", "images": [], "video": "", "link": "", "fit": "contain"},
    {"show": true, "category": "graphic", "title": "Untamed Jersey Design", "description": "Front and back sports jersey design for the Untamed team, built around a claw pattern in maroon and gold.", "software": ["Adobe Illustrator"], "cover": "assets/images/projects/graphic-design/untamed-jersey.jpg", "images": [], "video": "", "link": "", "fit": "contain"},
    {"show": true, "category": "photography", "title": "Elements of Photography", "description": "A street photography series exploring colour, depth of field, form, line, pattern, perspective, shape and texture.", "software": [], "cover": "assets/images/projects/photography/perspective-01.jpg", "images": ["assets/images/projects/photography/colour-01.jpg", "assets/images/projects/photography/colour-02.jpg", "assets/images/projects/photography/colour-03.jpg", "assets/images/projects/photography/depthoffield-01.jpg", "assets/images/projects/photography/depthoffield-02.jpg", "assets/images/projects/photography/depthoffield-03.jpg", "assets/images/projects/photography/form-01.jpg", "assets/images/projects/photography/form-02.jpg", "assets/images/projects/photography/form-03.jpg", "assets/images/projects/photography/line-01.jpg", "assets/images/projects/photography/line-02.jpg", "assets/images/projects/photography/line-03.jpg", "assets/images/projects/photography/pattern-01.jpg", "assets/images/projects/photography/pattern-02.jpg", "assets/images/projects/photography/pattern-03.jpg", "assets/images/projects/photography/perspective-02.jpg", "assets/images/projects/photography/perspective-03.jpg", "assets/images/projects/photography/shape-01.jpg", "assets/images/projects/photography/shape-02.jpg", "assets/images/projects/photography/shape-03.jpg", "assets/images/projects/photography/texture-01.jpg", "assets/images/projects/photography/texture-02.jpg", "assets/images/projects/photography/texture-03.jpg"], "video": "", "link": "", "grid": true},
    {"show": true, "category": "animation", "title": "BagSkate", "description": "A short 2D animation of a bag character skateboarding, jumping a rock and landing with motion, dust and synced sound effects.", "software": ["Adobe Animate"], "cover": "assets/images/projects/2d-animation/bagskate.jpg", "images": [], "video": "assets/videos/bagskate.mp4", "link": ""},
    {"show": true, "category": "game", "title": "Candy Fright", "description": "A Halloween arcade game: catch the candy and dodge the ghosts before time runs out.", "software": ["Unity"], "cover": "assets/images/projects/game/candy-fright-menu.jpg", "images": ["assets/images/projects/game/candy-fright-how.jpg", "assets/images/projects/game/candy-fright-game1.jpg", "assets/images/projects/game/candy-fright-game2.jpg", "assets/images/projects/game/candy-fright-win.jpg"], "video": "", "link": ""},
    {"show": true, "category": "game", "title": "Digital Flip 7: Kindness Cards", "description": "A group project: a digital, Raya-themed card game where players flip cards, collect Kindness Cards and chase the highest score.", "software": ["Unity"], "cover": "assets/images/projects/game/flip7-scene.jpg", "images": ["assets/images/projects/game/flip7-turn.jpg", "assets/images/projects/game/flip7-score.jpg"], "video": "", "link": ""},
    {"show": true, "category": "game", "title": "Real Magic: Final Battle", "description": "A pixel-art platformer with a boss fight and four difficulty levels.", "software": ["Unity"], "cover": "assets/images/projects/game/real-magic.jpg", "images": [], "video": "", "link": ""},
    {"show": true, "category": "interactive", "title": "ع Studio Website", "description": "A website for a festive photography studio, with session booking, DuitNow payment and an admin panel, designed in Figma.", "software": ["Figma", "React", "Supabase"], "cover": "assets/images/projects/interactive/ain-studio.jpg", "images": [], "video": "", "link": ""},
    {"show": true, "category": "interactive", "title": "SCITUTER Gravitation App", "description": "A diploma final year project: a mobile physics learning app covering Kepler's laws and Newton's law of universal gravitation.", "software": ["Adobe Animate"], "cover": "assets/images/projects/interactive/scituter-notes.jpg", "images": ["assets/images/projects/interactive/scituter-sticker.jpg"], "video": "", "link": ""},

    // DISOROK: halaman "The Authors" dalam buku ini menyenaraikan ahli lain.
    // Sahkan peranan anda dahulu, kemudian isi gambar dan tukar show kepada true.
    { show: false, category: "graphic", title: "THE ICONS Booklet", description: "", software: [], cover: "", images: [], video: "", link: "" }
  ],

  /* SOFTWARE — set show:false untuk yang anda tidak pernah guna.
     icon = logo (Devicon, lesen MIT). Jika gagal dimuatkan, huruf "mark" dipaparkan. */
  software: [
    { show: true, name: "Adobe Photoshop",    mark: "Ps", use: "Image editing & compositing", icon: "photoshop/photoshop-original.svg" },
    { show: true, name: "Adobe Illustrator",  mark: "Ai", use: "Vector & layout artwork",     icon: "illustrator/illustrator-plain.svg" },
    { show: true, name: "Adobe Animate",      mark: "An", use: "2D animation",                icon: "" },
    { show: true, name: "Adobe Premiere Pro", mark: "Pr", use: "Video editing",               icon: "premierepro/premierepro-original.svg" },
    { show: true, name: "Autodesk Maya",      mark: "Ma", use: "3D modelling & animation",    icon: "maya/maya-original.svg" },
    { show: true, name: "Unity",              mark: "Un", use: "Games & interactive media",   icon: "unity/unity-original.svg" },
    { show: true, name: "Figma",              mark: "Fg", use: "UI/UX & prototyping",         icon: "figma/figma-original.svg" }
  ],

  skills: [
    { area: "Design",    items: ["Graphic design", "Layout & typography", "Digital illustration", "UI/UX design"] },
    { area: "Capture",   items: ["Photography", "Composition", "Video editing", "Visual storytelling"] },
    { area: "Motion",    items: ["2D animation", "3D modelling", "Texturing", "Storyboarding"] },
    { area: "Interact",  items: ["Game development", "Interactive courseware", "Prototyping", "Multimedia authoring"] }
  ],

  fyp: {
    title: "Interactive Science Learning Module",
    description: "A mobile application that lets students explore lower secondary science through visuals, activities and quizzes.",
    concept: "See it. Try it. Get it. Each topic brings together notes, images, animation, video, virtual lab experiments and quizzes, so students learn by doing.",
    audience: "Lower secondary students, Form 1 to Form 3.",
    poster: "assets/images/fyp/poster.jpg",
    screenshots: [
      "assets/images/fyp/screen-01-menu.jpg",
      "assets/images/fyp/screen-02-form.jpg",
      "assets/images/fyp/screen-03-topics.jpg",
      "assets/images/fyp/screen-04-notes.jpg",
      "assets/images/fyp/screen-05-images.jpg",
      "assets/images/fyp/screen-06-animation.jpg",
      "assets/images/fyp/screen-07-lab.jpg",
      "assets/images/fyp/screen-08-quiz.jpg"
    ],
    video: "assets/videos/app-walkthrough.mp4",                // "assets/videos/bts.mp4" atau pautan YouTube
    // status: "done" | "current" | "upcoming"
    progress: [
      { stage: "Research & proposal",     note: "", status: "done" },
      { stage: "Concept & flowchart",     note: "", status: "done" },
      { stage: "Design & asset creation", note: "", status: "current" },
      { stage: "Development",             note: "", status: "current" },
      { stage: "Testing & exhibition",    note: "", status: "upcoming" }
    ]
  },

  /* CONTACT — yang kosong tidak dipaparkan. Media sosial: tampal URL penuh.
     whatsapp: nombor telefon, cth "0123456789" */
  contact: {
    email: "",
    whatsapp: "0192390399",
    instagram: "https://www.instagram.com/amirsyahmi1_/",
    tiktok: "https://www.tiktok.com/@williambinhupseng",
    behance: "",
    linkedin: ""
  }
};
