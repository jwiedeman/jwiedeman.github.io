---
title: "GLBA (finance)"
group: "Privacy: United States"
order: 16
terms: ["GLBA"]
summary: "Which businesses count as financial institutions, why cookie data about their customers is protected, and when sharing it requires a notice and an opt-out."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.law.cornell.edu/uscode/text/15/6802
    quotes:
      - "a financial institution may not, directly or through any affiliate, disclose to a nonaffiliated third party any nonpublic personal information, unless such financial institution provides or has provided to the consumer a notice"
      - "A financial institution shall not disclose, other than to a consumer reporting agency, an account number or similar form of access number"
  - url: https://www.ecfr.gov/current/title-12/chapter-X/part-1016
    quotes:
      - "for which the Bureau of Consumer Financial Protection"
      - "This part does not apply to certain motor vehicle dealers described in 12 U.S.C. 5519 or to entities for which the Securities and Exchange Commission or the Commodity Futures Trading Commission has rulemaking authority"
      - "financial institution means any institution the business of which is engaging in financial activities as described in section 4(k)"
      - "Any information you collect through an internet \"cookie\" (an information collecting device from a Web server)"
      - "Information that does not identify a consumer, such as aggregate information or blind data that does not contain personal identifiers"
      - "An individual who applies to you for credit for personal, family, or household purposes is a consumer of a financial service, regardless of whether the credit is extended."
      - "You have given the consumer a reasonable opportunity, before you disclose the information to the nonaffiliated third party, to opt out of the disclosure"
      - "within 30 days after the date that the customer acknowledges receipt of the notices"
      - "prohibits the third party from disclosing or using the information other than to carry out the purposes for which you disclosed the information"
      - "may include marketing of your own products or services"
      - "require the consumer to acknowledge receipt of the notice as a necessary step to obtaining a particular financial product or service"
      - "post your current privacy notice continuously in a clear and conspicuous manner on the website"
      - "You are not required to deliver an annual privacy notice if you:"
      - "Have not changed your policies and practices with regard to disclosing nonpublic personal information"
      - "This part does not apply to information about companies or about individuals who obtain financial products or services for business, commercial, or agricultural purposes."
      - "Limits on sharing account number information for marketing purposes."
      - "Paragraph (a) of this section does not apply if you disclose an account number"
      - "as necessary to effect, administer, or enforce a transaction that a consumer requests or authorizes"
  - url: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314
    quotes:
      - "mortgage lenders, \"pay day\" lenders, finance companies, mortgage brokers, account servicers, check cashers"
      - "collection agencies, credit counselors and other financial advisors, tax preparation firms"
      - "A company acting as a finder in bringing together one or more buyers and sellers"
      - "A retailer that extends credit by issuing its own credit card directly to consumers is a financial institution"
      - "A retailer is not a financial institution merely because it accepts payment in the form of cash, checks, or credit cards that it did not issue."
  - url: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-313
    quotes:
      - "predominantly engaged in the sale and servicing of motor vehicles, the leasing and servicing of motor vehicles, or both"
  - url: https://www.law.cornell.edu/uscode/text/15/6805
    quotes:
      - "shall be enforced by the Bureau of Consumer Financial Protection, the Federal functional regulators, the State insurance authorities, and the Federal Trade Commission"
  - url: https://www.ftc.gov/node/81661
    quotes:
      - "it considers it an unfair or deceptive practice to use tracking technologies such as pixels, cookies, APIs, or SDKs to amass, analyze, infer, or transfer personal information in the ways outlined above without first obtaining consumers' express consent"
      - "The Federal Trade Commission is warning five tax preparation companies"
  - url: https://california.public.law/codes/civil_code_section_1798.145
    quotes:
      - "This title shall not apply to personal information collected, processed, sold, or disclosed subject to the federal Gramm-Leach-Bliley Act"
      - "This subdivision shall not apply to Section 1798.150."
  - url: https://www.law.cornell.edu/uscode/text/15/6821
    quotes:
      - "by making a false, fictitious, or fraudulent statement or representation to a customer of a financial institution"
