---
title: "IAPP and privacy frameworks"
group: "Privacy: rest of the world"
order: 9
summary: "The IAPP certifies people, not companies. What its credentials show, what they cost to keep, and which frameworks an organization can use instead."
status: proven
checked: 2026-12-22
sources:
  - url: https://iapp.org/about
    quotes:
      - "The IAPP is a policy neutral, not-for-profit association founded in 2000"
      - "helping practitioners develop and advance their careers"
      - "earn certifications that validate their knowledge and skills"
  - url: https://iapp.org/certify
    quotes:
      - "AIGP is for professionals in all industries who need to understand and execute responsible AI governance."
      - "The IAPP offers six distinct CIPP designation concentrations"
      - "for the specific regions of Asia, Australia, Canada, China, Europe and the U.S."
      - "Demonstrate leadership and expertise in privacy program administration and management."
      - "CIPT is for professionals responsible for information technology, information security, software engineering and privacy by design."
      - "CIPM, CIPP/E, CIPP/US and CIPT credentials are accredited by the ANSI National Accreditation Board"
  - url: https://iapp.org/certify/cpe-policy
    quotes:
      - "submit evidence of 20 hours of continuing professional education for each certification they hold"
      - "pay the CMF of USD250 (this fee is included in membership benefits)"
      - "are able to apply CPE credits to all of their IAPP credentials"
      - "over the two-year term of their certification"
      - "If a certification term reaches its end date with a status of suspended, the certification will then be revoked."
      - "Effective date: 07 April 2026"
  - url: https://csrc.nist.gov/news/2026/nist-privacy-framework-1-1
    quotes:
      - "a voluntary tool designed to help organizations navigate the privacy risks"
      - "December 08, 2026"
      - "increased alignment between the PF and CSF"
  - url: https://www.dnv.com/assurance/Management-Systems/new-iso/transition/revision-of-iso-iec-27701/
    quotes:
      - "published a revised, standalone version of the privacy information management system standard ISO/IEC 27701 on 14 October 2025"
      - "rather than being an extension of ISO/IEC 27001"
  - url: https://www.ukas.com/wp-content/uploads/2026/03/2026.03.18-Technical-Bulletin-Transition-Arrangements-for-Privacy-Information-Management-Systems.pdf
    quotes:
      - "UKAS to have transitioned all accredited CABs CABs to have transitioned all certified clients"
      - "31 October 2027 31 October 2028"
  - url: https://www.sac-accreditation.gov.sg/media/sac-announces-transition-to-new-privacy-information-management-system-standard/
    quotes:
      - "transition all their clients to ISO/IEC 27701:2025 by 31 October 2028"
---

There is no "IAPP framework" that a company can comply with, as far as we could find. The IAPP, founded in 2000 as an association for privacy professionals, is a not-for-profit body that takes no position on policy. It trains and certifies people.[^1] It is not a regulator, and holding its certificate does not make an employer compliant with any law.

If a contract or questionnaire asks for "IAPP compliance", ask what is meant. It is usually one of two things: a certified person on the team, or a recognized framework for the privacy program.

## What the certificates show

| Credential | Subject |
|---|---|
| CIPP | Privacy law, in six versions: Asia, Australia, Canada, China, Europe and the US |
| CIPM | Running a privacy program |
| CIPT | Privacy in technology and software |
| AIGP | Governance of AI |

The subjects are the IAPP's own descriptions.[^2] The region matters. Someone with the US version of the CIPP has not been examined on [GDPR](doc:concepts/compliance/gdpr) by that test, so match the version to the law you face. For a web or analytics team, the CIPT is closest to the daily work, and the CIPP/E or CIPP/US to questions about consent and sale of data.

The IAPP lists four credentials as accredited by the American accreditation board ANAB: CIPM, CIPP/E, CIPP/US and CIPT.[^2] The others are not on that list.

## What it takes to keep one

A certificate runs for two years. To renew, the holder submits 20 hours of continuing education for each credential and pays a $250 maintenance fee, which IAPP membership includes. The same hours can count toward more than one credential. A certification still suspended when its term ends is revoked, and the holder must pass the exam again. These terms are from the policy of April 7, 2026.[^3]

Ask for the current status when you hire on the strength of a certificate.

## Frameworks an organization can use

- **NIST Privacy Framework.** A voluntary tool for managing privacy risk. Version 1.1 was finalized on December 8, 2026, and lines up with the [NIST Cybersecurity Framework](doc:concepts/compliance/nist-cybersecurity-framework).[^4] It suits a team that wants structure without an audit.
- **ISO/IEC 27701.** A standard for privacy management that a company can be certified against. The edition of October 14, 2025 stands alone, where the old one extended [ISO 27001](doc:concepts/compliance/iso-27001).[^5] The accreditation bodies of the UK and Singapore give certification bodies until October 31, 2028 to move their certified clients to it.[^6][^7] Until then you may see certificates to either edition, so check which one a vendor holds.
- **OECD principles.** The [OECD privacy guidelines](doc:concepts/compliance/oecd-privacy-guidelines) are principles to design by rather than something to be audited against.

None of these replaces the law. A framework helps you find what data you collect and who is responsible for it. Whether you may collect it depends on the law where your visitors are, and the [comparison of US state laws](doc:concepts/compliance/state-privacy-law-comparison) is a starting point for American sites.
