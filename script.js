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

// FOOTER: keep the year up to date
document.querySelector("#year").textContent = new Date().getFullYear();
