// ─── NAVBAR scroll effect ─────────────────────────────────────────────────────
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ─── REVEAL on scroll (Intersection Observer) ─────────────────────────────────
const reveals = document.querySelectorAll(
  ".service-card, .reason-card, .contact-card, .hero-stats"
);
reveals.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger delay
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
reveals.forEach(el => observer.observe(el));

// ─── SMOOTH active nav link highlight ─────────────────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute("href") === "#" + current
      ? "var(--accent)"
      : "";
  });
});

// ─── WhatsApp float: hide on footer ───────────────────────────────────────────
const waFloat = document.getElementById("wa-float");
const footer  = document.querySelector(".footer");
const footerObserver = new IntersectionObserver(([entry]) => {
  waFloat.style.opacity = entry.isIntersecting ? "0" : "1";
  waFloat.style.pointerEvents = entry.isIntersecting ? "none" : "auto";
});
footerObserver.observe(footer);
