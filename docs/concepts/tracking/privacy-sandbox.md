---
title: "Privacy Sandbox"
group: "Identity and attribution"
order: 7
terms: ["Privacy Sandbox"]
summary: "Google's replacements for third-party cookies are gone from Chrome. What was removed, what survived, and which code to delete."
status: proven
checked: 2026-12-22
sources:
  - url: https://privacysandbox.com/news/privacy-sandbox-next-steps/
    quotes:
      - "since we announced the Privacy Sandbox initiative in 2019"
      - "we've made the decision to maintain our current approach to offering users"
  - url: https://privacysandbox.com/news/update-on-plans-for-privacy-sandbox-technologies/
    quotes:
      - "Oct 17, 2025"
      - "in light of their low levels of adoption, we've decided to retire the following Privacy Sandbox technologies"
      - "help inform our work on an interoperable Attribution web standard through the Private Advertising Technology Working Group of the W3C"
  - url: https://privacysandbox.google.com/overview/status
    quotes:
      - "Last updated: December 17, 2026"
      - "Deprecated and removed from Chrome."
      - "Discontinued and removed from Chrome."
      - "Deprecated; scheduled for removal"
      - "Related Website Sets (including requestStorageAccessFor())"
      - "Supported by default in Chrome 114 and higher. See Partitioned cookies (CHIPS)."
      - "Storage Access API supported by default in Chrome 119 and higher"
      - "Supported by default in Chrome 108 and higher."
      - "Supported by default in Chrome 115 and higher."
      - "Supported by default in Chrome 116 and higher for users who block third-party cookies"
      - "User-Agent reduction completed across Chrome"
  - url: https://developer.chrome.com/release-notes/152
    quotes:
      - "the Private Aggregation API is deprecated and removed"
      - "Stable release date: August 25th, 2026"
  - url: https://developer.chrome.com/release-notes/153
    quotes:
      - "Stable release date: September 8th, 2026"
      - "Deprecate and remove Protected Audience"
      - "Deprecate and remove Attribution Reporting API"
      - "Deprecate and remove Shared Storage API"
      - "Related Website Sets is planned for deprecation and removal"
      - "a method of interest-group advertising without third-party cookies"
      - "designed to measure ad conversions without third-party cookies"
      - "to enable limited cross-site cookie access for specific, user-facing purposes"
  - url: https://groups.google.com/a/chromium.org/g/blink-dev/c/_R85yctz4Rs
    quotes:
      - "interest based advertising will remain possible in Chrome using third-party cookies"
      - "all API invocations for field-trial enabled browsers will always reject"
      - "replace it with a lightweight stub API"
      - "Currently, ~13% of page loads use Topics API."
  - url: https://assets.publishing.service.gov.uk/media/68f213ce06e6515f7914c728/Decision_to_release_the_commitments_previously_accepted_by_the_CMA_in_respect_of_Google_s_Privacy_Sandbox_proposals.pdf
    quotes:
      - "the CMA releases the Commitments we accepted from Google on 11 February 2022"
      - "Date: 17 October 2025"
  - url: https://www.w3.org/TR/attribution/
    quotes:
      - "9 November 2026"
      - "This specifies a browser API for attribution."
      - "The API produces aggregate statistics"
      - "It is inappropriate to cite this document as other than a work in progress."
      - "Martin Thomson (Mozilla)"
      - "Benjamin Savage (Meta)"
  - url: https://webkit.org/blog/11529/introducing-private-click-measurement-pcm/
    quotes:
      - "Feb 1, 2021 by John Wilander"
      - "8 bits on the click source side and 4 bits on the attribute-on side"
      - "sent out randomly between 24 and 48 hours later"
  - url: https://webkit.org/blog/15697/private-browsing-2-0/
    quotes:
      - "Web AdAttributionKit (formerly Private Click Measurement)"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Attribution_Reporting_API
    quotes:
      - "Attribution-Reporting-Register-Source"
      - "reflects the value of that attribute"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Topics_API
    quotes:
      - "Document.browsingTopics()"
      - "Sec-Browsing-Topics"
  - url: https://github.com/WICG/turtledove/blob/main/FLEDGE.md
    quotes:
      - "navigator.joinAdInterestGroup(myGroup)"
      - "navigator.runAdAuction(myAuctionConfig)"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Shared_Storage_API
    quotes:
      - "This is available via window.sharedStorage."
      - "advertisers wanting to measure the reach of their ads across sites and generate reports"
      - "A/B testing: Assign a user to an experiment group"
  - url: https://blog.chromium.org/2020/01/building-more-private-web-path-towards.html
    quotes:
      - "Tuesday, January 14, 2020"
      - "we plan to phase out support for third-party cookies in Chrome"
