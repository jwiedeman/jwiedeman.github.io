---
title: "SOC 2"
group: "Security"
order: 2
terms: ["SOC 2"]
summary: "What a SOC 2 report covers, how type 1 differs from type 2, what to check in a vendor's report, and the new criteria proposed for 2027."
status: proven
checked: 2026-12-22
recheck: 2027-01-15
sources:
  - url: https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports
    quotes:
      - "SOC 2® is an examination performed by a licensed, independent CPA under the AICPA Attestation Standards"
      - "evaluates controls relevant to the security, availability, processing integrity, confidentiality or privacy of an organization’s systems"
      - "is seeking public comment on the exposure draft through Jan. 15, 2027"
      - "would be effective for engagements beginning on or after Dec. 31, 2027, with early adoption permitted"
      - "new points of focus address issues such as AI governance, model monitoring, prompt manipulation, data poisoning"
      - "consolidating duplicative concepts, removing criteria where appropriate, adding new criteria"
  - url: https://catalogimages.wiley.com/images/db/pdf/9781945498602.excerpt.pdf
    quotes:
      - "controls were suitably designed as of a point in time"
      - "whether controls operated effectively throughout the period of time"
      - "A type 2 examination also includes a detailed description of the service auditor's"
      - "the common criteria constitute the complete set of criteria for the security category"
      - "a service auditor may be engaged to report on one or more of the five trust services categories"
      - "the service auditor's report is required to be restricted"
      - "a SOC 3® report, which is a general use report, may be more appropriate"
      - "a SOC 3® report does not include a descrip"
      - "exclude the subservice organization's functions or services and related controls (carve-out method)"
      - "how those controls interact with"
      - "User entity responsibilities and how they may affect the user en"
  - url: https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022
    quotes:
      - "2017 Trust Services Criteria (With Revised Points of Focus – 2022)"
      - "for use in attestation or consulting engagements to evaluate and report on controls"
  - url: https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2
    quotes:
      - "These are self-attestations by Microsoft, not reports based on examinations by the auditor."
  - url: https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2
    quotes:
      - "The AICPA is looking into allegations published anonymously about the business practices of a compliance vendor"
      - "SOC services should be thoroughly evaluated by service organizations and CPA firms"
---

SOC 2 is an examination of a service company's controls, performed by a licensed, independent CPA under standards from the AICPA, the American accountants' institute.[^1] The result is a report with an auditor's opinion, not a certificate. "SOC 2 certified" is loose wording: ask for the report itself.

SOC 2 is not a law. You meet it as a buyer, when you check an analytics, hosting or support vendor, or as a seller, when a customer's security team asks for your report.

## Type 1 and type 2

| | Type 1 | Type 2 |
|---|---|---|
| Question | Were the controls suitably designed? | Were they suitably designed, and did they work? |
| Time covered | One point in time | A period |
| Auditor's tests and results | Not included | Described in detail |

The table follows the AICPA's audit guide, 2018 edition.[^2] A type 1 report is a reasonable first step for a young company. For a vendor that will hold your customers' data, ask for type 2.

## The five categories

A report can cover one or more of five categories: security, availability, processing integrity, confidentiality and privacy. Security is judged on the common criteria alone, and each of the others adds its own criteria to those.[^2]

So two SOC 2 reports can cover very different ground. A report on security alone says nothing direct about how a vendor handles personal data or keeps its uptime promises. Even a report that includes privacy is an opinion on controls, not a finding that the vendor complies with a law such as [GDPR](doc:concepts/compliance/gdpr).

## What to check in a vendor's report

1. **The system described.** Make sure it is the product you buy, not another one from the same company.
2. **Type, period and categories.** An old period leaves a gap. Vendors often fill it with a bridge letter, but such a letter can be the vendor's own word, not the auditor's. Microsoft says that of its own.[^4]
3. **The opinion and the test results.** Read the exceptions and the vendor's answers to them.
4. **What was carved out.** A vendor may leave its own suppliers' controls, such as those of its cloud host, out of the description.[^2] You may need that supplier's report as well.
5. **Your share.** The vendor's controls can depend on controls at the customer.[^2] If the report assumes that you remove former employees' accounts and nobody does, the opinion does not protect you.

Expect to sign a confidentiality agreement. The auditor's report must be restricted to parties with enough knowledge to understand it. For general publication there is SOC 3, a general-use report that leaves out the detailed system description and the test results.[^2]

Look up the audit firm too. The AICPA says it is looking into anonymous allegations about the business practices of a compliance vendor that offers SOC services, and that service companies and CPA firms should evaluate SOC services thoroughly.[^5]

## New criteria are proposed for 2027

Current reports use the 2017 Trust Services Criteria, with points of focus revised in 2022.[^3] In October 2026 the AICPA proposed a replacement that merges overlapping criteria, removes some, adds others, and covers AI risks such as prompt manipulation and data poisoning. Comments are open until January 15, 2027. If approved, the new criteria apply to engagements that begin on or after December 31, 2027, and may be used earlier.[^1]

Until then it is a draft. If you are preparing a first report, build to the current criteria and ask your auditor when the firm plans to switch.

## SOC 2 or ISO 27001

[ISO 27001](doc:concepts/compliance/iso-27001) certifies that a management system meets a standard. SOC 2 gives the reader an auditor's detailed account of specific controls. The same access reviews, change records and incident plans can serve both, so ask your customers which one they accept before paying for either.
