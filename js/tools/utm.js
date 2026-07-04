/* UTM Link Builder tool. */
(function () {
  "use strict";
  var $ = window.TV.$;
  var current = "";

  function build() {
    var url = $("u-url").value.trim();
    var source = $("u-source").value.trim();
    var medium = $("u-medium").value.trim();
    if (!url || !source || !medium) {
      $("u-out").textContent = "Enter a URL, source and medium above.";
      current = "";
      return;
    }
    if (!/^https?:\/\//i.test(url)) url = "https://" + url;
    var params = [];
    params.push("utm_source=" + encodeURIComponent(source));
    params.push("utm_medium=" + encodeURIComponent(medium));
    if ($("u-campaign").value.trim()) params.push("utm_campaign=" + encodeURIComponent($("u-campaign").value.trim()));
    if ($("u-term").value.trim()) params.push("utm_term=" + encodeURIComponent($("u-term").value.trim()));
    if ($("u-content").value.trim()) params.push("utm_content=" + encodeURIComponent($("u-content").value.trim()));
    current = url + (url.indexOf("?") === -1 ? "?" : "&") + params.join("&");
    $("u-out").textContent = current;
  }

  function init() {
    ["u-url", "u-source", "u-medium", "u-campaign", "u-term", "u-content"].forEach(function (id) {
      $(id).addEventListener("input", build);
    });
    $("u-copy").addEventListener("click", function () {
      if (current) window.TV.copyText(current, $("u-copy"), "Copy URL");
    });
    build();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
