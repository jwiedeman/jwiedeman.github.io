---
title: "Section 508"
group: "Accessibility"
order: 3
terms: ["Section 508"]
summary: "Which technology the US federal accessibility law covers, why it still asks for WCAG 2.0 AA, and what a vendor has to show an agency."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.law.cornell.edu/uscode/text/29/794d
    quotes:
      - "When developing, procuring, maintaining, or using electronic and information technology, each Federal department or agency, including the United States Postal Service"
      - "This section shall not apply to national security systems"
      - "any individual with a disability may file a complaint alleging that a Federal department or agency fails to comply"
      - "shall be filed with the Federal department or agency alleged to be in noncompliance"
      - "The remedies, procedures, and rights set forth in sections 794a(a)(2) and 794a(b) of this title"
  - url: https://www.access-board.gov/ict/
    quotes:
      - "Electronic content shall conform to Level A and Level AA Success Criteria and Conformance Requirements in WCAG 2.0"
      - "Electronic content that is public facing shall conform to the accessibility requirements specified in E205.4."
      - "Electronic content that is not public facing shall conform to the accessibility requirements specified in E205.4 when such content constitutes official business"
      - "Intranet content designed as a Web page."
      - "Non-Web documents shall not be required to conform to the following four WCAG 2.0 Success Criteria: 2.4.1 Bypass Blocks, 2.4.5 Multiple Ways, 3.2.3 Consistent Navigation, and 3.2.4 Consistent Identification."
      - "User interface components, as well as the content of platforms and applications, shall conform to Level A and Level AA Success Criteria"
      - "such components shall conform to E207 and the requirements in Chapter 5"
      - "the agency shall provide individuals with disabilities access to and use of information and data by an alternative means that meets identified needs"
      - "ICT acquired by a contractor incidental to a contract shall not be required to conform to the Revised 508 Standards."
      - "that has not been altered on or after January 18, 2018, shall not be required to be modified"
      - "The responsible agency official shall document in writing the basis for determining"
      - "the agency shall procure the ICT that best meets the Revised 508 Standards consistent with the agency's business needs"
  - url: https://www.section508.gov/sell/acr/
    quotes:
      - "We recommend that vendors generate an ACR for any ICT that's intended to be marketed to the Federal government."
      - "How to Create an Accessibility Conformance Report Using A Voluntary Product Accessibility Template (VPAT®)"
      - "An ACR is a good way to address the accessibility requirements defined in the solicitation."
      - "Government solicitations which include ICT will specify accessibility requirements"
  - url: https://www.section508.gov/manage/section-508-assessment/2026/state-of-accessibility/
    quotes:
      - "Among agencies that did test, only about 40% of that content fully conformed."
      - "down from 1.96 last year"
      - "none of the changes reached the ±0.25 significance threshold"
      - "Reporting changes account for much of the conformance decline."
  - url: https://www.section508.gov/manage/section-508-assessment/2026/executive-summary/
    quotes:
      - "While 43% of agencies almost always include accessibility requirements in solicitations, only 26% almost always verify that delivered products meet those requirements"
      - "Current statutory ambiguity limits enforcement"
---

Section 508 of the Rehabilitation Act requires US federal agencies to make the technology they build, buy, maintain or use accessible to employees and the public.[^1] It binds agencies, not private companies. A company meets it when it sells to an agency or builds something for one.

## The standard is still WCAG 2.0 AA

The Access Board's Revised 508 Standards require [WCAG](doc:concepts/compliance/wcag-accessibility) 2.0, Levels A and AA, for electronic content and for software interfaces.[^2] They name that version, so WCAG 2.1 and 2.2 are not legally required under Section 508. Build to 2.2 AA anyway: it includes 2.0, and the [ADA rule for state and local government](doc:concepts/compliance/ada) already asks for 2.1.

What is covered:[^2]

| Content | Rule |
|---|---|
| Public web pages, documents and media | All of it must conform (E205.2) |
| Internal content | Only official business of listed kinds, such as emergency notices, policy announcements and intranet web pages (E205.3) |
| Documents outside the web, such as PDF and Word files | WCAG 2.0 AA except four criteria that only make sense across a set of pages: 2.4.1, 2.4.5, 3.2.3 and 3.2.4 (E205.4) |
| Software and apps | WCAG 2.0 AA, with the same four criteria dropped for software that is not on the web, plus the software chapter (E207) |

## Exceptions are narrow

Technology that met the earlier 508 standards and has not been altered since January 18, 2018 can stay as it is.[^2] A redesign ends that protection for the parts it changes.

An agency can also claim an undue burden, but it has to document the reasons in writing and give people the information another way. If no product on the market fully conforms, it must buy the one that best meets the standards.[^2] That last rule matters to vendors: an honest report of partial conformance can still win. National security systems are outside the law.[^1] So is technology that a contractor buys for its own use in the course of a contract, rather than to deliver to the agency.[^2]

## What a vendor has to show

Agencies state the accessibility requirements in the solicitation. The General Services Administration suggests answering with an Accessibility Conformance Report, made from the VPAT template, and recommends one for any technology marketed to the government.[^3]

The report is your own statement, so test before you write it. Agencies often do not check: in the 2026 governmentwide assessment, 43% almost always put accessibility in solicitations, but only 26% almost always verified what was delivered.[^5]

## Enforcement is by complaint

A person with a disability files a complaint with the agency that failed to comply, and can also go to court with the remedies of the Rehabilitation Act.[^1] Results are weak. Agencies that tested their most viewed content in 2026 found that only about 40% of it fully conformed, on average. The overall conformance score fell from 1.96 to 1.76 out of 5, though the report puts much of that down to changes in who reported what.[^4] The same assessment tells Congress that unclear wording in the law limits enforcement.[^5]

Agency websites have further duties, from mobile use to search, under the [21st Century IDEA](doc:concepts/compliance/idea-act).
