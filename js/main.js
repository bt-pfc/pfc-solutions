document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  /* =========================
     ACTIVE NAV LINKS
     ========================= */
  const desktopNavLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function setActiveLinks(links) {
    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPage) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  setActiveLinks(desktopNavLinks);
  setActiveLinks(mobileNavLinks);

  /* =========================
     HEADER SCROLL STATE
     ========================= */
  const siteHeader = document.querySelector(".site-header");

  function updateHeaderOnScroll() {
    if (!siteHeader) return;

    if (window.scrollY > 30) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }

    if (window.scrollY > 50) {
      siteHeader.classList.add("header-scrolled");
    } else {
      siteHeader.classList.remove("header-scrolled");
    }
  }

  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll);

  /* =========================
     MOBILE MENU
     ========================= */
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const mobileMenu = document.querySelector(".mobile-menu");
  const closeMobileMenuBtn = document.querySelector(".close-btn");

  function openMobileMenu() {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.add("active");
    mobileMenuBtn.classList.add("active");
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.remove("active");
    mobileMenuBtn.classList.remove("active");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      if (mobileMenu?.classList.contains("active")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (closeMobileMenuBtn) {
    closeMobileMenuBtn.addEventListener("click", closeMobileMenu);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  if (mobileMenu) {
    mobileMenu.addEventListener("click", (e) => {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu?.classList.contains("active")) {
      closeMobileMenu();
    }
  });

  /* =========================
     GENERIC REVEAL ON SCROLL
     ========================= */
  const revealItems = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  /* =========================
     HERO FADE-UP ITEMS
     ========================= */
  const fadeElements = document.querySelectorAll(".hero-content > *, .hero-card");

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
        fadeObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  fadeElements.forEach((el, index) => {
    el.classList.add("fade-up");
    el.style.transitionDelay = `${index * 0.12}s`;
    fadeObserver.observe(el);
  });

  /* =========================
     STATS COUNTER
     ========================= */
  const statNumbers = document.querySelectorAll(".stats-band__number");

  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.dataset.target || "0", 10);
        const suffix = el.dataset.suffix || "";
        const duration = 1400;
        const startTime = performance.now();

        function updateNumber(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(target * eased);

          el.textContent = current + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateNumber);
          } else {
            el.textContent = target + suffix;
          }
        }

        requestAnimationFrame(updateNumber);
        observer.unobserve(el);
      });
    },
    { threshold: 0.45 }
  );

  statNumbers.forEach((num) => statObserver.observe(num));

  /* =========================
     STATS BAND REVEAL
     ========================= */
  const statsBand = document.querySelector(".stats-band");

  if (statsBand) {
    const bandObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          statsBand.classList.add("is-visible");
          observer.unobserve(statsBand);
        });
      },
      { threshold: 0.25 }
    );

    bandObserver.observe(statsBand);
  }

  /* =========================
     SERVICE CARD CURSOR LIGHT
     ========================= */
  const serviceCards = document.querySelectorAll(".service-card");

  serviceCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "50%");
    });
  });

  /* =========================
     ABOUT SECTION ENHANCEMENTS
     ========================= */
  const aboutSequence = document.querySelector(".reveal-sequence");
  const aboutImageWrap = document.querySelector(".about-feature__image-wrap");
  const parallaxCard = document.querySelector(".about-parallax-card");
  const parallaxImage = document.querySelector(".about-parallax-image");

  const aboutObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        if (entry.target.classList.contains("reveal-sequence")) {
          entry.target.classList.add("is-visible");
        }

        if (entry.target.classList.contains("about-feature__image-wrap")) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.22,
    }
  );

  if (aboutSequence) aboutObserver.observe(aboutSequence);
  if (aboutImageWrap) aboutObserver.observe(aboutImageWrap);

  if (parallaxCard && parallaxImage) {
    parallaxCard.addEventListener("mousemove", (e) => {
      const rect = parallaxCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const moveX = ((x / rect.width) - 0.5) * 10;
      const moveY = ((y / rect.height) - 0.5) * 10;

      parallaxImage.style.transform = `scale(1.03) translate(${moveX}px, ${moveY}px)`;
    });

    parallaxCard.addEventListener("mouseleave", () => {
      parallaxImage.style.transform = "scale(1) translate(0, 0)";
    });
  }

  /* =========================
     SERVICE PAGE BAND PARALLAX
     ========================= */
  const band = document.querySelector(".service-page-band__image-wrap");
  const bandImage = document.querySelector(".service-page-band__image");

  if (band && bandImage) {
    band.addEventListener("mousemove", (e) => {
      const rect = band.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const moveX = ((x / rect.width) - 0.5) * 10;
      const moveY = ((y / rect.height) - 0.5) * 10;

      bandImage.style.transform = `scale(1.07) translate(${moveX}px, ${moveY}px)`;
    });

    band.addEventListener("mouseleave", () => {
      bandImage.style.transform = "scale(1.03) translate(0, 0)";
    });
  }
});

/* =========================
   WHY PFC CARD CURSOR LIGHT
   ========================= */
