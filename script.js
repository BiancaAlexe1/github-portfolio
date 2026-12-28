// MOBILE MENU: open and close it with the Menu button
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

// Close the menu after choosing a link
menu.addEventListener("click", (event) => {
  if (event.target.matches("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// ACTIVE LINK: underline the section you are scrolling through
const links = document.querySelectorAll("#menu a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        const isCurrent = link.getAttribute("href") === "#" + entry.target.id;
        link.classList.toggle("active", isCurrent);
      });
    });
  },
  // Only a thin line 40% down the screen counts as "current"
  { rootMargin: "-40% 0px -60% 0px" }
);

document.querySelectorAll("main section").forEach((section) => {
  sectionObserver.observe(section);
});

// SCROLLING ROWS: the arrows move one square at a time
document.querySelectorAll(".row-section").forEach((section) => {
  const row = section.querySelector(".row");
  const [back, forward] = section.querySelectorAll(".arrows button");

  function move(direction) {
    const [first, second] = row.children;
    const step = second ? second.offsetLeft - first.offsetLeft : row.clientWidth;
    row.scrollBy({ left: direction * step });
  }

  // Grey out an arrow when there is nothing more on that side
  function updateArrows() {
    const end = row.scrollWidth - row.clientWidth;
    back.disabled = row.scrollLeft < 5;
    forward.disabled = row.scrollLeft > end - 5;
  }

  back.addEventListener("click", () => move(-1));
  forward.addEventListener("click", () => move(1));
  row.addEventListener("scroll", updateArrows);
  window.addEventListener("resize", updateArrows);
  updateArrows();
});

// PETALS: pause them when the title is off screen
const petals = document.querySelector(".petals");

if (petals) {
  new IntersectionObserver(([entry]) => {
    petals.classList.toggle("paused", !entry.isIntersecting);
  }).observe(petals);
}

// BACKGROUND PETALS: every now and then one drifts down behind the page
const drift = document.querySelector(".drift");
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");

function random(min, max) {
  return min + Math.random() * (max - min);
}

function dropPetal() {
  // Raise these two numbers (seconds) for fewer petals
  setTimeout(dropPetal, random(7, 15) * 1000);
  if (document.hidden || lessMotion.matches) return;

  const petal = document.createElement("i");
  const size = random(0.7, 1.3);
  const turn = random(200, 500);
  const sway = random(-120, 120);
  const bottom = innerHeight + 40;
  petal.style.left = random(3, 97) + "%";
  drift.append(petal);

  petal.animate(
    [
      { transform: `scale(${size})` },
      { transform: `translate(${sway}px, ${bottom * 0.33}px) rotate(${turn * 0.4}deg) scale(${size})` },
      { transform: `translate(${-sway / 2}px, ${bottom * 0.66}px) rotate(${turn * 0.6}deg) scale(${size})` },
      { transform: `translate(${sway / 2}px, ${bottom}px) rotate(${turn}deg) scale(${size})` },
    ],
    { duration: random(16, 24) * 1000, easing: "linear" }
  ).onfinish = () => petal.remove();
}

if (drift) dropPetal();

// VIDEO LOOPS: play only while they are on screen.
// Visitors who prefer less motion get a play button instead.
const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    // A video that scrolls away before it starts rejects play(), which is fine
    if (isIntersecting) target.play().catch(() => {});
    else target.pause();
  });
});

document.querySelectorAll("video").forEach((video) => {
  if (lessMotion.matches) video.controls = true;
  else videoObserver.observe(video);
});

// FOOTER: keep the year up to date
document.querySelector("#year").textContent = new Date().getFullYear();
