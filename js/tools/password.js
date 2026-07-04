/* Password Generator tool. crypto.getRandomValues with rejection sampling
 * to avoid modulo bias. */
(function () {
  "use strict";
  var $ = window.TV.$;
  var SETS = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    digits: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{};:,.?/"
  };

  function randInt(max) {
    // rejection sampling for uniform [0, max)
    var limit = Math.floor(4294967296 / max) * max;
    var buf = new Uint32Array(1);
    do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
    return buf[0] % max;
  }

  function generate() {
    var pools = [];
    if ($("pw-lower").checked) pools.push(SETS.lower);
    if ($("pw-upper").checked) pools.push(SETS.upper);
    if ($("pw-digits").checked) pools.push(SETS.digits);
    if ($("pw-symbols").checked) pools.push(SETS.symbols);
    if (!pools.length) {
      $("pw-out").textContent = "Select at least one character set.";
      $("pw-strength").textContent = "";
      return;
    }
    var len = parseInt($("pw-len").value, 10);
    var all = pools.join("");
    var chars = [];
    // guarantee at least one char from each selected set
    pools.forEach(function (p) { chars.push(p[randInt(p.length)]); });
    while (chars.length < len) chars.push(all[randInt(all.length)]);
    // Fisher-Yates shuffle
    for (var i = chars.length - 1; i > 0; i--) {
      var j = randInt(i + 1);
      var t = chars[i]; chars[i] = chars[j]; chars[j] = t;
    }
    var pw = chars.join("");
    $("pw-out").textContent = pw;
    var entropy = Math.round(len * Math.log2(all.length));
    $("pw-strength").textContent = "≈ " + entropy + " bits of entropy — " +
      (entropy >= 100 ? "excellent" : entropy >= 70 ? "strong" : entropy >= 50 ? "decent" : "weak") + ".";
  }

  function init() {
    $("pw-gen").addEventListener("click", generate);
    $("pw-len").addEventListener("input", function () {
      $("pw-len-label").textContent = this.value;
      generate();
    });
    ["pw-lower", "pw-upper", "pw-digits", "pw-symbols"].forEach(function (id) {
      $(id).addEventListener("change", generate);
    });
    $("pw-copy").addEventListener("click", function () {
      var t = $("pw-out").textContent;
      if (t && t !== "—") window.TV.copyText(t, $("pw-copy"), "Copy");
    });
    generate();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
