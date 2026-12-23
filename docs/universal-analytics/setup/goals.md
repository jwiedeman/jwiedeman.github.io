---
title: Goals and funnels
summary: A goal marked a visit as successful. There were four types, 20 per view, and each counted at most once per session.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/1012040
    quotes:
      - "Goals fall into one of 4 types, listed in the table below"
      - "Sessions that lasts a specific amount of time or longer"
      - "A user views a specific number of pages or screens"
      - "Smart Goals are specifically designed to help Google Ads advertisers who may not have enough conversions"
      - "Analytics automatically evaluates your website or app visits and assigns each a score"
      - "Goals apply to the data you collect after the goal has been created."
      - "Goals are configured at the view level."
      - "Goals can't be deleted, but you can stop recording data for a goal."
      - "you can change the goal name and type if you want to reuse a specific goal"
      - "When you set up a goal, you have the option of assigning a monetary amount to the conversion."
      - "With a Destination goal, you can specify the path you expect traffic to take. This path is called a funnel."
      - "Analytics can record where users enter and exit the path on the way towards your goal"
      - "You might also see a lot of traffic skipping steps"
      - "Goals are limited to 20 per reporting view."
  - url: https://analytics.googleblog.com/2009/10/google-analytics-now-more-powerful.html
    quotes:
      - "Two new goal types allow you to measure user engagement"
      - "set thresholds for Time on Site and Pages per Visit"
      - "you can now define up to 20 goals per profile"
      - "October 20, 2009"
  - url: https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/analytics.v3.json
    quotes:
      - "Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE."
      - "Determines if the first step in this goal is required."
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "UA counts only one conversion per session for each goal."
      - "if a user submits the form twice during the same session, only one conversion will be counted"
      - "ecommerce transactions because they're already counted as Once per event in UA"
      - "Google Analytics usually counts every instance of the key event"
      - "make sure the GA4 key event counting method is set to Once per session"
      - "If your Google Analytics key events are based on destination URLs or on UA events"
      - "it's not possible to duplicate a smart or duration goal using Google Analytics key events"
order: 3
---
There were four types of goal.[^1]

| Type | Reached when | Example |
|---|---|---|
| Destination | A page or screen loaded | `/thank-you` |
| Duration | The session lasted long enough | 10 minutes or more |
| Pages per session | Enough pages were viewed | 5 or more |
| Event | An [event](doc:universal-analytics/setup/track-events) matched, by category, action, label or value[^3] | Category equals `Video` |

Duration and pages-per-session goals arrived in October 2009, when the limit rose to [[fact:universal-analytics#goals_per_view]] per view.[^2] **Smart Goals** were separate: Google scored sessions and marked the best ones, for advertisers with too few real conversions.[^1]

## Rules that explain odd numbers

- **Once per session.** Two form submissions in one visit counted as one. Ecommerce transactions were different: each one counted.[^4]
- **Not retroactive.** A goal counted from the day it was created.[^1]
- **Set per view.**[^1] Two views of the same property could report different conversion rates.
- **Never deleted.** A goal could be switched off or reused.[^1] If its meaning changed, old and new counts sat in the same column.
- **Value.** You could give a goal a money value, often an estimate.[^1] Check before quoting "goal value" as revenue.

## Funnels

A destination goal could list the pages expected before it. The funnel reports showed where people joined and left that path, and many skipped steps.[^1] A setting could make the first step required.[^3]

## In GA4

Goals became [key events](doc:google-analytics/setup/key-events).

- GA4 normally counts every occurrence. To match an old goal, set the key event's counting method to once per session.[^4]
- A destination goal becomes an event for that page, marked as a key event.[^4]
- Duration goals and Smart Goals have no exact equivalent.[^4]
