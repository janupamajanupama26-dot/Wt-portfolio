
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// ===================================
// MOBILE NAVIGATION
// ===================================

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ===================================
// FOOTER YEAR
// ===================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ===================================
// IMAGE LIGHTBOX ELEMENTS
// ===================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");

// ===================================
// OPEN IMAGE LIGHTBOX
// ===================================

function openLightbox(src, caption) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  lightboxImage.src = src;
  lightboxCaption.textContent = caption;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

// ===================================
// CLOSE IMAGE LIGHTBOX
// ===================================

function closePreview() {
  if (!lightbox || !lightboxImage) return;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";
  document.body.style.overflow = "";
}

// ===================================
// CREATE GALLERY IMAGE
// ===================================

function createGalleryImage(src, caption) {
  const wrapper = document.createElement("div");
  wrapper.className = "gallery-image";

  const img = document.createElement("img");
  img.src = src;
  img.alt = caption;
  img.loading = "lazy";

  img.addEventListener("error", () => {
    console.error("Image could not be loaded:", src);
    wrapper.remove();
  });

  const label = document.createElement("span");
  label.className = "gallery-caption";
  label.textContent = caption;

  wrapper.append(img, label);

  wrapper.addEventListener("click", () => {
    openLightbox(src, caption);
  });

  return wrapper;
}

// ===================================
// GROWSPHERE GROUP PROJECT GALLERY
// ===================================

const growSphereGallery =
  document.getElementById("growSphereGallery");

const growSpherePhotos = [
  "assets/images/projects/growsphere/growsphere-01.jpg",
  "assets/images/projects/growsphere/growsphere-02.jpg",
  "assets/images/projects/growsphere/growsphere-03.jpg",
  "assets/images/projects/growsphere/growsphere-04.jpg",
  "assets/images/projects/growsphere/growsphere-05.jpg"
];

if (growSphereGallery) {
  growSpherePhotos.forEach((photo, index) => {
    growSphereGallery.appendChild(
      createGalleryImage(
        photo,
        `GrowSphere group project screenshot ${index + 1}`
      )
    );
  });
}

// ===================================
// GROWSPHERE BUSINESS PROFILE API
// INDIVIDUAL PROJECT GALLERY
// ===================================

const businessApiGallery =
  document.getElementById("businessApiGallery");

const businessApiPhotos = [
  "assets/images/learning/learning-01.jpg",
  "assets/images/learning/learning-02.jpg",
  "assets/images/learning/learning-03.jpg",
  "assets/images/learning/learning-04.jpg"
];

if (businessApiGallery) {
  businessApiPhotos.forEach((photo, index) => {
    businessApiGallery.appendChild(
      createGalleryImage(
        photo,
        `Business Profile API screenshot ${index + 1}`
      )
    );
  });
}

// ===================================
// EVALUATION GALLERIES
// ===================================

const evaluationPhotos = {
  1: [
    "assets/images/evaluations/evaluation-1/screenshot-1.png",
    "assets/images/evaluations/evaluation-1/screenshot-2.png"
  ],

  2: [
    "assets/images/evaluations/evaluation-2/screenshot-1.png",
    "assets/images/evaluations/evaluation-2/screenshot-2.png"
  ],

  3: [
    "assets/images/evaluations/evaluation-3/screenshot-1.png",
    "assets/images/evaluations/evaluation-3/screenshot-2.png"
  ],

  4: [
    "assets/images/evaluations/evaluation-4/screenshot-1.png",
    "assets/images/evaluations/evaluation-4/screenshot-2.png"
  ]
};

document.querySelectorAll(".evaluation-gallery").forEach(gallery => {
  const evaluationNumber = gallery.dataset.evaluation;
  const photos = evaluationPhotos[evaluationNumber] || [];

  photos.forEach((photo, index) => {
    gallery.appendChild(
      createGalleryImage(
        photo,
        `Evaluation ${evaluationNumber} — Screenshot ${index + 1}`
      )
    );
  });
});

// ===================================
// LIGHTBOX CLOSE BUTTON
// ===================================

if (closeLightbox) {
  closeLightbox.addEventListener("click", closePreview);
}

if (lightbox) {
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closePreview();
    }
  });
}

// ===================================
// ESCAPE KEY
// ===================================

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePreview();

    if (navLinks && menuToggle) {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }
});
