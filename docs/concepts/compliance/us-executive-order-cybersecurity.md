---
title: "US cybersecurity executive orders"
group: "Security"
order: 13
terms: ["Executive Order 14028"]
summary: "What is left of Executive Order 14028 after the changes of 2025 and 2026, and what software and web vendors to the US government still have to do."
status: proven
checked: 2026-12-22
recheck: 2027-01-15
sources:
  - url: https://www.federalregister.gov/documents/2021/05/17/2021-10460/improving-the-nations-cybersecurity
    quotes:
      - "agencies shall adopt multi-factor authentication and encryption for data at rest and in transit"
      - "Executive Order 14028 of May 12, 2021"
      - "advance toward Zero Trust Architecture"
      - "FCEB Agencies shall deploy an Endpoint Detection and Response (EDR) initiative"
      - "providing a purchaser a Software Bill of Materials (SBOM) for each product directly or by publishing it on a public website"
      - "attesting to conformity with secure software development practices"
      - "as appropriate and consistent with applicable law, amend the FAR"
  - url: https://www.whitehouse.gov/wp-content/uploads/2026/01/M-26-05-Adopting-a-Risk-based-Approach-to-Software-and-Hardware-Security.pdf
    quotes:
      - "0MB Memoranda M-22-18 and M-23-16, a companion policy, are hereby rescinded"
      - "January 23, 2026"
      - "Agencies may choose to use the government-wide secure software development resources developed under M-22-18, such as the Secure Software Development Attestation Form."
      - "Agencies may also choose to adopt contractual terms that require a software producer to provide a current software bill of materials (SBOM) upon request."
      - "the producer must provide an SBOM of the runtime production environment upon request"
  - url: https://www.whitehouse.gov/releases/2025/06/sustaining-select-efforts-to-strengthen-the-nations-cybersecurity-and-amending-executive-order-13694-and-executive-order-14144/
    quotes:
      - "striking subsections 2(a)-(b) and redesignating subsections 2(c), 2(d), and 2(e)"
      - "Executive Order 14144 of January 16, 2025"
      - "Executive Order 14306"
      - "not later than January 2, 2030, Transport Layer Security protocol version 1.3 or a successor version"
  - url: https://www.federalregister.gov/documents/2025/01/17/2025-01470/strengthening-and-promoting-innovation-in-the-nations-cybersecurity
    quotes:
      - "contract language requiring software providers to submit to CISA"
      - "machine-readable secure software development attestations"
  - url: https://www.federalregister.gov/documents/2026/08/14/2026-16612/regulatory-agenda
    quotes:
      - "FAR CASE 2021-017, CYBER THREAT AND INCIDENT REPORTING AND INFORMATION SHARING"
      - "this rule will require certain contractors to report cyber incidents to the Federal Government"
      - "This FAR rule is closed because it was intended to implement Office of Management and Budget (OMB) direction that has since been rescinded."
      - "FAR CASE 2023-002, SUPPLY CHAIN SOFTWARE SECURITY"
      - "Final Rule 09/00/26"
      - "Withdrawn 03/06/26"
      - "Relevant Executive Orders: 14028"
  - url: https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks
    quotes:
      - "transition all HVAs and high impact systems to use PQC for key establishment by December 31, 2030"
      - "June 22, 2026"
      - "Within 180 days of the date of this order, the Federal Acquisition Regulatory Council"
      - "Within 270 days of the date of this order, the FAR Council"
      - "to require covered contractors to comply by December 31, 2030, with NIST's FIPS"
      - "ensure that covered contractors implement vulnerability disclosure policies"
  - url: https://whitehouse.gov/presidential-actions/2026/12/national-security-presidential-memorandum-nspm-19
    quotes:
      - "December 11, 2026"
      - "within 30 days of the date of this memorandum, identify and create a dynamically maintained inventory of internet-facing information technology"
      - "remove any internet exposure that is not operationally necessary"
      - "no later than 12 months from the date of this memorandum"
---

Executive Order 14028 of May 2021 told US federal agencies to modernize their security and to demand more of their software suppliers.[^1] We found no order that revokes it, and the government's rule agenda of August 2026 still cites it.[^5] But its best-known demand on suppliers has gone: since January 2026 there is no government-wide rule that software vendors must attest to secure development.[^2]

An executive order directs federal agencies. It reaches a private company only through a contract or a purchasing rule. If you do not sell to the government, directly or through another supplier, none of this binds you.

## What the 2021 order asked for

For agencies, it called for multi-factor authentication, encryption at rest and in transit, a move toward zero trust, and tools that detect attacks on their computers. For suppliers, it called for guidance on secure development that included a software bill of materials (SBOM), which lists the components in a product, and a statement of conformity. Purchasing rules were to follow.[^1]

## What has changed since

| Date | Change |
|---|---|
| January 2025 | Order 14144 planned machine-readable attestations that suppliers would send to CISA, the federal cybersecurity agency[^4] |
| June 2025 | Order 14306 struck that plan from Order 14144[^3] |
| January 2026 | Memo M-26-05 rescinded M-22-18 and M-23-16, the two memos behind the attestation form[^2] |
| March 2026 | The purchasing rule on software supply chain security was withdrawn[^5] |
| June 2026 | Order 14412 set deadlines for encryption that resists quantum computers[^6] |
| December 2026 | A presidential memorandum, NSPM-19, ordered civilian agencies to list and assess their internet-facing systems[^7] |

## What a software vendor should do now

**Read the contract, not the news.** Each agency now sets its own requirements. It may still use the old attestation form, and it may ask for an SBOM on request. For a cloud product, that means an SBOM of the running production environment.[^2] Keep the ability to produce one. The page on [vulnerable dependencies](doc:concepts/security/dependency-vulnerabilities) covers the habits behind it.

**Watch the incident reporting rule.** A rule that would make certain contractors report cyber incidents to the government (FAR Case 2021-017) was listed for final publication in September 2026.[^5] Our search of the Federal Register on December 22, 2026 did not find it.

**Plan for new encryption.** Order 14412 tells the purchasing council to propose a rule that covered contractors meet federal encryption standards, including the quantum-resistant ones, by December 31, 2030. It also asks for a rule on policies for receiving reports of security holes. The encryption proposal was due within 180 days of June 22, 2026, and the other within 270 days.[^6] We found neither in the Federal Register on December 22, 2026.

## What a contractor on an agency website should expect

- **TLS 1.3.** Agencies are to be required to support it as soon as practicable, and no later than January 2, 2030.[^3] Check that your host and content delivery network offer it now.
- **An inventory request.** NSPM-19, signed December 11, 2026, gives civilian agencies 30 days to list their internet-facing systems. They must then remove exposure that is not needed, and plan to remove or replace outdated systems within 12 months, subject to funding.[^7] Old microsites, staging servers and forgotten subdomains are the likely targets, so have your own list ready.

The standing duties, such as HTTPS and patch deadlines, come from [FISMA](doc:concepts/compliance/fisma) and the directives issued under it. Cloud products are covered by [FedRAMP](doc:concepts/compliance/fedramp).
