---
title: "Segment"
summary: "A customer data pipeline owned by Twilio. You record events once, and it copies them to your analytics, ad and email tools and to your own data warehouse."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/getting-started/01-what-is-segment
  - https://www.twilio.com/docs/segment/guides/segment-vs-tag-managers
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
  - https://www.twilio.com/docs/segment/connections/destinations
  - https://www.twilio.com/docs/segment/guides/what-is-replay
  - https://www.twilio.com/en-us/products/connections/pricing
---

Segment sits between your site and the tools that want its data. Your developers write one call, such as `analytics.track('Order Completed', {...})`, and Segment translates it for every tool you have switched on. Adding or replacing a tool is then a setting, not a code change.

Segment does not give you reports. You read the results in whatever tools you connect.

## How it works

1. A **source** is one place data comes from: a website, an app, a server. Each has its own **write key**.
2. Your code sends a small set of calls to the source: `page`, `track`, `identify`, `group`.
3. Segment stores a copy, then forwards the call to each **destination** you enabled. Segment lists several hundred.
4. If you connect a **warehouse**, such as BigQuery or Snowflake, the raw events are loaded there once a day or more often.

Some destinations receive the data from Segment's servers (cloud-mode). Others have their own script loaded in the visitor's browser (device-mode). That choice affects page speed, ad blockers, consent and filtering, so read [Destinations](doc:segment/setup/destinations) before you switch any on.

## Words you will meet

| Word | Meaning |
|---|---|
| Workspace | Your account. Sources, destinations, people and the bill belong to it |
| Write key | Identifies a source. It is visible in the page on a website |
| Anonymous ID | A random ID given to each browser or device |
| User ID | Your own ID for a person, set when they log in |
| Trait | A fact about a person or company, such as `plan` |
| Property | A detail of an event, such as `revenue` |
| MTU | Monthly tracked user, the unit [you pay for](doc:segment/admin/plans) |
| Connections | The pipeline this book covers. Unify (profiles), Engage (campaigns) and Protocols (data rules) are separate products on top |

## Who it suits

- Companies that send the same events to three or more tools and are tired of keeping separate snippets in step.
- Products with logged-in users on web, app and server, where one person must look the same everywhere.
- Teams that want raw events in a warehouse without building the pipeline.

## When to use something else

- **You only need to place marketing tags.** A tag manager is cheaper and easier for a marketer to run. Segment expects developers to write tracking calls and it sets no rules such as "fire on this button".
- **You have a lot of anonymous traffic.** Billing counts people, including visitors who never log in. A popular blog can cost more than a busy product.
- **You use one analytics tool.** Install that tool directly. Segment adds cost and another place for data to go missing.
- **You need consent enforcement, EU storage, destination filters or replays on a small budget.** All four need the Business plan, which has no public price.
- **You must host it yourself.** Segment runs only on Twilio's infrastructure.

## What surprises people

- Ad blockers can block Segment itself, and then every browser-side tool behind it goes quiet at once.
- The API answers `200 OK` to most events it later rejects. [Check the debugger](doc:segment/troubleshoot/debugging), not the response.
- An unused free workspace is deleted after 30 days. See [Data retention](doc:segment/admin/data-retention).

Start with [a tracking plan](doc:segment/setup/plan), then [install](doc:segment/setup/install).