document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     REVEAL ON SCROLL
  ========================= */
  const revealItems = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  /* =========================
     CARD CURSOR GLOW
  ========================= */
  const whyCards = document.querySelectorAll(".why-pfc__card");

  whyCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    });
  });

  /* =========================
     COUNT UP STATS
  ========================= */
  const statNumbers = document.querySelectorAll(".why-pfc__stat-number");

  const countObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const duration = 1400;
        const startTime = performance.now();

        const updateCount = (currentTime) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            el.textContent = target;
          }
        };

        requestAnimationFrame(updateCount);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((num) => countObserver.observe(num));
});

document.addEventListener("DOMContentLoaded", () => {
  const whySection = document.querySelector(".why-pfc");
  if (!whySection) return;

  const updateParallax = () => {
    const rect = whySection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.bottom < 0 || rect.top > windowHeight) return;

    const progress = (rect.top - windowHeight) / (windowHeight + rect.height);
    const moveY = progress * -30;

    whySection.style.setProperty("--why-bg-shift", `${moveY}px`);
  };

  window.addEventListener("scroll", updateParallax, { passive: true });
  window.addEventListener("resize", updateParallax);
  updateParallax();
});

document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     WHY PFC TOGGLE
  ========================= */
  const whySection = document.querySelector(".why-pfc");
  const whyToggle = document.querySelector(".why-pfc__toggle");

  if (whySection && whyToggle) {
    whyToggle.addEventListener("click", () => {
      const isOpen = whySection.classList.contains("is-open");

      whySection.classList.toggle("is-open");
      whyToggle.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  /* =========================
     WHY PFC CARD CURSOR GLOW
  ========================= */
  const whyCards = document.querySelectorAll(".why-pfc__card");

  whyCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    });
  });

  /* =========================
     WHY PFC PARALLAX
  ========================= */
  if (whySection) {
    const updateParallax = () => {
      const rect = whySection.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.bottom < 0 || rect.top > windowHeight) return;

      const progress = (rect.top - windowHeight) / (windowHeight + rect.height);
      const moveY = progress * -30;

      whySection.style.setProperty("--why-bg-shift", `${moveY}px`);
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
  }

  /* =========================
     REVEAL ON SCROLL
  ========================= */
  const revealItems = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
});

document.addEventListener("DOMContentLoaded", () => {
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (!scrollTopBtn) return;

  const toggleScrollButton = () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add("is-visible");
    } else {
      scrollTopBtn.classList.remove("is-visible");
    }
  };

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  window.addEventListener("scroll", toggleScrollButton, { passive: true });
  toggleScrollButton();
});

document.addEventListener("DOMContentLoaded", () => {
  const floatContact = document.createElement("div");
  floatContact.className = "float-contact";
  floatContact.innerHTML = `
    <a href="tel:+4915737816249" class="float-btn" aria-label="Call us">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.36 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.27 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    </a>
    <a href="mailto:info@pfcgmbh.de" class="float-btn" aria-label="Email us">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
    </a>
    <a href="https://www.linkedin.com/company/pfc-gulf/?locale=en_US" class="float-btn float-btn--linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
    </a>
  `;
  document.body.appendChild(floatContact);

  const isHomePage = document.querySelector(".hero") !== null;
  const heroEl = isHomePage ? document.querySelector(".hero") : null;
  const footerEl = document.querySelector(".site-footer");

  let heroInView = isHomePage;
  let footerInView = false;

  const updateFloatVisibility = () => {
    if (heroInView || footerInView) {
      floatContact.classList.remove("is-visible");
    } else {
      floatContact.classList.add("is-visible");
    }
  };

  const floatObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.target === heroEl) heroInView = entry.isIntersecting;
      if (entry.target === footerEl) footerInView = entry.isIntersecting;
    });
    updateFloatVisibility();
  }, { threshold: 0.1 });

  if (heroEl) floatObserver.observe(heroEl);
  if (footerEl) floatObserver.observe(footerEl);

  updateFloatVisibility();
});

document.addEventListener("DOMContentLoaded", () => {
  const marquee = document.querySelector(".clients-track");

  if (marquee) {
    marquee.addEventListener("mouseenter", () => {
      marquee.style.animationPlayState = "paused";
    });

    marquee.addEventListener("mouseleave", () => {
      marquee.style.animationPlayState = "running";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const servicesSection = document.querySelector(".services-preview");

  if (servicesSection) {
    const servicesObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            servicesSection.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    servicesObserver.observe(servicesSection);
  }
});














document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".why-pfc__tab");
  const panels = document.querySelectorAll(".why-pfc__panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      const activeTab = tab.classList.contains("active");
      const activePanel = document.querySelector(`.why-pfc__panel[data-content="${target}"]`);

      tabs.forEach((item) => item.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));

      if (!activeTab) {
        tab.classList.add("active");
        if (activePanel) {
          activePanel.classList.add("active");
        }
      }
    });

    tab.addEventListener("mousemove", (e) => {
      const rect = tab.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      tab.style.setProperty("--mx", `${x}px`);
      tab.style.setProperty("--my", `${y}px`);
    });
  });
});

/* =========================
   WHY PFC REVEAL
========================= */

const whyItems = document.querySelectorAll(".why-pfc__intro, .why-pfc__tab");

const whyObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2,
    rootMargin: "0px 0px -40px 0px"
  }
);

whyItems.forEach((item) => whyObserver.observe(item));


document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  requestAnimationFrame(() => {
    hero.classList.add("is-visible");
  });
});



