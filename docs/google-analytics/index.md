---
title: Google Analytics 4
summary: Google's free analytics for websites and apps. It records events, groups them into sessions and users, and reports on where people came from and what they did.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/10089681
    quotes:
      - "Collects both website and app data to better understand the customer journey"
      - "Uses event-based data instead of session-based"
  - url: https://marketingplatform.google.com/about/analytics/terms/us/
    quotes:
      - "Subject to Section 15, the Service is provided without charge to You for (a) GA4 Properties"
      - "pass information, hashed or otherwise, to Google that Google could use or recognize as personally identifiable information"
  - url: https://support.google.com/analytics/answer/11202874
    quotes:
      - "If you have signed a 360 contract for Google Analytics 4 properties, you can upgrade your Google Analytics 4 properties to 360."
      - "covered by the Google Marketing Platform - GA 360 Service Level Agreements"
      - "provides higher limits for Google Analytics 4 property data collection, reporting, retention, and export to BigQuery"
      - "Daily export: 1 M events"
      - "Options: 2, 14 months"
  - url: https://support.google.com/analytics/answer/9304153
    quotes:
      - "creating a Google Analytics property, adding a data stream, and adding your Google Analytics code"
      - "copy the Measurement ID (starts with G- or AW-)"
      - "add the Google Analytics for Firebase SDK to your app"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/tag-options
    quotes:
      - "The gtag.js JavaScript library uses first-party cookies"
      - "Used to distinguish users."
  - url: https://support.google.com/analytics/answer/10075209
    quotes:
      - "Events measure what users do on your website or app, like clicking a link or watching a video. Event parameters provide more details about these actions"
      - "User properties tell you more about the users themselves"
      - "You create a custom dimension or metric so you can analyze the data from the event parameter or user property"
      - "After 24-48 hours, you can start to report on and advertise with the custom dimension or metric"
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Data processing can take 24-48 hours. During that time, data in your reports may change."
      - "Realtime data is the most up-to-date data set"
      - "Typically a few minutes"
      - "Data may not be synchronized between Explorations and Reporting."
  - url: https://support.google.com/analytics/answer/12798876
    quotes:
      - "A session is a group of user interactions with your website or app that take place within a given time frame."
  - url: https://support.google.com/analytics/answer/13965727
    quotes:
      - "Events that measure actions that are important to the success of your business are now called 'key events.'"
      - "A 'conversion' now refers to an important action that you want to use to measure the performance of your ad campaigns and optimize your bidding strategy."
  - url: https://support.google.com/analytics/answer/13420269
    quotes:
      - "March 27, 2024 Conversions and key events"
  - url: https://support.google.com/analytics/answer/9379420
    quotes:
      - "Create Google Ads conversions based on Google Analytics key events (for bidding)"
      - "Add audiences to a campaign or ad group (for remarketing)."
  - url: https://support.google.com/analytics/answer/11161109
    quotes:
      - "When you implement a consent banner for your website or app, Analytics will be missing data for users who decline consent."
      - "Behavioral modeling is only included when there is high confidence of model quality."
  - url: https://support.google.com/analytics/answer/7667196
    quotes:
      - "user-level and event-level data stored by Google Analytics is automatically deleted from Analytics servers"
      - "The data retention setting only affects explorations and funnel reports."
  - url: https://support.google.com/analytics/answer/7579450
    quotes:
      - "By default, Google Analytics properties retain 2 months of data."
  - url: https://support.google.com/analytics/answer/10085872
    quotes:
      - "Modified and new events do not apply to historical data."
  - url: https://support.google.com/analytics/answer/10104470
    quotes:
      - "the excluded data is never processed and will never be available"
---

GA4 answers four questions: how many people came, where from, what they did, and which of those visits led to something you care about. The standard version is free.[^2] Analytics 360 is the paid version, sold by contract, with higher limits and a service level agreement.[^3]

## How it works

