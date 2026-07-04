/* Word Counter tool. */
(function () {
  "use strict";
  var $ = window.TV.$;

  function count() {
    var t = $("wc-text").value;
    var words = (t.match(/\S+/g) || []).length;
    var sentences = (t.match(/[.!?]+(\s|$)/g) || []).length;
    var paragraphs = t.trim() ? t.trim().split(/\n\s*\n/).length : 0;
    var minutes = words / 225; // average adult silent-reading speed
    $("s-words").textContent = words;
    $("s-chars").textContent = t.length;
    $("s-nospace").textContent = t.replace(/\s/g, "").length;
    $("s-sent").textContent = sentences;
    $("s-para").textContent = paragraphs;
    $("s-read").textContent = words === 0 ? "0 min" :
      minutes < 1 ? "< 1 min" : Math.round(minutes) + " min";
  }

  function init() {
    $("wc-text").addEventListener("input", count);
    count();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
