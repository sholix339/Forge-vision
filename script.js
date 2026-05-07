const navButtons = document.querySelectorAll(".nav-link");
const screens = document.querySelectorAll(".screen");
const brandTag = document.querySelector(".brand-tag");
const newsletterForm = document.querySelector("#newsletter-form");
const newsletterEmail = document.querySelector("#newsletter-email");
const toast = document.querySelector("#toast");
const playToggle = document.querySelector("#play-toggle");
const timeReadout = document.querySelector("#time-readout");
const chips = document.querySelectorAll(".chip");

const screenLabels = {
  learn: "Learn",
  catalog: "Catalog",
  dashboard: "Dashboard",
  portfolio: "Portfolio"
};

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("visible");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.screen;

    navButtons.forEach((navButton) => {
      navButton.classList.toggle("active", navButton === button);
    });

    screens.forEach((screen) => {
      screen.classList.toggle("active", screen.id === `screen-${target}`);
    });

    if (brandTag) {
      brandTag.textContent = screenLabels[target] || "Learn";
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    showToast(`${chip.textContent.trim()} selected`);
  });
});

if (newsletterForm && newsletterEmail) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast(`Thanks. ${newsletterEmail.value} is on the list.`);
    newsletterForm.reset();
  });
}

if (playToggle && timeReadout) {
  playToggle.addEventListener("click", () => {
    const isPlaying = playToggle.classList.toggle("playing");
    playToggle.setAttribute("aria-label", isPlaying ? "Pause lesson" : "Play lesson");
    timeReadout.textContent = isPlaying ? "12:46 / 45:00" : "12:45 / 45:00";
  });
}
