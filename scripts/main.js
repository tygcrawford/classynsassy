const header = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

// Give the header a solid background once the page is scrolled
const updateHeader = () => {
  const scrolled = window.scrollY > 40;
  header.classList.toggle("bg-ink/95", scrolled);
  header.classList.toggle("backdrop-blur", scrolled);
  header.classList.toggle("shadow-lg", scrolled);
};
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Mobile menu
const setMenuOpen = (open) => {
  mobileMenu.classList.toggle("hidden", !open);
  mobileMenu.classList.toggle("flex", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
  if (open) header.classList.add("bg-ink/95");
  else updateHeader();
};
menuToggle.addEventListener("click", () =>
  setMenuOpen(mobileMenu.classList.contains("hidden")),
);
mobileMenu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

document.getElementById("year").textContent = new Date().getFullYear();
