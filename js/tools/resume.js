/* Resume Builder tool. Repeating experience/education entries, live preview. */
(function () {
  "use strict";
  var $ = window.TV.$, esc = window.TV.esc;
  var exp = [{ role: "", company: "", dates: "", bullets: "" }];
  var edu = [{ degree: "", school: "", dates: "" }];

  function entryEditor(listEl, arr, fields, onChange) {
    listEl.innerHTML = "";
    arr.forEach(function (item, i) {
      var box = document.createElement("div");
      box.style.cssText = "border:1px solid var(--border);border-radius:8px;padding:10px 12px;margin-bottom:10px";
      fields.forEach(function (f) {
        var el;
        if (f.rows) {
          el = document.createElement("textarea");
          el.rows = f.rows;
        } else {
          el = document.createElement("input");
          el.type = "text";
        }
        el.placeholder = f.ph;
        el.value = item[f.key];
        el.style.marginBottom = "6px";
        el.addEventListener("input", function () { item[f.key] = el.value; onChange(); });
        box.appendChild(el);
      });
      var del = document.createElement("button");
      del.type = "button";
      del.className = "del-row";
      del.textContent = "✕ Remove";
      del.style.fontSize = "0.8rem";
      del.addEventListener("click", function () {
        arr.splice(i, 1);
        if (!arr.length) arr.push(fields.reduce(function (o, f) { o[f.key] = ""; return o; }, {}));
        entryEditor(listEl, arr, fields, onChange);
        onChange();
      });
      box.appendChild(del);
      listEl.appendChild(box);
    });
  }

  var EXP_FIELDS = [
    { key: "role", ph: "Job title (e.g. Senior Designer)" },
    { key: "company", ph: "Company" },
    { key: "dates", ph: "Dates (e.g. 2021 – Present)" },
    { key: "bullets", ph: "Achievements, one per line", rows: 3 }
  ];
  var EDU_FIELDS = [
    { key: "degree", ph: "Degree (e.g. BSc Computer Science)" },
    { key: "school", ph: "School / University" },
    { key: "dates", ph: "Dates (e.g. 2014 – 2018)" }
  ];

  function buildHtml() {
    var contact = [$("rs-email").value, $("rs-phone").value, $("rs-loc").value, $("rs-link").value]
      .filter(function (x) { return x.trim(); }).map(esc).join(" · ");
    var h = "<h1>" + esc($("rs-name").value || "Your Name") + "</h1>";
    if ($("rs-title").value) h += '<div style="font-size:1.05rem;color:#444">' + esc($("rs-title").value) + "</div>";
    if (contact) h += '<div class="contact">' + contact + "</div>";
    if ($("rs-summary").value.trim()) h += "<h2>Summary</h2><p>" + esc($("rs-summary").value) + "</p>";

    var expHtml = "";
    exp.forEach(function (e) {
      if (!e.role && !e.company) return;
      expHtml += '<div class="entry"><div class="head"><span>' + esc(e.role || "") +
        "</span><span>" + esc(e.dates || "") + '</span></div><div class="sub">' + esc(e.company || "") + "</div>";
      var bl = (e.bullets || "").split("\n").filter(function (b) { return b.trim(); });
      if (bl.length) expHtml += "<ul>" + bl.map(function (b) { return "<li>" + esc(b.trim()) + "</li>"; }).join("") + "</ul>";
      expHtml += "</div>";
    });
    if (expHtml) h += "<h2>Experience</h2>" + expHtml;

    var eduHtml = "";
    edu.forEach(function (e) {
      if (!e.degree && !e.school) return;
      eduHtml += '<div class="entry"><div class="head"><span>' + esc(e.degree || "") +
        "</span><span>" + esc(e.dates || "") + '</span></div><div class="sub">' + esc(e.school || "") + "</div></div>";
    });
    if (eduHtml) h += "<h2>Education</h2>" + eduHtml;

    var skills = $("rs-skills").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    if (skills.length) h += "<h2>Skills</h2><p>" + skills.map(esc).join(" · ") + "</p>";

    var wm = window.TV.watermark();
    if (wm) h += '<p class="wm">' + esc(wm) + "</p>";
    return h;
  }

  function renderPreview() {
    $("preview").innerHTML = buildHtml();
    window.TV.renderUpgradeBox($("upgrade"));
  }

  function init() {
    entryEditor($("exp-list"), exp, EXP_FIELDS, renderPreview);
    entryEditor($("edu-list"), edu, EDU_FIELDS, renderPreview);
    renderPreview();
    ["rs-name", "rs-title", "rs-email", "rs-phone", "rs-loc", "rs-link", "rs-summary", "rs-skills"].forEach(function (id) {
      $(id).addEventListener("input", renderPreview);
    });
    $("add-exp").addEventListener("click", function () {
      exp.push({ role: "", company: "", dates: "", bullets: "" });
      entryEditor($("exp-list"), exp, EXP_FIELDS, renderPreview);
    });
    $("add-edu").addEventListener("click", function () {
      edu.push({ degree: "", school: "", dates: "" });
      entryEditor($("edu-list"), edu, EDU_FIELDS, renderPreview);
    });
    $("btn-print").addEventListener("click", function () { window.print(); });
    $("dl-html").addEventListener("click", function () {
      window.TV.download("resume.html", "text/html",
        '<!doctype html><html><head><meta charset="utf-8"><title>Resume</title><style>body{font-family:Helvetica,Arial,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;color:#222;line-height:1.5}h1{margin:0;font-size:1.6rem}h2{font-size:0.95rem;text-transform:uppercase;letter-spacing:0.08em;border-bottom:2px solid #222;padding-bottom:3px;margin:18px 0 8px}.contact{color:#666;font-size:0.85rem;margin:4px 0 14px}.entry{margin-bottom:10px}.head{display:flex;justify-content:space-between;font-weight:700}.sub{font-style:italic;color:#666;font-size:0.88rem}ul{margin:4px 0;padding-left:20px}.wm{margin-top:18px;font-size:0.75rem;color:#999;font-style:italic}</style></head><body>' +
        buildHtml() + "</body></html>");
    });
    document.addEventListener("tv:unlocked", renderPreview);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
