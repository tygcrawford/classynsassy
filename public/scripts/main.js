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

// Copyright years: "2026" this year, then "2026–2027" and so on
const firstYear = 2026;
const thisYear = new Date().getFullYear();
document.getElementById("year").textContent =
  thisYear > firstYear ? `${firstYear}–${thisYear}` : `${firstYear}`;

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

// Booking form: submit to Formspree in the background and show the result inline
const bookingForm = document.getElementById("booking-form");
const formStatus = document.getElementById("form-status");
const submitButton = bookingForm.querySelector('button[type="submit"]');
const setStatus = (message, isError) => {
  formStatus.textContent = message;
  formStatus.classList.remove("hidden", "text-gold", "text-red-400");
  formStatus.classList.add(isError ? "text-red-400" : "text-gold");
};
bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  try {
    const response = await fetch(bookingForm.action, {
      method: "POST",
      body: new FormData(bookingForm),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
    bookingForm.reset();
    setStatus("Thanks! We got your inquiry and will be in touch soon. 🥂");
  } catch {
    setStatus(
      "Sorry, something went wrong. Please email us at classynsassywnc@gmail.com.",
      true,
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send Inquiry";
  }
});
