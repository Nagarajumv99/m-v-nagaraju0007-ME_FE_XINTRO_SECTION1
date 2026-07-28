// Mobile menu toggle
const openMenu = document.querySelector(".open-menu");
const closeMenu = document.querySelector(".close-menu");
const nav = document.querySelector("nav");
const overlay = document.querySelector(".overlay");

openMenu.addEventListener("click", () => {
  nav.classList.add("active");
  overlay.classList.add("active");
  openMenu.classList.add("hidden");
  closeMenu.classList.remove("hidden");
});

closeMenu.addEventListener("click", () => {
  nav.classList.remove("active");
  overlay.classList.remove("active");
  closeMenu.classList.add("hidden");
  openMenu.classList.remove("hidden");
});

// Dropdown toggle (click only, not hover)
document.querySelectorAll(".nav-link > button").forEach(btn => {
  btn.addEventListener("click", () => {
    const parent = btn.parentElement;
    parent.classList.toggle("open");
    parent.classList.toggle("link-open"); // <-- added to satisfy Cypress
  });
});