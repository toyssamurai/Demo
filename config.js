/* ToolVault configuration — the ONLY file you edit before going live.
 *
 * SETUP (one time, ~10 minutes):
 * 1. Create a Stripe Payment Link (https://dashboard.stripe.com/payment-links):
 *    - Product: "ToolVault Pro — Lifetime", one-time price (suggested: $29).
 *    - In the payment link settings, after payment redirect the customer to:
 *        https://YOUR-SITE-URL/?unlock=UNLOCK_CODE
 *      (replace UNLOCK_CODE with the exact value of UNLOCK_CODE below).
 *    - In the receipt/confirmation message, also include the unlock code so
 *      customers can unlock on another device later.
 * 2. Paste the payment link URL into PAYMENT_LINK below.
 * 3. Change UNLOCK_CODE to your own random string.
 * 4. Set SITE_URL to your deployed URL, then run: node build-sitemap.js
 * 5. Deploy this folder to any free static host (GitHub Pages, Netlify,
 *    Cloudflare Pages). Done — it runs itself from here.
 *
 * Until PAYMENT_LINK is set, the site runs in SETUP MODE: everything is
 * unlocked so you can verify all 12 tools end-to-end before charging.
 */
var CONFIG = {
  SITE_NAME: "ToolVault",
  SITE_URL: "",                   // e.g. "https://toyssamurai.github.io/Demo"
  PAYMENT_LINK: "",               // e.g. "https://buy.stripe.com/xxxxxxxx"
  UNLOCK_CODE: "TV-PRO-84KQZ",    // change this; must match the ?unlock= value in your Stripe redirect
  PRICE_LABEL: "$29",             // display only — the real price is set in Stripe
  SUPPORT_EMAIL: "kamoncheung@gmail.com"
};
if (typeof window !== "undefined") window.CONFIG = CONFIG;
if (typeof module === "object" && module.exports) module.exports = CONFIG;
