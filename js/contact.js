/* Contact form: validation, Web3Forms submit, states.
   The access key lives in ONE clearly marked constant below.
   Get a free key at https://web3forms.com — it is tied to the
   recipient email you register there. */
(function () {
  "use strict";

  /* >>> WEB3FORMS ACCESS KEY <<<
     Paste your key between the quotes. While empty, the form
     shows a "not configured" notice with a mailto fallback. */
  var WEB3FORMS_ACCESS_KEY = "";
  /* >>> END ACCESS KEY <<< */

  var form = document.getElementById("contact-form");
  if (!form) return;

  var submitBtn = document.getElementById("submit-btn");
  var statusBox = document.getElementById("form-status");
  var statusText = document.getElementById("form-status-text");
  var statusIcon = statusBox.querySelector(".status-icon");
  var formHint = document.getElementById("form-hint");

  var fields = {
    name: document.getElementById("f-name"),
    email: document.getElementById("f-email"),
    phone: document.getElementById("f-phone"),
    service: document.getElementById("f-service"),
    message: document.getElementById("f-message"),
    botcheck: document.getElementById("f-botcheck")
  };

  /* ---------- Preselect service from ?service=<id> ---------- */

  var params = new URLSearchParams(window.location.search);
  var wanted = params.get("service");
  if (wanted) {
    for (var i = 0; i < fields.service.options.length; i++) {
      if (fields.service.options[i].value === wanted) {
        fields.service.value = wanted;
        break;
      }
    }
  }

  /* ---------- Helpers ---------- */

  function fieldWrap(input) {
    return input.closest(".field");
  }

  function showError(input, msg) {
    var wrap = fieldWrap(input);
    wrap.classList.add("invalid");
    var err = wrap.querySelector(".error-msg");
    err.textContent = msg;
    err.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }

  function clearError(input) {
    var wrap = fieldWrap(input);
    wrap.classList.remove("invalid");
    var err = wrap.querySelector(".error-msg");
    err.hidden = true;
    err.textContent = "";
    input.removeAttribute("aria-invalid");
  }

  function showStatus(kind, html) {
    statusBox.hidden = false;
    statusIcon.textContent = kind === "success" ? "✓" : kind === "error" ? "!" : "i";
    statusText.innerHTML = html;
    statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function hideStatus() {
    statusBox.hidden = true;
  }

  /* ---------- Validation ---------- */

  function validate() {
    var ok = true;

    if (!fields.name.value.trim()) {
      showError(fields.name, "Please enter your name.");
      ok = false;
    } else {
      clearError(fields.name);
    }

    var emailVal = fields.email.value.trim();
    if (!emailVal) {
      showError(fields.email, "Please enter your email.");
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      showError(fields.email, "Please enter a valid email address.");
      ok = false;
    } else {
      clearError(fields.email);
    }

    if (fields.phone.value.trim() && !/^[+()\-.\s\d]{7,20}$/.test(fields.phone.value.trim())) {
      showError(fields.phone, "Please enter a valid phone number.");
      ok = false;
    } else {
      clearError(fields.phone);
    }

    if (!fields.message.value.trim()) {
      showError(fields.message, "Please write a message.");
      ok = false;
    } else if (fields.message.value.trim().length < 10) {
      showError(fields.message, "Message is too short — please add a bit more detail.");
      ok = false;
    } else {
      clearError(fields.message);
    }

    return ok;
  }

  // Live re-validation on input
  Object.keys(fields).forEach(function (k) {
    if (k === "botcheck" || k === "service") return;
    fields[k].addEventListener("input", function () {
      if (fieldWrap(fields[k]).classList.contains("invalid")) clearError(fields[k]);
      hideStatus();
    });
  });

  /* ---------- Not-configured state ---------- */

  if (!WEB3FORMS_ACCESS_KEY) {
    formHint.textContent = "";
    showStatus("info",
      "<strong>Form is not configured yet.</strong> Online submission is " +
      "currently unavailable — please email me directly instead.");
    submitBtn.textContent = "Email Me Instead";
    submitBtn.type = "button";
    // Block implicit form submission (Enter key) since there is no handler
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    submitBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var subject = "Project inquiry" +
        (fields.service.value ? " — " + fields.service.options[fields.service.selectedIndex].text : "");
      var body = "Name: " + fields.name.value + "\n" +
                 "Email: " + fields.email.value + "\n" +
                 "Phone: " + fields.phone.value + "\n\n" +
                 fields.message.value;
      window.location.href = "mailto:hello@example.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
    return;
  }

  /* ---------- Submit ---------- */

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    hideStatus();

    if (!validate()) {
      showStatus("error", "<strong>Please fix the highlighted fields</strong> and try again.");
      var firstInvalid = form.querySelector(".field.invalid input, .field.invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var serviceLabel = fields.service.value
      ? fields.service.options[fields.service.selectedIndex].text
      : "General inquiry";

    var payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      subject: "Portfolio inquiry — " + serviceLabel,
      message: "Service: " + serviceLabel +
        "\n\n" + fields.message.value.trim(),
      botcheck: fields.botcheck.value // honeypot — must stay empty
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && data.success) {
          showStatus("success",
            "<strong>Message sent!</strong> Thank you for reaching out — " +
            "I will get back to you soon.");
          form.reset();
        } else {
          throw new Error("API returned failure");
        }
      })
      .catch(function () {
        // Keep typed text — do NOT clear the form on failure
        showStatus("error",
          "<strong>Message could not be sent.</strong> Please try again " +
          "in a moment, or email me directly at " +
          '<a href="mailto:hello@example.com">hello@example.com</a>.');
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      });
  });
})();
