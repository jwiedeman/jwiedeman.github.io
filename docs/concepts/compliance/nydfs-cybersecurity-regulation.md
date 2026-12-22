---
title: "NYDFS 23 NYCRR 500"
group: "Security"
order: 9
terms: ["23 NYCRR 500", "23 NYCRR Part 500"]
summary: "Who New York's financial cybersecurity rule covers, the deadlines it sets, and when a public website needs multi-factor login now that every part is in force."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.dfs.ny.gov/system/files/documents/2023/12/rf23_nycrr_part_500_amend02_20231101.pdf
    quotes:
      - "this is not an official version of the Second Amendment to Part 500"
      - "any person operating under or required to operate under a license, registration, charter, certificate, permit, accreditation or similar authorization under the Banking Law, the Insurance Law or the Financial Services Law"
      - "fewer than 20 employees and independent contractors of the covered entity and its affiliates"
      - "less than $7,500,000 in gross annual revenue in each of the last three fiscal years"
      - "less than $15,000,000 in year-end total assets"
      - "shall be exempt from the requirements of sections 500.4, 500.5, 500.6, 500.8, 500.10, 500.14(a)(1), (a)(2), and (b), 500.15 and 500.16 of this Part"
      - "shall file electronically a Notice of Exemption in the form set forth on the department’s website within 30 days"
      - "at least $20,000,000 in gross annual revenue in each of the last two fiscal years"
      - "over 2,000 employees averaged over the last two fiscal years"
      - "over $1,000,000,000 in gross annual revenue in each of the last two fiscal years"
      - "Each class A company shall design and conduct independent audits of its cybersecurity program"
      - "an endpoint detection and response solution to monitor anomalous activity"
      - "Multi-factor authentication shall be utilized for any individual accessing any information systems of a covered entity"
      - "remote access to third-party applications, including but not limited to those that are cloud based, from which nonpublic information is accessible"
      - "to produce and maintain a complete, accurate and documented asset inventory"
      - "two years from the effective date of the second amendment to this Part to comply with the new requirements specified in sections 500.12 and 500.13(a)"
      - "The second amendment to this Part shall become effective November 1, 2023."
      - "in no event later than 72 hours after determining that a cybersecurity incident has occurred at the covered entity, its affiliates, or a third-party service provider"
      - "requires the covered entity to notify any government body, self-regulatory agency or any other supervisory body"
      - "has a reasonable likelihood of materially harming any material part of the normal operation(s) of the covered entity"
      - "results in the deployment of ransomware within a material part"
      - "affiliates shall include only those that share information systems, cybersecurity resources"
      - "in combination with any one or more of the following data elements"
      - "If the covered entity does not have a CISO"
      - "provides a remediation timeline or confirmation that remediation has been completed"
      - "within 24 hours of the extortion payment, notice of the payment"
      - "within 30 days of the extortion payment, a written description of the reasons payment was necessary"
      - "Annually each covered entity shall submit to the superintendent electronically by April 15"
      - "acknowledges that, for the prior calendar year, the covered entity did not materially comply with all the requirements of this Part"
      - "shall be signed by the covered entity’s highestranking executive and its CISO"
      - "at a minimum annually, and whenever a change in the business or technology causes a material change to the covered entity’s cyber risk"
      - "from both inside and outside the information systems’ boundaries by a qualified internal or external party at least annually"
      - "guidelines for due diligence and/or contractual protections relating to third-party service providers"
      - "written procedures, guidelines and standards designed to ensure the use of secure development practices for in-house developed applications"
      - "secure disposal on a periodic basis of any nonpublic information"
      - "The commission of a single act prohibited by this Part or the failure to act to satisfy an obligation required by this Part shall constitute a violation"
      - "the material failure to comply for any 24-hour period with any section of this Part"
      - "whether the covered entity provided false or misleading information"
  - url: https://www.dfs.ny.gov/cybersecurity/faqs
    quotes:
      - "Covered Entities generally will not have to implement MFA for most public websites (e.g., marketing, informational pages)."
      - "The Information System allows unauthenticated access to the Covered Entity’s other Information Systems"
      - "The Information System otherwise poses a material cybersecurity risk to the Covered Entity, its customers, other Information Systems, or Nonpublic Information."
      - "Covered Entities should document these determinations and related risk factors."
      - "Cloud-based email, document hosting, and related services are Information Systems that require the use of MFA."
      - "regardless of whether the Third-Party Service Provider notifies DFS as well"
      - "must file an Acknowledgment of Noncompliance"
      - "Individual insurance brokers and agents must submit an annual compliance notification unless they are fully exempt"
      - "regardless of whether such operations are located in NY or anywhere else in the world"
  - url: https://cdp.cooley.com/part-2-nydfs-sharpens-its-focus-on-multifactor-authentication/
    quotes:
      - "customer portals that provide access to NPI or other account information must have compliant MFA"
  - url: https://www.hunton.com/privacy-and-cybersecurity-law-blog/nydfs-announces-6-75-million-in-cybersecurity-settlements-with-rocket-mortgage-and-mr-cooper
    quotes:
      - "On November 19, 2026"
      - "for a total of $6.75 million"
      - "threat actors used this gap to access the network without MFA in three of the seven events"
      - "Rocket Mortgage reported six of the events on October 26, 2021, after examiners asked"
      - "went almost four years without completing a comprehensive cybersecurity risk assessment"
      - "threat actors impersonated Mr. Cooper employees on phone calls to the IT help desk"
  - url: https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20260805
    quotes:
      - "a licensed money transmitter, will pay a $250,000 penalty"
      - "Based on its limited revenue, Order Express is exempt from many of Part 500’s requirements."
      - "inadequate risk assessments"
