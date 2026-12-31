---
title: "WCAG versions and levels"
group: "Accessibility"
order: 2
terms: ["WCAG"]
summary: "Which version and level of WCAG to meet, which one the rules in the US, EU, UK and Canada require, what counts as conforming, and what WCAG 2.2 added."
status: proven
checked: 2026-12-30
recheck: 2027-01-22
sources:
  - url: https://www.w3.org/WAI/standards-guidelines/wcag/
    quotes:
      - "WCAG 2.2 was published on 5 October 2023, and an update was published on 12 December 2024."
      - "WCAG 2.2 does not deprecate or supersede WCAG 2.1, and WCAG 2.1 does not deprecate or supersede WCAG 2.0."
      - "content that conforms to WCAG 2.2 also conforms to WCAG 2.1 and WCAG 2.0"
      - "The 2026 version of EN 301 549 uses WCAG 2.2."
      - "The WCAG 2.2 has 13 guidelines. The guidelines are organized under 4 principles: perceivable, operable, understandable, and robust."
  - url: https://www.access-board.gov/ict/
    quotes:
      - "Electronic content shall conform to Level A and Level AA Success Criteria and Conformance Requirements in WCAG 2.0"
  - url: https://www.law.cornell.edu/cfr/text/28/35.200
    quotes:
      - "Beginning April 26, 2027, a public entity, other than a special district government, with a total population of 50,000 or more"
      - "Beginning April 26, 2028, a public entity with a total population of less than 50,000 or any public entity that is a special district government"
      - "WCAG 2.1 is incorporated by reference into this section"
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "For Level AA conformance, the web page satisfies all the Level A and Level AA success criteria"
      - "It is not recommended that Level AAA conformance be required as a general policy for entire sites"
      - "Conformance (and conformance level) is for full web page(s) only, and cannot be achieved if part of a web page is excluded."
      - "Each of these variations needs to conform (or needs to have a conforming alternate version)"
      - "Conformance is not possible at a particular level if any page in the process does not conform at that level or better."
      - "is monitored and repaired (non-conforming content is removed or brought into conformance) within two business days"
      - "This page does not conform, but would conform to WCAG 2.2 at level X if the following parts from uncontrolled sources were removed."
      - "It is not content that is under the author's control."
      - "Conformance claims are not required."
  - url: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
    quotes:
      - "WCAG 2.2 provides 9 additional success criteria since WCAG 2.1."
      - "When a user interface component receives keyboard focus, the component is not entirely hidden due to author-created content."
      - "can be achieved by a single pointer without dragging"
      - "The size of the target for pointer inputs is at least 24 by 24 CSS pixels"
      - "they occur in the same relative order to other page content"
      - "Information previously entered by or provided to the user that is required to be entered again in the same process is either"
      - "available for the user to select"
      - "3.3.8 Accessible Authentication (Minimum) (AA)"
      - "4.1.1 Parsing is obsolete and removed from WCAG 2.2"
  - url: https://webaim.org/projects/million/
    quotes:
      - "95.9% of home pages had detected WCAG 2 failures."
      - "not all conformance failures can be automatically detected"
      - "Low contrast text, below the WCAG 2 AA thresholds, was found on 83.9% of home pages"
      - "96% of all errors detected fall into these six categories."
  - url: https://www.w3.org/TR/wcag-3.0/
    quotes:
      - "W3C Working Draft 10 September 2026"
      - "WCAG 3 does not replace WCAG 2."
  - url: https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update
    quotes:
      - "EN 301 549 V3.2.1 pegged compliance to WCAG version 2.1 (WCAG 2.1), Level A and AA"
      - "its most significant legal effect will not occur until it is cited in the Official Journal of the European Union"
  - url: https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/
    quotes:
      - "this date has been changed to January 22, 2027"
  - url: https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps
    quotes:
      - "meet the Web Content Accessibility Guidelines (WCAG) 2.2 AA accessibility standard"
  - url: https://gazette.gc.ca/rp-pr/p2/2025/2025-12-17/html/sor-dors255-eng.html
    quotes:
      - "SOR/2025-255 December 5, 2025"
      - "come into force on the second anniversary of the day on which they are registered"
      - "must ensure that each of its web pages that is not employee-facing and that is created or updated on or after the day on which this section first applies"
      - "ASC adopted the European Harmonized Standard EN 301 549 (v.3.2.1)"
      - "in its entirety and without modification as a National Standard of Canada"
      - "conforms, to the extent feasible, to the applicable requirements set out in clauses 4 to 7 and 9 of the ICT Standard"
      - "come into force on the third anniversary of the day on which these Regulations are registered"
      - "that had an average of 100 or more employees during the preceding three-year period"
      - "do not apply to the public or consumer-facing digital technologies of Transportation Service Providers (TSPs) and Broadcasting or Telecommunications Organizations (BTOs)"
  - url: https://www.ontario.ca/page/how-make-websites-accessible
    quotes:
      - "a designated public sector organization"
      - "a business or non-profit organization with 50 or more employees"
      - "must meet the WCAG 2.0 Level AA success criteria, except for"
      - "1.2.5 (pre-recorded audio descriptions)"
