(() => {
  "use strict";

  const grid = document.querySelector("#photo-grid");
  const cards = Array.from(grid.querySelectorAll(".photo-card"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
  const searchInput = document.querySelector("#gallery-search");
  const resultsCount = document.querySelector("#results-count");
  const emptyState = document.querySelector("#empty-state");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxTitle = document.querySelector("#lightbox-title");
  const lightboxCategory = document.querySelector("#lightbox-category");
  const lightboxCounter = document.querySelector("#lightbox-counter");
  const closeButton = lightbox.querySelector(".close-button");
  const previousButton = lightbox.querySelector(".previous-button");
  const nextButton = lightbox.querySelector(".next-button");
  const year = document.querySelector("#current-year");

  const categoryLabels = {
    architecture: "Architecture",
    landscape: "Paysages",
    travel: "Voyages"
  };

  let activeFilter = "all";
  let visibleCards = cards.slice();
  let activeIndex = 0;
  let lastFocusedElement = null;

  if (year) year.textContent = String(new Date().getFullYear());

  function updateGallery() {
    const query = searchInput.value.trim().toLocaleLowerCase("fr");
    visibleCards = cards.filter((card) => {
      const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
      const searchableText = `${card.dataset.search || ""} ${card.querySelector("strong")?.textContent || ""}`.toLocaleLowerCase("fr");
      const matchesQuery = !query || searchableText.includes(query);
      const isVisible = matchesCategory && matchesQuery;
      card.hidden = !isVisible;
      return isVisible;
    });

    resultsCount.textContent = `${visibleCards.length} photographie${visibleCards.length > 1 ? "s" : ""}`;
    emptyState.hidden = visibleCards.length !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      updateGallery();
    });
  });

  searchInput.addEventListener("input", updateGallery);

  function getCardDetails(card) {
    const image = card.querySelector("img");
    return {
      src: card.dataset.full,
      alt: image.alt,
      title: card.querySelector("strong").textContent,
      category: categoryLabels[card.dataset.category] || "Photographie"
    };
  }

  function showImage(index) {
    if (!visibleCards.length) return;
    activeIndex = (index + visibleCards.length) % visibleCards.length;
    const details = getCardDetails(visibleCards[activeIndex]);
    lightboxImage.src = details.src;
    lightboxImage.alt = details.alt;
    lightboxTitle.textContent = details.title;
    lightboxCategory.textContent = details.category;
    lightboxCounter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(visibleCards.length).padStart(2, "0")}`;
    previousButton.disabled = visibleCards.length < 2;
    nextButton.disabled = visibleCards.length < 2;
  }

  function openLightbox(card) {
    const index = visibleCards.indexOf(card);
    if (index < 0) return;
    lastFocusedElement = card;
    showImage(index);
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
      closeButton.focus();
    } else {
      lightbox.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    if (lightbox.open && typeof lightbox.close === "function") {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
      lastFocusedElement?.focus();
    }
  }

  cards.forEach((card) => card.addEventListener("click", () => openLightbox(card)));
  closeButton.addEventListener("click", closeLightbox);
  previousButton.addEventListener("click", () => showImage(activeIndex - 1));
  nextButton.addEventListener("click", () => showImage(activeIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener("close", () => {
    lastFocusedElement?.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !lightbox.open && document.activeElement !== searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
    if (!lightbox.open) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(activeIndex - 1);
    }
  });

  updateGallery();
})();
