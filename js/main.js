(function () {
  "use strict";

  var STORAGE_KEY = "nd_cookie_ok";
  var banner = document.getElementById("cookie-banner");
  var acceptBtn = document.getElementById("cookie-accept");

  function hasConsent() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch (err) {
      return false;
    }
  }

  function saveConsent() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch (err) {
      /* modo privado / storage bloqueado */
    }
  }

  if (banner && !hasConsent()) {
    banner.hidden = false;
  }

  if (acceptBtn) {
    acceptBtn.addEventListener("click", function () {
      saveConsent();
      if (banner) banner.hidden = true;
    });
  }
})();
