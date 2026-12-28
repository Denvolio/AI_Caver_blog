(function () {
  "use strict";
  // AI Caver consent manager. One optional category: analytics (Google Analytics 4).
  // Default: off. Nothing from Google Analytics loads before an explicit "Allow analytics".
  var KEY = "ac_consent";
  var VERSION = 1;
  var MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // re-ask after 12 months (owner to confirm)
  var GA_ID = window.AC_GA_ID;
  var banner = document.getElementById("ac-consent");
  var gaLoaded = false;

  function read() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!r || r.v !== VERSION || typeof r.analytics !== "boolean") return null;
      if (Date.now() - r.ts > MAX_AGE_MS) return null;
      return r;
    } catch (e) { return null; }
  }
  function write(analytics) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics: analytics, ts: Date.now() })); } catch (e) {}
  }

  function loadAnalytics() {
    if (!GA_ID) return;
    window["ga-disable-" + GA_ID] = false;
    if (gaLoaded) {
      window.gtag("consent", "update", { analytics_storage: "granted" });
      return;
    }
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function deleteAnalyticsCookies() {
    var host = location.hostname;
    var parts = host.split(".");
    var domains = ["", host, "." + host];
    for (var i = 1; i < parts.length - 1; i++) domains.push("." + parts.slice(i).join("."));
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^_ga($|_)|^_gid$|^_gat/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function disableAnalytics() {
    if (GA_ID) window["ga-disable-" + GA_ID] = true;
    if (gaLoaded && window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
    deleteAnalyticsCookies();
  }

  function show() {
    if (!banner) return;
    banner.hidden = false;
    var r = read();
    banner.querySelectorAll("[data-consent]").forEach(function (b) {
      b.setAttribute("aria-pressed", r ? String((b.dataset.consent === "allow") === r.analytics) : "false");
    });
  }
  function hide() { if (banner) banner.hidden = true; }

  function choose(analytics) {
    write(analytics);
    if (analytics) loadAnalytics(); else disableAnalytics();
    hide();
  }

  if (banner) {
    banner.addEventListener("click", function (e) {
      var b = e.target.closest("[data-consent]");
      if (b) choose(b.dataset.consent === "allow");
    });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-cookie-settings]");
    if (!t) return;
    e.preventDefault();
    show();
    var first = banner && banner.querySelector("[data-consent]");
    if (first) first.focus();
  });

  var record = read();
  if (record && record.analytics) loadAnalytics();
  else if (record) deleteAnalyticsCookies();
  else show();
})();
