function buildArtworkUri(svgBody) {
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">${svgBody}</svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fullSvg)}`;
}

const galleryItems = [
  {
    id: 1,
    title: "Alpine Sunrise",
    category: "nature",
    description: "Warm golden light breaking over layered mountain ridges at dawn.",
    src: buildArtworkUri(`
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="55%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#fde047"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#sky1)"/>
      <circle cx="520" cy="240" r="78" fill="#fef08a" opacity="0.9"/>
      <polygon points="0,460 190,260 390,460" fill="#312e81"/>
      <polygon points="240,480 490,220 740,480" fill="#1e1b4b"/>
      <polygon points="0,600 0,430 280,360 560,440 800,380 800,600" fill="#0f172a"/>
    `),
  },
  {
    id: 2,
    title: "Desert Dunes",
    category: "nature",
    description: "Sculpted sand waves under a clear twilight sky in the Arabian desert.",
    src: buildArtworkUri(`
      <defs>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="65%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#fbbf24"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#sky2)"/>
      <circle cx="200" cy="150" r="45" fill="#fef3c7" opacity="0.85"/>
      <path d="M0,380 Q220,280 440,390 T800,350 L800,600 L0,600 Z" fill="#d97706"/>
      <path d="M0,470 Q280,380 540,480 T800,440 L800,600 L0,600 Z" fill="#92400e"/>
      <path d="M0,540 Q240,490 500,550 T800,520 L800,600 L0,600 Z" fill="#451a03"/>
    `),
  },
  {
    id: 3,
    title: "Glass Skyline",
    category: "architecture",
    description: "Minimalist geometric towers reflecting cool evening light.",
    src: buildArtworkUri(`
      <defs>
        <linearGradient id="sky3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#sky3)"/>
      <rect x="90" y="180" width="130" height="420" fill="#1e293b"/>
      <rect x="240" y="90" width="160" height="510" fill="#0ea5e9" opacity="0.8"/>
      <rect x="420" y="140" width="140" height="460" fill="#334155"/>
      <rect x="580" y="220" width="130" height="380" fill="#0284c7" opacity="0.7"/>
      <g fill="#e0f2fe" opacity="0.55">
        <rect x="265" y="120" width="110" height="10"/>
        <rect x="265" y="150" width="110" height="10"/>
        <rect x="265" y="180" width="110" height="10"/>
        <rect x="265" y="210" width="110" height="10"/>
        <rect x="265" y="240" width="110" height="10"/>
      </g>
    `),
  },
  {
    id: 4,
    title: "Brutalist Arch",
    category: "architecture",
    description: "Sharp concrete shadows and clean symmetry in modern urban design.",
    src: buildArtworkUri(`
      <rect width="800" height="600" fill="#e2e8f0"/>
      <rect x="110" y="80" width="580" height="520" fill="#334155"/>
      <path d="M230,600 L230,300 A170,170 0 0,1 570,300 L570,600 Z" fill="#f8fafc"/>
      <path d="M310,600 L310,330 A90,90 0 0,1 490,330 L490,600 Z" fill="#0f172a"/>
    `),
  },
  {
    id: 5,
    title: "Cyber Grid",
    category: "technology",
    description: "Perspective neon network horizon representing modern cloud systems.",
    src: buildArtworkUri(`
      <defs>
        <linearGradient id="bg5" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#020617"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bg5)"/>
      <circle cx="400" cy="240" r="110" fill="#06b6d4" opacity="0.22"/>
      <circle cx="400" cy="240" r="70" fill="#22d3ee" opacity="0.45"/>
      <g stroke="#22d3ee" stroke-width="2" opacity="0.65">
        <line x1="0" y1="340" x2="800" y2="340"/>
        <line x1="0" y1="390" x2="800" y2="390"/>
        <line x1="0" y1="450" x2="800" y2="450"/>
        <line x1="0" y1="530" x2="800" y2="530"/>
        <line x1="400" y1="340" x2="50" y2="600"/>
        <line x1="400" y1="340" x2="220" y2="600"/>
        <line x1="400" y1="340" x2="400" y2="600"/>
        <line x1="400" y1="340" x2="580" y2="600"/>
        <line x1="400" y1="340" x2="750" y2="600"/>
      </g>
    `),
  },
  {
    id: 6,
    title: "Circuit Core",
    category: "technology",
    description: "Microprocessor pathways illuminated in emerald and cyan tones.",
    src: buildArtworkUri(`
      <rect width="800" height="600" fill="#030712"/>
      <rect x="275" y="175" width="250" height="250" rx="24" fill="#064e3b" stroke="#10b981" stroke-width="6"/>
      <rect x="330" y="230" width="140" height="140" rx="14" fill="#10b981" opacity="0.35"/>
      <g stroke="#34d399" stroke-width="5" stroke-linecap="round">
        <line x1="275" y1="230" x2="110" y2="230"/>
        <line x1="275" y1="300" x2="80" y2="300"/>
        <line x1="275" y1="370" x2="130" y2="370"/>
        <line x1="525" y1="230" x2="690" y2="230"/>
        <line x1="525" y1="300" x2="720" y2="300"/>
        <line x1="525" y1="370" x2="670" y2="370"/>
      </g>
    `),
  },
  {
    id: 7,
    title: "Deep Nebula",
    category: "space",
    description: "Vibrant cosmic dust clouds glowing across distant starfields.",
    src: buildArtworkUri(`
      <defs>
        <radialGradient id="neb7" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="50%" stop-color="#4c1d95"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#neb7)"/>
      <circle cx="150" cy="120" r="3" fill="#ffffff"/>
      <circle cx="620" cy="140" r="4" fill="#e0f2fe"/>
      <circle cx="270" cy="430" r="3" fill="#ffffff"/>
      <circle cx="690" cy="460" r="3" fill="#fde047"/>
      <circle cx="430" cy="290" r="46" fill="#f472b6" opacity="0.4"/>
    `),
  },
  {
    id: 8,
    title: "Orbital Ring",
    category: "space",
    description: "A ringed gas giant suspended above a dark starlit horizon.",
    src: buildArtworkUri(`
      <rect width="800" height="600" fill="#020617"/>
      <circle cx="140" cy="110" r="2.5" fill="#fff"/>
      <circle cx="660" cy="160" r="3" fill="#fff"/>
      <circle cx="590" cy="480" r="2" fill="#fff"/>
      <circle cx="400" cy="300" r="115" fill="#38bdf8"/>
      <ellipse cx="400" cy="300" rx="235" ry="52" fill="none" stroke="#bae6fd" stroke-width="14" opacity="0.85" transform="rotate(-16 400 300)"/>
    `),
  },
];

