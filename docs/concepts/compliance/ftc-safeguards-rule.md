---
title: "FTC Safeguards Rule"
group: "Security"
order: 8
summary: "The security program that lenders, tax preparers, car dealers and other non-bank financial businesses must run, and what it means for their website and vendors."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314
    quotes:
      - "mortgage lenders, \"pay day\" lenders, finance companies, mortgage brokers, account servicers, check cashers"
      - "An automobile dealership that, as a usual part of its business, leases automobiles on a nonoperating basis for longer than 90 days is a financial institution"
      - "those that are not otherwise subject to the enforcement authority of another regulator"
      - "A company acting as a finder in bringing together one or more buyers and sellers"
      - "Designate a qualified individual responsible for overseeing and implementing your information security program"
      - "The risk assessment shall be written"
      - "Protect by encryption all customer information held or transmitted by you both in transit over external networks and at rest."
      - "using effective alternative compensating controls reviewed and approved by your Qualified Individual"
      - "Customer information means any record containing nonpublic personal information about a customer of a financial institution"
      - "Customer relationship means a continuing relationship between a consumer and you"
      - "engaging in an activity that is financial in nature or incidental to such financial activities"
      - "Implement multi-factor authentication for any individual accessing any information system, unless your Qualified Individual has approved in writing"
      - "the use of reasonably equivalent or more secure access controls"
      - "receives, maintains, processes, or otherwise is permitted access to customer information through its provision of services"
      - "Unauthorized acquisition will be presumed to include unauthorized access to unencrypted customer information unless you have reliable evidence"
      - "collection agencies, credit counselors and other financial advisors, tax preparation firms"
      - "no later than two years after the last date the information is used"
      - "Annual penetration testing of your information systems"
      - "at least every six months; and whenever there are material changes to your operations or business arrangements"
      - "Requiring your service providers by contract to implement and maintain such safeguards"
      - "Periodically assessing your service providers based on the risk they present"
      - "Adopt procedures for change management"
      - "Establish a written incident response plan"
      - "report in writing, regularly and at least annually, to your board of directors"
      - "if the notification event involves the information of at least 500 consumers, you must notify the Federal Trade Commission as soon as possible, and no later than 30 days after discovery"
      - "Notification event means acquisition of unencrypted customer information without the authorization of the individual to which the information pertains."
      - "Any information you collect through an internet \"cookie\""
      - "Section 314.4(j) is effective as of May 13, 2024."
      - "procedures for evaluating, assessing, or testing the security of externally developed applications"
      - "Absent effective continuous monitoring"
  - url: https://www.law.cornell.edu/cfr/text/16/314.6
    quotes:
      - "Section 314.4(b)(1), (d)(2), (h), and (i) do not apply to financial institutions that maintain customer information concerning fewer than five thousand consumers."
  - url: https://www.federalregister.gov/documents/2021/12/09/2021-25736/standards-for-safeguarding-customer-information
    quotes:
      - "multi-factor authentication is justified both when external users, such as customers, and internal users, such as employees, access an information system"
  - url: https://www.govinfo.gov/content/pkg/FR-2023-11-13/html/2023-24412.htm
    quotes:
      - "the Commission intends to enter notification event reports into a publicly available database"
  - url: https://public-inspection.federalregister.gov/2026-25842.pdf
    quotes:
      - "The Commission amended the Safeguards Rule in 2021 and again in 2023."
      - "a financial institution does not need to engage in an extensive forensic investigation of a potential data breach in order to comply"
  - url: https://www.ftc.gov/business-guidance/blog/2024/05/safeguards-rule-notification-requirement-now-effect
    quotes:
      - "isn't a substitute for obligations under other state and federal laws"
  - url: https://www.ecfr.gov/current/title-12/chapter-X/part-1016
    quotes:
      - "financial institution means any institution the business of which is engaging in financial activities as described in section 4(k)"
---

The Safeguards Rule (16 CFR Part 314) tells financial businesses under the FTC how to secure customer information. It is unusually specific for a US security law: it names encryption, multi-factor authentication, testing intervals and a reporting deadline. The FTC changed it substantially in 2021 and added breach reporting in 2023.[^5]

## Who has to follow it

It covers financial institutions that no other regulator supervises under the Gramm-Leach-Bliley Act. Examples are mortgage lenders and brokers, payday lenders, finance companies, collection agencies, tax preparers, car dealers that lease, and "finders" that bring buyers and sellers together.[^1] A lead generation site for loans should check the finder definition before assuming it is exempt. Finders are covered because this rule includes activities "incidental" to finance.[^1] The definition behind [GLBA privacy notices](doc:concepts/compliance/glba) is narrower for the same businesses, so a company can owe the security program without owing the notices.[^7]

The duties attach to information about customers, meaning consumers with a continuing relationship.[^1] A form cannot tell who will become one, so protect every entry the same way.

Businesses holding information on fewer than 5,000 consumers are excused from four parts: the written risk assessment, the scheduled testing, the incident response plan and the annual board report (§ 314.6).[^2] The rest still applies.

## What the program must contain

These are the elements in § 314.4 that a website team will meet:[^1]

| Requirement | On the website |
|---|---|
| One qualified person in charge; may be an outside provider | Someone who can approve or refuse a new plugin or tag |
| Encryption in transit and at rest, or other controls the qualified person has approved where that is infeasible | HTTPS everywhere, and stored form entries encrypted, including in the CMS and in backups |
| Multi-factor authentication for anyone accessing any information system | CMS, hosting, form tool and CRM logins |
| Annual penetration test, and vulnerability assessments at least every six months, unless monitoring is continuous | Include the site and its application forms; repeat the assessment after a material change |
| Security checks on software you build or buy | Plugins, form builders and chat widgets that touch customer data |
| Change management procedures | A record of deployments and tag manager changes |
| Disposal within two years of last use, with exceptions | Old applications sitting in the form plugin's database |

Multi-factor authentication is not only for staff. When it adopted the rule, the FTC said it is justified for external users such as customers too.[^3] The only way out is written approval, by the qualified person, of access controls that are reasonably equivalent or more secure.[^1]

## Vendors and tags

You must choose service providers that can protect the data, require safeguards by contract, and reassess them periodically (§ 314.4(f)).[^1] A form host, a CRM and a session replay tool all qualify if they can reach customer information.

Information about a consumer collected through a cookie is on the rule's own list of examples of financial information.[^1] Tags on application and account pages therefore belong in the risk assessment.

## Reporting a breach

If unencrypted information about 500 or more consumers is acquired without their authorization, tell the FTC as soon as possible, and within 30 days of discovering it, through the form on its website. This has applied since May 13, 2024.[^1] The FTC said it intends to put the reports in a public database.[^4]

Two points are easy to miss:

- Unauthorized access is presumed to be acquisition unless you have reliable evidence that it was not.[^1] In a December 2026 notice the FTC added that a full forensic investigation is not needed before reporting.[^5]
- The definition turns on the consumer's authorization, not on a hacker. By its wording it could cover a form or tag that sends customer data to the wrong company. That is our reading, not an FTC statement.

Meeting this rule does not replace duties under other state and federal laws.[^6] Businesses that New York's financial regulator licenses should also read the [NYDFS regulation](doc:concepts/compliance/nydfs-cybersecurity-regulation).
