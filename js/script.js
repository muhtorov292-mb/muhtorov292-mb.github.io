/* =========================================================
   Shaxsiy portfolio — interaktiv qism
   HTML, CSS va JavaScript alohida fayllarda saqlanadi.
   ========================================================= */

(() => {
  "use strict";

  /* Email manzil sahifadagi birinchi mailto havolasidan olinadi.
     Manzilni index.html va rezyume.html dagi aloqa bo'limida o'zgartiring. */
  const emailLink = document.querySelector('.contact-list a[href^="mailto:"]');
  const CONTACT_EMAIL = emailLink
    ? emailLink.getAttribute("href").replace(/^mailto:/, "").split("?")[0]
    : "muhammadyusuf@example.com";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");
  const progressBar = document.getElementById("progressBar");
  const toTop = document.getElementById("toTop");
  const toast = document.getElementById("toast");
  const contactForm = document.getElementById("contactForm");
  const portraitImg = document.getElementById("portraitImg");
  const yearEl = document.getElementById("year");

  /* ---------- Joriy yil ---------- */

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Portret yuklanmasa, zaxira rasm ---------- */

  if (portraitImg) {
    const useFallback = () => {
      if (!portraitImg.src.endsWith("avatar.svg")) {
        portraitImg.src = "assets/avatar.svg";
      }
    };

    portraitImg.addEventListener("error", useFallback, { once: true });

    if (portraitImg.complete && portraitImg.naturalWidth === 0) {
      useFallback();
    }
  }

  /* ---------- Header holati, progress va yuqoriga tugmasi ---------- */

  let scrollTicking = false;

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;

    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 8);
    }

    if (toTop) {
      toTop.classList.toggle("is-visible", scrollTop > 600);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
      progressBar.style.width = `${progress}%`;
    }

    scrollTicking = false;
  };

  const onScroll = () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollUI);
      scrollTicking = true;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateScrollUI();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ---------- Mobil menyu ---------- */

  const menuQuery = window.matchMedia("(max-width: 900px)");

  const setMenu = (open) => {
    if (!nav || !menuBtn) return;

    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Menyuni yopish" : "Menyuni ochish");
    document.body.classList.toggle("is-locked", open && menuQuery.matches);
  };

  const closeMenu = () => setMenu(false);

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      const isOpen = nav.classList.contains("is-open");
      if (!isOpen) return;
      if (!nav.contains(event.target) && !menuBtn.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    const handleMenuBreakpoint = () => {
      if (!menuQuery.matches) closeMenu();
    };

    if (typeof menuQuery.addEventListener === "function") {
      menuQuery.addEventListener("change", handleMenuBreakpoint);
    } else {
      menuQuery.addListener(handleMenuBreakpoint);
    }
  }

  /* ---------- Faol bo'limni navigatsiyada belgilash ---------- */

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- Scroll paytida ko'rinish animatsiyasi ---------- */

  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------- Statistik raqamlarni sanash ---------- */

  const counters = Array.from(document.querySelectorAll("[data-count]"));

  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const duration = 1300;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    };

    el.textContent = "0";
    window.requestAnimationFrame(tick);
  };

  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  /* ---------- Sichqoncha yorug'ligi (blur effekti) ---------- */

  const spotlight = document.querySelector(".spotlight");
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (spotlight && finePointer && !prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (event) => {
        spotlight.style.setProperty("--x", `${event.clientX}px`);
        spotlight.style.setProperty("--y", `${event.clientY}px`);
        spotlight.classList.add("is-on");
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      spotlight.classList.remove("is-on");
    });
  }

  /* ---------- Toast xabari ---------- */

  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 4200);
  };

  /* ---------- Aloqa formasi ---------- */

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();

      const subject = `Portfolio sayti orqali xabar — ${name}`;
      const body = `Ism: ${name}\nEmail: ${email}\n\n${message}`;
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailto;
      showToast("Email dasturingiz ochildi — xabarni yuborishni tasdiqlang.");
    });
  }

})();
