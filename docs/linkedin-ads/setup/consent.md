---
title: Consent, cookies and data
summary: LinkedIn makes you responsible for consent and documents no consent switch for the Insight Tag, so load it only after visitors agree where the law requires it; this page lists its cookies and how long the data is kept.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/legal/sas-terms
    quotes:
      - "you have provided sufficiently prominent and clear notice to, and have obtained valid consent (to the extent required by Applicable Law) from, the applicable individuals"
      - "data that you know or reasonably should know was (1) collected from or about children under the age of 16"
  - url: https://www.linkedin.com/help/lms/answer/a489169
    quotes:
      - "LinkedIn is unable to provide legal guidance or recommendations to customers."
      - "It is only applicable to website traffic from outside the EU, EEA, Quebec, and UK territories."
      - "Information that directly identifies an individual member is removed from data within seven days"
      - "Remaining pseudonymized data is deleted within two years."
      - "Those email addresses are hashed on the website before being sent to LinkedIn"
      - "data from countries in the European Economic Area (EEA) and Switzerland (Designated Countries) and restricted countries"
  - url: https://www.linkedin.com/legal/l/cookie-table
    quotes:
      - "li_fat_id Various, first party domain Member indirect identifier for Members for conversion tracking, retargeting, analytics 30 days"
      - "li_giant Various, first-party domain Indirect identifier for groups of LinkedIn Members used for conversion tracking 7 days"
      - "li_sugr .linkedin.com Used to make a probabilistic match of a user's identity 90 days"
      - "UserMatchHistory linkedin.com LinkedIn Ads ID syncing 30 days"
      - "AnalyticsSyncHistory .linkedin.com Used to store information about the time a sync took place with the lms_analytics cookie 30 days"
      - "lms_analytics .linkedin.com Used to identify LinkedIn Members off LinkedIn for analytics 30 days"
      - "Used to identify LinkedIn Members off LinkedIn for advertising"
      - "Browser Identifier cookie to uniquely identify devices accessing LinkedIn to detect abuse on the platform and diagnostic purposes 1 year"
      - "lidc .linkedin.com To facilitate data center selection 24 hours"
      - "These services use a subset of cookies listed in the following table."
  - url: https://www.linkedin.com/help/lms/answer/a520008
    quotes:
      - "It is stored in a user device's browser storage for six months, then automatically expires."
      - "allows the tag to use first-party cookie tracking, subject to user consent in countries where it is legally required"
  - url: https://www.linkedin.com/help/lms/answer/a427660
    quotes:
      - "including the URL, referrer, IP address, device and browser characteristics (User Agent), and timestamp"
      - "The IP addresses are truncated or hashed (when used for reaching members across devices)"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
    quotes:
      - "The mapping of a li_fat_id to a LinkedIn member profile is stored for 365 days"
  - url: https://www.linkedin.com/help/lms/answer/a1655394
    quotes:
      - "Data is deleted after two years."
      - "You're responsible for ensuring you've obtained any necessary permissions from your customers before sharing any data with a third-party, including with LinkedIn."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema
    quotes:
      - "Object containing userIds, userInfo, lead and externalIds attributes of the user who performed the conversion."
  - url: https://www.linkedin.com/help/lms/answer/a420536
    quotes:
      - "Starting January 2027, LinkedIn is updating how we collect and retain conversion signals."
      - "Conversion data from the Insight Tag, CSV, CAPI, and CRM integrations will now be retained for up to two years for longer B2B sales."
      - "Increase in data retention period"
order: 4
recheck: 2027-01-31
---

By using the tag you agree, in LinkedIn's Ads Agreement, that you have given clear notice and obtained valid consent wherever the law requires it. You also agree not to send data about children under 16.[^1] LinkedIn gives no legal advice.[^2]

We found no consent setting for the Insight Tag in LinkedIn's help pages, nothing like the hold-and-release switch some ad tags have. So the decision is made before the tag loads. Where [consent](doc:concepts/consent-and-privacy/cookie-consent) is required, let your consent tool or tag manager load it only after the visitor accepts advertising cookies.

## Cookies

LinkedIn lists these among the cookies its services set on other companies' sites. The list covers sign-in buttons and embedded posts as well as the Insight Tag, and does not say which service sets which cookie.[^3]

| Cookie | Domain | Lifetime | Purpose |
|---|---|---|---|
| `li_fat_id` | Your site | [[fact:linkedin-ads#fat_id_cookie_lifetime]] | Identifies a member indirectly, for conversions, retargeting and analytics |
| `li_giant` | Your site | 7 days | Identifies groups of members, for conversions |
| `li_sugr` | `.linkedin.com` | 90 days | Probabilistic match of a person's identity |
| `UserMatchHistory` | `linkedin.com` | 30 days | Ads ID syncing |
| `lms_ads`, `lms_analytics` | `.linkedin.com` | 30 days | Identify members outside LinkedIn, for ads and analytics |
| `AnalyticsSyncHistory` | `.linkedin.com` | 30 days | Time of the last analytics sync |
| `bcookie` | `.linkedin.com` | 1 year | Identifies the browser, for abuse detection |
| `lidc` | `.linkedin.com` | 24 hours | Picks a data center |

The tag also creates a **LinkedIn Ads ID**, `li_adsid`. It sits in browser storage for six months, not in a cookie,[^4] so a cookie scanner can miss it. It applies only to traffic from outside the EU, EEA, UK and Quebec.[^2]

## What LinkedIn receives and keeps

The tag sends the page address, referrer, IP address, browser details and time. LinkedIn says it truncates or hashes the IP address.[^5] Page addresses are the part to watch: remove email addresses and names from them before the tag runs.

| Data | Kept for |
|---|---|
| Direct identifiers of a member | Removed within 7 days[^2] |
| The remaining pseudonymized tag data | Deleted within two years[^2] |
| The link between an `li_fat_id` and a member | 365 days, longer than the cookie[^6] |
| Conversions API data | Two years[^7] |

The two-year period is an increase. LinkedIn announced it for conversion data from January 2027.[^9] If your privacy notice states a shorter period, update it.

With enhanced matching, email addresses are hashed in the browser before they are sent.[^2]

## Data that does not come through your tag

- **Microsoft's UET tag** also feeds LinkedIn, except for data from the EEA, Switzerland and a list of restricted countries.[^2] If your consent tool lists Microsoft Advertising and LinkedIn separately, a visitor may refuse one and still reach LinkedIn through the other. You can [disconnect it](doc:linkedin-ads/setup/install#two-sources-you-may-not-expect).
- **The [Conversions API](doc:linkedin-ads/setup/server-side)** has no consent field in its schema.[^8] Permission is still your responsibility,[^7] so your server must hold back events from people who refused.

Some pages must not carry the tag at all, consent or not: see [pages to leave out](doc:linkedin-ads/setup/install#pages-to-leave-out).