let currentFilter = "all";
let filteredItems = [...galleryItems];
let activeIndex = 0;

const gridEl = document.getElementById("gallery-grid");
const visibleCountEl = document.getElementById("visible-count");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightboxEl = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCategory = document.getElementById("lightbox-category");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxCounter = document.getElementById("lightbox-counter");

function renderGallery() {
  filteredItems =
    currentFilter === "all"
      ? [...galleryItems]
      : galleryItems.filter((item) => item.category === currentFilter);

  visibleCountEl.textContent = `Showing ${filteredItems.length} item${filteredItems.length === 1 ? "" : "s"}`;
  gridEl.innerHTML = "";

  filteredItems.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gallery-card";
    card.setAttribute("aria-label", `Open ${item.title} in lightbox`);

    card.innerHTML = `
      <div class="card-media">
        <img src="${item.src}" alt="${item.title}">
        <div class="card-overlay"><span>Click to expand ↗</span></div>
      </div>
      <div class="card-body">
        <span class="card-tag">${item.category}</span>
        <h2 class="card-title">${item.title}</h2>
        <p class="card-desc">${item.description}</p>
      </div>
    `;

    card.addEventListener("click", () => openLightbox(index));
    gridEl.appendChild(card);
  });
}

function updateLightboxContent() {
  const item = filteredItems[activeIndex];
  if (!item) return;

  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxCategory.textContent = item.category;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.description;
  lightboxCounter.textContent = `${activeIndex + 1} / ${filteredItems.length}`;
}

function openLightbox(index) {
  activeIndex = index;
  updateLightboxContent();
  lightboxEl.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxEl.hidden = true;
  document.body.style.overflow = "";
}

function showPrev() {
  activeIndex = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
  updateLightboxContent();
}

function showNext() {
  activeIndex = (activeIndex + 1) % filteredItems.length;
  updateLightboxContent();
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentFilter = btn.dataset.filter;
    renderGallery();
  });
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", showPrev);
document.getElementById("lightbox-next").addEventListener("click", showNext);

document.addEventListener("keydown", (event) => {
  if (lightboxEl.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPrev();
  if (event.key === "ArrowRight") showNext();
});

renderGallery();
