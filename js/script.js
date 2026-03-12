const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const navLinks = siteNav.querySelectorAll("a");

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealTargets = document.querySelectorAll(".section-reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealTargets.forEach((section) => revealObserver.observe(section));

const counters = document.querySelectorAll("[data-counter]");
const animateCounter = (el) => {
  const target = Number(el.dataset.counter);
  const duration = 1200;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.floor(target * progress);
    el.textContent = value.toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const appointmentForm = document.getElementById("appointmentForm");
const formStatus = document.getElementById("formStatus");

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!appointmentForm.checkValidity()) {
    formStatus.textContent = "Please complete all required fields.";
    return;
  }

  const name = appointmentForm.name.value.trim();
  formStatus.textContent = `Thank you, ${name}. We will contact you soon.`;
  appointmentForm.reset();
});
