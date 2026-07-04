/* JSON Formatter tool. */
(function () {
  "use strict";
  var $ = window.TV.$;

  function process(minify) {
    var raw = $("j-in").value;
    if (!raw.trim()) {
      $("j-err").textContent = "Paste some JSON first.";
      $("j-out").textContent = "";
      return;
    }
    try {
      var obj = JSON.parse(raw);
      $("j-out").textContent = minify ? JSON.stringify(obj) : JSON.stringify(obj, null, 2);
      $("j-err").textContent = "";
    } catch (e) {
      $("j-err").textContent = "Invalid JSON: " + e.message;
      $("j-out").textContent = "";
    }
  }

  function init() {
    $("j-format").addEventListener("click", function () { process(false); });
    $("j-minify").addEventListener("click", function () { process(true); });
    $("j-copy").addEventListener("click", function () {
      var t = $("j-out").textContent;
      if (t) window.TV.copyText(t, $("j-copy"), "Copy output");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
