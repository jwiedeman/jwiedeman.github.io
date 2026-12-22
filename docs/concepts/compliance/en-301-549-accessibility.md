---
title: "EN 301 549"
group: "Accessibility"
order: 4
terms: ["EN 301 549"]
summary: "Europe's accessibility standard for technology: which edition counts legally, what the 2026 edition changes, and what it asks beyond WCAG."
status: proven
checked: 2026-12-22
recheck: 2027-01-22
sources:
  - url: https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf
    quotes:
      - "EN 301 549 V4.1.1 (2026-09)"
      - "the requirements of clauses 9, 10 and 11 have all been updated to align with the WCAG 2.2 recommendation"
      - "Once the present document is cited in the Official Journal of the European Union under that Directive, conformance with the normative clauses of the present document given in Tables A.1 to A.5 confers"
      - "to provide one voluntary means of conforming to the essential requirements of Directive (EU) 2019/882"
      - "a new clause A.2 has been added that enables conformance of specific ICT products and services with the essential requirements of Directive (EU) 2019/882 to be evaluated"
      - "Level AA is equivalent to conforming with all of clauses 9.1 to 9.4 and with the conformance requirements of clause 9.6"
      - "the web page shall not block the user agent's mode(s) of operation that present the web page according to user preference settings"
      - "The clause 11 'Non-web software' requirements are the appropriate requirements to be applied to these web views."
      - "the present clause applies to downloadable documents"
      - "for example on monitoring and accessibility statements. These are not covered in EN 301 549."
      - "All clauses containing requirements are self-scoping."
      - "some requirements from clauses 5, 6, 7 and 12 that are relevant to fulfil the Directive"
      - "Content that conforms to WCAG 2.2 also conforms to WCAG 2.0 [i.41] and WCAG 2.1"
      - "unless this is essential to the information or function of the web page"
      - "24 August 2026 30 November 2026"
      - "31 May 2027 31 May 2028"
  - url: https://publications.europa.eu/resource/cellar/ad4c8d56-fb07-11eb-b520-01aa75ed71a1.0006.03/DOC_1
    quotes:
      - "EN 301 549 V3.2.1 (2021-03)"
      - "from the date of publication of the reference of such standard in the Official Journal of the European Union"
      - "is to be presumed to be in conformity with the accessibility requirements covered by those standards"
  - url: https://nda.ie/news/en301549-published
    quotes:
      - "online publication on the 2 September 2026 of EN 301 549 V4.1.1"
      - "This is currently expected on 16 December 2026."
      - "Until then, the standard currently in force remains V3.2.1 (2021), built on WCAG 2.1."
  - url: https://www.deque.com/blog/en-301-549-v4-1-1-is-final-what-changed-what-it-means-and-what-you-should-do/
    quotes:
      - "this date has been changed to January 22, 2027"
      - "Some national transpositions don't pin a version."
  - url: https://publications.europa.eu/resource/cellar/6eb3ceb5-8905-11e9-9369-01aa75ed71a1.0006.03/DOC_1
    quotes:
      - "Products and services which are in conformity with harmonised standards or parts thereof the references of which have been published in the Official Journal of the European Union, shall be presumed to be in conformity with the accessibility requirements of this Directive"
      - "this Directive applies to the following services provided to consumers after 28 June 2025"
      - "e-commerce services"
  - url: https://publications.europa.eu/resource/cellar/ce26d769-b85d-11e6-9e3c-01aa75ed71a1.0006.03/DOC_1
    quotes:
      - "on the accessibility of the websites and mobile applications of public sector bodies"
      - "in the accessibility statement referred to in Article 7"
---

EN 301 549 is the European standard for accessible technology: websites, documents, apps, hardware and support. It is not a law. Two EU directives set the duties, and meeting this standard is one voluntary way to show that you comply.[^1]

- The Web Accessibility Directive (2016/2102) covers websites and apps of public sector bodies.[^6]
- The European Accessibility Act (2019/882) covers listed consumer products and services, including online shops, since 28 June 2025.[^5]

## Two editions are in circulation

| Edition | Web standard inside | Legal effect |
|---|---|---|
| V3.2.1 (March 2021) | WCAG 2.1 AA[^3] | Cited in the Official Journal under the Web Accessibility Directive[^2] |
| V4.1.1 (September 2026) | WCAG 2.2 AA[^1] | Published, no citation found as of 22 December 2026 |

The citation decides everything here. Under both directives, a site that meets a standard is presumed to comply only once the standard's reference is in the Official Journal.[^2][^5]

On 22 December 2026 we searched the EU Publications Office database and found no decision citing V4.1.1 under either directive. We also found none that ever cited an edition under the Accessibility Act, so no edition appears to give a presumption of compliance with that Act yet. Forecasts keep slipping: Ireland's National Disability Authority expected the citation on 16 December 2026,[^3] and the vendor Deque now says 22 January 2027.[^4] Check the Official Journal before you rely on either.

Do not wait for it. A page that meets WCAG 2.2 also meets 2.1,[^1] so building to V4.1.1 covers the older web criteria too. Deque notes that some national laws name EN 301 549 without a version, so a new edition can take effect there sooner.[^4] The standards bodies' own timetable has national versions published by 31 May 2027 and conflicting ones withdrawn by 31 May 2028.[^1]

## What V4.1.1 changes for a website

The web, document and software clauses now follow WCAG 2.2.[^1] In practice that means the [six new A and AA criteria](doc:concepts/compliance/wcag-accessibility#what-22-added).

Clause 9.7 is new for web pages. A page must not block browser modes that apply the user's own settings, or override platform accessibility features, unless that is essential. The standard gives the CSS property `forced-color-adjust` as an example of something to limit.[^1]

A new clause, A.2, lists which requirements to test for the Accessibility Act, in separate tables for web pages, documents, software and hardware, plus one for everything.[^1] Use those tables as your test plan if you sell to EU consumers.

## Where it goes beyond WCAG

For a web page, WCAG 2.2 AA is equivalent to clauses 9.1 to 9.4 and 9.6. It does not cover clause 9.7.[^1] Other parts that catch website owners out:[^1]

- **Downloads.** Files offered for download from a page, such as PDFs, are tested under clause 10.
- **Apps.** A web page shown inside a mobile app counts as software, so clause 11 applies to it, not clause 9.
- **Video, chat and support.** Clauses 5, 6, 7 and 12 can apply too, covering things like video players, two-way communication and product information.

Every requirement opens with a condition, such as "Where ICT is, or includes, a web page". If the condition is false, skip it.

The standard does not cover accessibility statements or monitoring.[^1] Those duties come from the directives and national law, so a perfect test report still leaves a public sector site with a statement to publish.[^6]
