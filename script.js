/* ============================================================
   1. YOUR LINKS: edit only this block
   ============================================================ */
const CONFIG = {
  email: "mailto:ch.arslan4367@gmail.com",
  linkedin: "https://www.linkedin.com/in/arslan-arif-45a62a308/",
  github: "https://github.com/arslan-arif6",
  fiverr: "https://www.fiverr.com/arslan4367",
};
document.querySelectorAll("[data-link]").forEach((a) => { a.href = CONFIG[a.dataset.link] || "#"; });

/* ============================================================
   2. Setup
   ============================================================ */
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
root.classList.add("js");

/* ============================================================
   3. Light / dark theme with a circular reveal
   ============================================================ */
function applyTheme(t) {
  root.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) { }
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { }
applyTheme(saved || "light");

document.getElementById("theme").addEventListener("click", (e) => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  if (!document.startViewTransition || reduced) return applyTheme(next);
  const x = e.clientX, y = e.clientY;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const t = document.startViewTransition(() => applyTheme(next));
  t.ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
    { duration: 650, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
  ));
});

/* ============================================================
   4. Typing effect in the hero
   ============================================================ */
const words = ["web developer.", "Java and DSA learner.", "problem solver.", "fast learner."];
const typed = document.getElementById("typed");
let wi = 0, ci = 0, del = false;
function type() {
  const w = words[wi];
  typed.textContent = w.slice(0, ci);
  if (!del && ci === w.length) { del = true; return setTimeout(type, 1500); }
  if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
  ci += del ? -1 : 1;
  setTimeout(type, del ? 35 : 75);
}
if (reduced) typed.textContent = words[0]; else setTimeout(type, 1200);

/* ============================================================
   5. Scroll: progress bar, active nav link, reveal on scroll
   ============================================================ */
const bar = document.getElementById("progress");
const links = [...document.querySelectorAll(".nav nav a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
function onScroll() {
  const h = root.scrollHeight - root.clientHeight;
  bar.style.width = (h > 0 ? (root.scrollTop / h) * 100 : 0) + "%";
  let cur = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < 140) cur = i; });
  links.forEach((a, i) => a.classList.toggle("on", i === cur));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

document.querySelectorAll(".stag").forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty("--i", i)));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); setTimeout(() => e.target.classList.add("settled"), 1800); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".rv").forEach((el) => io.observe(el));

/* ============================================================
   6. Cursor glow on bordered cards
   ============================================================ */
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".sp");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", e.clientX - r.left + "px");
  card.style.setProperty("--my", e.clientY - r.top + "px");
});

/* ============================================================
   7. Floating network background (reacts to your mouse)
   ============================================================ */
(function () {
  if (reduced) return;
  const cv = document.getElementById("bg"), ctx = cv.getContext("2d");
  let w, h, dots = [], mouse = { x: -999, y: -999 }, color = "47,127,216", tick = 0;
  function size() {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    dots = Array.from({ length: Math.min(70, Math.floor((w * h) / 20000)) }, () => ({
      x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
    }));
  }
  function readColor() {
    const c = getComputedStyle(root).getPropertyValue("--acc").trim();
    const n = parseInt(c.slice(1), 16);
    color = [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(",");
  }
  addEventListener("resize", size);
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  function frame() {
    if (!document.hidden) {
      if (tick++ % 30 === 0) readColor();
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d, i) => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.fillStyle = `rgba(${color},.7)`;
        ctx.beginPath(); ctx.arc(d.x, d.y, 1.6, 0, 6.283); ctx.fill();
        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j], dist = Math.hypot(d.x - o.x, d.y - o.y);
          if (dist < 120) { ctx.strokeStyle = `rgba(${color},${.25 * (1 - dist / 120)})`; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke(); }
        }
        const md = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (md < 160) { ctx.strokeStyle = `rgba(${color},${.45 * (1 - md / 160)})`; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      });
    }
    requestAnimationFrame(frame);
  }
  size(); readColor(); frame();
})();
/* ============================================================
   8. Mobile menu
   ============================================================ */
const menuBtn = document.getElementById("menu");
const navEl = document.querySelector(".nav nav");
function closeMenu() { navEl.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
menuBtn.addEventListener("click", () => {
  const open = navEl.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navEl.addEventListener("click", (e) => { if (e.target.tagName === "A") closeMenu(); });
addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
