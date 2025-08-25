window.onload = () => {
  const email = document.getElementById("booking-email");
  const popup = document.getElementById("copy-popup");

  email.addEventListener("click", () => {
    navigator.clipboard.writeText(email.textContent);

    popup.classList.remove("translate-y-full", "opacity-0");
    popup.classList.add("translate-y-0", "opacity-100");
    setTimeout(() => {
      popup.classList.remove("translate-y-0", "opacity-100");
      popup.classList.add("translate-y-full", "opacity-0");
    }, 1000);
  });
};
