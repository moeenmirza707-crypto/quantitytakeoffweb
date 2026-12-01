"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll("img[data-fallback]").forEach(function (image) {
    image.addEventListener("error", function () {
      var fallback = image.getAttribute("data-fallback");
      if (fallback && image.getAttribute("src") !== fallback) {
        image.setAttribute("src", fallback);
      }
    });
  });

  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  var form = document.getElementById("estimate-form");
  if (form) {
    var status = document.getElementById("form-status");
    var fields = [
      { input: document.getElementById("full-name"), error: document.getElementById("name-error"), message: "Please enter your full name." },
      { input: document.getElementById("email"), error: document.getElementById("email-error"), message: "Please enter a valid email address." },
      { input: document.getElementById("project-type"), error: document.getElementById("project-type-error"), message: "Please select a project type." },
      { input: document.getElementById("details"), error: document.getElementById("details-error"), message: "Please add at least 10 characters about your project." }
    ];

    function validateField(field) {
      var input = field.input;
      var valid = input.checkValidity();
      field.error.textContent = valid ? "" : field.message;
      input.setAttribute("aria-invalid", String(!valid));
      return valid;
    }

    fields.forEach(function (field) {
      field.input.addEventListener("blur", function () {
        validateField(field);
      });
      field.input.addEventListener("input", function () {
        if (field.input.getAttribute("aria-invalid") === "true") {
          validateField(field);
        }
      });
      field.input.addEventListener("change", function () {
        if (field.input.getAttribute("aria-invalid") === "true") {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent = "";
      var valid = fields.map(validateField).every(Boolean);
      if (!valid) {
        status.textContent = "Please correct the highlighted fields. No information has been sent.";
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }
      status.textContent = "Your details are valid, but this form is not connected to a submission service. Nothing has been sent.";
    });
  }
});
