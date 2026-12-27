(function () {
  "use strict";
  // AI Caver newsletter: MailerLite (and the reCAPTCHA it embeds) loads only when a reader
  // starts using a subscription form. Until then a static placeholder with the same fields is shown.
  var slots = Array.prototype.slice.call(document.querySelectorAll(".newsletter-slot[data-ml-form]"));
  if (!slots.length) return;
  var loading = false;

  function loadMailerLite(account) {
    if (loading) return;
    loading = true;
    (function (w, d, e, u, f, l, n) {
      w[f] = w[f] || function () { (w[f].q = w[f].q || []).push(arguments); };
      l = d.createElement(e); l.async = 1; l.src = u;
      n = d.getElementsByTagName(e)[0]; n.parentNode.insertBefore(l, n);
    })(window, document, "script", "https://assets.mailerlite.com/js/universal.js", "ml");
    window.ml("account", account);
  }

  function activate(slot, focusReal) {
    if (slot.classList.contains("is-live")) return;
    slot.classList.add("is-live", "is-open");
    var placeholder = slot.querySelector(".newsletter-slot__placeholder");
    var embed = slot.querySelector(".ml-embedded");
    var email = placeholder.querySelector('input[type="email"]').value;
    var agreed = placeholder.querySelector('input[type="checkbox"]').checked;
    embed.setAttribute("data-form", slot.dataset.mlForm);
    loadMailerLite(slot.dataset.mlAccount);
    if (window.ml && window.ml.q === undefined && typeof window.ml === "function") {
      // universal.js already initialised by another slot: ask it to render this one.
      try { window.ml("webforms", "render"); } catch (e) {}
    }
    var tries = 0;
    var timer = setInterval(function () {
      var realEmail = embed.querySelector('input[type="email"], input[name="fields[email]"]');
      if (realEmail || ++tries > 100) {
        clearInterval(timer);
        if (!realEmail) return; // keep the placeholder if MailerLite could not load
        embed.hidden = false;
        placeholder.hidden = true;
        realEmail.value = email;
        var box = embed.querySelector('input[type="checkbox"]');
        if (box && agreed) box.checked = true;
        if (focusReal) realEmail.focus();
      }
    }, 100);
  }

  slots.forEach(function (slot) {
    var placeholder = slot.querySelector(".newsletter-slot__placeholder");
    if (!placeholder) return;
    placeholder.addEventListener("focusin", function () { activate(slot, true); });
    placeholder.addEventListener("pointerdown", function () { activate(slot, false); });
    placeholder.addEventListener("submit", function (e) { e.preventDefault(); activate(slot, true); });
  });
})();
