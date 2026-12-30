---
title: Timeline
summary: GA4 began in 2019 as App + Web properties, took its name in October 2020, and became the only Google Analytics when Universal Analytics closed in July 2024.
status: proven
checked: 2026-12-23
sources:
  - url: https://blog.google/products/marketingplatform/analytics/new-way-unify-app-and-website-measurement-google-analytics/
    quotes:
      - "Jul 31, 2019"
      - "we're introducing a new property type, App + Web, that allows you to combine app and web data for unified reporting and analysis"
  - url: https://blog.google/products/marketingplatform/analytics/new_google_analytics/
    quotes:
      - "Oct 14, 2020"
      - "The new Google Analytics is now the default experience for new properties"
      - "Google Analytics 4 property (previously called an App + Web property)"
  - url: https://blog.google/products/marketingplatform/analytics/prepare-for-future-with-google-analytics-4/
    quotes:
      - "Mar 16, 2022"
      - "All standard Universal Analytics properties will stop processing new hits on July 1, 2023."
  - url: https://support.google.com/analytics/answer/10710245
    quotes:
      - "began including paid and organic channel modeled key events around the end of July 2021"
  - url: https://support.google.com/analytics/answer/13420269
    quotes:
      - "June 2, 2022 Introducing Behavioral modeling for consent mode"
      - "modeling the behavior of users who decline analytics cookies based on the behavior of similar users who accept analytics cookies"
      - "November 14, 2023 Admin redesign"
      - "The new Admin experience organizes your settings into categories"
      - "March 27, 2024 Conversions and key events"
      - "March 20, 2025 Annotations"
      - "December 12, 2025 Analytics Advisor"
      - "an agentic conversational AI assistant, powered by Gemini models"
      - "November 19, 2025 Cost data import is now Campaign data import"
      - "we are renaming Analysis in Google Analytics to Explorations"
      - "June 17, 2021"
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Starting March 2023: If you didn't manually migrate your active standard Universal Analytics property"
      - "Starting July 1, 2023: Standard Universal Analytics properties stopped processing hits"
      - "received a one-time processing extension ending on July 1, 2024"
      - "You will not have access to any current or historical Universal Analytics data"
  - url: https://support.google.com/analytics/answer/10596866
    quotes:
      - "The first click, linear, time decay, and position-based attribution models are no longer available as of November 2023."
  - url: https://support.google.com/analytics/answer/13965727
    quotes:
      - "A 'conversion' now refers to an important action that you want to use to measure the performance of your ad campaigns"
  - url: https://support.google.com/analytics/answer/9164320
    quotes:
      - "May 7, 2026 Data Manager API support for Google Analytics server-to-server events"
      - "May 13, 2026 New AI Assistant traffic measurement"
      - "September 9, 2026 Dashboards"
      - "September 21, 2026 Hostname filters"
      - "allowing you to create an allowlist of approved domains"
      - "December 11, 2026 Multi-source event deduplication"
      - "unique transaction IDs reconcile that data with events collected from your website tags or SDKs"
  - url: https://support.google.com/analytics/answer/17016975
    quotes:
      - "the collection of Google Ads cookies and IDs from the Google Analytics tag and SDK is controlled by both the Google Signals setting in Google Analytics and your Consent Mode Ads settings"
      - "starting June 15, 2026, Google Analytics will transition to using Consent Mode (within Google Ads) as the single control for data"
      - "will only control the association of your Google Analytics sourced data with signed in user information for behavioral reporting."
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "November 17, 2026 Google tag and Google Tag Manager unification"
      - "each Google tag becomes a Tag Manager container"
      - "Additionally, they won't have the gtag config command."
      - "If you have an unsupported installation, you'll receive the upgrade in January 2027"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/tag-options
    quotes:
      - "The Google Analytics: GA4 Configuration tag is now the Google tag."
---

GA4 has no version numbers for its reports and settings. Google changes them continuously, which is why screenshots and menu paths in older guides are often wrong.

| Date | What changed |
|---|---|
| July 31, 2019 | Google announces **App + Web** properties, which report on an app and a website together[^1] |
| October 14, 2020 | App + Web is renamed **Google Analytics 4** and becomes the default for new properties[^2] |
| End of July 2021 | Reports start to include modeled conversions, now called modeled key events[^4] |
| March 16, 2022 | Google announces the end of [Universal Analytics](doc:universal-analytics)[^3] |
| June 2, 2022 | Behavioral modeling arrives for visitors who refuse consent[^5] |
| March 2023 | Google starts creating GA4 properties for customers who had not moved[^6] |
| July 1, 2023 | Standard Universal Analytics properties stop collecting[^6] |
| November 2023 | First click, linear, time decay and position-based attribution are gone[^7] |
| November 14, 2023 | Admin is rearranged into the categories it has now[^5] |
| March 27, 2024 | "Conversions" become **key events**;[^5] "conversion" now means an action used to measure and bid on ads[^8] |
| July 1, 2024 | Universal Analytics 360 stops too, and access to old data ends[^6] |
| March 20, 2025 | Notes can be added to charts (annotations)[^5] |
| December 12, 2025 | Analytics Advisor, a Gemini chat assistant, is added[^5] |
| May 7, 2026 | The Data Manager API accepts GA4 events[^9] |
| May 13, 2026 | An **AI Assistant** channel separates visits from ChatGPT, Gemini and similar[^9] |
| June 15, 2026 | Consent mode becomes the only control over collecting Google Ads cookies and IDs. Google signals now only ties data to signed-in users for behavioral reporting[^10] |
| September 9, 2026 | Dashboards[^9] |
| September 21, 2026 | Hostname filters accept a list of allowed domains[^9] |
| November 17, 2026 | Each Google tag becomes a Tag Manager container, and new snippets no longer use `gtag('config')`. Unsupported installations follow in January 2027[^11] |
| December 11, 2026 | Purchases from server or file imports are matched by transaction ID with those from tags and SDKs, so they are not counted twice[^9] |

## What the old names mean now

| In an older guide | Today |
|---|---|
| App + Web property | GA4 property[^2] |
| Analysis | Explorations; the renaming was announced on June 17, 2021[^5] |
| Conversion event | Key event[^5] |
| Cost data import | Campaign data import[^5] |
| GA4 Configuration tag (in Tag Manager) | Google tag[^12] |

## When an old tutorial stops matching your screen

- If a guide says to **mark a conversion**, check what it wants to measure. For a site outcome, follow [key events](doc:google-analytics/setup/key-events). For an action used in Ads bidding, continue to [create a Google Ads conversion](doc:google-analytics/setup/key-events#create-a-google-ads-conversion).
- If a guide says to edit a **configuration tag**, first identify whether the site uses [Tag Manager](doc:google-tag-manager/setup/google-tag) or a [snippet on the page](doc:google-analytics/setup/install#2-add-the-tag). Check the existing destination before adding another tag.
- If a guide refers to **cost data**, use [campaign data import](doc:google-analytics/admin/link-products#costs-from-other-ad-platforms) and check the source and medium against the original links.
