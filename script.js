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
})();
