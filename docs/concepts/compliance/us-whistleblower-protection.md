---
title: "Whistleblower protection (US)"
group: "Security"
order: 16
summary: "Which US laws protect people who report wrongdoing, how long they have to act, and what that means for reporting pages, contracts and NDAs."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.whistleblowers.gov/statutes
    quotes:
      - "Each law requires that complaints be filed within a certain number of days after the alleged retaliation."
      - "The statutes enforced by OSHA are listed below."
  - url: https://www.law.cornell.edu/uscode/text/18/1514A
    quotes:
      - "or any officer, employee, contractor, subcontractor, or agent of such company"
      - "a person with supervisory authority over the employee"
      - "not later than 180 days after the date on which the violation occurs, or after the date on which the employee became aware of the violation"
      - "reinstatement with the same seniority status that the employee would have had"
      - "No predispute arbitration agreement shall be valid or enforceable, if the agreement requires arbitration of a dispute arising under this section."
  - url: https://www.law.cornell.edu/uscode/text/15/78u-6
    quotes:
      - "more than 6 years after the date on which the violation of subparagraph (A) occurred"
      - "more than 3 years after the date when facts material to the right of action are known"
      - "may not in any circumstance be brought more than 10 years after the date on which the violation occurs"
      - "2 times the amount of back pay otherwise owed to the individual, with interest"
      - "not less than 10 percent, in total, of what has been collected of the monetary sanctions"
      - "not more than 30 percent, in total, of what has been collected of the monetary sanctions"
      - "monetary sanctions exceeding $1,000,000"
  - url: https://www.law.cornell.edu/supremecourt/text/16-1276
    quotes:
      - "Decided February 21, 2018"
      - "Dodd-Frank's anti-retaliation provision does not extend to an individual, like Somers, who has not reported a violation of the securities laws to the SEC."
  - url: https://www.law.cornell.edu/uscode/text/31/3730
    quotes:
      - "Any employee, contractor, or agent shall be entitled to all relief necessary to make that employee, contractor, or agent whole"
      - "2 times the amount of back pay, interest on the back pay"
      - "may not be brought more than 3 years after the date when the retaliation occurred"
      - "at least 15 percent but not more than 25 percent of the proceeds of the action"
      - "in no case more than 10 percent of the proceeds"
      - "not less than 25 percent and not more than 30 percent of the proceeds"
  - url: https://www.dwt.com/insights/2026/09/fca-qui-tam-appointments-clause-11th-cir
    quotes:
      - "On September 1, 2026, the Eleventh Circuit upheld the constitutionality of the False Claims Act's qui tam provisions"
      - "The Court did not rule on additional constitutional arguments that defendants raised at the district court"
  - url: https://www.law.cornell.edu/uscode/text/29/660
    quotes:
      - "may, within thirty days after such violation occurs, file a complaint with the Secretary alleging such discrimination"
  - url: https://www.law.cornell.edu/uscode/text/15/78j-1
    quotes:
      - "the confidential, anonymous submission by employees of the issuer of concerns regarding questionable accounting or auditing matters"
      - "the receipt, retention, and treatment of complaints received by the issuer"
  - url: https://www.law.cornell.edu/cfr/text/17/240.21F-17
    quotes:
      - "No person may take any action to impede an individual from communicating directly with the Commission staff about a possible securities law violation, including enforcing, or threatening to enforce, a confidentiality agreement"
  - url: https://www.sec.gov/newsroom/press-releases/2024-118
    quotes:
      - "announced settled charges against seven public companies for using employment, separation, and other agreements"
      - "the companies agreed to pay more than $3 million combined in civil penalties"
  - url: https://www.law.cornell.edu/uscode/text/18/1833
    quotes:
      - "An employer shall provide notice of the immunity set forth in this subsection in any contract or agreement with an employee that governs the use of a trade secret or other confidential information."
      - "if the employer provides a cross-reference to a policy document provided to the employee"
      - "contracts and agreements that are entered into or updated after the date of enactment of this subsection"
      - "which was approved May 11, 2016"
      - "the term \"employee\" includes any individual performing work as a contractor or consultant for an employer"
      - "the employer may not be awarded exemplary damages or attorney fees"
      - "solely for the purpose of reporting or investigating a suspected violation of law"
