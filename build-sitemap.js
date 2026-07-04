#!/usr/bin/env node
/* Generates sitemap.xml and updates robots.txt from SITE_URL in config.js.
 * Run once after setting SITE_URL: node build-sitemap.js */
"use strict";
var fs = require("fs");
var path = require("path");

var cfg = require(path.join(__dirname, "config.js"));
var base = (cfg.SITE_URL || "").replace(/\/+$/, "");
if (!base) {
  console.error("Set SITE_URL in config.js first (e.g. \"https://yourname.github.io/Demo\").");
  process.exit(1);
}

var pages = ["index.html"].concat(
  fs.readdirSync(path.join(__dirname, "tools"))
    .filter(function (f) { return f.slice(-5) === ".html"; })
    .map(function (f) { return "tools/" + f; })
);

var now = new Date().toISOString().slice(0, 10);
var xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(function (p) {
    return "  <url><loc>" + base + "/" + p + "</loc><lastmod>" + now + "</lastmod></url>";
  }).join("\n") + "\n</urlset>\n";

fs.writeFileSync(path.join(__dirname, "sitemap.xml"), xml);
fs.writeFileSync(path.join(__dirname, "robots.txt"),
  "User-agent: *\nAllow: /\n\nSitemap: " + base + "/sitemap.xml\n");
console.log("Wrote sitemap.xml (" + pages.length + " pages) and robots.txt for " + base);
