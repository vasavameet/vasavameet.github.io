
// ==========================================
// 1. TYPING ANIMATION
// ==========================================
const roles = [
  "Developer",
  "AI Enthusiast",
  "Web Creator",
  "Digital Marketing Learner"
];

let roleIndex = 0;
const role = document.getElementById("typed-role");

if (role) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    role.style.opacity = "0";

    setTimeout(() => {
      role.textContent = roles[roleIndex];
      role.style.opacity = "1";
    }, 220);
  }, 2200);
}

// ==========================================
// 2. MOBILE NAVIGATION
// ==========================================
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================
// 3. EDUCATION ACCORDION
// ==========================================
const accordion = document.querySelector(".accordion");

if (accordion) {
  accordion.addEventListener("click", () => {
    const open = accordion.getAttribute("aria-expanded") === "true";
    accordion.setAttribute("aria-expanded", String(!open));
  });
}

// ==========================================
// 4. AUTOMATIC COPYRIGHT YEAR
// ==========================================
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// ==========================================
// 5. SCROLL REVEAL ANIMATION
// ==========================================
const revealElements = document.querySelectorAll(
  ".section, .project, .panel, .contact-box, .info-grid"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("is-visible");
  });
}

// ==========================================
// 6. HERO MOUSE PARALLAX
// ==========================================
const heroArt = document.querySelector(".hero-art");

if (
  heroArt &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.addEventListener("mousemove", event => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;

    heroArt.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// ==========================================
// 7. BACK TO TOP BUTTON
// ==========================================
const backToTop = document.getElementById("back-to-top");

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ==========================================
// 8. CUSTOM GOLDEN CURSOR MOVEMENT
// ==========================================

const customCursor = document.querySelector(".custom-cursor");

if (
  customCursor &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.addEventListener("mousemove", (event) => {
    customCursor.style.left = event.clientX + "px";
    customCursor.style.top = event.clientY + "px";
  });
}