---

The Gramm-Leach-Bliley Act (GLBA) governs what financial businesses do with their consumers' data. For a website the central rule is this: before passing a consumer's nonpublic personal information to an unrelated company, give them a privacy notice and a chance to opt out, unless an exception applies (15 U.S.C. § 6802).[^1] The security half of the law is a separate subject; see the [FTC Safeguards Rule](doc:concepts/compliance/ftc-safeguards-rule).

## Who counts as a financial institution

The term is much wider than banks. The FTC's list of examples takes in mortgage brokers, payday lenders, finance companies, collection agencies, tax preparers and retailers that issue their own credit card. A shop that merely accepts other companies' cards is not one.[^3] The FTC's security rule also counts "finders" that bring buyers and sellers together.[^3] The privacy rules use a narrower definition for businesses the FTC supervises, limited to financial activities proper.[^2]

The privacy rules cover people who get, or apply for, financial products for personal or household use. Business customers are outside them. Someone who applies for a loan is covered even if refused.[^2] What someone types into an online application is therefore protected whether or not they become a customer.

The rules are in Regulation P (12 CFR Part 1016), written by the Consumer Financial Protection Bureau.[^2] It leaves out firms under the securities and commodities regulators, which write their own versions, and certain car dealers,[^2] which follow the FTC's, 16 CFR Part 313.[^4]

## Why tags are in scope

Regulation P's list of examples of protected information includes "any information you collect through an internet 'cookie'" about a consumer. Data that does not identify a consumer, such as aggregates, is excluded.[^2] So an ad pixel on a loan application or an account page may be disclosing protected information to an unrelated company. There are three ways that can be lawful:[^2]

| Route | Needs | Fits |
|---|---|---|
| Processing exception (§ 1016.14) | The disclosure is necessary for a transaction the consumer asked for | Payment processor, loan servicing |
| Service provider exception (§ 1016.13) | An initial privacy notice, and a contract barring the vendor from any other use | Analytics or marketing done for you |
| Notice and opt-out (§ 1016.10) | A notice, an opt-out notice, and a reasonable time to use it before any disclosure | Everything else |

The second route can cover marketing of your own products, but only if the vendor may not reuse the data.[^2] Read an ad platform's standard terms against that condition before relying on it. The third route is hard to square with a pixel that fires on page load: the opt-out has to come before the disclosure, and the rule's online example allows 30 days for it.[^2]

Account numbers may not go to unrelated companies for telemarketing, direct mail or email marketing,[^1] with a few narrow exceptions (§ 1016.12).[^2]

The FTC Act applies alongside. In 2023 the FTC warned five tax preparation companies that using pixels and similar tools to transfer confidential customer data for unrelated purposes, without express consent, is an unfair or deceptive practice.[^6]

## Putting the privacy notice on the website

For customers who deal with you online, you can post the notice, but they must acknowledge receiving it as a necessary step in getting the product (§ 1016.9).[^2] A link in the footer is not delivery.

The annual notice is easier. It can sit permanently on the site if the customer uses the site for financial services and has agreed to receive notices there. No annual notice is needed if you share only under the exceptions and your sharing practices have not changed since the last one (§ 1016.5(e)).[^2] Adding an ad pixel can end that exemption.

## How it fits with state law and enforcement

California's privacy law exempts personal information that is subject to GLBA. It does not exempt the company, and the exemption does not reach the right to sue over data breaches.[^7] A bank's marketing data on ordinary site visitors may still fall under [the CCPA](doc:concepts/compliance/ccpa-cpra).

Enforcement is divided among the Consumer Financial Protection Bureau, the banking and securities regulators, state insurance authorities and the FTC (15 U.S.C. § 6805).[^5]

GLBA also makes it illegal to trick a financial institution or its customers into handing over customer information (15 U.S.C. § 6821),[^8] which covers many phishing schemes.
