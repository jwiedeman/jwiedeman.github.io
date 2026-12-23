---
title: 'Segment'
summary: 'A customer data pipeline owned by Twilio. You record events once, and it copies them to your analytics, ad and email tools and to your own data warehouse.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/getting-started/01-what-is-segment
    quotes:
      - 'Segment then translates the content of those messages into different formats for use by other tools (called Destinations)'
      - 'The Segment servers also archive a copy of the data, and can send data to your storage systems'
      - 'Segment maintains a catalog of 400+ destinations where you can send your data'
      - 'Cloud-mode is where the library sends the data directly to the Segment servers which then translate and forward it.'
      - 'Device-mode is where the library sends the data both directly to the Segment servers, and also to the servers for the destination tool.'
      - 'Use Engage, Twilio''s marketing automation tool, to build marketing campaigns personalized to your audience.'
  - url: https://www.twilio.com/docs/segment/connections/find-writekey
    quotes:
      - 'The write key is a unique identifier for each source.'
  - url: https://www.twilio.com/docs/segment/connections/storage/warehouses/warehouse-syncs
    quotes:
      - 'Once a day (every 86,400 seconds)'
      - 'Up to 24 times a day.'
  - url: https://www.twilio.com/docs/segment/connections/spec/common
    quotes:
      - 'A pseudo-unique substitute for a User ID, for cases when you don''t have an absolutely unique identifier.'
      - 'Unique identifier for the user in your database.'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
    quotes:
      - 'MTU stands for "monthly tracked user".'
      - 'Segment counts the number of unique userIds, and then adds the number of unique anonymousIds that were not associated with a userId during the billing period.'
  - url: https://www.twilio.com/docs/segment/unify
    quotes:
      - 'Use Segment Unify, formerly known as Profiles, for a complete view of your customers.'
      - 'Unify is an add-on to Segment Connections Business Tier. It''s also a required add-on for Twilio Engage.'
  - url: https://www.twilio.com/docs/segment/protocols
    quotes:
      - 'Protocols is a premium add-on feature available to Business Tier customers'
  - url: https://www.twilio.com/docs/segment/guides/segment-vs-tag-managers
    quotes:
      - 'They carry out rules that marketers create for each tag, like firing an ad channel pixel when that network refers a website visitor.'
      - 'You don''t need to set up special parameters for each tool'
  - url: https://www.twilio.com/en-us/products/connections/pricing
    quotes:
      - 'Business is custom volume — contact sales for a quote.'
      - 'Regional Segment (EU or US)'
  - url: https://www.twilio.com/docs/segment/connections/destinations/destination-filters
    quotes:
      - 'Destination filters are only available to Business Tier customers.'
  - url: https://www.twilio.com/docs/segment/guides/what-is-replay
    quotes:
      - 'Replays are available only for Business Tier customers'
  - url: https://www.twilio.com/docs/segment/privacy/consent-management
    quotes:
      - 'FREE x TEAM x BUSINESS ✓'
      - 'enforces those preferences by only routing events to the categories consented to by an end user'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'Your users have control over what gets loaded on their pages and can use plugins or browser settings to block third-party scripts, including Segment.'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
    quotes:
      - 'Segment returns a 200 response for all API requests except errors caused by large payloads and JSON errors'
  - url: https://www.twilio.com/docs/segment/privacy/data-retention-policy
    quotes:
      - 'Segment unrecoverably deletes the workspace after 30 days of inactivity'
---

Segment sits between your site and the tools that want its data. Your developers write one call, such as `analytics.track('Order Completed', {...})`, and Segment translates it for every tool you have switched on.[^1] Adding or replacing a tool is then mostly a setting, not a rewrite of your tracking code.

Segment is a pipe, not an analytics tool. You read the results in whatever tools you connect.

## How it works

1. A **source** is one place data comes from: a website, an app, a server. Each has its own **write key**.[^2]
2. Your code sends a small set of [calls](doc:segment/reference/events) to the source: `page`, `track`, `identify`, `group`.
3. Segment archives a copy, then forwards the call to each **destination** you enabled. Its catalog lists several hundred.[^1]
4. If you connect a [warehouse](doc:segment/use/warehouses), such as BigQuery or Snowflake, the raw events are loaded there between once and 24 times a day, depending on your plan.[^3]

Some destinations receive the data from Segment's servers (cloud-mode). Others also receive it straight from the visitor's browser or phone (device-mode).[^1] That choice affects page speed, ad blockers, consent and filtering, so read [Destinations](doc:segment/setup/destinations) before you switch any on.

## Words you will meet

| Word | Meaning |
|---|---|
| Workspace | Your account. Sources, destinations, people and the bill belong to it |
| Write key | Identifies a source.[^2] On a website, anyone can read it in the page |
| Anonymous ID | A stand-in ID for someone you cannot name yet[^4] |
| User ID | Your own database ID for a person[^4] |
| Trait | A fact about a person or company, such as `plan` |
| Property | A detail of an event, such as `revenue` |
| MTU | Monthly tracked user, the unit [you pay for](doc:segment/admin/plans)[^5] |
| Connections | The pipeline this book covers. Unify (profiles), Engage (campaigns) and [Protocols](doc:segment/use/protocols) (data rules) are add-ons to it[^6][^7] |

## Who it suits

- Companies that send the same events to three or more tools and are tired of keeping separate snippets in step.
- Products with logged-in users on web, app and server, where one person must look the same everywhere.
- Teams that want raw events in a warehouse without building the pipeline.

## When to use something else

- **You only need to place marketing tags.** Tag managers are built for marketers who write rules such as "fire this pixel on that page".[^8] Segment expects developers to write tracking calls.
- **You have a lot of anonymous traffic.** Billing counts people, including visitors who never log in.[^5] A popular blog can cost more than a busy product.
- **You use one analytics tool.** Install that tool directly. Segment adds cost and another place for data to go missing.
- **You need consent categories, EU storage, destination filters or replays on a small budget.** All four need the Business plan,[^9][^10][^11][^12] which is quoted by sales and has no public price.[^9]

## What surprises people

- Visitors' ad blockers can block Segment itself,[^13] and then every browser-side tool behind it goes quiet at once.
- The API answers `200 OK` to most events it does not accept.[^14] [Check the Debugger](doc:segment/troubleshoot/debugging), not the response.
- A free workspace with no events and no activity for 30 days is deleted.[^15] See [Data retention](doc:segment/admin/data-retention).

Start with [a tracking plan](doc:segment/setup/plan), then [install](doc:segment/setup/install).