---

The United States has no single whistleblower law. Protection depends on what is reported and to whom, and each statute has its own deadline. The Occupational Safety and Health Administration (OSHA) alone handles retaliation complaints under more than 20 of them.[^1]

## The main federal laws

| Law | Protects | Time to act |
|---|---|---|
| Sarbanes-Oxley, 18 U.S.C. § 1514A | Employees who report securities or shareholder fraud at public companies, including to their own supervisor | 180 days from the violation or from learning of it, by complaint to the Labor Department[^2] |
| Dodd-Frank, 15 U.S.C. § 78u-6(h) | People who reported a securities violation to the SEC | 6 years from the retaliation, or 3 years from when the key facts were or should have been known; never more than 10 years[^3] |
| False Claims Act, 31 U.S.C. § 3730(h) | Employees, contractors and agents who act against fraud on the government | 3 years[^5] |
| Occupational Safety and Health Act, 29 U.S.C. § 660(c) | Employees who raise workplace safety complaints | 30 days[^7] |

The difference between the first two rows catches people out. Dodd-Frank pays double back pay,[^3] but the Supreme Court held in 2018 that it does not protect someone who has only reported inside the company.[^4] Sarbanes-Oxley does protect internal reports.[^2]

Two of these laws also pay for information. The SEC awards 10% to 30% of what it collects in cases with sanctions over $1 million.[^3] Under the False Claims Act, a person who sues for the government normally receives 15% to 25% of the proceeds if the government takes over the case, and 25% to 30% if it does not. The share is capped at 10% in a case the government joins that rests mainly on already public information.[^5] A challenge to whether such private suits are constitutional failed in the Eleventh Circuit on September 1, 2026, though other arguments were left undecided.[^6]

## If reports come in through your website

The audit committee of a listed company must have procedures for receiving complaints about accounting, and employees must be able to submit them confidentially and anonymously (15 U.S.C. § 78j-1(m)(4)).[^8] The law does not say how. If you use a web form, ordinary website practice works against it. Our advice:

- Load no analytics, advertising, session replay or chat scripts on the reporting pages. Together, an IP address, a time and a page address can be enough to work out who wrote in. The [tags your site loads](doc:concepts/consent-and-privacy/third-party-scripts) should be checked with the browser's network panel, not from memory.
- Put the form on a separate host or with an outside provider, so that company administrators cannot read submissions or logs.
- Do not require a company login, an email address or a phone number.
- Strip metadata from uploaded files, or warn people that documents and photos can carry their name.
- Say on the page exactly what is recorded. Do not promise anonymity if the server keeps IP addresses.

## Contracts and NDAs

A company can break these rules with a document alone, before anyone has reported anything.

**Do not block reports to the SEC.** No one may impede a person from contacting SEC staff, including by enforcing or threatening to enforce a confidentiality agreement (Rule 21F-17).[^9] In September 2024 seven public companies paid more than $3 million between them over the wording of employment, separation and similar agreements.[^10]

**Include the trade secret notice.** People are immune under trade secret law when they disclose a secret in confidence to the government or a lawyer solely to report a suspected violation. Employers must say so in any contract with an employee that governs confidential information and was signed or updated after May 11, 2016, or point there to a policy document that explains how to report. The word "employee" here includes individual contractors and consultants. An employer that leaves it out cannot recover extra damages or attorneys' fees from that person in a trade secret case (18 U.S.C. § 1833(b)).[^11] A web agency's freelance agreement with a confidentiality clause needs the notice as much as an employment contract does.

**Do not force arbitration** of Sarbanes-Oxley retaliation claims. Agreements made in advance to do so are unenforceable.[^2]

For reporting channels in the European Union, see [EU whistleblower protection](doc:concepts/compliance/eu-whistleblower-protection).
