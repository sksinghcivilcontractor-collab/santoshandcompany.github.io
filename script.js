document.addEventListener("DOMContentLoaded", function () {
  /* -------------------------------------------------------
     1. Sticky Navbar Scroll Effect
     ------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  function handleScroll() {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* -------------------------------------------------------
     2. Mobile Drawer & Overlay
     ------------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const overlay = document.getElementById("overlay");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  function setDrawerOpen(isOpen) {
    if (!hamburger || !mobileDrawer || !overlay) return;
    hamburger.classList.toggle("active", isOpen);
    mobileDrawer.classList.toggle("active", isOpen);
    overlay.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  }

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      const willOpen = !mobileDrawer.classList.contains("active");
      setDrawerOpen(willOpen);
    });
  }

  if (overlay) {
    overlay.addEventListener("click", () => setDrawerOpen(false));
  }

  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* -------------------------------------------------------
     3. Hero Slideshow
     ------------------------------------------------------- */
  const slides = document.querySelectorAll(".hero .slide");
  const dots = document.querySelectorAll(".hero .dot");
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");
  let currentSlide = 0;
  let slideTimer;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("active", idx === currentSlide));
    dots.forEach((d, idx) => d.classList.toggle("active", idx === currentSlide));
  }

  function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => showSlide(currentSlide + 1), 4500);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-slide"));
      showSlide(idx);
      startAutoSlide();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  showSlide(0);
  startAutoSlide();

  /* -------------------------------------------------------
     4. Project Category Filter & Detail Modal
     ------------------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const match = filter === "all" || category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  const modal = document.getElementById("projectModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalType = document.getElementById("modalType");
  const modalTitle = document.getElementById("modalTitle");
  const modalLocation = document.getElementById("modalLocation");
  const modalDesc = document.getElementById("modalDesc");
  const modalQuoteBtn = document.getElementById("modalQuoteBtn");

  function openProjectModal(card) {
    if (!modal) return;
    modalImg.src = card.getAttribute("data-img") || "";
    modalImg.alt = card.getAttribute("data-title") || "Project image";
    modalType.textContent = card.getAttribute("data-type") || "";
    modalTitle.textContent = card.getAttribute("data-title") || "";
    modalLocation.textContent = "📍 " + (card.getAttribute("data-location") || "");
    modalDesc.textContent = card.getAttribute("data-desc") || "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card));
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);
  if (modalQuoteBtn) modalQuoteBtn.addEventListener("click", closeProjectModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      setDrawerOpen(false);
    }
  });
});
