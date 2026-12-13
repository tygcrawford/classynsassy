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

// Copy email to clipboard with a little popup
const popup = document.getElementById("copy-popup");
let popupTimer;
const showPopup = () => {
  popup.classList.remove("translate-y-4", "opacity-0");
  clearTimeout(popupTimer);
  popupTimer = setTimeout(
    () => popup.classList.add("translate-y-4", "opacity-0"),
    1500,
  );
};
// Older copy method for when the Clipboard API is missing or blocked
// (Safari on file://, pages served over plain http, older browsers)
const legacyCopy = (text) => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
};
const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return legacyCopy(text);
  }
};
document.querySelectorAll("[data-copy]").forEach((el) =>
  el.addEventListener("click", async () => {
    if (await copyText(el.dataset.copy)) showPopup();
  }),
);

// Event date can't be in the past
const eventDate = document.getElementById("eventdate");
eventDate.min = new Date().toLocaleDateString("en-CA");
