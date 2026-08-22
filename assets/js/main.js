(() => {
  "use strict";

  /* Theme toggle --------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const THEME_KEY = "site-theme";

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }

  function currentEffectiveTheme() {
    const stored = root.getAttribute("data-theme");
    if (stored) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) applyTheme(stored);
  } catch (e) {
    /* localStorage unavailable, fall back to system preference */
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = currentEffectiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* ignore */
      }
    });
  }

  /* Mobile nav ------------------------------------------------------------ */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Nav scroll shadow ------------------------------------------------------ */
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Scrollspy active link -------------------------------------------------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));

  if (sections.length && navAnchors.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* Scroll reveal ----------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // Safety net: force-reveal anything the observer hasn't caught yet
    // (e.g. print/export flows or unusual viewport timing).
    window.setTimeout(() => {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }, 4000);
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Typewriter role text ----------------------------------------------------- */
  const typeTarget = document.querySelector("[data-typewriter]");
  if (typeTarget) {
    let roles = [];
    try {
      roles = JSON.parse(typeTarget.getAttribute("data-typewriter") || "[]");
    } catch (e) {
      roles = [];
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (roles.length) {
      if (prefersReducedMotion) {
        typeTarget.textContent = roles[0];
      } else {
        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const tick = () => {
          const word = roles[roleIndex];
          if (!deleting) {
            charIndex += 1;
            typeTarget.textContent = word.slice(0, charIndex);
            if (charIndex === word.length) {
              deleting = true;
              setTimeout(tick, 1600);
              return;
            }
          } else {
            charIndex -= 1;
            typeTarget.textContent = word.slice(0, charIndex);
            if (charIndex === 0) {
              deleting = false;
              roleIndex = (roleIndex + 1) % roles.length;
            }
          }
          setTimeout(tick, deleting ? 35 : 65);
        };

        tick();
      }
    }
  }

  /* Footer year --------------------------------------------------------------- */
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
