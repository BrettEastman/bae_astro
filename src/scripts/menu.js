function closeMenu() {
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  if (!mobileNav) return;
  mobileNav.classList.remove("expanded");
  if (hamburger) {
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  }
}

document.addEventListener("astro:page-load", () => {
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.getElementById("mobile-nav");
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener("click", () => {
    mobileNav.classList.toggle("expanded");
    const isExpanded = hamburger.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(isExpanded));
  });

  mobileNav.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
});

if (!window.__baeMenu) {
  window.__baeMenu = true;
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}
