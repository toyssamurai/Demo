/* PolicyForge document templates.
 * Pure functions: answers object in, markdown documents out.
 * Runs in browser (window.Templates) and Node (module.exports) for testing. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Templates = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function today() {
    return new Date().toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric"
    });
  }

  // Normalize/complete a raw answers object so templates never see undefined.
  function normalize(a) {
    a = a || {};
    var d = a.data || {};
    var f = a.features || {};
    var c = a.compliance || {};
    return {
      companyName: (a.companyName || "").trim() || "Our Company",
      websiteName: (a.websiteName || "").trim() || (a.companyName || "Our Website"),
      websiteUrl: (a.websiteUrl || "").trim() || "our website",
      email: (a.email || "").trim() || "our contact email",
      country: (a.country || "").trim() || "our country of operation",
      entityType: a.entityType === "individual" ? "individual" : "business",
      data: {
        name: !!d.name, email: !!d.email, phone: !!d.phone,
        address: !!d.address, payment: !!d.payment, usage: !!d.usage
      },
      features: {
        accounts: !!f.accounts, payments: !!f.payments, analytics: !!f.analytics,
        ads: !!f.ads, newsletter: !!f.newsletter, sharing: !!f.sharing,
        cookies: !!f.cookies
      },
      compliance: { gdpr: !!c.gdpr, ccpa: !!c.ccpa },
      date: today()
    };
  }

  function collectedList(a) {
    var items = [];
    if (a.data.name) items.push("- Full name");
    if (a.data.email) items.push("- Email address");
    if (a.data.phone) items.push("- Phone number");
    if (a.data.address) items.push("- Mailing or billing address");
    if (a.data.payment) items.push("- Payment information (processed securely by our third-party payment processors; we do not store full card numbers)");
    if (a.data.usage) items.push("- Usage data, such as pages visited, time spent, browser type, device information, and IP address");
    if (!items.length) items.push("- We do not actively collect personal information beyond what your browser automatically transmits (such as IP address and browser type)");
    return items.join("\n");
  }

  function privacy(a) {
    var s = [];
    s.push("# Privacy Policy\n");
    s.push("**Last updated: " + a.date + "**\n");
    s.push("This Privacy Policy describes how " + a.companyName + ' ("we", "us", or "our") collects, uses, and protects your personal information when you visit or use ' + a.websiteName + " (" + a.websiteUrl + ') (the "Service"). By using the Service, you agree to the collection and use of information in accordance with this policy.\n');

    s.push("## 1. Information We Collect\n");
    s.push("We may collect the following categories of information:\n");
    s.push(collectedList(a) + "\n");
    if (a.features.accounts) {
      s.push("If you create an account, we also store your account credentials and profile information you choose to provide.\n");
    }

    s.push("## 2. How We Use Your Information\n");
    var uses = [
      "- To provide, operate, and maintain the Service",
      "- To respond to your inquiries and provide customer support",
      "- To detect, prevent, and address technical issues, fraud, or abuse",
      "- To comply with legal obligations"
    ];
    if (a.features.payments) uses.push("- To process transactions and send related information such as confirmations and receipts");
    if (a.features.newsletter) uses.push("- To send you newsletters and marketing communications you have opted into (you may unsubscribe at any time)");
    if (a.features.analytics) uses.push("- To analyze usage trends and improve the Service");
    s.push(uses.join("\n") + "\n");

    s.push("## 3. Cookies and Tracking Technologies\n");
    if (a.features.cookies) {
      s.push("We use cookies and similar tracking technologies to operate the Service, remember your preferences, and understand how the Service is used. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent; however, some parts of the Service may not function properly without cookies. See our Cookie Policy (if provided) for details.\n");
    } else {
      s.push("We do not use cookies for tracking purposes. Your browser may store strictly necessary data required for the Service to function.\n");
    }

    s.push("## 4. Third-Party Services\n");
    var third = [];
    if (a.features.analytics) third.push("- **Analytics providers**, which help us understand how the Service is used");
    if (a.features.ads) third.push("- **Advertising partners**, which may use cookies and similar technologies to serve ads relevant to your interests");
    if (a.features.payments) third.push("- **Payment processors**, which handle payment transactions on our behalf");
    if (third.length) {
      s.push("We work with the following categories of third-party service providers:\n");
      s.push(third.join("\n") + "\n");
      s.push("These third parties have access to your personal information only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.\n");
    } else {
      s.push("We do not share your personal information with third-party service providers except where required to operate the Service (such as hosting providers) or where required by law.\n");
    }
    if (a.features.sharing) {
      s.push("We may share aggregated or de-identified information that cannot reasonably be used to identify you with partners for business purposes. We do not sell your personal information to third parties.\n");
    } else {
      s.push("We do not sell, trade, or rent your personal information to third parties.\n");
    }

    s.push("## 5. Data Retention\n");
    s.push("We retain your personal information only for as long as necessary to fulfill the purposes described in this policy, comply with our legal obligations, resolve disputes, and enforce our agreements. When we no longer need your information, we delete or anonymize it.\n");

    s.push("## 6. Data Security\n");
    s.push("We take reasonable administrative, technical, and physical measures to protect your personal information. However, no method of transmission over the Internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.\n");

    var sec = 7;
    if (a.compliance.gdpr) {
      s.push("## " + sec++ + ". Your Rights Under the GDPR\n");
      s.push("If you are located in the European Economic Area (EEA) or the United Kingdom, you have the following rights regarding your personal data:\n");
      s.push([
        "- **Right of access** — request copies of your personal data",
        "- **Right to rectification** — request correction of inaccurate or incomplete data",
        "- **Right to erasure** — request deletion of your personal data under certain conditions",
        "- **Right to restrict processing** — request that we limit how we use your data",
        "- **Right to data portability** — request transfer of your data to another organization or directly to you",
        "- **Right to object** — object to our processing of your personal data",
        "- **Right to withdraw consent** — withdraw consent at any time where processing is based on consent"
      ].join("\n") + "\n");
      s.push("To exercise any of these rights, contact us at " + a.email + ". You also have the right to lodge a complaint with your local data protection authority.\n");
    }
    if (a.compliance.ccpa) {
      s.push("## " + sec++ + ". Your Rights Under the CCPA/CPRA\n");
      s.push("If you are a California resident, you have the right to:\n");
      s.push([
        "- Know what personal information we collect, use, disclose, and sell (if any)",
        "- Request deletion of your personal information, subject to certain exceptions",
        "- Request correction of inaccurate personal information",
        "- Opt out of the sale or sharing of your personal information (we do not sell personal information)",
        "- Not be discriminated against for exercising your privacy rights"
      ].join("\n") + "\n");
      s.push("To exercise these rights, contact us at " + a.email + ". We will verify your request and respond within the timeframe required by law.\n");
    }

    s.push("## " + sec++ + ". Children's Privacy\n");
    s.push("The Service is not directed to anyone under the age of 13 (or 16 where applicable). We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us at " + a.email + " and we will take steps to delete such information.\n");

    s.push("## " + sec++ + ". International Data Transfers\n");
    s.push("Your information may be transferred to and maintained on servers located outside of your state, province, or country, where data protection laws may differ. We take reasonable steps to ensure your data is treated securely and in accordance with this policy wherever it is processed. " + a.companyName + " is based in " + a.country + ".\n");

    s.push("## " + sec++ + ". Changes to This Privacy Policy\n");
    s.push('We may update this Privacy Policy from time to time. We will notify you of material changes by posting the new policy on this page and updating the "Last updated" date. You are advised to review this policy periodically.\n');

    s.push("## " + sec + ". Contact Us\n");
    s.push("If you have any questions about this Privacy Policy, contact us:\n");
    s.push("- By email: " + a.email + "\n- Via our website: " + a.websiteUrl + "\n");

    return s.join("\n");
  }

  function terms(a) {
    var s = [];
    s.push("# Terms of Service\n");
    s.push("**Last updated: " + a.date + "**\n");
    s.push('These Terms of Service ("Terms") govern your access to and use of ' + a.websiteName + " (" + a.websiteUrl + ') (the "Service"), operated by ' + a.companyName + ' ("we", "us", or "our"). By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, do not use the Service.\n');

    s.push("## 1. Use of the Service\n");
    s.push("You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:\n");
    s.push([
      "- Use the Service in any way that violates applicable law or regulation",
      "- Attempt to gain unauthorized access to any part of the Service or its related systems",
      "- Interfere with or disrupt the integrity or performance of the Service",
      "- Use any automated means to access the Service without our permission",
      "- Impersonate any person or entity, or misrepresent your affiliation with any person or entity"
    ].join("\n") + "\n");

    var sec = 2;
    if (a.features.accounts) {
      s.push("## " + sec++ + ". Accounts\n");
      s.push("When you create an account, you must provide accurate and complete information. You are responsible for safeguarding your account credentials and for all activity that occurs under your account. Notify us immediately at " + a.email + " of any unauthorized use. We reserve the right to suspend or terminate accounts that violate these Terms.\n");
    }
    if (a.features.payments) {
      s.push("## " + sec++ + ". Purchases and Payments\n");
      s.push("If you purchase anything through the Service, you agree to provide accurate payment information and authorize us (or our third-party payment processor) to charge the applicable fees. All prices are shown before checkout. Except where required by law or expressly stated otherwise, payments are non-refundable. We reserve the right to change prices at any time; changes will not affect purchases already completed.\n");
    }

    s.push("## " + sec++ + ". Intellectual Property\n");
    s.push("The Service and its original content, features, and functionality are and will remain the exclusive property of " + a.companyName + " and its licensors, protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works from any part of the Service without our prior written consent.\n");

    s.push("## " + sec++ + ". User Content\n");
    s.push("If you submit, post, or upload content to the Service, you retain ownership of it, but you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, and display that content as needed to operate the Service. You represent that you have the necessary rights to any content you submit and that it does not violate any law or third-party right.\n");

    s.push("## " + sec++ + ". Termination\n");
    s.push("We may suspend or terminate your access to the Service immediately, without prior notice or liability, for any reason, including if you breach these Terms. Upon termination, your right to use the Service ceases immediately. Provisions that by their nature should survive termination shall survive.\n");

    s.push("## " + sec++ + ". Disclaimer of Warranties\n");
    s.push('The Service is provided on an "AS IS" and "AS AVAILABLE" basis, without warranties of any kind, whether express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Service will be uninterrupted, secure, or error-free.\n');

    s.push("## " + sec++ + ". Limitation of Liability\n");
    s.push("To the maximum extent permitted by law, in no event shall " + a.companyName + ", its directors, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising out of or related to your use of (or inability to use) the Service, even if we have been advised of the possibility of such damages. Our total liability for any claim arising out of these Terms or the Service shall not exceed the amount you paid us in the twelve months preceding the claim (or one hundred US dollars if you have paid us nothing).\n");

    s.push("## " + sec++ + ". Indemnification\n");
    s.push("You agree to indemnify and hold harmless " + a.companyName + " and its officers, employees, and agents from any claims, damages, liabilities, and expenses (including reasonable legal fees) arising from your use of the Service or your violation of these Terms.\n");

    s.push("## " + sec++ + ". Governing Law\n");
    s.push("These Terms shall be governed by and construed in accordance with the laws of " + a.country + ", without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in " + a.country + ".\n");

    s.push("## " + sec++ + ". Changes to These Terms\n");
    s.push("We reserve the right to modify these Terms at any time. If a revision is material, we will provide reasonable notice before the new terms take effect, such as by posting a notice on the Service. Continued use of the Service after changes take effect constitutes acceptance of the revised Terms.\n");

    s.push("## " + sec + ". Contact Us\n");
    s.push("Questions about these Terms? Contact us:\n");
    s.push("- By email: " + a.email + "\n- Via our website: " + a.websiteUrl + "\n");

    return s.join("\n");
  }

  function cookiePolicy(a) {
    var s = [];
    s.push("# Cookie Policy\n");
    s.push("**Last updated: " + a.date + "**\n");
    s.push("This Cookie Policy explains how " + a.companyName + ' ("we", "us", or "our") uses cookies and similar technologies on ' + a.websiteName + " (" + a.websiteUrl + ").\n");

    s.push("## 1. What Are Cookies\n");
    s.push("Cookies are small text files placed on your device by a website. They are widely used to make websites work, improve efficiency, and provide information to site owners. Cookies may be \"session\" cookies (deleted when you close your browser) or \"persistent\" cookies (which remain until they expire or are deleted).\n");

    s.push("## 2. How We Use Cookies\n");
    var kinds = ["- **Strictly necessary cookies** — required for the operation of the Service, such as remembering your session and preferences"];
    if (a.features.analytics) kinds.push("- **Analytics cookies** — help us understand how visitors interact with the Service by collecting information anonymously");
    if (a.features.ads) kinds.push("- **Advertising cookies** — used to deliver ads relevant to you and measure the effectiveness of advertising campaigns");
    if (a.features.accounts) kinds.push("- **Functionality cookies** — remember choices you make, such as login status and preferences");
    s.push("We use the following categories of cookies:\n");
    s.push(kinds.join("\n") + "\n");

    s.push("## 3. Third-Party Cookies\n");
    if (a.features.analytics || a.features.ads) {
      s.push("Some cookies are placed by third parties on our behalf, such as analytics or advertising providers. These third parties may use cookies, web beacons, and similar technologies to collect information about your use of the Service and other websites. We do not control these third-party cookies; please refer to the respective third parties' privacy policies for more information.\n");
    } else {
      s.push("We do not currently allow third parties to place cookies through the Service.\n");
    }

    s.push("## 4. Managing Cookies\n");
    s.push("Most browsers let you refuse or delete cookies through their settings. If you disable cookies, some features of the Service may not function properly. For more information about cookies and how to manage them, visit www.allaboutcookies.org.\n");

    s.push("## 5. Changes to This Cookie Policy\n");
    s.push('We may update this Cookie Policy from time to time. Changes will be posted on this page with an updated "Last updated" date.\n');

    s.push("## 6. Contact Us\n");
    s.push("If you have questions about our use of cookies, contact us at " + a.email + ".\n");

    return s.join("\n");
  }

  function disclaimer(a) {
    var s = [];
    s.push("# Disclaimer\n");
    s.push("**Last updated: " + a.date + "**\n");
    s.push("The information provided by " + a.companyName + ' ("we", "us", or "our") on ' + a.websiteName + " (" + a.websiteUrl + ") is for general informational purposes only. All information on the Service is provided in good faith; however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Service.\n");

    s.push("## 1. No Professional Advice\n");
    s.push("The Service does not contain professional advice (such as legal, financial, medical, or tax advice). The information is provided for general informational and educational purposes only and is not a substitute for professional advice. Before taking any action based on such information, we encourage you to consult with the appropriate professionals. Use of or reliance on any information contained on the Service is solely at your own risk.\n");

    s.push("## 2. External Links\n");
    s.push("The Service may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy or reliability by us. We do not warrant, endorse, guarantee, or assume responsibility for any information offered by third-party websites linked through the Service.\n");

    if (a.features.ads) {
      s.push("## 3. Affiliate and Advertising Disclosure\n");
      s.push("The Service may contain advertisements and affiliate links. We may earn a commission if you make a purchase through affiliate links, at no additional cost to you. This does not affect our editorial independence.\n");
      s.push("## 4. Limitation of Liability\n");
    } else {
      s.push("## 3. Limitation of Liability\n");
    }
    s.push("Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the Service or reliance on any information provided on the Service. Your use of the Service and your reliance on any information is solely at your own risk.\n");

    s.push("## Contact Us\n");
    s.push("If you have questions about this Disclaimer, contact us at " + a.email + ".\n");

    return s.join("\n");
  }

  /* Generate all requested documents.
   * docs: {privacy, terms, cookies, disclaimer} booleans (default: all true). */
  function generate(rawAnswers, docs) {
    var a = normalize(rawAnswers);
    docs = docs || { privacy: true, terms: true, cookies: true, disclaimer: true };
    var out = [];
    if (docs.privacy) out.push({ id: "privacy", title: "Privacy Policy", md: privacy(a) });
    if (docs.terms) out.push({ id: "terms", title: "Terms of Service", md: terms(a) });
    if (docs.cookies) out.push({ id: "cookies", title: "Cookie Policy", md: cookiePolicy(a) });
    if (docs.disclaimer) out.push({ id: "disclaimer", title: "Disclaimer", md: disclaimer(a) });
    return out;
  }

  // Minimal, safe markdown -> HTML for our own generated markdown only.
  function esc(t) {
    return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function inline(t) {
    return esc(t).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function mdToHtml(md) {
    var lines = md.split("\n"), html = [], inList = false, i, line;
    for (i = 0; i < lines.length; i++) {
      line = lines[i];
      if (/^- /.test(line)) {
        if (!inList) { html.push("<ul>"); inList = true; }
        html.push("<li>" + inline(line.slice(2)) + "</li>");
        continue;
      }
      if (inList) { html.push("</ul>"); inList = false; }
      if (/^# /.test(line)) html.push("<h1>" + inline(line.slice(2)) + "</h1>");
      else if (/^## /.test(line)) html.push("<h2>" + inline(line.slice(3)) + "</h2>");
      else if (line.trim() !== "") html.push("<p>" + inline(line) + "</p>");
    }
    if (inList) html.push("</ul>");
    return html.join("\n");
  }

  return { generate: generate, normalize: normalize, mdToHtml: mdToHtml };
});