1. You create a **property** and add a **data stream** for each website or app. A web stream has a measurement ID that looks like `G-XXXXXXX`.[^4]
2. You put Google's tag on every page, or the Firebase SDK in the app.[^4]
3. The tag sends an **event** to Google for each page view, click or purchase. Each event can carry **parameters**, such as the page address or the order value.[^6] A first-party cookie named `_ga` tells one visitor from another.[^5]
4. Google processes the events into reports. Realtime shows activity within minutes. Finished reports can take [[fact:google-analytics#processing_time]], and the figures may change until then.[^7]

A page view is an event, a purchase is an event, and a session is only a group of events that happened close together.[^8]

## Words you will meet

| Word | Meaning |
|---|---|
| Event | One thing that happened, such as `page_view` or `purchase`[^6] |
| Parameter | A detail attached to an event, such as `value` or `page_location`[^6] |
| User property | A detail attached to a person, such as a membership tier[^6] |
| Key event | An event you marked as important.[^9] Called a "conversion" before March 2024[^10] |
| Conversion | An action used to measure and bid on ads, shared with Google Ads[^9] |
| Dimension, metric | A label you group by; a number you count |

## Who it suits

- Sites and apps that buy Google Ads. Once linked, key events can become conversions for bidding, and audiences can be used for remarketing.[^11]
- Teams that want raw event data at no license cost. The [BigQuery export](doc:google-analytics/setup/bigquery-export) is included in the free version, up to [[fact:google-analytics#bigquery_daily_limit]] a day in the daily export.[^3]
- Anyone who needs one report covering a website and its app.[^1]

## When to use something else

- **You want simple numbers without setup.** GA4 expects you to define events, register dimensions and build reports. A small page-view counter is quicker to run and to read.
- **You cannot send visitor data to Google.** The data is stored on Google's servers.[^13] If law, contract or policy rules that out, use a tool you can host yourself.
- **You need to store names or email addresses.** The terms forbid sending Google personally identifiable information, hashed or not, outside a few features made for it.[^2]
- **You want complete counts behind a consent banner.** Visitors who refuse are missing,[^12] and are [estimated](doc:google-analytics/setup/consent) only when there is enough data for a good model.[^12]
- **You need long history in detail.** The free version keeps detailed data for [[fact:google-analytics#retention_max]] at most,[^3] and only [[fact:google-analytics#retention_default]] by default,[^14] so [change the setting](doc:google-analytics/admin/data-retention). Standard reports are not affected.[^13]
- **You need it to match your books.** Orders from people who refuse consent can be missing. Use GA4 for proportions and trends, not accounting.

## What surprises people

- To report on a parameter of your own, you must first [register it](doc:google-analytics/setup/custom-dimensions), then wait 24 to 48 hours.[^6]
- Reports and explorations can disagree, because their data is not always in step.[^7] [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ) lists the other reasons.
- Fixes apply from now on. Changing an event does not change past data,[^15] and data removed by a filter never comes back.[^16]

## Where to start

| What you need to do | First step | How to check it |
|---|---|---|
| Set up a new site | [Plan the events](doc:google-analytics/setup/plan) and [install the tag](doc:google-analytics/setup/install) | [Trace a visit from the browser to reports](doc:google-analytics/troubleshoot/debugging) |
| Find which campaign led to a sale | [Tag the campaign links](doc:google-analytics/use/campaign-links) | [Compare the first visit, purchase session and revenue credit](doc:google-analytics/use/attribution#one-purchase-across-three-visits) |
| Measure enquiries | [Choose a lead event](doc:google-analytics/reference/events#follow-a-demo-request-through-sales) | [Compare lead and session counts](doc:google-analytics/setup/key-events#does-one-lead-count-twice) |
| Reconcile store revenue | [Check purchase and refund amounts](doc:google-analytics/setup/ecommerce) | [Compare transaction IDs](doc:google-analytics/troubleshoot/common-problems#fewer-sales-than-the-shop-shows) |
| Rebuild a report from raw events | [Set up BigQuery](doc:google-analytics/setup/bigquery-export) | [Check for duplicate orders](doc:google-analytics/use/query-bigquery#orders-without-duplicates) |
