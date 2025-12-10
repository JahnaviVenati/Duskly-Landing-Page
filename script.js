// Toggle mobile navigation menu
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Intersection Observer for fade-in scroll animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.1
});

// Observe all sections that should animate in
document.querySelectorAll(
  '.hero-text, .hero-image, .features, .testimonials, .cta, .footer'
).forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});
