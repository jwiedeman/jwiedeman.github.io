---
title: "ADA"
group: "Accessibility"
order: 1
summary: "What the Americans with Disabilities Act requires of websites: a dated WCAG rule for state and local government, and lawsuits without a rule for businesses."
status: proven
checked: 2026-12-22
recheck: 2027-02-15
sources:
  - url: https://www.law.cornell.edu/cfr/text/28/35.200
    quotes:
      - "Beginning April 26, 2027, a public entity, other than a special district government, with a total population of 50,000 or more"
      - "Beginning April 26, 2028, a public entity with a total population of less than 50,000 or any public entity that is a special district government"
      - "comply with Level A and Level AA success criteria and conformance requirements specified in WCAG 2.1"
      - "provides or makes available, directly or through contractual, licensing, or other arrangements"
  - url: https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm
    quotes:
      - "ACTION: Interim final rule; request for comments."
      - "is extended from April 24, 2026, to April 26, 2027"
      - "Regardless of the compliance dates, covered entities have an ongoing obligation to ensure that their services, programs, and activities offered using web content and mobile apps are accessible"
  - url: https://accessibility.build/research/accessibility-lawsuits
    quotes:
      - "U.S. District Court for the District of Maryland"
      - "The complaint asks the court to set the extensions aside under the Administrative Procedure Act."
      - "as of December 11, 2026 there is no ruling"
      - "a possible proposed rule to reconsider whether parts of the 2024 rule could be made less burdensome"
      - "A May 2026 federal lawsuit challenges that extension"
  - url: https://www.ada.gov/resources/2024-03-08-web-rule/
    quotes:
      - "A school district is not a special district government."
      - "If it is a county school district, it would use the population of the county."
  - url: https://www.law.cornell.edu/cfr/text/28/35.201
    quotes:
      - "Archived web content as defined in § 35.104."
      - "unless such documents are currently used to apply for, gain access to, or participate in the public entity's services, programs, or activities"
      - "unless the third party is posting due to contractual, licensing, or other arrangements with the public entity"
      - "About a specific individual, their property, or their account; and"
      - "social media posts that were posted before the date the public entity is required to comply with this subpart"
  - url: https://www.law.cornell.edu/cfr/text/28/35.202
    quotes:
      - "only where it is not possible to make web content directly accessible due to technical or legal limitations"
  - url: https://www.law.cornell.edu/cfr/text/28/35.204
    quotes:
      - "is required to the extent that it does not result in a fundamental alteration or undue financial and administrative burdens"
      - "must be accompanied by a written statement of the reasons for reaching that conclusion"
  - url: https://www.govinfo.gov/content/pkg/FR-2026-05-11/html/2026-09266.htm
    quotes:
      - "The compliance date for recipients with fifteen (15) or more employees is extended from May 11, 2026, to May 11, 2027."
      - "(15) employees is extended from May 10, 2027, to May 10, 2028"
  - url: https://www.ada.gov/resources/web-guidance/
    quotes:
      - "The Department of Justice does not have a regulation setting out detailed standards, but the Department's longstanding interpretation of the general nondiscrimination and effective communication provisions applies to web accessibility."
      - "Existing technical standards provide helpful guidance concerning how to ensure accessibility of website features."
      - "Title III prohibits discrimination against people with disabilities by businesses open to the public"
  - url: https://faculty.law.harvard.edu/joseph-singer/2024/12/22/more-courts-hold-that-the-americans-with-disabilities-act-ada-does-not-apply-to-websites-only-physical-stores
    quotes:
      - "as do the Third, Sixth, and Ninth Circuits"
      - "The First Circuit, however, held that the phrase"
      - "the Seventh Circuit cited Carparts approvingly"
  - url: https://cdn.ca9.uscourts.gov/datastore/opinions/2019/01/15/17-55504.pdf
    quotes:
      - "The alleged inaccessibility of Domino's website and app impedes access to the goods and services of its physical pizza franchises"
  - url: https://www.adatitleiii.com/2026/03/federal-court-website-accessibility-lawsuit-filings-bounce-back-in-2025/
    quotes:
      - "This number is 665 more than 2024's total of 2,452, representing a 27% increase"
      - "2025: 3,117 (27% increase from 2024)"
      - "New York federal courts continued to be the busiest with 1,021 lawsuits."
      - "both federal and state courts of appeals have reached the conclusion that online only businesses are not covered by the ADA"
      - "most district court judges in New York"
      - "we still see a significant number of demand letters and lawsuits filed in state courts"
  - url: https://www.law.cornell.edu/uscode/text/42/12188
    quotes:
      - "The remedies and procedures set forth in section 2000a-3(a) of this title are the remedies and procedures this subchapter provides"
  - url: https://www.law.cornell.edu/uscode/text/42/2000a-3
    quotes:
      - "a civil action for preventive relief, including an application for a permanent or temporary injunction"
      - "may allow the prevailing party, other than the United States, a reasonable attorney's fee as part of the costs"
  - url: https://www.law.cornell.edu/cfr/text/28/36.504
    quotes:
      - "including monetary damages to persons aggrieved when requested by the Attorney General"
      - "the civil penalty shall not exceed the applicable amount set forth in 28 CFR 85.5"
  - url: https://www.law.cornell.edu/cfr/text/28/85.5
    quotes:
      - "For civil penalties assessed after July 3, 2025"
      - "28 CFR 36.504(a)(3)(i) 115,231 118,225"
  - url: https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million
    quotes:
      - "requires the company to pay $1 million"
      - "accessWidget did not make all user websites WCAG-compliant"
  - url: https://www.bclplaw.com/en-US/events-insights-news/california-federal-court-holds-dominos-website-violates-the-ada-limits-penalties-under-unruh-act-to-dollar4000.html
    quotes:
      - "violated California's Unruh Act, which incorporates the ADA"
      - "the plaintiff is limited to $4,000 in Unruh Act penalties"