---

Privacy Sandbox was a Google initiative, announced in 2019, to give Chrome new advertising APIs.[^1] In January 2020 Google added that it would then phase out third-party cookies.[^15] The APIs shipped, and Topics alone ran on about 13% of Chrome page loads in November 2025,[^6] but the cookies stayed, and on 17 October 2025 Google said it would retire the advertising APIs, citing low adoption.[^2] Its status page now lists them as removed from Chrome.[^3] There is nothing to prepare for, and possibly some code to delete.

## What was removed

Each API was a substitute for something third-party cookies did.[^5][^14] All of these are now deprecated and removed.[^3]

| API | Meant to replace |
|---|---|
| Topics | Interest targeting based on tracked browsing[^6] |
| Protected Audience (once FLEDGE) | Remarketing, by keeping interest groups in the browser |
| Attribution Reporting | Ad conversion tracking |
| Shared Storage, with Private Aggregation | Reach and frequency reports, A/B tests across sites |
| Related Website Sets | Limited cookie access between related sites |

The removals reached users in stages. Chrome 152 (August 2026) removed Private Aggregation.[^4] The notes for Chrome 153 (September 2026) cover Protected Audience, Attribution Reporting, Shared Storage and Related Website Sets.[^5] The Android versions are deprecated and scheduled for removal.[^3]

## What survived

These began in, or were grouped with, the same program and remain supported:[^3]

- **CHIPS**, partitioned cookies for embedded tools, since Chrome 114.
- **The Storage Access API**, since Chrome 119.
- **FedCM**, for "sign in with" buttons, since Chrome 108.
- **Private State Tokens**, an anti-fraud signal, since Chrome 115.
- **Bounce tracking mitigations**, since Chrome 116, only for users who block third-party cookies.
- **User-Agent reduction**, complete, which is why browser and device versions in your reports are coarser than they were.

[Third-party cookies](doc:concepts/tracking/cookie-deprecation) explains when to use the first two.

## Delete the leftover code

Search your site, tag manager and server headers for these names:

| Text to find | Belongs to |
|---|---|
| `attributionsrc`, `Attribution-Reporting-Register-Source`, `Attribution-Reporting-Register-Trigger` | Attribution Reporting[^11] |
| `browsingTopics`, `Sec-Browsing-Topics` | Topics[^12] |
| `joinAdInterestGroup`, `runAdAuction` | Protected Audience[^13] |
| `sharedStorage` | Shared Storage[^14] |
| `requestStorageAccessFor` | Related Website Sets[^3] |

If one turns up inside a vendor's script, leave it: the vendor has to remove it. In your own code, check that nothing waits for an answer. Do not treat "the function exists" as "the feature works" either. Chrome's plan for Topics was to make every call reject, then leave a small stub in place of the real code.[^6]

## What comes next

Conversion measurement inside the browser has moved to the W3C. Attribution Level 1, edited by people from Google, Mozilla and Meta, describes an API that reports only totals. The draft of 9 November 2026 is a work in progress, not something to build on.[^8]

Safari has its own version, introduced in 2021 as Private Click Measurement, and now called Web AdAttributionKit.[^9][^10] It carries very little: 8 bits about the click and 4 bits about the conversion, sent 24 to 48 hours later.[^9] That can say "campaign 12 led to a purchase" and not much more.

For now, ad targeting in Chrome can still run on third-party cookies, which is what Chrome's engineers gave as a reason to drop Topics.[^6]

## Could the plan come back

The UK competition regulator held Google to formal commitments over the cookie plan from February 2022 and released it from them on 17 October 2025.[^7] Any new attempt to remove the cookies would therefore start without those commitments. We found no announcement of one.
