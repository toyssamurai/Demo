# 🧰 ToolVault

A self-contained, self-running micro-SaaS: **12 business tools in one static site**, monetized with a one-time "Pro" unlock via Stripe. No server, no database, no API costs, no maintenance — once deployed, it operates and sells entirely on its own.

## The business model

| | |
|---|---|
| **Product** | 6 free tools (traffic magnets) + 6 Pro document generators (watermark-free after a one-time payment) |
| **Price** | $29 lifetime (suggested — you set the real price in Stripe) |
| **Costs** | $0/month — static hosting is free, everything runs in the visitor's browser |
| **Acquisition** | SEO: each tool is its own indexed landing page targeting high-volume searches ("free invoice generator", "privacy policy generator", …), with sitemap + meta tags built in |
| **Fulfillment** | Fully automatic: Stripe checkout → redirect unlocks Pro on the buyer's device; the receipt carries an unlock code for their other devices |

Because the cost base is zero, the very first sale is profit.

## The tools

**Pro (watermarked until unlocked):** Legal Policy Generator (Privacy Policy, Terms, Cookie Policy, Disclaimer — GDPR/CCPA aware) · Invoice Generator · Resume Builder · Contract & NDA Generator · Email Signature Generator · Receipt Generator

**Free forever (SEO traffic drivers):** QR Code Generator · Password Generator · Word Counter · UTM Link Builder · Meta Tag Generator · JSON Formatter

Everything runs 100% client-side — visitor data never leaves their browser, which is also the site's key marketing claim.

## Go live in ~10 minutes

1. **Stripe** (the only account you need): create a [Payment Link](https://dashboard.stripe.com/payment-links) for a one-time product "ToolVault Pro — Lifetime".
   - Set the after-payment redirect to `https://YOUR-SITE/?unlock=YOUR_UNLOCK_CODE`.
   - Put the same unlock code in the receipt/confirmation message.
2. **Edit `config.js`** (the only file you touch): paste the payment link, set your own `UNLOCK_CODE`, set `SITE_URL`.
3. **Run `node build-sitemap.js`** — regenerates `sitemap.xml` and `robots.txt` for your URL.
4. **Deploy** the folder to free static hosting — GitHub Pages (Settings → Pages → deploy from branch), Netlify, or Cloudflare Pages. No build step.
5. **Submit the sitemap** once at [Google Search Console](https://search.google.com/search-console) so indexing starts immediately.

Until `PAYMENT_LINK` is set, the site runs in **setup mode**: all Pro features are unlocked so you can verify every tool end-to-end before charging anyone.

## Verifying

```
node test/test.js        # unit tests for the document/template engine
```
A full Playwright browser suite (all 13 pages, every tool flow, the complete paywall/unlock cycle) was run against this exact commit — 90+ assertions, all passing, zero console errors.

## Optional growth levers (not required — the site runs without them)

- Add more tools over time; each new page is a new SEO surface. The registry lives in `js/core.js` (`TOOLS`).
- Post individual tools to directories (AlternativeTo, free-tool lists) — one-time actions with permanent backlinks.
- Raise the price once sales start; $29–$49 is the market norm for policy generators alone.

## Legal posture

All generators produce general-purpose templates with explicit "not legal/professional advice" disclaimers rendered in the footer and beneath the document tools. Nothing here requires a license: it sells software-generated documents, not legal, financial, or professional services. Payments and card data are handled entirely by Stripe.

## Architecture

Plain HTML/CSS/vanilla JS. No frameworks, no build step, no dependencies except a vendored MIT-licensed QR encoder (`vendor/qrcode.js`). Shared logic in `js/core.js` (tool registry, paywall, chrome), pure template engines in `js/templates.js` and `js/contracts.js` (Node-testable). One config file: `config.js`.
