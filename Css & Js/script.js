// Hamburger menu

// Scroll Animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, i * 100);
      }
    });
  },
  { threshold: 0.1 }
);

document
  .querySelectorAll(".skill-card, .project-card, .tech-box")
  .forEach((el) => observer.observe(el));

// Counter Animation
function animateCounter(el, target) {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + (target === 100 ? "%" : "+");
  }, 25);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll("[data-count]").forEach((el) => {
          animateCounter(el, parseInt(el.dataset.count));
        });
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 }
);

const statsBar = document.querySelector(".stats-bar");
if (statsBar) statsObserver.observe(statsBar);

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});

function closeMenu() {
  hamburger.classList.remove("open");
  mobileMenu.classList.remove("open");
}

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(2,11,24,0.95)";
  } else {
    nav.style.background = "rgba(2,11,24,0.8)";
  }
});
