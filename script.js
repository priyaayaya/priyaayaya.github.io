(() => {
  // Scroll progress hairline
  const bar = document.getElementById("progress-bar");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Gentle reveal on scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.06 });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("in"));
  }

  // Project filters
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll("#work-grid .work-card");
  const empty = document.getElementById("filter-empty");
  const artGallery = document.getElementById("art-gallery");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;
      filters.forEach((f) => {
        const active = f === btn;
        f.classList.toggle("active", active);
        f.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      cards.forEach((card) => {
        const match = selected === "all" || card.dataset.category.split(" ").includes(selected);
        card.hidden = !match;
        if (match) visible++;
      });
      if (artGallery) artGallery.hidden = selected !== "illustration";
      empty.hidden = visible !== 0;
    });
  });

  // Illustration lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-cap");
  const lightboxCount = document.getElementById("lightbox-count");
  const lightboxLink = document.getElementById("lightbox-link");
  const lightboxClose = lightbox.querySelector(".lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const artTiles = Array.from(document.querySelectorAll("#art-gallery .art-tile"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentArt = 0;
  let lastTrigger = null;

  const artItems = artTiles.map((tile) => {
    const img = tile.querySelector("img");
    return {
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt") || "",
      caption: tile.querySelector(".art-cap")?.textContent.trim() || "",
      post: tile.getAttribute("href") || "",
    };
  });

  const showArt = (index) => {
    if (!artItems.length) return;
    currentArt = (index + artItems.length) % artItems.length;
    const item = artItems[currentArt];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCap.textContent = item.caption;
    lightboxCount.textContent = `${String(currentArt + 1).padStart(2, "0")} / ${String(artItems.length).padStart(2, "0")}`;
    lightboxLink.href = item.post;
    if (!reduceMotion) {
      lightboxImg.classList.remove("is-swapping");
      void lightboxImg.offsetWidth;
      lightboxImg.classList.add("is-swapping");
    }
  };

  const openLightbox = (index, trigger) => {
    lastTrigger = trigger || null;
    showArt(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastTrigger) lastTrigger.focus();
  };

  artTiles.forEach((tile, index) => {
    tile.addEventListener("click", (event) => {
      event.preventDefault();
      openLightbox(index, tile);
    });
  });

  lightboxPrev.addEventListener("click", () => showArt(currentArt - 1));
  lightboxNext.addEventListener("click", () => showArt(currentArt + 1));
  lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => el.addEventListener("click", closeLightbox));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") { closeLightbox(); return; }
    if (event.key === "ArrowLeft") { showArt(currentArt - 1); return; }
    if (event.key === "ArrowRight") { showArt(currentArt + 1); return; }
    if (event.key === "Tab") {
      const focusables = Array.from(lightbox.querySelectorAll("button, a[href]"));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Swipe between artworks on touch screens
  let touchStartX = 0;
  let touchStartY = 0;
  lightbox.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });
  lightbox.addEventListener("touchend", (event) => {
    if (event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) showArt(currentArt + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
