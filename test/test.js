#!/usr/bin/env node
/* Unit tests for the pure logic modules (templates, contracts, config).
 * Run: node test/test.js */
"use strict";
var path = require("path");
var Templates = require(path.join(__dirname, "..", "js", "templates.js"));
var Contracts = require(path.join(__dirname, "..", "js", "contracts.js"));
var CONFIG = require(path.join(__dirname, "..", "config.js"));

var failures = 0;
function assert(cond, msg) {
  if (cond) { console.log("  ok - " + msg); }
  else { console.error("  FAIL - " + msg); failures++; }
}

var answers = {
  companyName: "Acme LLC", websiteName: "Acme Shop",
  websiteUrl: "https://acme.example", email: "hello@acme.example",
  country: "United States",
  data: { name: true, email: true, phone: false, address: false, payment: true, usage: true },
  features: { accounts: true, payments: true, analytics: true, ads: true, newsletter: true, sharing: false, cookies: true },
  compliance: { gdpr: true, ccpa: true }
};

console.log("templates.js");
var docs = Templates.generate(answers);
assert(docs.length === 4, "generates all 4 documents by default");
docs.forEach(function (d) {
  assert(d.md.indexOf("Acme LLC") !== -1, d.title + " contains company name");
  assert(d.md.indexOf("hello@acme.example") !== -1, d.title + " contains contact email");
  assert(d.md.indexOf("undefined") === -1 && d.md.indexOf("[object") === -1, d.title + " has no leaked placeholders");
  assert(/^# /.test(d.md), d.title + " starts with a top-level heading");
});
var priv = docs[0].md;
assert(priv.indexOf("GDPR") !== -1, "privacy includes GDPR section when enabled");
assert(priv.indexOf("CCPA") !== -1, "privacy includes CCPA section when enabled");
assert(priv.indexOf("Payment processors") !== -1 || priv.indexOf("payment processors") !== -1, "privacy mentions payment processors");

var noCompliance = Templates.generate({ companyName: "X", compliance: {} }, { privacy: true });
assert(noCompliance.length === 1, "doc selection respected");
assert(noCompliance[0].md.indexOf("GDPR") === -1, "no GDPR section when disabled");

var empty = Templates.generate({});
assert(empty.length === 4, "empty answers still generate (with fallbacks)");
empty.forEach(function (d) {
  assert(d.md.indexOf("undefined") === -1, d.title + " empty-input has no undefined");
});

// section numbering is sequential in privacy policy
var nums = (priv.match(/^## (\d+)\./gm) || []).map(function (h) { return parseInt(h.slice(3), 10); });
var sequential = nums.every(function (n, i) { return n === i + 1; });
assert(nums.length >= 10 && sequential, "privacy section numbering is sequential (" + nums.join(",") + ")");

var t = docs[1].md;
nums = (t.match(/^## (\d+)\./gm) || []).map(function (h) { return parseInt(h.slice(3), 10); });
sequential = nums.every(function (n, i) { return n === i + 1; });
assert(sequential, "terms section numbering is sequential (" + nums.join(",") + ")");

console.log("mdToHtml");
var html = Templates.mdToHtml("# T\n\nHello **world**\n\n- a\n- b\n");
assert(html.indexOf("<h1>T</h1>") !== -1, "renders h1");
assert(html.indexOf("<strong>world</strong>") !== -1, "renders bold");
assert(html.indexOf("<ul>") !== -1 && html.indexOf("<li>a</li>") !== -1, "renders lists");
assert(Templates.mdToHtml("<script>x</script>").indexOf("<script>") === -1, "escapes raw HTML");

console.log("contracts.js");
var fl = Contracts.freelance({
  clientName: "Client Inc.", providerName: "Jane Doe", services: "Build a website",
  fee: "$1,000", payTerms: "within 7 days", country: "New York", startDate: "Aug 1", noticeDays: "30"
});
assert(fl.indexOf("Client Inc.") !== -1 && fl.indexOf("Jane Doe") !== -1, "freelance contains both parties");
assert(fl.indexOf("$1,000") !== -1, "freelance contains fee");
assert(fl.indexOf("30 days' written notice") !== -1, "freelance contains notice period");
assert(fl.indexOf("undefined") === -1, "freelance has no undefined");
var flEmpty = Contracts.freelance({});
assert(flEmpty.indexOf("[CLIENT NAME]") !== -1, "freelance empty input uses placeholders");
assert(flEmpty.indexOf("undefined") === -1, "freelance empty input has no undefined");

var nda = Contracts.nda({ party1: "A Corp", party2: "B Corp", purpose: "a merger", years: "5", country: "Delaware" });
assert(nda.indexOf("A Corp") !== -1 && nda.indexOf("B Corp") !== -1, "nda contains both parties");
assert(nda.indexOf("5 year(s)") !== -1, "nda contains term");
assert(nda.indexOf("undefined") === -1, "nda has no undefined");
assert(Contracts.nda({}).indexOf("undefined") === -1, "nda empty input has no undefined");

console.log("config.js");
assert(typeof CONFIG === "object" && typeof CONFIG.UNLOCK_CODE === "string" && CONFIG.UNLOCK_CODE.length >= 6, "config loads in Node and has an unlock code");

if (failures) { console.error("\n" + failures + " test(s) FAILED"); process.exit(1); }
console.log("\nAll tests passed.");