---

The Americans with Disabilities Act treats two groups of websites differently. State and local governments (Title II) have a rule that names a standard, WCAG 2.1 AA, and a date.[^1] Businesses open to the public (Title III) are covered by the general ban on discrimination, but no regulation tells them what an accessible website is.[^9] For both, building to [WCAG 2.2 AA](doc:concepts/compliance/wcag-accessibility) is the safe choice, because it includes 2.1.

## Dates for state and local government

The Justice Department's 2024 rule is 28 CFR Part 35, Subpart H. An interim final rule published on April 20, 2026 moved its dates back by about a year.[^2] Older articles still give April 24, 2026.

| Who | WCAG 2.1 AA required from[^1] |
|---|---|
| Population of 50,000 or more | April 26, 2027 |
| Population under 50,000, and special district governments of any size | April 26, 2028 |

A school district is not a special district. A county school district, for example, uses the population of the county.[^4]

The dates and the rule itself may still change. The National Federation of the Blind has asked a federal court in Maryland to set the extension aside, and one litigation tracker reported no ruling as of December 11, 2026. The same tracker says the Justice Department has listed a possible proposal to make parts of the rule less burdensome.[^3] The extension did not pause the ADA itself: the Department says the existing duty to offer accessible services online continues whatever the compliance date.[^2]

Organizations that receive money from the Department of Health and Human Services have a parallel rule under Section 504, also delayed. Its dates are May 11, 2027 for recipients with 15 or more employees and May 10, 2028 for smaller ones.[^8] The same lawsuit challenges that delay.[^3]

## What the government rule covers

It covers web content and mobile apps that the government provides "directly or through contractual, licensing, or other arrangements".[^1] A payment portal or booking system run by a vendor is therefore the government's problem, so put WCAG 2.1 AA in the contract.

There are five exceptions:[^5]

- archived web content that meets the rule's definition
- documents such as PDFs posted before the compliance date, unless people still use them to apply for or take part in a service
- content posted by third parties who have no arrangement with the government
- documents about one person, property or account that are behind a password or otherwise secured
- the government's own social media posts made before the compliance date

A separate accessible version of a page is allowed only where technical or legal limits make it impossible to fix the page itself.[^6] An agency that claims an undue burden, or a fundamental change to its service, needs a written statement of its reasons and must still comply as far as it can.[^7]

## Businesses: no rule, many lawsuits

The Justice Department's position is that Title III applies to the websites of businesses open to the public. It points to WCAG as helpful guidance, not as a requirement.[^9]

Courts disagree about how far the law reaches. The Third, Sixth and Ninth Circuits tie public accommodations to physical places, while the First and Seventh read the term more broadly.[^10] The Ninth Circuit held that the ADA covers Domino's website and app because the alleged faults impeded access to its physical restaurants.[^11] A shop with no physical location faces the most uncertain position: federal and state appeals courts in California have held that online-only businesses are not covered, while most New York trial judges who ruled on it have said they are.[^12]

The law firm Seyfarth Shaw counted 3,117 website accessibility suits in federal court in 2025, up 27% from 2024, with New York the busiest state. Demand letters and state court cases come on top of that.[^12]

## What losing costs

A private plaintiff under Title III can get a court order to fix the site,[^13] and the court may award attorney's fees.[^14] State law can add damages. In the Domino's case a California federal court found that the site also violated the state's Unruh Act and set the penalty at $4,000, rejecting a claim for that sum per visit, according to the law firm BCLP.[^18] In a case brought by the Justice Department, the court can also award damages to the people affected and impose a civil penalty.[^15] The maximum for a first violation is $118,225 for penalties assessed after July 3, 2025.[^16]

## Overlay widgets are not a defense

A script that promises automatic compliance does not deliver it. In 2025 the Federal Trade Commission ordered accessiBe to pay $1 million over claims that its widget could make any website meet WCAG; the complaint alleged that it did not.[^17] Fix the site's own code, starting with [the errors scanners find most often](doc:concepts/compliance/wcag-accessibility#test-with-tools-then-by-hand).
