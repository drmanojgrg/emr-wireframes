// Fills sample data from data/sample-data.js into any page.
//   <span data-s="patients.pna.bed"></span>   -> "4 West 15"
//   SAMPLE.pt("pna")                           -> the patient object
//   SAMPLE.esc(text)                           -> safe text for building HTML
(function () {
  var S = window.SAMPLE || {};
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S); };
  S.esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  S.pt = function (id) { return (S.patients || {})[id] || {}; };
  S.fill = function (root) {
    (root || document).querySelectorAll("[data-s]").forEach(function (el) {
      var v = get(el.getAttribute("data-s"));
      if (v != null) el.textContent = v;
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { S.fill(); });
  else S.fill();
})();
