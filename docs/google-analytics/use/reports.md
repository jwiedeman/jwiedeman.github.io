---
title: Reports
summary: Which standard report answers which question, how to change what a report shows, and when to leave reports for Explore.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9212670
    quotes:
      - "You will see some of the following report collections based on information you provide during setup."
      - "You can use reports to monitor traffic, investigate data, and understand your users and their activity."
  - url: https://support.google.com/analytics/answer/10460557
    quotes:
      - "In the left navigation, click Library (at the bottom of the left navigation). You must be an administrator or editor to view this option."
      - "Each property can have up to 7 collections."
      - "A collection can have up to 5 topics."
      - "Each topic can have up to 10 reports."
      - "you must publish the collection to make it available to everyone in the left navigation"
      - "Collections that you create from templates (e.g. Life cycle, User) are linked by default and automatically receive updates."
      - "Unlinked objects cannot be linked in the future."
  - url: https://support.google.com/analytics/answer/9271392
    quotes:
      - "Displays user activity during the last 30 minutes"
      - "Verify that the measurement code is working on your site or app"
      - "card shows information only for established users"
      - "Apply comparisons to evaluate subsets of your data side by side"
  - url: https://support.google.com/analytics/answer/11080067
    quotes:
      - "User-scoped dimensions show you where your new users are coming from."
      - "Session-scoped dimensions show you where both new and returning users are coming from when they start new sessions."
      - "Event-scoped dimensions help you attribute credit for a key event that a user triggered."
      - "Key events (All events)"
      - "Google Analytics surfaces information about session-scoped dimensions in the Traffic acquisition report."
      - "Google Analytics surfaces information about user-scoped dimensions in the User acquisition report."
  - url: https://support.google.com/analytics/answer/17217303
    quotes:
      - "You will need Editor or Administrator roles to create and publish dashboards. However, anyone with access to the property can view dashboards that have been published."
      - "click + Create at the top of the Report left navigation > Dashboard"
      - "Standard properties are limited to a maximum of 15 cards per dashboard, while premium properties support up to 30 cards."
      - "API support, segments, and card-level comparisons are currently not supported."
  - url: https://support.google.com/analytics/answer/10737381
    quotes:
      - "Google Organic Search Queries: Displays search queries and associated Search Console metrics"
      - "The Search Console collection of reports is unpublished by default."
  - url: https://support.google.com/analytics/answer/12195621
    quotes:
      - "By default, most reports in Google Analytics do not include the engagement rate and bounce rate metrics."
      - "You can customize a report if you are an Editor or Administrator. You can only add metrics to detail reports."
      - "Click Customize report"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/predefined-reports
    quotes:
      - "The Pages and screens report provides data on website pages visited and mobile app screens opened by users."
      - "The Events report displays event trigger counts"
      - "The Landing page report"
      - "The Ecommerce purchases report"
      - "The Checkout journey report"
  - url: https://support.google.com/analytics/answer/13331684
    quotes:
      - "Use standard reports whenever possible because standard reports have aggregate tables"
  - url: https://support.google.com/analytics/answer/12229528
    quotes:
      - "Ad-hoc queries processing beyond 10M events will be sampled. Standard queries are not affected by this limit."
  - url: https://support.google.com/analytics/answer/12253918
    quotes:
      - "In Google Analytics, you'll only see active users in your reporting"
  - url: https://support.google.com/analytics/answer/9164320
    quotes:
      - "September 9, 2026 Dashboards Dashboards are now available in Google Analytics."
  - url: https://support.google.com/analytics/answer/11198161
    quotes:
      - "Data processing can take 24-48 hours. During that time, data in your reports may change."
  - url: https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio
    quotes:
      - "Data Studio (formerly Looker Studio)"
      - "April 10, 2026"
order: 1
---

Standard reports are the quickest way to a number. They are also less likely to be sampled than Explore[^10] or to merge rows into (other).[^9] Use them first.

## Which report

| Question | Report |
|---|---|
| Is the tag working now? | Realtime[^3] |
| Where do visits come from? | Traffic acquisition[^4] |
| Where did new people first come from? | User acquisition[^4] |
| Which pages are read? | Pages and screens[^8] |
| Which pages do visits start on? | Landing page[^8] |
| How often did an event happen? | Events[^8] |
| What sold? | Ecommerce purchases[^8] |
| Where do people leave the checkout? | Checkout journey[^8] |
| Which Google searches led here? | Google Organic Search Queries, once [linked](doc:google-analytics/admin/link-products) and published in the Library[^6] |

The left menu differs between properties, because it is partly built from the answers given at setup.[^1] If a report is missing, ask an editor to add it from the Library.

## Read one properly

Start with the question you want the report to answer. For example, a shopper might first arrive through a search ad and buy days later after clicking an email. **User acquisition** tells you how you acquired that shopper. **Traffic acquisition** tells you what brought them back for the purchase.[^4] See [one purchase across three visits](doc:google-analytics/use/attribution#one-purchase-across-three-visits) to compare the revenue credit.

1. **Set the date range first.** Leave out today and yesterday; they can still change.[^13]
2. **Check the scope of the traffic dimension.** **First user source** describes the first acquisition GA4 recorded for that user. **Session source** describes the source assigned to this visit. **Source** identifies who gets credit for a key event.[^4]
3. **Choose one key event** in the Key events column's menu. The default adds all of them together.[^4]
4. **Look at the data quality icon.** It says if data is sampled, hidden or grouped. See [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ).
5. **"Users" means active users**, not everyone.[^11] See [Metrics](doc:google-analytics/reference/metrics).

To see groups side by side, add a comparison.[^3] To break a table down further, add a secondary dimension.

## Change a report

Editors and administrators can click **Customize report** to add metrics to a detail report. Bounce rate and engagement rate are missing from most reports and can be added here.[^7]

The menu is managed in **Reports → Library**. Reports sit in topics, and topics sit in collections. A collection must be published before others see it. The limits are 7 collections, 5 topics in each and 10 reports in each topic. Publishing changes the menu for everyone who uses the property.[^2]

A collection made from a Google template is linked, so Google can change it. Click **Unlink** to freeze it; you cannot link it again.[^2]

## Dashboards

Since September 2026,[^12] editors can build a one-page dashboard: **Reports → Create → Dashboard**. It holds 15 cards in the free version and 30 in 360. Published dashboards are visible to everyone with access. They do not support segments and cannot be read by API.[^5]

For a report that mixes GA4 with other sources, use a reporting tool such as Data Studio (called Looker Studio until 2026),[^14] or the [BigQuery export](doc:google-analytics/setup/bigquery-export).

## Realtime

It shows the last 30 minutes. Use it to check that tags work or a campaign has started. Its first-user source card covers only people GA4 has already processed, so a new campaign may look as if it brought nobody.[^3]
