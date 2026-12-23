---
title: "Engagement time"
group: "Measuring"
order: 7
summary: "What GA4's average engagement time divides by, why two reports show different figures for the same traffic, and why other tools cannot be compared with it."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The total amount of time (in seconds) your website or app was in the foreground of users` devices."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/predefined-reports
    quotes:
      - "userEngagementDuration/activeUsers"
      - "userEngagementDuration/sessions"
      - "averageEngagementTimePerSession"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference
    quotes:
      - "events sent without these parameters may still appear in some reports, they won't contribute correctly to metrics like Average engagement time or Engaged sessions"
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "Visitors who only view one page are counted with a duration of 0 seconds rather than excluded."
      - "time spent on a page in an inactive tab is not counted, and visitors who bounce are included rather than ignored"
  - url: https://developer.matomo.org/guides/tracking-javascript-guide
    quotes:
      - "a visit containing only one page view has a visit duration of 0 seconds"
      - "By default, Matomo sends a heartbeat request only if at least 15 seconds have passed"
      - "help Matomo record time spent on individual pages, including the final page of a visit"
  - url: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
    quotes:
      - "Landing page report with a filter to include only sessions from google organic"
---

Engagement time is how long a page was actually in front of someone. GA4 adds up the seconds your site was in the foreground of the visitor's device.[^1] A tab left open behind another one adds nothing.

The number tells you whether people stayed. It does not tell you whether they were satisfied: a visitor who finds a phone number in eight seconds has been served well.

## The same traffic, two averages

GA4 divides the total in different ways in different reports. Google's own API recipes for rebuilding the standard reports show it:[^2]

| Report | Calculation |
|---|---|
| Pages and screens | Engagement time ÷ active users |
| User acquisition | Engagement time ÷ active users |
| Traffic acquisition | Engagement time ÷ sessions |
| Landing page | Engagement time ÷ sessions |

Someone who visits three times counts once in the first two and three times in the others, so the per-user figure is normally the higher one. Name the divisor in any report you send. Neither figure is time per page view: a person who opens the same page four times adds all four readings to one user.

## Other tools measure something else

| Tool | A visit with one page view |
|---|---|
| Plausible, visit duration | Counted as 0 seconds[^4] |
| Plausible, time on page | Measured, without time in an inactive tab[^4] |
| Matomo, by default | Visit duration of 0 seconds[^5] |
| Matomo 6 with the heartbeat timer | Final page is timed too, once the visitor has been active for 15 seconds (adjustable)[^5] |

[Universal Analytics](doc:universal-analytics/reference/sessions-and-metrics#session-duration-and-time-on-page) worked from the gaps between hits. A jump or drop on the day you changed tools is therefore the change of method, not of readers.

## When the number is suspiciously low

Events you send from a server need the `engagement_time_msec` and `session_id` parameters. Without them they can appear in reports yet not count properly toward average engagement time or engaged sessions.[^3] See [Measurement Protocol](doc:google-analytics/setup/measurement-protocol).

## Use it on search traffic

Open GA4's Landing page report and filter it to sessions from google / organic, which is what Google suggests for judging how useful a page is to searchers.[^6] Then compare pages of the same kind with each other, or one page with itself before and after a rewrite. Do not borrow a benchmark: the right length of a visit depends on what the page is for.

A long page with a very short time deserves a look at the queries that bring people to it. If the queries fit, read the page on a phone before you rewrite it.

Whether Google uses engagement in ranking is covered under [user experience metrics](doc:concepts/seo/user-experience-metrics).
