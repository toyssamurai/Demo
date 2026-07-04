/* Email Signature Generator tool. Table-based HTML for email-client compatibility. */
(function () {
  "use strict";
  var $ = window.TV.$, esc = window.TV.esc;

  function buildHtml() {
    var name = esc($("sg-name").value || "Your Name");
    var title = esc($("sg-title").value);
    var company = esc($("sg-company").value);
    var phone = esc($("sg-phone").value);
    var email = esc($("sg-email").value);
    var web = esc($("sg-web").value);
    var color = $("sg-color").value || "#2f6fed";
    var tagline = esc($("sg-tagline").value);
    var wm = window.TV.watermark();

    var rows = '<tr><td style="font-size:16px;font-weight:bold;color:#1a2233;padding-bottom:2px">' + name + "</td></tr>";
    if (title || company) {
      rows += '<tr><td style="font-size:13px;color:#5b667a;padding-bottom:8px">' +
        title + (title && company ? " · " : "") +
        (company ? '<span style="color:' + color + ';font-weight:bold">' + company + "</span>" : "") + "</td></tr>";
    }
    var contact = [];
    if (phone) contact.push(phone);
    if (email) contact.push('<a href="mailto:' + email + '" style="color:' + color + ';text-decoration:none">' + email + "</a>");
    if (web) {
      var href = /^https?:\/\//i.test($("sg-web").value) ? esc($("sg-web").value) : "https://" + web;
      contact.push('<a href="' + href + '" style="color:' + color + ';text-decoration:none">' + web + "</a>");
    }
    if (contact.length) rows += '<tr><td style="font-size:12px;color:#5b667a;padding-bottom:6px">' + contact.join(" &nbsp;|&nbsp; ") + "</td></tr>";
    if (tagline) rows += '<tr><td style="font-size:11px;font-style:italic;color:#98a1b3">' + tagline + "</td></tr>";
    if (wm) rows += '<tr><td style="font-size:10px;color:#b6bdcc;font-style:italic;padding-top:6px">' + esc(wm) + "</td></tr>";

    return '<table cellpadding="0" cellspacing="0" border="0" style="font-family:Helvetica,Arial,sans-serif;border-left:3px solid ' +
      color + ';"><tr><td style="padding-left:12px"><table cellpadding="0" cellspacing="0" border="0">' +
      rows + "</table></td></tr></table>";
  }

  function renderPreview() {
    $("preview").innerHTML = buildHtml();
    window.TV.renderUpgradeBox($("upgrade"));
  }

  // Copy rendered signature (rich text) so it pastes formatted into mail clients.
  function copyRendered() {
    var el = $("preview");
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    try { document.execCommand("copy"); } catch (e) { /* best effort */ }
    sel.removeAllRanges();
    var btn = $("copy-sig");
    btn.textContent = "Copied!";
    setTimeout(function () { btn.textContent = "Copy signature"; }, 1500);
  }

  function init() {
    renderPreview();
    ["sg-name", "sg-title", "sg-company", "sg-phone", "sg-email", "sg-web", "sg-color", "sg-tagline"].forEach(function (id) {
      $(id).addEventListener("input", renderPreview);
    });
    $("copy-sig").addEventListener("click", copyRendered);
    $("copy-html").addEventListener("click", function () {
      window.TV.copyText(buildHtml(), $("copy-html"), "Copy HTML source");
    });
    document.addEventListener("tv:unlocked", renderPreview);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
