---
title: Reports
summary: The four report sections, how credit was given to traffic sources, and what to know before comparing an old export with anything else.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/2637192
    quotes:
      - "default reports listed in the left pane under Audience, Acquisition, Behavior, and Conversions"
      - "This report is based on N% of sessions"
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "January 29, 2024: The following Universal Analytics features will be deprecated"
      - "Realtime reports"
      - "You will not have access to any current or historical Universal Analytics data"
  - url: https://support.google.com/analytics/answer/1012264
    quotes:
      - "Site Search must be set up for each reporting view in which you want to report on user search activity."
      - "enter the word or words that designate internal query parameters"
  - url: https://support.google.com/analytics/answer/2731565
    quotes:
      - "Direct traffic, however, never updates or replaces an existing campaign source"
      - "Multi-Channel Funnel reports handle direct traffic differently"
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "Found in the Acquisition section in a number of different reports, such as the Channels report or the Source/Medium report"
      - "The default attribution lookback window for a session is determined by the \"Campaign timeout\" setting. By default, it's 6 months."
      - "Total number of unique users who logged an event"
      - "because they use metrics with slightly different definitions"
  - url: https://support.google.com/analytics/answer/6205762
    quotes:
      - "A direct-traffic visit that follows a referred visit will never override an existing referrer."
      - "each session can be attributed to only one campaign or traffic source"
  - url: https://support.google.com/analytics/answer/1033068
    quotes:
      - "Select Behavior > Events."
  - url: https://support.google.com/analytics/answer/1009671
    quotes:
      - "Analytics stores the top N values and creates an (other) row for the remaining value combinations"
  - url: https://support.google.com/analytics/answer/2956047
    quotes:
      - "Entrances is incremented on the first pageview or screenview hit of a session. In contrast, Sessions is incremented on the first hit of a session"
      - "PageB: 0 Entrances, 0 Sessions, 1 Pageview"
  - url: https://support.google.com/analytics/answer/6383004
    quotes:
      - "The \"Location\" report under \"Geo\" is one of the most useful Audience reports."
      - "The \"New vs Returning\" report breaks out acquisition, behavior, and conversion goal metrics"
      - "the \"Technology\" and \"Mobile\" reports can help you understand what technologies your audience uses"
  - url: https://support.google.com/analytics/answer/1012040
    quotes:
      - "the Conversions > Multi Channel Funnels reports"
---
Nobody can open these reports now.[^2] This page is for reading screenshots, slide decks and exports made from them.

The reports sat in four sections.[^1]

| Section | Answered | Look here for |
|---|---|---|
| Audience | Who | Location, devices, new and returning visitors[^10] |
| Acquisition | Where from | Channels, source/medium[^5] |
| Behavior | What they did | Pages, site search, events[^7] |
| Conversions | What it led to | [Goals](doc:universal-analytics/setup/goals), [ecommerce](doc:universal-analytics/setup/ecommerce), multi-channel funnels[^11] |

Separate Realtime reports showed current activity. Google withdrew them in January 2024, before the final shutdown.[^2]

Site search had to be set up in each view by naming the address parameter that held the search words, such as `q`.[^3] An empty site search report usually means nobody did.

## Who got the credit

Each session had one source.[^6] A direct visit never replaced an earlier source,[^4][^6] so it took the last known one from the previous [[fact:universal-analytics#campaign_timeout]], if there was one.[^5] So "direct" meant no earlier source was known, and campaigns kept earning credit for later direct visits.

The **Multi-Channel Funnels** reports handled direct visits differently.[^4] The same conversions could therefore show different credit in two places, and neither was wrong.

## Before you use an old export

1. **Find the view.** [Filters](doc:universal-analytics/setup/views-and-filters) decide what is missing from it.
2. **Look for the sampling note.** "This report is based on N% of sessions" means the numbers are estimates.[^1]
3. **Check for an (other) row.** It holds the values that did not fit, which are the smallest pages or keywords.[^8]
4. **Do not divide pages by sessions.** The session was credited only to the page of its first hit,[^9] so sessions per page do not add up as people expect. Use entrances or unique page views.
5. **Do not add up users.** Someone who came in January and February is one user in each month and one for both together.
6. **Check the definition before comparing with GA4.** Users, sessions, bounce rate and conversions all changed.[^5] See [Sessions and metrics](doc:universal-analytics/reference/sessions-and-metrics).
