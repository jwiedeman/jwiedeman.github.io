---
title: Goals and funnels
summary: A goal marked a visit as successful. There were four types, 20 per view, and each counted at most once per session.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/1012040
  - https://support.google.com/analytics/answer/11986666
  - https://analytics.googleblog.com/2009/10/google-analytics-now-more-powerful.html
order: 3
---

| Type | Reached when | Example |
|---|---|---|
| Destination | A page or screen loaded | `/thank-you` |
| Duration | The session lasted long enough | 10 minutes or more |
| Pages per session | Enough pages were viewed | 5 or more |
| Event | An [event](doc:universal-analytics/setup/track-events) matched | Category equals `Video` |

Duration and pages-per-session goals arrived in October 2009, when the limit rose to [[fact:universal-analytics#goals_per_view]] per view. **Smart Goals** were separate: Google scored sessions and marked the best ones, for advertisers with too few real conversions.

## Rules that explain odd numbers

- **Once per session.** Two form submissions in one visit counted as one. Ecommerce transactions were different: each one counted.
- **Not retroactive.** A goal counted from the day it was created.
- **Set per view.** Two views of the same property could report different conversion rates.
- **Never deleted.** A goal could be switched off or reused. If its meaning changed, old and new counts sat in the same column.
- **Value.** You could give a goal a money value, often an estimate. Check before quoting "goal value" as revenue.

## Funnels

A destination goal could list the pages expected before it. The funnel only affected the funnel reports. The goal itself was counted however the visitor arrived.

## In GA4

Goals became [key events](doc:google-analytics/setup/key-events).

- GA4 normally counts every occurrence. To match an old goal, set the key event's counting method to once per session.
- A destination goal becomes an event created from `page_view` with a condition on the address.
- Duration goals and Smart Goals have no exact equivalent.
