---
title: "21st Century IDEA Act"
group: "Accessibility"
order: 7
summary: "What the 2018 law requires of US federal agency websites, which part has expired, and what guidance applies now."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.congress.gov/115/plaws/publ336/PLAW-115publ336.htm
    quotes:
      - "Integrated Digital Experience Act. 44 USC 3501 note."
      - "shall ensure to the greatest extent practicable that any new or redesigned website, web-based form, web-based application, or digital service"
      - "is accessible to individuals with disabilities in accordance with section 508 of the Rehabilitation Act of 1973"
      - "has a consistent appearance"
      - "does not overlap with or duplicate any legacy websites"
      - "contains a search function that allows users to easily search content intended for public use"
      - "is provided through an industry standard secure connection"
      - "is designed around user needs with data-driven analysis"
      - "option for a more customized digital experience"
      - "is fully functional and usable on common mobile devices"
      - "any Intranet established after the date of enactment of this Act conforms to the requirements described in subsection (a)"
      - "agency shall ensure that any paper based form that is related to serving the public is made available in a digital format"
      - "cannot make available in a digital format under this section"
      - "Each executive agency shall maintain an accessible method of completing digital services through in-person, paper-based, or other means"
      - "a plan to accelerate the use of electronic signatures"
      - "shall be in compliance with the website standards of the Technology Transformation Services"
      - "Approved December 20, 2018."
      - "has the meaning given the term ``Executive agency'' in section 105 of title 5, United States Code"
  - url: https://standards.digital.gov/standards/
    quotes:
      - "There are no required standards at this time."
      - "Pending standards are finalized. They will be required after a specified time period"
      - "Federal government banner"
      - "HTML page title"
      - "Meta page description"
  - url: https://www.whitehouse.gov/wp-content/uploads/2023/09/M-23-22-Delivering-a-Digital-First-Public-Experience.pdf
    quotes:
      - "It summarizes relevant statutory requirements, clarifies policy requirements, and expands best practices for agency websites and digital services."
      - "Agencies should develop and publish an accessibility statement that provides a public feedback mechanism"
      - "Agencies generally must use a .gov or .mil domain name for public-facing websites"
      - "agencies should apply the most current Web Content Accessibility Guidelines"
      - "Accessibility testing should include automated scanning, manual testing of websites, and usability testing with people with disabilities"
  - url: https://gao.gov/assets/gao-24-106764.pdf
    quotes:
      - "the 24 CFO Act agencies submitted 84 (or 70 percent) of the 120 total required annual reports due between December 2019 and December 2023, when the reporting requirement sunsetted"
  - url: https://www.govinfo.gov/content/pkg/FR-2025-08-26/html/2025-16396.htm
    quotes:
      - "Heads of agencies shall consult with the Chief Design Officer to ensure Government-wide compliance with the 21st Century Integrated Digital Experience Act, Public Law 115-336."
      - "to update the United States Web Design System"
      - "position entitled the Chief Design Officer"
---

The 21st Century Integrated Digital Experience Act sets minimum requirements for the public websites and online forms of US federal executive agencies. It was signed on December 20, 2018.[^1] It does not apply to states, cities or companies, though a contractor building a federal site should expect its terms in the contract.

## What a new or redesigned site must do

Section 3(a) lists eight requirements, to be met "to the greatest extent practicable":[^1]

1. Be accessible under [Section 508](doc:concepts/compliance/section-508).
2. Have a consistent appearance.
3. Not overlap with or duplicate older sites.
4. Have a search function.
5. Use a secure connection.
6. Be designed around user needs, backed by data and continual testing.
7. Offer a more customized experience as an option.
8. Work fully on common mobile devices.

The act adds no accessibility standard of its own. It points to Section 508, so the version of WCAG that applies is the one named there. New intranets have to meet the same list as far as practicable.[^1]

## Forms and signatures

Any paper form that serves the public must also exist in a digital format that meets the eight requirements, unless the agency documents why it cannot. The digital version does not replace the other route: agencies must keep an accessible way to complete a service in person, on paper or by other means.[^1] Agencies also had to plan for wider use of electronic signatures.[^1]

## Website standards that are not yet required

Section 3(e) makes agency sites follow the website standards of the General Services Administration's technology service.[^1] As of December 2026 that list has no required standards. Three are finalized but pending: the government banner, the HTML page title and the meta description.[^2] They become required after a set period,[^2] and all three are cheap to adopt now.

## Guidance and oversight

The working detail is in the budget office's 2023 memo M-23-22.[^3] It tells agencies to apply the newest WCAG where possible, beyond what Section 508 demands. It also asks for an accessibility statement with a way to report problems, testing that combines scans, manual checks and people with disabilities, and in general a .gov or .mil domain.[^3]

The act's yearly progress reports ended in December 2023. The Government Accountability Office found that the 24 agencies covered by the Chief Financial Officers Act had filed 70% of those due.[^4]

An executive order of August 2025 created a Chief Design Officer in the White House. It tells agency heads to consult that officer on complying with the act, and orders an update of the US Web Design System.[^5] If you build on that design system, expect it to change.
