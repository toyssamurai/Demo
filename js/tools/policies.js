/* Legal Policy Generator tool. Uses Templates (js/templates.js) + TV core. */
(function () {
  "use strict";
  var $ = window.TV.$;
  var docs = [], activeDoc = 0, step = 0, STEPS = 4;

  function checked(id) { return $(id).checked; }
  function val(id) { return $(id).value; }

  function showStep(n) {
    step = Math.max(0, Math.min(STEPS - 1, n));
    for (var i = 0; i < STEPS; i++) {
      $("step-" + i).classList.toggle("hidden", i !== step);
      $("dot-" + i).classList.toggle("active", i <= step);
    }
    $("btn-back").classList.toggle("hidden", step === 0);
    $("btn-next").textContent = step === STEPS - 1 ? "Generate my documents" : "Next →";
  }

  function validateStep() {
    if (step !== 0) return true;
    var ok = true;
    ["f-company", "f-website", "f-url", "f-email", "f-country"].forEach(function (id) {
      var bad = !$(id).value.trim();
      $(id).classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    $("step-err").textContent = ok ? "" : "Please fill in all fields above.";
    return ok;
  }

  function collectAnswers() {
    return {
      companyName: val("f-company"), websiteName: val("f-website"),
      websiteUrl: val("f-url"), email: val("f-email"), country: val("f-country"),
      data: {
        name: checked("d-name"), email: checked("d-email"), phone: checked("d-phone"),
        address: checked("d-address"), payment: checked("d-payment"), usage: checked("d-usage")
      },
      features: {
        accounts: checked("x-accounts"), payments: checked("x-payments"),
        analytics: checked("x-analytics"), ads: checked("x-ads"),
        newsletter: checked("x-newsletter"), sharing: checked("x-sharing"),
        cookies: checked("x-cookies")
      },
      compliance: { gdpr: checked("c-gdpr"), ccpa: checked("c-ccpa") }
    };
  }

  function selectedDocs() {
    var d = {
      privacy: checked("doc-privacy"), terms: checked("doc-terms"),
      cookies: checked("doc-cookies"), disclaimer: checked("doc-disclaimer")
    };
    if (!d.privacy && !d.terms && !d.cookies && !d.disclaimer) d.privacy = true;
    return d;
  }

  function withWm(md) {
    var wm = window.TV.watermark();
    return wm ? md + "\n\n---\n\n*" + wm + "*\n" : md;
  }

  function generate() {
    docs = window.Templates.generate(collectAnswers(), selectedDocs());
    activeDoc = 0;
    $("wizard").classList.add("hidden");
    $("results").classList.remove("hidden");
    renderTabs();
    renderDoc();
    window.scrollTo(0, 0);
  }

  function renderTabs() {
    var bar = $("tabs");
    bar.innerHTML = "";
    docs.forEach(function (d, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab" + (i === activeDoc ? " active" : "");
      b.textContent = d.title;
      b.addEventListener("click", function () { activeDoc = i; renderTabs(); renderDoc(); });
      bar.appendChild(b);
    });
  }

  function renderDoc() {
    $("preview").innerHTML = window.Templates.mdToHtml(withWm(docs[activeDoc].md));
    window.TV.renderUpgradeBox($("upgrade"));
  }

  function slug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function htmlWrap(d) {
    return '<!doctype html>\n<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      d.title + '</title><style>body{font-family:Georgia,serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.6;color:#222}h1,h2{font-family:Helvetica,Arial,sans-serif}</style></head><body>' +
      window.Templates.mdToHtml(withWm(d.md)) + "</body></html>";
  }

  function init() {
    showStep(0);
    $("btn-next").addEventListener("click", function () {
      if (!validateStep()) return;
      if (step === STEPS - 1) generate(); else showStep(step + 1);
    });
    $("btn-back").addEventListener("click", function () { showStep(step - 1); });
    $("btn-edit").addEventListener("click", function () {
      $("results").classList.add("hidden");
      $("wizard").classList.remove("hidden");
      showStep(0);
    });
    $("dl-md").addEventListener("click", function () {
      var d = docs[activeDoc]; window.TV.download(slug(d.title) + ".md", "text/markdown", withWm(d.md));
    });
    $("dl-html").addEventListener("click", function () {
      var d = docs[activeDoc]; window.TV.download(slug(d.title) + ".html", "text/html", htmlWrap(d));
    });
    $("dl-txt").addEventListener("click", function () {
      var d = docs[activeDoc];
      window.TV.download(slug(d.title) + ".txt", "text/plain", withWm(d.md).replace(/^#+ /gm, "").replace(/\*\*/g, "").replace(/^\*|\*$/gm, ""));
    });
    $("dl-all").addEventListener("click", function () {
      docs.forEach(function (d) { window.TV.download(slug(d.title) + ".html", "text/html", htmlWrap(d)); });
    });
    $("copy-md").addEventListener("click", function () {
      window.TV.copyText(withWm(docs[activeDoc].md), $("copy-md"), "Copy Markdown");
    });
    document.addEventListener("tv:unlocked", function () { if (docs.length) renderDoc(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
