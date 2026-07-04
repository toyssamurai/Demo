/* Meta Tag Generator tool. */
(function () {
  "use strict";
  var $ = window.TV.$;

  function attr(t) { return String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  function build() {
    var title = $("m-title").value.trim();
    var desc = $("m-desc").value.trim();
    var url = $("m-url").value.trim();
    var img = $("m-image").value.trim();
    var site = $("m-site").value.trim();
    var type = $("m-type").value;
    $("m-title-count").textContent = "(" + title.length + "/60)";
    $("m-desc-count").textContent = "(" + desc.length + "/160)";
    var out = [];
    out.push("<!-- Primary meta tags -->");
    if (title) out.push("<title>" + attr(title) + "</title>");
    if (desc) out.push('<meta name="description" content="' + attr(desc) + '">');
    out.push("");
    out.push("<!-- Open Graph (Facebook, LinkedIn, ...) -->");
    out.push('<meta property="og:type" content="' + type + '">');
    if (title) out.push('<meta property="og:title" content="' + attr(title) + '">');
    if (desc) out.push('<meta property="og:description" content="' + attr(desc) + '">');
    if (url) out.push('<meta property="og:url" content="' + attr(url) + '">');
    if (img) out.push('<meta property="og:image" content="' + attr(img) + '">');
    if (site) out.push('<meta property="og:site_name" content="' + attr(site) + '">');
    out.push("");
    out.push("<!-- Twitter / X -->");
    out.push('<meta name="twitter:card" content="' + (img ? "summary_large_image" : "summary") + '">');
    if (title) out.push('<meta name="twitter:title" content="' + attr(title) + '">');
    if (desc) out.push('<meta name="twitter:description" content="' + attr(desc) + '">');
    if (img) out.push('<meta name="twitter:image" content="' + attr(img) + '">');
    $("m-out").textContent = out.join("\n");
  }

  function init() {
    ["m-title", "m-desc", "m-url", "m-image", "m-site", "m-type"].forEach(function (id) {
      $(id).addEventListener("input", build);
      $(id).addEventListener("change", build);
    });
    $("m-copy").addEventListener("click", function () {
      window.TV.copyText($("m-out").textContent, $("m-copy"), "Copy tags");
    });
    build();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
