/* Contract & NDA Generator tool. Uses Contracts (js/contracts.js) for text,
 * Templates.mdToHtml for rendering. */
(function () {
  "use strict";
  var $ = window.TV.$;
  var mode = "freelance";
  var currentMd = "";

  function setMode(m) {
    mode = m;
    $("tab-freelance").classList.toggle("active", m === "freelance");
    $("tab-nda").classList.toggle("active", m === "nda");
    $("form-freelance").classList.toggle("hidden", m !== "freelance");
    $("form-nda").classList.toggle("hidden", m !== "nda");
  }

  function withWm(md) {
    var wm = window.TV.watermark();
    return wm ? md + "\n\n---\n\n*" + wm + "*\n" : md;
  }

  function generate() {
    var md;
    if (mode === "freelance") {
      md = window.Contracts.freelance({
        clientName: $("fl-client").value, providerName: $("fl-provider").value,
        services: $("fl-services").value, fee: $("fl-fee").value,
        payTerms: $("fl-payterms").value, startDate: $("fl-start").value,
        noticeDays: $("fl-notice").value, country: $("fl-country").value
      });
    } else {
      md = window.Contracts.nda({
        party1: $("nd-p1").value, party2: $("nd-p2").value,
        purpose: $("nd-purpose").value, years: $("nd-years").value,
        country: $("nd-country").value
      });
    }
    currentMd = md;
    $("preview").innerHTML = window.Templates.mdToHtml(withWm(md));
    $("actions").classList.remove("hidden");
    window.TV.renderUpgradeBox($("upgrade"));
  }

  function fname() { return mode === "freelance" ? "freelance-agreement" : "mutual-nda"; }

  function init() {
    $("tab-freelance").addEventListener("click", function () { setMode("freelance"); });
    $("tab-nda").addEventListener("click", function () { setMode("nda"); });
    $("btn-generate").addEventListener("click", generate);
    $("btn-print").addEventListener("click", function () { window.print(); });
    $("dl-md").addEventListener("click", function () {
      if (currentMd) window.TV.download(fname() + ".md", "text/markdown", withWm(currentMd));
    });
    $("dl-html").addEventListener("click", function () {
      if (!currentMd) return;
      window.TV.download(fname() + ".html", "text/html",
        '<!doctype html><html><head><meta charset="utf-8"><title>Contract</title><style>body{font-family:Georgia,serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.6;color:#222}h1,h2{font-family:Helvetica,Arial,sans-serif}</style></head><body>' +
        window.Templates.mdToHtml(withWm(currentMd)) + "</body></html>");
    });
    $("copy-md").addEventListener("click", function () {
      if (currentMd) window.TV.copyText(withWm(currentMd), $("copy-md"), "Copy Markdown");
    });
    document.addEventListener("tv:unlocked", function () { if (currentMd) generate(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
