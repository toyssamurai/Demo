/* ToolVault core: tool registry, shared chrome (nav/footer), paywall, utilities.
 * Loaded by every page. Depends on config.js being loaded first. */
(function () {
  "use strict";

  var CFG = window.CONFIG || {};
  var FREE_MODE = !CFG.PAYMENT_LINK; // no payment link yet -> everything unlocked for testing

  var TOOLS = [
    { id: "policies", title: "Legal Policy Generator", desc: "Privacy Policy, Terms of Service, Cookie Policy & Disclaimer for your website.", pro: true, icon: "⚖️" },
    { id: "invoice", title: "Invoice Generator", desc: "Professional invoices with line items, tax and totals. Print or save as PDF.", pro: true, icon: "🧾" },
    { id: "resume", title: "Resume Builder", desc: "Clean, ATS-friendly resume. Fill in the form, print or save as PDF.", pro: true, icon: "📄" },
    { id: "contract", title: "Contract & NDA Generator", desc: "Freelance service agreements and mutual NDAs, ready to sign.", pro: true, icon: "🤝" },
    { id: "signature", title: "Email Signature Generator", desc: "Polished HTML email signatures that work in Gmail and Outlook.", pro: true, icon: "✍️" },
    { id: "receipt", title: "Receipt Generator", desc: "Simple payment receipts for your customers. Print or save as PDF.", pro: true, icon: "💵" },
    { id: "qrcode", title: "QR Code Generator", desc: "Instant QR codes for links, Wi-Fi or text. Download as PNG.", pro: false, icon: "🔲" },
    { id: "password", title: "Password Generator", desc: "Strong random passwords, generated locally in your browser.", pro: false, icon: "🔐" },
    { id: "wordcount", title: "Word Counter", desc: "Words, characters, sentences and reading time as you type.", pro: false, icon: "🔢" },
    { id: "utm", title: "UTM Link Builder", desc: "Build campaign tracking URLs for Google Analytics.", pro: false, icon: "🔗" },
    { id: "metatags", title: "Meta Tag Generator", desc: "SEO, Open Graph and Twitter Card tags for any page.", pro: false, icon: "🏷️" },
    { id: "json", title: "JSON Formatter", desc: "Validate, pretty-print and minify JSON instantly.", pro: false, icon: "🧩" }
  ];

  function $(id) { return document.getElementById(id); }

  // ---- unlock / paywall ----
  function isUnlocked() {
    if (FREE_MODE) return true;
    try { return localStorage.getItem("tv_unlocked") === CFG.UNLOCK_CODE; }
    catch (e) { return window.__tv_unlocked === true; }
  }
  function setUnlocked() {
    try { localStorage.setItem("tv_unlocked", CFG.UNLOCK_CODE); } catch (e) { /* private mode */ }
    window.__tv_unlocked = true;
    document.dispatchEvent(new CustomEvent("tv:unlocked"));
  }
  function checkUrlUnlock() {
    var m = window.location.search.match(/[?&]unlock=([^&]+)/);
    if (m && decodeURIComponent(m[1]) === CFG.UNLOCK_CODE) {
      setUnlocked();
      history.replaceState(null, "", window.location.pathname);
    }
  }

  /* Watermark line appended to output of Pro tools while locked. */
  function watermark() {
    return isUnlocked() ? "" : "Generated with the free version of " + (CFG.SITE_NAME || "ToolVault") + " — unlock Pro to remove this line.";
  }

  /* Render the shared upgrade box into a container element (Pro tools call this). */
  function renderUpgradeBox(container) {
    if (isUnlocked()) { container.classList.add("hidden"); return; }
    container.classList.remove("hidden");
    container.innerHTML =
      '<div class="upgrade-box">' +
      '<h3>Unlock Pro — ' + (CFG.PRICE_LABEL || "$29") + ' one-time</h3>' +
      '<p>Remove watermarks on every document, forever. All 6 Pro tools, lifetime access, instant unlock.</p>' +
      '<a class="btn btn-buy" href="' + CFG.PAYMENT_LINK + '">Unlock Pro →</a>' +
      '<details class="unlock-details"><summary>Already paid? Enter your unlock code</summary>' +
      '<div class="unlock-row"><input type="text" id="tv-unlock-input" placeholder="Unlock code from your receipt">' +
      '<button type="button" class="btn" id="tv-unlock-btn">Unlock</button></div>' +
      '<p class="err" id="tv-unlock-err"></p></details></div>';
    $("tv-unlock-btn").addEventListener("click", function () {
      if ($("tv-unlock-input").value.trim() === CFG.UNLOCK_CODE) {
        setUnlocked();
        container.classList.add("hidden");
      } else {
        $("tv-unlock-err").textContent = "That code doesn't match. Check your receipt email.";
      }
    });
  }

  // ---- shared chrome ----
  function chrome() {
    var isTool = window.location.pathname.indexOf("/tools/") !== -1;
    var root = isTool ? "../" : "";
    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<a class="brand" href="' + root + 'index.html">🧰 ' + (CFG.SITE_NAME || "ToolVault") + "</a>" +
      '<nav><a href="' + root + 'index.html#tools">All tools</a>' +
      '<a href="' + root + 'index.html#pricing">Pricing</a></nav>';
    document.body.insertBefore(header, document.body.firstChild);

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    var mail = CFG.SUPPORT_EMAIL || "";
    footer.innerHTML =
      "<p>© " + new Date().getFullYear() + " " + (CFG.SITE_NAME || "ToolVault") +
      ". All tools run 100% in your browser — your data never leaves your device.</p>" +
      (mail ? '<p>Support: <a href="mailto:' + mail + '">' + mail + "</a></p>" : "") +
      '<p class="fineprint">Documents generated here are general-purpose templates and do not constitute legal, financial or professional advice.</p>';
    document.body.appendChild(footer);

    if (FREE_MODE) {
      var b = document.createElement("div");
      b.className = "free-banner";
      b.textContent = "Setup mode: no payment link configured yet, so all Pro features are unlocked. Edit config.js to go live.";
      document.body.insertBefore(b, header.nextSibling);
    }
  }

  // ---- utilities ----
  function download(name, mime, content) {
    var blob = new Blob([content], { type: mime });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
  }

  function copyText(text, btn, label) {
    var done = function () {
      if (!btn) return;
      var old = label || btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(function () { btn.textContent = old; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* best effort */ }
    document.body.removeChild(ta);
  }

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  window.TV = {
    TOOLS: TOOLS,
    isUnlocked: isUnlocked,
    setUnlocked: setUnlocked,
    watermark: watermark,
    renderUpgradeBox: renderUpgradeBox,
    download: download,
    copyText: copyText,
    esc: esc,
    $: $
  };

  checkUrlUnlock();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chrome);
  else chrome();
})();
