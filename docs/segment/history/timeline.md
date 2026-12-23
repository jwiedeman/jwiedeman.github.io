---
title: 'Timeline'
summary: 'Segment began in 2011 as a Y Combinator startup, published its open-source analytics.js library in 2012, was bought by Twilio in 2020, and replaced its original website library in 2023.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ycombinator.com/companies/segment
    quotes:
      - 'Founded:2011 Batch:Summer 2011'
      - 'Implement all of your event tracking with Segment''s single API instead of wrangling a new API for every new tool or database.'
  - url: https://www.ycombinator.com/blog/qa-with-peter-reinhardt-cofounder-of-segment
    quotes:
      - '4 founders originally, only 3 involved in the company for the past 3 years: Peter Reinhardt, Calvin French-Owen, Ilya Volodarsky.'
  - url: https://github.com/segmentio/analytics.js/blob/master/History.md
    quotes:
      - '0.1.0 - November 11, 2012'
  - url: https://github.com/segmentio/analytics.js
    quotes:
      - 'This repository was archived by the owner on Apr 28, 2022. It is now read-only.'
      - 'Be sure to check out the next generation of analytics.js!'
      - 'Analytics.js makes it easy to collect customer data and send it to many different tools using a single, unified API.'
  - url: https://techcrunch.com/2020/10/12/twilio-confirms-it-is-buying-segment-for-3-2b-in-an-all-stock-deal/
    quotes:
      - 'Twilio confirms it is buying Segment for $3.2B in an all-stock deal'
      - 'October 12, 2020'
  - url: https://www.twilio.com/press/releases/twilio-completes-acquisition-segment-market-leading-customer-data-platform
    quotes:
      - 'Segment will become a division of Twilio and will continue to be led by Segment CEO Peter Reinhardt'
  - url: https://www.sec.gov/Archives/edgar/data/1447669/000144766921000070/twlo-20201231.htm
    quotes:
      - 'We acquired Segment on November 2, 2020.'
      - 'we acquired Segment for a total purchase price of $3.0 billion'
      - 'includes certain shares of Class A common stock and assumed equity awards that are subject to future vesting'
      - 'our acquisitions of Segment.io, Inc. ("Segment")'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/upgrade-to-ajs2
    quotes:
      - 'Analytics.js Classic was deprecated on February 28, 2023. As of March 2023, Segment upgraded all sources to Analytics.js 2.0.'
      - 'It is no longer possible to revert to Analytics.js Classic.'
  - url: https://www.twilio.com/docs/segment/privacy/data-retention-policy
    quotes:
      - 'January 15, 2025 for Profile event data stores'
      - 'April 15, 2025 for Object Store data'
      - 'September 15, 2025 for Archive event data stores'
      - 'Segment no longer supports unlimited data retention'
  - url: https://www.twilio.com/docs/segment/unify
    quotes:
      - 'Use Segment Unify, formerly known as Profiles, for a complete view of your customers.'
  - url: https://www.twilio.com/docs/segment/guides/segment-vs-tag-managers
    quotes:
      - 'Segment collects this data once, then translates and sends it to every tool you use.'
  - url: https://news.ycombinator.com/item?id=4912076
    quotes:
      - 'Show HN: Analytics.js'
      - 'by ianstormtaylor on Dec 12, 2012'
order: 1
---

| Date | Event |
|---|---|
| 2011 | Founded, and part of Y Combinator's Summer 2011 batch.[^1] There were four founders; Peter Reinhardt, Calvin French-Owen and Ilya Volodarsky were still involved in 2018[^2] |
| 11 November 2012 | First release listed in the changelog of analytics.js, an open-source script that sends the same calls to many tools[^3][^4] |
| 12 December 2012 | Analytics.js is announced on Hacker News[^12] |
| 12 October 2020 | Twilio announces it will buy Segment for $3.2 billion in stock[^5] |
| 2 November 2020 | The purchase closes.[^7] Segment becomes a Twilio division, still led by Reinhardt[^6] |
| 28 April 2022 | The original analytics.js repository is archived, pointing readers to its successor, `analytics-next`[^4] |
| 28 February 2023 | The original library, by then called Analytics.js Classic, is deprecated. Segment moves every website source to version 2.0 from March 2023, with no way back[^8] |
| January to September 2025 | Segment starts enforcing fixed retention periods: 15 January for Unify profile events, 15 April for user and account records, 15 September for the event archive. Unlimited storage ends[^9] |

Twilio's annual report puts the price paid at $3.0 billion. The $3.2 billion figure included shares and equity awards that were still to vest.[^7]

## Why it caught on

Each analytics or marketing tool has its own snippet and its own way of naming events, so swapping one tool for another meant rewriting tracking code. Segment's idea was to write the calls once, in one format, and translate them for every tool.[^11]

## Old names you may meet

Older articles may say Segment.io, which was the company's legal name when Twilio bought it,[^7] or Profiles, which is now Unify.[^10] The documentation has moved to `twilio.com/docs/segment`. The calls those articles describe usually still work; check the screens, menus and plans against the current pages.
