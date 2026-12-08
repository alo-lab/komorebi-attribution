/*
 * Komorebi pixel — disabled. The AutoCamp project was cancelled, so this script
 * intentionally does nothing: no cookies, no storage, no requests.
 * It still defines komorebi() so any GTM tags that call it don't throw.
 * The previous implementation is in git history (commit e6afff4).
 */
(function (window) {
  "use strict";

  function komorebi() {}
  komorebi.loaded = true;
  window.komorebi = komorebi;
})(window);
