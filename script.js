
const VCON_CONTACT = {
  email: "YOUR_EMAIL_HERE",
  phone: "YOUR_PHONE_HERE",
  facebook: "https://www.facebook.com/YOUR_PAGE_HERE",
  linkedin: "https://www.linkedin.com/company/YOUR_PAGE_HERE"
};

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const closeMenu = () => {
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open navigation menu");
    navLinks?.classList.remove("open");
    document.body.classList.remove("menu-open");
  };

  toggle?.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks?.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });

  // Progressive reveal; content remains visible if IntersectionObserver is unavailable.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Use the contact settings above in the footer links.
  document.querySelectorAll("[data-contact]").forEach(link => {
    const type = link.dataset.contact;
    const value = VCON_CONTACT[type];
    if (!value || value.includes("YOUR_")) {
      link.addEventListener("click", event => {
        event.preventDefault();
        alert("VCON contact details are being updated. Please check back soon.");
      });
      link.classList.add("contact-pending");
      return;
    }
    if (type === "email") link.href = `mailto:${value}`;
    if (type === "phone") link.href = `tel:${value.replace(/[^\d+]/g, "")}`;
    if (type === "facebook" || type === "linkedin") link.href = value;
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
