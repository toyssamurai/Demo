/* Invoice Generator tool. Live preview, print-to-PDF, watermark while locked. */
(function () {
  "use strict";
  var $ = window.TV.$, esc = window.TV.esc;
  var items = [
    { desc: "Consulting services", qty: 1, price: 100 },
    { desc: "", qty: 1, price: 0 }
  ];

  function money(cur, n) {
    return cur + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function renderItems() {
    var box = $("items");
    box.innerHTML = "";
    items.forEach(function (it, i) {
      var row = document.createElement("div");
      row.className = "item-row";
      row.innerHTML =
        '<input type="text" placeholder="Description" value="' + esc(it.desc) + '">' +
        '<input type="number" min="0" step="any" value="' + it.qty + '">' +
        '<input type="number" min="0" step="0.01" value="' + it.price + '">' +
        '<button type="button" class="del-row" title="Remove">✕</button>';
      var inputs = row.querySelectorAll("input");
      inputs[0].addEventListener("input", function () { it.desc = this.value; renderPreview(); });
      inputs[1].addEventListener("input", function () { it.qty = parseFloat(this.value) || 0; renderPreview(); });
      inputs[2].addEventListener("input", function () { it.price = parseFloat(this.value) || 0; renderPreview(); });
      row.querySelector(".del-row").addEventListener("click", function () {
        items.splice(i, 1);
        if (!items.length) items.push({ desc: "", qty: 1, price: 0 });
        renderItems(); renderPreview();
      });
      box.appendChild(row);
    });
  }

  function buildHtml() {
    var cur = $("inv-cur").value || "$";
    var sub = 0;
    var rows = "";
    items.forEach(function (it) {
      if (!it.desc && !it.price) return;
      var amt = (it.qty || 0) * (it.price || 0);
      sub += amt;
      rows += "<tr><td>" + esc(it.desc || "—") + '</td><td class="num">' + (it.qty || 0) +
        '</td><td class="num">' + money(cur, it.price || 0) + '</td><td class="num">' + money(cur, amt) + "</td></tr>";
    });
    var taxRate = parseFloat($("inv-tax").value) || 0;
    var disc = parseFloat($("inv-disc").value) || 0;
    var tax = sub * taxRate / 100;
    var total = Math.max(0, sub + tax - disc);
    var wm = window.TV.watermark();
    var h = '<div style="display:flex;justify-content:space-between;align-items:flex-start">' +
      "<div><h1 style=\"margin:0;font-size:1.7rem\">INVOICE</h1>" +
      '<p class="muted" style="margin:4px 0">#' + esc($("inv-num").value) + "</p></div>" +
      '<div style="text-align:right;font-size:0.88rem">' +
      "<div><strong>Date:</strong> " + esc($("inv-date").value || "—") + "</div>" +
      "<div><strong>Due:</strong> " + esc($("inv-due").value || "—") + "</div></div></div>" +
      '<div style="display:flex;gap:40px;margin:18px 0">' +
      '<div style="flex:1"><strong>From</strong><br>' + esc($("inv-from").value || "—").replace(/\n/g, "<br>") + "</div>" +
      '<div style="flex:1"><strong>Bill to</strong><br>' + esc($("inv-to").value || "—").replace(/\n/g, "<br>") + "</div></div>" +
      '<table><thead><tr><th>Description</th><th class="num">Qty</th><th class="num">Price</th><th class="num">Amount</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4" class="muted">No items yet</td></tr>') + "</tbody></table>" +
      '<table style="max-width:280px;margin-left:auto"><tbody class="totals">' +
      '<tr><td>Subtotal</td><td class="num">' + money(cur, sub) + "</td></tr>" +
      (taxRate ? '<tr><td>Tax (' + taxRate + '%)</td><td class="num">' + money(cur, tax) + "</td></tr>" : "") +
      (disc ? '<tr><td>Discount</td><td class="num">−' + money(cur, disc) + "</td></tr>" : "") +
      '<tr class="grand"><td class="grand">Total</td><td class="num grand">' + money(cur, total) + "</td></tr></tbody></table>" +
      ($("inv-notes").value ? '<p style="margin-top:20px;font-size:0.85rem"><strong>Notes:</strong> ' + esc($("inv-notes").value) + "</p>" : "") +
      (wm ? '<p class="wm">' + esc(wm) + "</p>" : "");
    return h;
  }

  function renderPreview() {
    $("preview").innerHTML = buildHtml();
    window.TV.renderUpgradeBox($("upgrade"));
  }

  function init() {
    var d = new Date();
    $("inv-date").value = d.toISOString().slice(0, 10);
    d.setDate(d.getDate() + 14);
    $("inv-due").value = d.toISOString().slice(0, 10);
    renderItems();
    renderPreview();
    ["inv-num", "inv-date", "inv-due", "inv-cur", "inv-from", "inv-to", "inv-tax", "inv-disc", "inv-notes"].forEach(function (id) {
      $(id).addEventListener("input", renderPreview);
    });
    $("add-item").addEventListener("click", function () {
      items.push({ desc: "", qty: 1, price: 0 });
      renderItems(); renderPreview();
    });
    $("btn-print").addEventListener("click", function () { window.print(); });
    $("dl-html").addEventListener("click", function () {
      window.TV.download("invoice-" + ($("inv-num").value || "1") + ".html", "text/html",
        '<!doctype html><html><head><meta charset="utf-8"><title>Invoice</title><style>body{font-family:Helvetica,Arial,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;color:#222}table{width:100%;border-collapse:collapse;margin:14px 0}th{text-align:left;border-bottom:2px solid #222;padding:6px 8px}td{border-bottom:1px solid #ddd;padding:6px 8px}.num{text-align:right}.totals td{border:none;padding:3px 8px}.grand{font-weight:800;border-top:2px solid #222}.muted{color:#777}.wm{margin-top:18px;font-size:0.75rem;color:#999;font-style:italic}</style></head><body>' +
        buildHtml() + "</body></html>");
    });
    document.addEventListener("tv:unlocked", renderPreview);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
