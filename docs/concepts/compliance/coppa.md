---
title: "COPPA (children)"
group: "Privacy: United States"
order: 13
terms: ["COPPA"]
summary: "When a site counts as directed to children, which tags may run without a parent's consent, and what the rule has required since April 22, 2026."
status: proven
checked: 2026-12-22
recheck: 2027-02-15
sources:
  - url: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312
    quotes:
      - "Child means an individual under the age of 13."
      - "subject matter, visual content, use of animated characters or child-oriented activities and incentives, music or other audio content"
      - "any operator that has actual knowledge that it is collecting or maintaining personal information from a child"
      - "does not collect personal information from any visitor, other than for the limited purposes set forth in § 312.5(c), prior to collecting age information"
      - "must be done in a neutral manner that does not default to a set age or encourage visitors to falsify age information"
      - "a customer number held in a cookie, an Internet Protocol (IP) address"
      - "The operator benefits by allowing another person to collect personal information directly from users of such website or online service."
      - "Serve contextual advertising on the website or online service or cap the frequency of advertising"
      - "who provides support for the internal operations of the website or online service and who does not use or disclose information protected under this part for any other purpose"
      - "cannot be used or disclosed to contact a specific individual, including through behavioral advertising, to amass a profile on a specific individual, or for any other purpose"
      - "Where an operator collects a persistent identifier and no other personal information and such identifier is used for the sole purpose of providing support for the internal operations"
      - "An operator required to give the parent this option must obtain separate verifiable parental consent to such disclosure."
      - "the specific internal operations for which the operator has collected a persistent identifier"
      - "including the identities and specific categories of any third parties to which the operator discloses personal information"
      - "Personal information collected online from a child may not be retained indefinitely."
      - "The operator must provide its written data retention policy addressing personal information collected from children in the notice on the website"
      - "must establish, implement, and maintain a written information security program"
      - "must obtain written assurances that such entities will employ reasonable measures"
      - "on the home or landing page or screen of its website or online service, and, at each area of the website or online service where personal information is collected from children"
      - "This definition does not include any nonprofit entity that would otherwise be exempt from coverage under Section 5 of the Federal Trade Commission Act"
  - url: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
    quotes:
      - "to perform analytics encompassed by the Rule's \"support for internal operations\" definition, and the information is not used for any other purposes"
      - "The Rule does not require operators to ask the age of visitors."
      - "directed to children must treat all visitors as children"
      - "you may not block children from participating in a website or online service that is directed to children as defined by the Rule"
      - "they later learn of a child's age or grade from a concerned parent"
      - "A court can hold operators who violate the Rule liable for civil penalties of up to $53,088 per violation."
  - url: https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm
    quotes:
      - "regulated entities have until April 22, 2026 to comply"
  - url: https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-warns-four-companies-about-compliance-childrens-privacy-law
    quotes:
      - "The Federal Trade Commission sent letters to four operators of apps and websites that may be child directed"
      - "failing to comply with the requirements related to the support for internal operations exception and failing to include a written data retention policy in their online notices"
  - url: https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-announces-record-childrens-privacy-settlement-over-googles-gemini-ai-chatbot
    quotes:
      - "On December 16, 2026, the Federal Trade Commission announced a proposed settlement with Google"
      - "The proposed order would require Google to pay a $1 billion civil penalty, the largest ever for a COPPA Rule violation"
  - url: https://www.everycrsreport.com/reports/LSB11465.html
    quotes:
      - "On June 29, 2026, the U.S. House of Representatives passed the Kids Internet and Digital Safety (KIDS) Act (H.R. 7757)."
      - "August 3, 2026"
      - "the Senate has passed a version of COPPA 2.0"
---

COPPA requires a parent's verifiable consent before a commercial website collects personal information from a child under 13.[^1] A cookie ID or an IP address counts as personal information,[^1] so on a children's site the question starts with the tags, before any form is filled in. The working rules are the FTC's COPPA Rule, 16 CFR Part 312.

## Which sites are covered

- **Sites directed to children.** The FTC looks at the whole picture: subject, visuals, animated characters, music, activities, and evidence of who actually visits (§ 312.2).[^1] Such a site generally has to treat every visitor as a child.[^2]
- **General sites with actual knowledge.** A site for everyone is covered once it knows that a particular visitor is under 13, for example because a parent writes in.[^2] It has no duty to ask ages.[^2]
- **Mixed-audience sites.** A site that appeals to children, but not mainly to them, may ask for age and apply COPPA only to those under 13. It must ask neutrally, with no preset age, and before collecting personal information.[^1] In practice that means before the tags load.

A site directed to children cannot escape by blocking under-13s.[^2] Nonprofits that are exempt from the FTC Act are not covered.[^1]

You are responsible for third parties' tags too. The rule treats information as collected on your behalf when you benefit from letting someone else collect it directly from your visitors.[^1]

## Which tags can run without consent

There is one exception that matters for tags. A persistent identifier, collected with no other personal information, needs no parental consent if its only use is "support for the internal operations" of the site (§ 312.5(c)(7)).[^1]

| Use | Without a parent's consent |
|---|---|
| Analytics on how the site works | Yes, if the data is used for nothing else[^2] |
| Contextual ads and frequency capping | Yes[^1] |
| Retargeting, behavioral ads, building profiles | No[^1] |

The vendor's own use counts. An analytics tool that feeds the data into its advertising products falls outside the exception,[^1] so check its contract and settings, not only what you do with the reports.

## What changed on April 22, 2026

The FTC amended the rule in 2025, and most of the changes had to be in place by April 22, 2026.[^3] For a website:[^1]

- **Separate consent for third parties.** A parent must be able to agree to your collecting the data without agreeing to its disclosure to others, unless the disclosure is integral to the service. Disclosure needs its own consent (§ 312.5(a)(2)).
- **A fuller online notice.** It must name the third parties that receive data and their categories. If you rely on the internal operations exception, it must say which operations, and how you prevent other uses (§ 312.4(d)).
- **A published retention policy.** Children's data may not be kept indefinitely, and the written policy has to appear in the online notice (§ 312.10).
- **A written security program**, plus written assurances from vendors that receive the data (§ 312.8).

Link the notice from the home page and from every place where children's information is collected.[^1]

The FTC is checking these points. In December 2026 it warned four operators of apps and websites that their notices might lack the internal operations details and the retention policy.[^4] Both can be read from outside, without an investigation.

## Penalties and pending changes

Courts can impose up to $53,088 per violation.[^2] On December 16, 2026 the FTC announced a proposed $1 billion settlement with Google over turning on its Gemini chatbot by default for children, the largest COPPA penalty so far.[^5]

Congress may widen the law. As the Congressional Research Service described it in August 2026, the Senate had passed a version of "COPPA 2.0" and the House had passed a different one inside the KIDS Act (H.R. 7757).[^6] The two had not been reconciled at that point.

If the site is used through a school, [FERPA](doc:concepts/compliance/ferpa) may apply as well.
