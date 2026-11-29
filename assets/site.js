const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const header = document.querySelector("[data-header]");

if (navToggle && nav) {
  const closeNav = () => {
    navToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  };

  navToggle.addEventListener("click", () => {
    const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", String(willOpen));
    nav.classList.toggle("is-open", willOpen);
    document.body.classList.toggle("nav-open", willOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
      navToggle.focus();
    }
  });

  window.matchMedia("(min-width: 761px)").addEventListener("change", closeNav);
}

if (header && !document.body.classList.contains("interior")) {
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const readerForm = document.querySelector("[data-reader-form]");

if (readerForm) {
  const status = readerForm.querySelector("[data-form-status]");
  const submitButton = readerForm.querySelector('button[type="submit"]');

  readerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    status.className = "form-status";
    status.textContent = "Sending your note…";

    try {
      const response = await fetch(readerForm.action, {
        method: "POST",
        body: new FormData(readerForm),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Submission failed");

      readerForm.reset();
      status.classList.add("is-success");
      status.textContent = "Thank you. Your note has been received for review.";
    } catch (error) {
      status.classList.add("is-error");
      status.textContent = "Your note could not be sent. Please try again, or email ej@ejravencroft.com.";
    } finally {
      submitButton.disabled = false;
    }
  });
}
