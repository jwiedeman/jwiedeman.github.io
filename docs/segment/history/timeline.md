---
title: Timeline
summary: Segment began in 2011 as a Y Combinator startup, turned its open-source analytics.js library into a business, was bought by Twilio in 2020, and replaced its original website library in 2023.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.ycombinator.com/companies/segment
  - https://www.ycombinator.com/blog/qa-with-peter-reinhardt-cofounder-of-segment
  - https://github.com/segmentio/analytics.js
  - https://github.com/segmentio/analytics-next
  - https://www.twilio.com/press/releases/twilio-completes-acquisition-segment-market-leading-customer-data-platform
  - https://techcrunch.com/2020/11/02/twilio-wraps-3-2b-purchase-of-segment-after-warp-speed-courtship/
  - https://www.sec.gov/Archives/edgar/data/1447669/000144766921000070/twlo-20201231.htm
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/upgrade-to-ajs2
  - https://www.twilio.com/docs/segment/unify
  - https://www.twilio.com/docs/segment/privacy/data-retention-policy
order: 1
---

| Date | Event |
|---|---|
| 2011 | Founded by Peter Reinhardt, Ilya Volodarsky, Ian Storm Taylor and Calvin French-Owen; part of Y Combinator's Summer 2011 batch |
| June 2012 | The `segmentio/analytics.js` repository is created: one open-source script that sends the same calls to many analytics tools. The company was then known as Segment.io |
| September 2020 | Work starts on Analytics.js 2.0, published as `analytics-next` |
| 12 October 2020 | Twilio announces it will buy Segment for about $3.2 billion in stock |
| 2 November 2020 | The purchase closes. Segment becomes a Twilio division, still led by Reinhardt. Twilio's annual report puts the price paid at $3.0 billion |
| 28 February 2023 | The original Analytics.js ("Classic") is retired; Segment moves every website source to 2.0 from March 2023, with no way back |
| 2025 | Fixed retention periods take effect, ending unlimited storage of raw events |
| Today | Sold as Twilio Segment. Connections is the pipeline; Unify (formerly Profiles), Engage and Protocols are sold on top |

## Why it caught on

Before Segment, each analytics or marketing tool had its own snippet and its own way of naming events. Swapping one tool for another meant rewriting tracking code. Segment's idea was to write the calls once, in one format, and let configuration decide where they go. The same idea later grew into storing the raw events in the customer's own warehouse.

## What the Twilio years changed

The documentation now lives at `twilio.com/docs/segment`, and the product is sold under Twilio's name. Older articles and answers may use "Segment.io", old product names such as Profiles (now Unify), or old menu paths. The calls they describe usually still work; the screens and plans may not.

The founders' later careers and the company's funding rounds are left out here because we could not confirm them from primary sources.
