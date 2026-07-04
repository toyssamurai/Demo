/* ToolVault contract templates: Freelance Service Agreement + Mutual NDA.
 * Pure functions, testable in Node. Same UMD pattern as templates.js. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Contracts = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function today() {
    return new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }
  function v(x, fallback) { return (x || "").trim() || fallback; }

  function freelance(a) {
    a = a || {};
    var client = v(a.clientName, "[CLIENT NAME]");
    var provider = v(a.providerName, "[SERVICE PROVIDER NAME]");
    var services = v(a.services, "[DESCRIPTION OF SERVICES]");
    var fee = v(a.fee, "[FEE / RATE]");
    var payTerms = v(a.payTerms, "within 14 days of invoice");
    var country = v(a.country, "[GOVERNING JURISDICTION]");
    var start = v(a.startDate, "[START DATE]");
    var notice = v(a.noticeDays, "14");
    var s = [];
    s.push("# Freelance Service Agreement\n");
    s.push("**Effective date: " + v(a.effectiveDate, today()) + "**\n");
    s.push('This Freelance Service Agreement (the "Agreement") is entered into between **' + client + '** (the "Client") and **' + provider + '** (the "Service Provider"), together the "Parties".\n');
    s.push("## 1. Services\n");
    s.push("The Service Provider agrees to perform the following services for the Client (the \"Services\"):\n");
    s.push(services + "\n");
    s.push("Work will commence on " + start + ". Any material change to the scope of the Services must be agreed in writing by both Parties.\n");
    s.push("## 2. Compensation\n");
    s.push("The Client agrees to pay the Service Provider " + fee + " for the Services. Invoices are payable " + payTerms + ". Late payments may accrue interest at the lesser of 1.5% per month or the maximum rate permitted by law. The Service Provider is responsible for their own taxes.\n");
    s.push("## 3. Independent Contractor\n");
    s.push("The Service Provider is an independent contractor, not an employee, partner, or agent of the Client. Nothing in this Agreement creates an employment relationship. The Service Provider controls the manner and means of performing the Services.\n");
    s.push("## 4. Intellectual Property\n");
    s.push("Upon receipt of full payment, the Service Provider assigns to the Client all rights, title, and interest in the deliverables created specifically for the Client under this Agreement. The Service Provider retains ownership of pre-existing materials, tools, and general know-how, and grants the Client a non-exclusive, perpetual license to use any such materials incorporated into the deliverables.\n");
    s.push("## 5. Confidentiality\n");
    s.push("Each Party agrees to keep confidential any non-public information disclosed by the other Party in connection with this Agreement, and to use such information only to perform its obligations hereunder. This obligation survives termination of this Agreement for a period of three (3) years.\n");
    s.push("## 6. Warranties\n");
    s.push("The Service Provider warrants that the Services will be performed in a professional and workmanlike manner and that, to the Service Provider's knowledge, the deliverables will not infringe the intellectual property rights of any third party.\n");
    s.push("## 7. Limitation of Liability\n");
    s.push("Neither Party shall be liable for any indirect, incidental, special, or consequential damages arising out of this Agreement. Each Party's total aggregate liability shall not exceed the total fees paid or payable under this Agreement.\n");
    s.push("## 8. Term and Termination\n");
    s.push("Either Party may terminate this Agreement with " + notice + " days' written notice. Upon termination, the Client shall pay for all Services performed up to the effective date of termination. Sections 4, 5, and 7 survive termination.\n");
    s.push("## 9. Governing Law\n");
    s.push("This Agreement shall be governed by the laws of " + country + ". Any disputes shall be resolved in the courts of " + country + ".\n");
    s.push("## 10. Entire Agreement\n");
    s.push("This Agreement constitutes the entire agreement between the Parties regarding its subject matter and supersedes all prior agreements. Amendments must be in writing and signed by both Parties.\n");
    s.push("## Signatures\n");
    s.push("**Client:** " + client + "\n\nSignature: ______________________  Date: ____________\n");
    s.push("**Service Provider:** " + provider + "\n\nSignature: ______________________  Date: ____________\n");
    return s.join("\n");
  }

  function nda(a) {
    a = a || {};
    var p1 = v(a.party1, "[PARTY ONE]");
    var p2 = v(a.party2, "[PARTY TWO]");
    var purpose = v(a.purpose, "evaluating a potential business relationship");
    var years = v(a.years, "3");
    var country = v(a.country, "[GOVERNING JURISDICTION]");
    var s = [];
    s.push("# Mutual Non-Disclosure Agreement\n");
    s.push("**Effective date: " + v(a.effectiveDate, today()) + "**\n");
    s.push('This Mutual Non-Disclosure Agreement (the "Agreement") is entered into between **' + p1 + "** and **" + p2 + '**, together the "Parties", for the purpose of ' + purpose + ' (the "Purpose").\n');
    s.push("## 1. Definition of Confidential Information\n");
    s.push('"Confidential Information" means any non-public information disclosed by either Party (the "Disclosing Party") to the other (the "Receiving Party"), whether oral, written, or electronic, that is designated as confidential or that a reasonable person would understand to be confidential, including business plans, financial information, customer lists, technical data, and trade secrets.\n');
    s.push("## 2. Exclusions\n");
    s.push("Confidential Information does not include information that: (a) is or becomes publicly available through no fault of the Receiving Party; (b) was lawfully known to the Receiving Party before disclosure; (c) is lawfully received from a third party without restriction; or (d) is independently developed without use of the Confidential Information.\n");
    s.push("## 3. Obligations\n");
    s.push("The Receiving Party shall: (a) use the Confidential Information solely for the Purpose; (b) protect it with at least the same degree of care it uses for its own confidential information, and no less than reasonable care; and (c) not disclose it to any third party except to employees, agents, or advisors who need to know it for the Purpose and who are bound by confidentiality obligations at least as protective as this Agreement.\n");
    s.push("## 4. Compelled Disclosure\n");
    s.push("If the Receiving Party is required by law or court order to disclose Confidential Information, it shall (to the extent legally permitted) give the Disclosing Party prompt written notice and reasonable assistance to seek a protective order.\n");
    s.push("## 5. Term\n");
    s.push("This Agreement remains in effect for " + years + " year(s) from the effective date. The confidentiality obligations survive for " + years + " year(s) after termination; obligations regarding trade secrets survive for as long as the information remains a trade secret.\n");
    s.push("## 6. No License or Obligation\n");
    s.push("No license under any intellectual property right is granted by this Agreement. Nothing in this Agreement obligates either Party to proceed with any transaction, and each Party reserves the right to terminate discussions at any time.\n");
    s.push("## 7. Return or Destruction\n");
    s.push("Upon written request of the Disclosing Party, the Receiving Party shall promptly return or destroy all Confidential Information and certify such destruction in writing.\n");
    s.push("## 8. Remedies\n");
    s.push("The Parties acknowledge that unauthorized disclosure may cause irreparable harm for which monetary damages are inadequate, and that the Disclosing Party is entitled to seek injunctive relief in addition to all other remedies available at law.\n");
    s.push("## 9. Governing Law\n");
    s.push("This Agreement shall be governed by the laws of " + country + ". Disputes shall be resolved in the courts of " + country + ".\n");
    s.push("## Signatures\n");
    s.push("**" + p1 + "**\n\nSignature: ______________________  Date: ____________\n");
    s.push("**" + p2 + "**\n\nSignature: ______________________  Date: ____________\n");
    return s.join("\n");
  }

  return { freelance: freelance, nda: nda };
});
