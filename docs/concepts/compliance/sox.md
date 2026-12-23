---
title: "Sarbanes-Oxley (SOX)"
group: "Security"
order: 14
summary: "What the Sarbanes-Oxley Act requires of a public company's website and online store: insider filings posted on time, and control over systems that feed the accounts."
status: proven
checked: 2026-12-22
recheck: 2027-03-31
sources:
  - url: https://www.law.cornell.edu/uscode/text/15/7262
    quotes:
      - "state the responsibility of management for establishing and maintaining an adequate internal control structure and procedures for financial reporting"
      - "shall attest to, and report on, the assessment made by the management of the issuer"
      - "Subsection (b) shall not apply with respect to any audit report prepared for an issuer that is neither a \"large accelerated filer\" nor an \"accelerated filer\""
      - "other than an issuer that is an emerging growth company"
  - url: https://www.law.cornell.edu/cfr/text/17/240.16a-3
    quotes:
      - "Any issuer that maintains a corporate Web site shall post on that Web site by the end of the business day after filing any Form 3, 4 or 5 filed under section 16(a) of the Act"
      - "Each such form shall remain accessible on such issuer's Web site for at least a 12-month period."
  - url: https://www.law.cornell.edu/uscode/text/15/78p
    quotes:
      - "beneficial owner of more than 10 percent of any class of any equity security"
      - "every person who is a director or an officer of a foreign private issuer"
      - "on the date that is 90 days after December 18, 2025"
      - "(if the issuer maintains a corporate website) shall provide that statement on that corporate website, not later than the end of the business day following that filing"
  - url: https://www.law.cornell.edu/cfr/text/17/229.406
    quotes:
      - "Post the text of such code of ethics on its Internet website and disclose, in its annual report, its Internet address"
      - "the code of ethics must remain accessible on its Web site for as long as the registrant remains subject to the requirements of this Item"
      - "File with the Commission a copy of its code of ethics"
  - url: https://www.sec.gov/files/rules/interp/2007/33-8810.pdf
    quotes:
      - "management only needs to evaluate those IT general controls that are necessary for the proper and consistent operation of other controls designed to adequately address financial reporting risks"
      - "program development, program changes, computer operations, and access to programs and data"
      - "it is unnecessary to evaluate IT general controls that primarily pertain to efficiency or effectiveness of a company's operations"
  - url: https://www.law.cornell.edu/uscode/text/15/7241
    quotes:
      - "the principal executive officer or officers and the principal financial officer or officers, or persons performing similar functions, certify in each annual or quarterly report"
      - "all significant deficiencies in the design or operation of internal controls"
  - url: https://www.law.cornell.edu/uscode/text/18/1350
    quotes:
      - "shall be fined not more than $1,000,000 or imprisoned not more than 10 years, or both"
      - "shall be fined not more than $5,000,000, or imprisoned not more than 20 years, or both"
  - url: https://www.law.cornell.edu/uscode/text/18/1519
    quotes:
      - "with the intent to impede, obstruct, or influence the investigation or proper administration of any matter within the jurisdiction of any department or agency of the United States"
      - "imprisoned not more than 20 years, or both"
  - url: https://www.law.cornell.edu/uscode/text/15/78j-1
    quotes:
      - "the confidential, anonymous submission by employees of the issuer of concerns regarding questionable accounting or auditing matters"
  - url: https://www.sec.gov/files/33-11419-fact-sheet.pdf
    quotes:
      - "On May 19, 2026, the Securities and Exchange Commission proposed rule and form amendments"
      - "Raise the public float threshold for becoming a large accelerated filer from $700 million to $2 billion"
      - "Eliminate the categories of accelerated filer and smaller reporting company filer"
      - "Non-accelerated filers would not be required to obtain an auditor's attestation on a company's internal control over financial reporting."
      - "80.8 percent would be non-accelerated filers"
  - url: https://www.goodwinlaw.com/en/insights/publications/2026/10/alerts-practices-pcap-secs-filer-status-proposal-key-themes-emerging
    quotes:
      - "The issues raised in the comments will inform the SEC's consideration of the final rules."
---

The Sarbanes-Oxley Act of 2002 is about the accuracy of public companies' financial reports. It is not a website security law: the controls it asks for are controls over financial reporting.[^1] It reaches a company's website in two places: the investor pages, and any online store or billing system that feeds the accounts.

## What the investor pages must show

**Insider filings, by the next business day.** A company with a website must post each Form 3, 4 or 5, which report share ownership and trades by directors, officers and large holders. The deadline is the end of the business day after filing, and each form has to stay up for at least 12 months (17 CFR § 240.16a-3(k)).[^2] The duty is in the statute as well, at 15 U.S.C. § 78p(a)(4). A 2025 amendment brought in directors and officers of foreign private issuers, whose first filings fell due 90 days after December 18, 2025.[^3] Many sites meet it with a feed from an investor relations vendor, so a redesign that breaks the feed breaks the rule.

**The code of ethics, if you chose that route.** A company can file its code of ethics with the SEC, post it online, or offer free copies on request. If it chose the website and gave the address in its annual report, the code must stay available there for as long as the company relies on that option (Regulation S-K, Item 406).[^4] Redirect the old address before a redesign; do not let it return a 404.

## When the online store is in scope

Management must assess the company's internal control over financial reporting every year (§ 404(a)).[^1] The SEC's guidance narrows the IT part of that. Only the IT controls that other financial reporting controls depend on need to be evaluated, and those that serve only operating efficiency do not.[^5]

A marketing site with no transactions is therefore usually out. A store, subscription system or usage meter whose figures flow into revenue may be in. The areas the SEC names are program development, program changes, computer operations, and access to programs and data.[^5] For a web team these turn into familiar requests from the auditors:

- who can deploy code, and proof that someone else approved it
- who has administrator access to the store, and when that was last reviewed
- how prices, taxes, discounts and refunds reach the ledger, and who reconciles them

Web analytics figures do not belong in that chain. They miss orders for reasons that have nothing to do with fraud, so reconcile revenue against the order system and the payment processor.

## Who signs, and what it can cost

The chief executive and chief financial officer certify every quarterly and annual report and must tell the auditors and the audit committee about significant deficiencies in controls (§ 302).[^6] Knowingly certifying a false report carries up to $1 million and 10 years in prison, and doing so willfully up to $5 million and 20 years (§ 906).[^7]

One provision applies to everyone. Destroying or altering any record in order to obstruct a federal matter is punishable by up to 20 years (18 U.S.C. § 1519).[^8] Once an investigation is in sight, suspend automatic deletion of the related server logs, mailboxes and site backups.

Audit committees must also provide a way for employees to raise accounting concerns confidentially and anonymously (§ 301).[^9] If that is a web form, see [reporting pages and whistleblower protection](doc:concepts/compliance/us-whistleblower-protection).

## The outside audit of controls may shrink

Larger companies also need their auditor to attest to management's assessment (§ 404(b)). Smaller filers and emerging growth companies are exempt.[^1] On May 19, 2026 the SEC proposed to exempt every company that is not a "large accelerated filer", and to raise the threshold for that class from $700 million to $2 billion in public float. That would leave about 81% of public companies without the attestation duty.[^10] In October 2026 the proposal was still under consideration.[^11] Management's own assessment under § 404(a) would remain, because it comes from the statute.
