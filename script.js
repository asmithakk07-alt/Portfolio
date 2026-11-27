"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

if (contactForm instanceof HTMLFormElement && feedback instanceof HTMLElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.dataset.state = "";

    if (!contactForm.reportValidity()) {
      feedback.dataset.state = "error";
      feedback.textContent = "Please check that all fields contain valid information.";
      return;
    }

    feedback.textContent = "Your details look good. This demo form is not connected to a message service.";
  });
}
