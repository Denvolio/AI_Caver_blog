(function () {
  "use strict";

  // The Subscribe menu item and every form slot are rendered by Hugo templates now;
  // this script only localizes the email placeholder and button of the embedded MailerLite form.
  const language = document.documentElement.lang.toLowerCase();
  const labels = language.startsWith("uk")
    ? { placeholder: "Ваш email", submit: "Підписатися" }
    : language.startsWith("ru")
      ? { placeholder: "Ваш email", submit: "Подписаться" }
      : language.startsWith("pl")
        ? { placeholder: "Twój adres e-mail", submit: "Zapisz się" }
        : language.startsWith("es")
          ? { placeholder: "Tu correo electrónico", submit: "Suscríbete" }
          : { placeholder: "Your email address", submit: "Subscribe" };

  function localize(root) {
    root.querySelectorAll('.newsletter-slot input[type="email"], .newsletter-slot input[name="fields[email]"]').forEach(function (input) {
      input.placeholder = labels.placeholder;
      input.setAttribute("aria-label", labels.placeholder);
      input.setAttribute("autocomplete", "email");
    });
    root.querySelectorAll(".newsletter-slot .ml-form-embedSubmit button.primary").forEach(function (button) {
      button.textContent = labels.submit;
    });
  }

  // Compact slots open their full consent text and reCAPTCHA once the reader interacts.
  document.querySelectorAll(".newsletter-slot--home, .newsletter-slot--article").forEach(function (slot) {
    ["focusin", "pointerdown"].forEach(function (type) {
      slot.addEventListener(type, function () { slot.classList.add("is-open"); });
    });
  });

  localize(document);
  new MutationObserver(function (mutations) {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) localize(node);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
})();
