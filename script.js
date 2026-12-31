"use strict";

const PORTFOLIO_CONFIG = {
  fullName: "Tom Hanquet",
  githubUrl: "https://github.com/thanquet-data",
  linkedinUrl: "https://www.linkedin.com/in/tom-hanquet/",
  email: "tom.hanquet@outlook.com"
};

const navToggle = document.querySelector("[data-nav-toggle]");
const siteNav = document.querySelector("[data-site-nav]");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

document.querySelectorAll("[data-config]").forEach((element) => {
  const value = PORTFOLIO_CONFIG[element.dataset.config];
  if (!value) return;
  if (element.tagName === "A") {
    element.href = element.dataset.config === "email" ? `mailto:${value}` : value;
  } else {
    element.textContent = value;
  }
  element.hidden = false;
});

const lightbox = document.querySelector("[data-lightbox]");
if (lightbox) {
  const lightboxImage = lightbox.querySelector("img");
  const lightboxTitle = lightbox.querySelector("[data-lightbox-title]");
  const lightboxNewTab = lightbox.querySelector("[data-lightbox-new-tab]");
  const closeButton = lightbox.querySelector("[data-lightbox-close]");
  const openLightbox = (trigger) => {
    lightboxImage.src = trigger.dataset.image;
    lightboxImage.alt = trigger.dataset.alt || "Expanded report screenshot";
    lightboxTitle.textContent = trigger.dataset.title || "Report screenshot";
    if (lightboxNewTab) lightboxNewTab.href = trigger.dataset.image;
    lightbox.showModal();
  };
  document.querySelectorAll("[data-lightbox-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });
  closeButton?.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const realEstateContent = document.querySelector(".project-compact:first-child .project-content");
if (realEstateContent && !realEstateContent.querySelector(".project-detail-list")) {
  const details = document.createElement("ul");
  details.className = "project-detail-list";
  [
    "Comparable municipal trends: 2017–2024.",
    "Regional price series: 2017–2025.",
    "Municipality map: 2025 reference."
  ].forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    details.append(item);
  });
  realEstateContent.querySelector(".mini-proof")?.before(details);
}
