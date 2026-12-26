const PHOTOS = [
  { title: "Pine Woods", cat: "Landscape", src: "https://picsum.photos/id/10/600/760" },
  { title: "Misty Valley", cat: "Landscape", src: "https://picsum.photos/id/11/700/480" },
  { title: "Silver Falls", cat: "Landscape", src: "https://picsum.photos/id/15/600/600" },
  { title: "Blue Horizon", cat: "Coast", src: "https://picsum.photos/id/16/700/500" },
  { title: "Quiet Shore", cat: "Coast", src: "https://picsum.photos/id/14/600/720" },
  { title: "Summit Ridge", cat: "Landscape", src: "https://picsum.photos/id/29/700/460" },
  { title: "Minimal Laptop", cat: "Workspace", src: "https://picsum.photos/id/0/700/470" },
  { title: "Deep Focus", cat: "Workspace", src: "https://picsum.photos/id/1/600/700" },
  { title: "Clean Desk", cat: "Workspace", src: "https://picsum.photos/id/20/650/500" }
];

const masonry = document.getElementById("masonry");
const emptyMsg = document.getElementById("empty-msg");
const searchInput = document.getElementById("search-input");
const chips = document.querySelectorAll(".chip");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const zoomBtn = document.getElementById("zoom-btn");
const closeBtn = document.getElementById("close-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let activeCat = "All";
let query = "";
let filteredPhotos = [...PHOTOS];
let currentIndex = 0;

function renderGallery() {
  filteredPhotos = PHOTOS.filter((p) => {
    const catMatch = activeCat === "All" || p.cat === activeCat;
    const textMatch =
      p.title.toLowerCase().includes(query) || p.cat.toLowerCase().includes(query);
    return catMatch && textMatch;
  });

  masonry.innerHTML = "";
  emptyMsg.hidden = filteredPhotos.length > 0;

  filteredPhotos.forEach((photo, idx) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
      <figcaption class="photo-caption">
        <h3>${photo.title}</h3>
        <span>${photo.cat}</span>
      </figcaption>
    `;
    card.addEventListener("click", () => openModal(idx));
    masonry.appendChild(card);
  });
}

function updateModal() {
  const photo = filteredPhotos[currentIndex];
  if (!photo) return;
  modalImg.src = photo.src;
  modalImg.alt = photo.title;
  modalImg.classList.remove("zoomed");
  zoomBtn.textContent = "Zoom";
  modalTitle.textContent = photo.title;
  modalMeta.textContent = `${photo.cat} • Photo ${currentIndex + 1} of ${filteredPhotos.length}`;
}

function openModal(idx) {
  currentIndex = idx;
  updateModal();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepModal(delta) {
  currentIndex = (currentIndex + delta + filteredPhotos.length) % filteredPhotos.length;
  updateModal();
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCat = chip.dataset.cat;
    renderGallery();
  });
});

searchInput.addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase();
  renderGallery();
});

zoomBtn.addEventListener("click", () => {
  const isZoomed = modalImg.classList.toggle("zoomed");
  zoomBtn.textContent = isZoomed ? "Reset" : "Zoom";
});

modalImg.addEventListener("click", () => zoomBtn.click());
prevBtn.addEventListener("click", () => stepModal(-1));
nextBtn.addEventListener("click", () => stepModal(1));
closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "ArrowLeft") stepModal(-1);
  if (e.key === "ArrowRight") stepModal(1);
  if (e.key === "Escape") closeModal();
});

renderGallery();