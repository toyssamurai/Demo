/* Receipt Generator tool. */
(function () {
  "use strict";
  var $ = window.TV.$, esc = window.TV.esc;

  function money(cur, n) {
    return cur + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function buildHtml() {
    var cur = $("r-cur").value || "$";
    var amount = parseFloat($("r-amount").value) || 0;
    var wm = window.TV.watermark();
    return '<div style="text-align:center;border-bottom:2px solid #222;padding-bottom:14px;margin-bottom:18px">' +
      '<h1 style="margin:0;font-size:1.6rem">PAYMENT RECEIPT</h1>' +
      '<p class="muted" style="margin:4px 0">#' + esc($("r-num").value) + " · " + esc($("r-date").value || "—") + "</p></div>" +
      '<table><tbody>' +
      "<tr><td><strong>Received by</strong></td><td>" + esc($("r-from").value || "—").replace(/\n/g, "<br>") + "</td></tr>" +
      "<tr><td><strong>Received from</strong></td><td>" + esc($("r-payer").value || "—") + "</td></tr>" +
      "<tr><td><strong>Payment for</strong></td><td>" + esc($("r-for").value || "—") + "</td></tr>" +
      "<tr><td><strong>Payment method</strong></td><td>" + esc($("r-method").value) + "</td></tr>" +
      ($("r-notes").value ? "<tr><td><strong>Notes</strong></td><td>" + esc($("r-notes").value) + "</td></tr>" : "") +
      "</tbody></table>" +
      '<div style="text-align:center;margin:24px 0;padding:16px;background:#f4f7ff;border-radius:8px">' +
      '<div style="font-size:0.85rem;color:#5b667a">AMOUNT RECEIVED</div>' +
      '<div style="font-size:2rem;font-weight:800">' + money(cur, amount) + "</div></div>" +
      '<p style="margin-top:30px;font-size:0.85rem">Signature: ______________________</p>' +
      (wm ? '<p class="wm">' + esc(wm) + "</p>" : "");
  }

  function renderPreview() {
    $("preview").innerHTML = buildHtml();
    window.TV.renderUpgradeBox($("upgrade"));
  }

  function init() {
    $("r-date").value = new Date().toISOString().slice(0, 10);
    renderPreview();
    ["r-num", "r-date", "r-cur", "r-method", "r-from", "r-payer", "r-for", "r-amount", "r-notes"].forEach(function (id) {
      $(id).addEventListener("input", renderPreview);
      $(id).addEventListener("change", renderPreview);
    });
    $("btn-print").addEventListener("click", function () { window.print(); });
    $("dl-html").addEventListener("click", function () {
      window.TV.download("receipt-" + ($("r-num").value || "1") + ".html", "text/html",
        '<!doctype html><html><head><meta charset="utf-8"><title>Receipt</title><style>body{font-family:Helvetica,Arial,sans-serif;max-width:640px;margin:40px auto;padding:0 20px;color:#222}table{width:100%;border-collapse:collapse;margin:14px 0}td{border-bottom:1px solid #ddd;padding:6px 8px;vertical-align:top}.muted{color:#777}.wm{margin-top:18px;font-size:0.75rem;color:#999;font-style:italic}</style></head><body>' +
        buildHtml() + "</body></html>");
    });
    document.addEventListener("tv:unlocked", renderPreview);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
