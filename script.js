
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const header = document.getElementById("header");
const year = document.getElementById("year");
const filters = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

// Güncel yıl
if (year) {
  year.textContent = new Date().getFullYear();
}

// Mobil menü
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Menüyü kapat" : "Menüyü aç"
  );
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menüyü aç");
  });
});

// Kaydırma efekti
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// Proje filtreleme
filters.forEach(button => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filters.forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const matches =
        selectedFilter === "all" || category === selectedFilter;

      card.classList.toggle("hidden", !matches);
    });
  });
});

// Kaydırma animasyonları
const revealElements = document.querySelectorAll(
  ".intro-content, .section-heading, .project-card, .service-item, .statement-content, .services-content"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}
