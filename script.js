document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Scroll Progress Bar, Header Shadow & Active Nav Highlight (throttled with rAF)
  const progressBar = document.getElementById("scroll-progress-bar");
  const siteHeader = document.querySelector(".site-header");
  const navLinks = nav ? Array.from(nav.querySelectorAll("a")) : [];
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  let scrollTicking = false;

  function updateScrollMotion() {
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const docHeight = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    if (progressBar) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 12);
    }

    if (sections.length && navLinks.length) {
      let currentId = "";
      const offsetMark = scrollTop + 140;
      for (const sec of sections) {
        if (sec.offsetTop <= offsetMark) {
          currentId = `#${sec.id}`;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", Boolean(currentId) && link.getAttribute("href") === currentId);
      });
    }

    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollMotion);
      }
    },
    { passive: true }
  );
  updateScrollMotion();

  // 4. Smooth Scroll Reveal via IntersectionObserver
  const revealElements = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    revealElements.forEach((el) => observer.observe(el));
  }

  // 5. Personalized Greeting from Gmail ID
  const welcomeBanner = document.getElementById("welcome-banner");
  const welcomeMessage = document.getElementById("welcome-message");
  const dismissBanner = document.getElementById("dismiss-banner");
  const personalizeBtn = document.getElementById("personalize-btn");
  const greetingModal = document.getElementById("greeting-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCancel = document.getElementById("modal-cancel");
  const greetingForm = document.getElementById("greeting-form");
  const visitorEmailInput = document.getElementById("visitor-email");

  function extractDisplayName(email) {
    if (!email || !email.includes("@")) return "";
    const localPart = email.split("@")[0];
    const cleaned = localPart
      .replace(/[0-9._-]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
    if (!cleaned) return "";
    return cleaned
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  }

  function showWelcome(email) {
    const name = extractDisplayName(email);
    if (!name || !welcomeBanner || !welcomeMessage) return;
    welcomeMessage.textContent = `Welcome, ${name} — thank you for visiting Ravin Battini's portfolio.`;
    welcomeBanner.classList.remove("hidden");
  }

  const params = new URLSearchParams(window.location.search);
  const urlEmail = params.get("email");
  if (urlEmail) {
    showWelcome(urlEmail);
  }

  if (dismissBanner && welcomeBanner) {
    dismissBanner.addEventListener("click", () => {
      welcomeBanner.classList.add("hidden");
    });
  }

  function openModal() {
    if (!greetingModal) return;
    greetingModal.classList.remove("hidden");
    window.requestAnimationFrame(() => {
      greetingModal.classList.add("open");
    });
    if (visitorEmailInput) visitorEmailInput.focus();
  }

  function closeModal() {
    if (!greetingModal) return;
    greetingModal.classList.remove("open");
    window.setTimeout(() => {
      if (!greetingModal.classList.contains("open")) {
        greetingModal.classList.add("hidden");
      }
    }, 220);
  }

  if (personalizeBtn) personalizeBtn.addEventListener("click", openModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (modalCancel) modalCancel.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && greetingModal && !greetingModal.classList.contains("hidden")) {
      closeModal();
    }
  });

  if (greetingForm) {
    greetingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!visitorEmailInput) return;
      const email = visitorEmailInput.value.trim();
      showWelcome(email);
      closeModal();
      greetingForm.reset();
    });
  }
});