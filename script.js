// ===== Utilities =====
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

// ===== Theme Toggle =====
const root = document.documentElement;
const themeToggle = $("#themeToggle");
const storedTheme = localStorage.getItem("theme");

function setTheme(mode) {
  if (mode === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  localStorage.setItem("theme", mode);
}

if (storedTheme) setTheme(storedTheme);
else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");

themeToggle?.addEventListener("click", () => {
  const isDark = root.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// ===== Mobile Nav =====
const navToggle = $(".nav-toggle");
const siteNav = $(".site-nav");
navToggle?.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// ===== Year in footer =====
$("#yr").textContent = new Date().getFullYear();

// ===== Scroll Progress =====
const progress = document.querySelector(".progress-bar");
document.addEventListener("scroll", () => {
  const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  progress.style.width = scrolled + "%";
});

// ===== Typing / Rotating titles =====
(function rotateWords(){
  const el = document.querySelector(".typing span[data-rotate]");
  if (!el) return;
  const items = JSON.parse(el.getAttribute("data-rotate"));
  let i = 0;
  const swap = () => {
    el.textContent = items[i % items.length];
    i++;
  };
  swap();
  setInterval(swap, 1400);
})();

// ===== Skills Data =====
const skills = [
  { name: "UI/UX", level: 90 },
  { name: "SQL", level: 80 },
  { name: "Power BI", level: 50 },
  { name: "AIML", level: 80 },
  { name: "Python", level: 65 },
  { name: "HTML • CSS • JS", level: 25 },
  
];

const skillsGrid = document.querySelector(".skills-grid");

skills.forEach(({name, level}) => {
  const card = document.createElement("div");
  card.className = "skill";
  card.setAttribute("role", "listitem");
  card.innerHTML = `
    <div class="top">
      <strong>${name}</strong>
      <span aria-label="${level}% proficiency">${level}%</span>
    </div>
    <div class="bar" aria-hidden="true"><div class="fill"></div></div>
  `;
  skillsGrid.appendChild(card);
});

// Reveal & animate skill bars when in view
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("revealed");
      const fill = e.target.querySelector(".fill");
      const percent = e.target.querySelector(".top span").textContent;
      requestAnimationFrame(() => (fill.style.width = percent));
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.25 });

$$(".skill").forEach((el) => io.observe(el));

// ===== Certificate Flipbook =====
const pages = document.querySelectorAll(".book-page");
let currentPage = 0;

function showPage(index) {
  pages.forEach((page, i) => {
    page.classList.toggle("active", i === index);
  });
}

document.querySelector(".book-nav.prev")?.addEventListener("click", () => {
  currentPage = (currentPage - 1 + pages.length) % pages.length;
  showPage(currentPage);
});

document.querySelector(".book-nav.next")?.addEventListener("click", () => {
  currentPage = (currentPage + 1) % pages.length;
  showPage(currentPage);
});

// init first page
showPage(currentPage);


// ===== Project Card micro-interactions (tilt) =====
$$(".card.project").forEach((card) => {
  let bounds;
  const calc = (e) => {
    const { left, top, width, height } = bounds || card.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    const rotX = (y * -6).toFixed(2);
    const rotY = (x * 6).toFixed(2);
    card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  };
  card.addEventListener("mouseenter", () => (bounds = card.getBoundingClientRect()));
  card.addEventListener("mousemove", calc);
  card.addEventListener("mouseleave", () => (card.style.transform = ""));
  card.addEventListener("touchstart", () => (card.style.transform = "translateY(-2px)"), {passive: true});
});

// ===== Smooth scroll (native behavior is fine, but ensure offset for sticky header in Safari) =====
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length > 1) {
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (siteNav.classList.contains("open")) siteNav.classList.remove("open");
    }
  });
});
