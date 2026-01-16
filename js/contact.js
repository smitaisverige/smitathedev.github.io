document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    showSuccessMessage();
    form.reset();
  });
});

function showSuccessMessage() {
  const message = document.createElement("p");
  message.textContent = "Thank you! Your message has been sent.";
  message.setAttribute("role", "status");
  message.style.marginTop = "1rem";
  message.style.color = "#38bdf8";

  const section = document.getElementById("contact-section");
  section.appendChild(message);

  setTimeout(() => message.remove(), 4000);
}
