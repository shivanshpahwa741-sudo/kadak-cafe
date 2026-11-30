/* ===========================================================
   Kadak Coffee & Bakes
   Two jobs only:
   1. Open and close the mobile navigation
   2. Validate the enquiry form on the contact page

   This file is loaded at the bottom of every page, so by the time
   it runs the HTML above it already exists and we can safely look
   elements up without waiting for an event.
   =========================================================== */


/* ---------- 1. MOBILE NAVIGATION --------------------------- */

var navToggle = document.getElementById("navToggle");
var siteNav   = document.getElementById("siteNav");

if (navToggle && siteNav) {

  navToggle.addEventListener("click", function () {
    // .open on the nav shows the panel, .open on the button turns
    // the three bars into an X. Both are styled in style.css.
    var isOpen = siteNav.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);

    // Tells a screen reader whether the menu is currently expanded
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Tapping a link should close the panel, otherwise it stays open
  // over the new page on browsers that keep the scroll position.
  var navLinks = siteNav.querySelectorAll("a");
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      siteNav.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  }
}


/* ---------- 2. ENQUIRY FORM -------------------------------- */

var form = document.getElementById("enquiryForm");

if (form) {

  var nameField    = document.getElementById("name");
  var emailField   = document.getElementById("email");
  var messageField = document.getElementById("message");

  var nameError    = document.getElementById("nameError");
  var emailError   = document.getElementById("emailError");
  var messageError = document.getElementById("messageError");

  var successBox   = document.getElementById("formSuccess");

  /* Marks one field as good or bad. Keeping this in one function
     means the three checks below stay short. */
  function setError(field, errorBox, message) {
    if (message) {
      field.classList.add("invalid");
      errorBox.textContent = message;
      return false;
    }
    field.classList.remove("invalid");
    errorBox.textContent = "";
    return true;
  }

  /* A deliberately loose email check. Something before the @,
     something after it, a dot, and something after that. Trying to
     be stricter than this just rejects real addresses. */
  function looksLikeEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", function (event) {
    // Stop the browser navigating away. There is no server behind
    // this form, so nothing would happen anyway except a reload.
    event.preventDefault();

    var ok = true;

    // Name
    if (nameField.value.trim() === "") {
      ok = setError(nameField, nameError, "Please tell us your name.") && ok;
    } else {
      setError(nameField, nameError, "");
    }

    // Email
    var email = emailField.value.trim();
    if (email === "") {
      ok = setError(emailField, emailError, "We need an email to reply to.") && ok;
    } else if (!looksLikeEmail(email)) {
      ok = setError(emailField, emailError, "That does not look like an email address.") && ok;
    } else {
      setError(emailField, emailError, "");
    }

    // Message
    var message = messageField.value.trim();
    if (message === "") {
      ok = setError(messageField, messageError, "Please tell us what you need.") && ok;
    } else if (message.length < 10) {
      ok = setError(messageField, messageError, "A little more detail would help.") && ok;
    } else {
      setError(messageField, messageError, "");
    }

    if (!ok) {
      successBox.hidden = true;
      return;
    }

    // Everything passed. On a real site this is where the data would
    // be posted to a backend. Here we just confirm and clear the form.
    successBox.hidden = false;
    form.reset();
  });

  /* Clear a field's error as soon as the person starts fixing it,
     rather than making them submit again to find out. */
  var watched = [
    [nameField, nameError],
    [emailField, emailError],
    [messageField, messageError]
  ];

  for (var j = 0; j < watched.length; j++) {
    (function (pair) {
      pair[0].addEventListener("input", function () {
        if (pair[0].classList.contains("invalid")) {
          setError(pair[0], pair[1], "");
        }
      });
    })(watched[j]);
  }
}