---

The Web Content Accessibility Guidelines are the W3C's standard for making web content usable by people with disabilities. Aim for WCAG 2.2 at Level AA. The newest version came out in October 2023 with an update in December 2024, and a page that meets 2.2 also meets 2.1 and 2.0.[^1]

## Which version each country's rules require

WCAG is not a law. Laws point to it, and often to an older version, which stays valid because newer versions do not replace older ones.[^1] This table covers the rules we checked, not every country. Canada's rule leaves out the public pages of broadcasters, telecom companies and transport providers.[^11]

| Rule | Version required |
|---|---|
| [Section 508](doc:concepts/compliance/section-508), US federal agencies | 2.0 AA[^2] |
| [ADA](doc:concepts/compliance/ada) Title II, US state and local government | 2.1 AA, from April 26, 2027 for populations of 50,000 or more, and April 26, 2028 for smaller ones and special districts[^3] |
| [EN 301 549](doc:concepts/compliance/en-301-549-accessibility), the European standard | 2.2 AA in the 2026 edition,[^1] 2.1 AA in the one before[^8] |
| UK public sector websites and apps | 2.2 AA[^10] |
| Canada, federal public bodies, and federally regulated businesses with 100 or more employees | New and updated pages must follow the Canadian edition of EN 301 549 as far as feasible, from December 5, 2027 for public bodies and a year later for businesses.[^11] That edition copies the version with 2.1 AA[^8][^11] |
| Ontario, public sector bodies and organizations with 50 or more employees | 2.0 AA, except live captions and recorded audio descriptions[^12] |

WCAG and EN 301 549 are not rivals. EN 301 549 uses WCAG for web pages[^1] and [adds rules](doc:concepts/compliance/en-301-549-accessibility#where-it-goes-beyond-wcag) for documents, apps, video and support.

The 2026 edition of EN 301 549 does not yet count as proof of compliance with EU law. That starts when the Official Journal cites it, according to the law firm Davis Wright Tremaine;[^8] the accessibility vendor Deque gives January 22, 2027 as the expected date.[^9]

## What counts as conforming

WCAG has 13 guidelines under four principles: perceivable, operable, understandable and robust.[^1] Under them sit testable success criteria at three levels. AA means meeting every A and AA criterion. The W3C advises against requiring AAA for a whole site, because some content cannot meet it.[^4]

The conformance rules catch teams that test only page by page:[^4]

- **Whole pages.** You cannot leave out the difficult part of a page. Each responsive layout has to conform too, or have a conforming alternate version.
- **Whole processes.** If one step of a checkout fails a level, no page in that checkout conforms at that level.
- **Third-party content.** Content you do not control, such as ads that load later, can be handled by fixing failures within two business days, or by a statement of partial conformance that names the parts. A chat widget or consent banner you chose to install is hard to describe as outside your control.

You do not have to publish a conformance claim.[^4]

## What 2.2 added

Version 2.2 has nine new criteria and drops one, 4.1.1 Parsing. These six are at Level A or AA, so they are the ones to test on a site that already met 2.1 AA:[^5]

| Criterion | Level | What to check |
|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA | Sticky headers and cookie banners do not fully cover the focused element |
| 2.5.7 Dragging Movements | AA | Sliders and sortable lists also work without dragging |
| 2.5.8 Target Size (Minimum) | AA | Targets are at least 24 by 24 CSS pixels, with exceptions such as enough spacing |
| 3.2.6 Consistent Help | A | Help links and chat that repeat across pages keep the same relative order |
| 3.3.7 Redundant Entry | A | Information already given in a process is filled in or offered for selection, with exceptions such as security |
| 3.3.8 Accessible Authentication (Minimum) | AA | Login does not depend on a memory or puzzle test without an alternative |

## Test with tools, then by hand

WebAIM's February 2026 scan found WCAG failures on 95.9% of the top million home pages. Six types of error made up 96% of what it found, led by [low contrast text](doc:concepts/accessibility/color-contrast) on 83.9% of pages.[^6] Fix those first, since a scanner finds them for you.

The same report warns that tools cannot detect every failure, so a clean scan does not prove that a page conforms.[^6] After the scan, complete your main task with [only the keyboard](doc:concepts/accessibility/keyboard-navigation), then with a screen reader, then at 400% zoom.

## WCAG 3 is not ready to use

WCAG 3.0 is still a working draft, last published on 10 September 2026, and it says that it does not replace WCAG 2.[^7] Do not write it into a contract or policy yet.
