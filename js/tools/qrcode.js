/* QR Code Generator tool. Uses vendored qrcode-generator (vendor/qrcode.js,
 * global `qrcode`). Draws to a canvas so PNG download works offline. */
(function () {
  "use strict";
  var $ = window.TV.$;
  var canvas = null;

  function payload() {
    var type = $("qr-type").value;
    if (type === "wifi") {
      var escWifi = function (s) { return s.replace(/([\\;,:"])/g, "\\$1"); };
      var enc = $("qr-enc").value;
      return "WIFI:T:" + enc + ";S:" + escWifi($("qr-ssid").value) +
        (enc === "nopass" ? "" : ";P:" + escWifi($("qr-pass").value)) + ";;";
    }
    if (type === "email") return $("qr-mail").value ? "mailto:" + $("qr-mail").value : "";
    if (type === "tel") return $("qr-phone").value ? "tel:" + $("qr-phone").value : "";
    return $("qr-text").value;
  }

  function render() {
    var text = payload();
    var out = $("qr-out");
    if (!text.trim()) {
      out.innerHTML = '<p class="muted">Your QR code will appear here.</p>';
      canvas = null;
      return;
    }
    var size = parseInt($("qr-size").value, 10);
    $("qr-size-label").textContent = size;
    try {
      var qr = window.qrcode(0, "M"); // type 0 = auto-size
      qr.addData(text);
      qr.make();
      var count = qr.getModuleCount();
      var quiet = 4; // quiet-zone modules
      var scale = Math.max(1, Math.floor(size / (count + quiet * 2)));
      var px = (count + quiet * 2) * scale;
      canvas = document.createElement("canvas");
      canvas.width = px;
      canvas.height = px;
      var ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, px, px);
      ctx.fillStyle = "#000";
      for (var r = 0; r < count; r++) {
        for (var c = 0; c < count; c++) {
          if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
      out.innerHTML = "";
      out.appendChild(canvas);
    } catch (e) {
      out.innerHTML = '<p class="err">Content is too long for a QR code. Try something shorter.</p>';
      canvas = null;
    }
  }

  function setType() {
    var t = $("qr-type").value;
    $("qr-text-fields").classList.toggle("hidden", t !== "text");
    $("qr-wifi-fields").classList.toggle("hidden", t !== "wifi");
    $("qr-email-fields").classList.toggle("hidden", t !== "email");
    $("qr-tel-fields").classList.toggle("hidden", t !== "tel");
    render();
  }

  function init() {
    $("qr-type").addEventListener("change", setType);
    ["qr-text", "qr-ssid", "qr-pass", "qr-enc", "qr-mail", "qr-phone", "qr-size"].forEach(function (id) {
      $(id).addEventListener("input", render);
      $(id).addEventListener("change", render);
    });
    $("dl-png").addEventListener("click", function () {
      if (!canvas) return;
      var a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "qrcode.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