---

New York's Department of Financial Services (DFS) sets security rules for the companies it licenses, in 23 NYCRR Part 500. The last pieces of the 2023 rewrite, wider multi-factor authentication (MFA) and a full asset inventory, became due on November 1, 2025.[^1] No transition period is left. The section numbers below are from the department's own unofficial copy of the amended rule.

## Who is covered

The rule covers any person or company that needs a license, registration, charter or similar approval under New York's Banking, Insurance or Financial Services Law.[^1] That includes individual insurance agents and brokers.[^2] The trigger is the license, not where the company is based.

You qualify for a limited exemption if you meet any one of these (§ 500.19(a)):[^1]

- fewer than 20 employees and contractors, affiliates included
- under $7.5 million in gross annual revenue in each of the last three years
- under $15 million in year-end assets, affiliates included

The revenue test counts your own sales everywhere, plus the New York sales of your affiliates.[^2] You must file a Notice of Exemption within 30 days. The exemption lifts requirements such as the security chief (CISO), penetration tests, encryption and incident plans. It does not lift MFA, risk assessments, vendor rules, incident reports or the yearly filing.[^1]

The largest firms, called Class A, have extra duties, including independent audits and endpoint monitoring. They have had at least $20 million in annual revenue in each of the last two years, and either more than 2,000 employees or more than $1 billion in revenue. The last two counts include affiliates that share systems or a security program with the firm.[^1]

## Does a public website need MFA?

The rule says MFA for "any individual accessing any information systems" (§ 500.12).[^1] The department reads that narrowly for public sites. Marketing and information pages generally do not need it. A public site does need it if it opens a way into other systems without a login, or otherwise poses a material risk to customers or to nonpublic information. Write down how you decided.[^2] The law firm Cooley takes this to mean that customer portals showing account information need MFA.[^3]

Do not forget the tools around the site. Cloud email and document hosting need MFA.[^2] Firms with the limited exemption need it for remote access, for cloud applications that expose nonpublic information, and for most privileged accounts.[^1] A CMS, form tool or CRM that holds applications or customer records fits that description.

Other parts of the rule that reach a web team, though the limited exemption lifts §§ 500.5 and 500.8:[^1]

- **Vendors (§ 500.11).** Written policies must cover due diligence and contract terms for providers that can reach nonpublic information.
- **Your own code (§ 500.8).** Written secure development procedures are required for in-house applications.
- **Testing (§ 500.5).** Penetration tests at least once a year, from inside and outside.
- **Old data (§ 500.13).** You must periodically dispose of nonpublic information about people that you no longer need, such as health details, or a name stored with a Social Security or account number. Form submissions kept in a CMS are easy to miss.

## Deadlines

| Event | Deadline |
|---|---|
| Cybersecurity incident at your company, an affiliate or a vendor | 72 hours after you determine it happened |
| Ransom or other extortion payment | 24 hours, then a written explanation within 30 days |
| Yearly compliance filing | April 15 |
| Risk assessment | Every year, and after any material change |

These come from §§ 500.9 and 500.17. Not every event is a reportable incident: it must be one you have to report to another regulator or government body, one likely to cause material harm to a material part of your operations, or ransomware in a material part of your systems (§ 500.1(g)).[^1] A vendor reporting its own breach does not relieve you of reporting it.[^2]

The yearly filing is signed by the top executive and the CISO, or by the senior officer responsible for security if there is no CISO. It either certifies material compliance or admits what was missing and gives a timeline for the fix, or confirms it is done.[^1] If you were not in material compliance, you must file the admission.[^2] A false certificate adds to the trouble, because misleading information counts when the penalty is set.[^1]

## What enforcement looks like

One prohibited act or missed duty is a violation, and so is any 24-hour period of material noncompliance (§ 500.20).[^1]

In November 2026 Rocket Mortgage agreed to pay $6.75 million in two cases, one inherited with Mr. Cooper. According to Hunton's summary of the orders, a gap in MFA after an Office 365 upgrade let intruders in, and six incidents were reported only after examiners asked. At Mr. Cooper, callers posing as employees got temporary passwords from the help desk, and the company had gone almost four years without a full risk assessment.[^4]

Small firms are fined too. In August 2026 the money transmitter Order Express paid $250,000, partly over inadequate risk assessments, even though it is exempt from much of the rule.[^5]

For breach notices to New York residents, see the [SHIELD Act](doc:concepts/compliance/shield-act-ny).
