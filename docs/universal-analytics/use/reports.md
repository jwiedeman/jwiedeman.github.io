---
title: Reports
summary: The four report sections, how credit was given to traffic sources, and what to know before comparing an old export with anything else.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/2637192
  - https://support.google.com/analytics/answer/2731565
  - https://support.google.com/analytics/answer/2956047
  - https://support.google.com/analytics/answer/6014841
  - https://support.google.com/analytics/answer/1012264
  - https://support.google.com/analytics/answer/6205762
  - https://support.google.com/analytics/answer/11583528
---

Nobody can open these reports now. This page is for reading screenshots, slide decks and exports made from them.

| Section | Answered | Reports people used most |
|---|---|---|
| Audience | Who | Overview, location, devices, new and returning |
| Acquisition | Where from | Channels, source/medium, campaigns, Google Ads |
| Behavior | What they did | All pages, landing pages, site search, events |
| Conversions | What it led to | [Goals](doc:universal-analytics/setup/goals), [ecommerce](doc:universal-analytics/setup/ecommerce), multi-channel funnels |

A separate Realtime report showed current activity. Google removed it in January 2024, before the final shutdown.

Site search had to be set up by naming the address parameter that held the search words, such as `q`.

## Who got the credit

Most reports gave a session to its own source. A direct visit was the exception: it took the last known source from the previous [[fact:universal-analytics#campaign_timeout]], if there was one. So "direct" meant no earlier source was known, and campaigns kept earning credit for later direct visits.

The **Multi-Channel Funnels** reports treated direct visits as a source of their own. The same conversions therefore showed different credit in two places, and neither was wrong.

## Before you use an old export

1. **Find the view.** [Filters](doc:universal-analytics/setup/views-and-filters) decide what is missing from it.
2. **Look for the sampling note.** "This report is based on N% of sessions" means the numbers are estimates.
3. **Check for an (other) row.** It hides the smallest pages or keywords.
4. **Do not divide pages by sessions.** The session was credited only to the page of its first hit, so sessions per page do not add up as people expect. Use entrances or unique page views.
5. **Do not add up users.** Someone who came in January and February is one user in each month and one for both together.
6. **Check the definition before comparing with GA4.** Users, sessions, bounce rate and conversions all changed. See [Sessions and metrics](doc:universal-analytics/reference/sessions-and-metrics).
