/* =========================================================
   SIMON SERVENTE — PORTFOLIO
   JS: menú móvil, año dinámico, reveal-on-scroll,
   parallax de "shards" de vidrio con el mouse,
   micro-tilt en las cards de trabajo.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- año en el footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- menú móvil ---------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- parallax de los shards de vidrio ---------- */
  const shards = document.querySelectorAll(".shard");

  if (shards.length && !prefersReducedMotion && window.innerWidth > 760) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
    });

    function animateShards() {
      // easing suave hacia la posición objetivo
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      shards.forEach((shard, i) => {
        const depth = (i + 1) * 14; // cada shard se mueve a distinta profundidad
        const x = currentX * depth;
        const y = currentY * depth;
        shard.style.transform = `translate(${x}px, ${y}px) rotate(${
          x * 0.15
        }deg)`;
      });

      requestAnimationFrame(animateShards);
    }

    requestAnimationFrame(animateShards);
  }

  /* ---------- micro-tilt en las work cards ---------- */
  const tiltCards = document.querySelectorAll("[data-tilt]");

  if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;

        card.style.transform = `perspective(800px) rotateX(${
          py * -4
        }deg) rotateY(${px * 4}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform =
          "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  }

  /* ---------- header: leve cambio de fondo al scrollear ---------- */
  const header = document.querySelector(".site-header");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (header) {
      header.style.boxShadow =
        y > 40 ? "0 1px 0 rgba(244,245,247,0.08)" : "none";
    }
    lastScroll = y;
  });
});