// === TIMELINE VIDEO — play on scroll into view ===
const timelineVideo = document.querySelector(".about-timeline-section__video");

if (timelineVideo) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          timelineVideo.play();
        } else {
          timelineVideo.pause();
        }
      });
    },
    { threshold: 0.3 }
  );

  videoObserver.observe(timelineVideo);
}

document.addEventListener("DOMContentLoaded", () => {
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
      threshold: 0.12,
      rootMargin: "0px 0px -10% 0px",
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  // === HORIZONTAL DESKTOP TIMELINE ===
  const tlNodes = document.querySelectorAll(".tl-h__node");
  const tlPanes = document.querySelectorAll(".tl-h__pane");

  function activateTlNode(index) {
    tlNodes.forEach((n, i) => n.classList.toggle("is-active", i === index));
    tlPanes.forEach((p, i) => p.classList.toggle("is-active", i === index));
  }

  if (tlNodes.length) {
    activateTlNode(0);
    tlNodes.forEach((node, i) => {
      node.addEventListener("click", () => activateTlNode(i));
    });
  }

  // === VERTICAL MOBILE TIMELINE ===
  const tlItems = document.querySelectorAll(".tl-v__item");

  tlItems.forEach((item) => {
    const trigger = item.querySelector(".tl-v__trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      tlItems.forEach((it) => it.classList.remove("is-open"));
      if (!isOpen) item.classList.add("is-open");
    });
  });
});

const revealContent = document.querySelector('.about-mask-reveal__content');

if (revealContent) {
  window.addEventListener('scroll', () => {
    const rect = revealContent.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    let progress = 1 - rect.top / windowHeight;
    progress = Math.max(0, Math.min(progress, 1));

    revealContent.style.opacity = 1 - progress * 0.4;
    revealContent.style.transform = `translateY(calc(-50% + ${progress * 40}px))`;
  });
}




document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  const sectionColors = [
    "#192332", // Mission
    "#19456c", // Vision
    "#4f6b86"  // Values
  ];

  // =========================
  // MVV INTRO TITLE ANIMATION
  // =========================
const introTitle = document.querySelector(".mvv-intro__title");
const introWords = gsap.utils.toArray(".mvv-word");

if (introTitle) {
  gsap.set(introTitle, {
    y: 40,
    autoAlpha: 0
  });

  gsap.set(introWords, {
    yPercent: 120,
    autoAlpha: 0
  });

  const introTl = gsap.timeline({
    scrollTrigger: {
      trigger: introTitle,
      start: "top 85%",
      end: "top 45%",
      scrub: 1
    }
  });

  introTl.to(introTitle, {
    y: 0,
    autoAlpha: 1,
    ease: "none"
  }, 0);

  introTl.to(introWords, {
    yPercent: 0,
    autoAlpha: 1,
    stagger: 0.08,
    ease: "none"
  }, 0.08);
}

  // =========================
  // DESKTOP MVV SCROLL
  // =========================
  mm.add("(min-width: 981px)", () => {
    const steps = gsap.utils.toArray(".mvv-step");
    const revealImages = gsap.utils.toArray(".mvv-visual--reveal");
    const section = document.querySelector("#mvvScroll");

    if (!steps.length || !revealImages.length || !section) return;

    gsap.set(revealImages, {
      clipPath: "inset(100% 0% 0% 0%)",
      autoAlpha: 1
    });

    gsap.set(section, {
      backgroundColor: sectionColors[0]
    });

    steps.forEach((step, index) => {
      if (index === 0) return;

      const image = revealImages[index - 1];
      if (!image) return;

      const fromColor = sectionColors[index - 1];
      const toColor = sectionColors[index];

      const imageTl = gsap.timeline({ paused: true }).to(image, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1,
        ease: "none"
      });

      ScrollTrigger.create({
        trigger: step,
        start: "top 95%",
        end: "top 8%",
        scrub: true,
        animation: imageTl,

        onUpdate: (self) => {
          const mixed = gsap.utils.interpolate(fromColor, toColor, self.progress);
          gsap.set(section, { backgroundColor: mixed });
        },

        onEnter: () => {
          gsap.set(section, { backgroundColor: fromColor });
        },

        onLeave: () => {
          gsap.set(section, { backgroundColor: toColor });
        },

        onEnterBack: () => {
          gsap.set(section, { backgroundColor: toColor });
        },

        onLeaveBack: () => {
          gsap.set(section, { backgroundColor: fromColor });
        }
      });
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });
  });
});