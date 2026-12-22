---
title: 'Warehouses'
summary: 'Segment loads raw events into your own database on a schedule. How often, what tables you get, and the naming rules that cause trouble.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/storage/warehouses/warehouse-syncs
    quotes:
      - 'Once a day (every 86,400 seconds)'
      - 'Twice a day (every 43,200 seconds)'
      - 'Up to 24 times a day.'
      - 'The warehouse product is not designed for real-time data'
      - 'Go to Connections > Destinations and choose the warehouse destination you want to view the sync history for.'
      - 'Common reasons a sync might fail at this step include a blocked VPN or IP, a warehouse that isn''t set to be publicly accessible, or an issue with user permissions or credentials.'
      - 'the next sync attempts to sync any data that was not successfully synced in the prior run'
  - url: https://www.twilio.com/en-us/products/connections/pricing
    quotes:
      - 'Warehouses 1 Warehouse 1 Warehouse Unlimited Sync frequency 1 per day 2 per day Custom schedule'
  - url: https://www.twilio.com/docs/segment/connections/sources/debugger
    quotes:
      - 'For a reliable, complete record of all events, set up a Warehouse or Amazon S3 destination.'
  - url: https://www.twilio.com/docs/segment/privacy/user-deletion-and-suppression
    quotes:
      - 'Redshift BigQuery Postgres Snowflake'
  - url: https://www.twilio.com/docs/segment/connections/storage/warehouses/schema
    quotes:
      - '<source>.<collection>.<property>'
      - 'Identify calls are upserted on user_id into this table'
      - 'IN BETA A table with unique Group method calls.'
      - 'This table includes standardized properties that are all common to all events'
      - 'For Track calls, each event like Signed Up or Order Completed also has its own table'
      - 'All schemas convert collection and property names from CamelCase to snake_case'
      - 'Column address_street with value "6th Street"'
      - 'The warehouse connector stringifies all properties that contain a nested array'
      - 'Segment creates and populates a column only when it receives a non-null value from the source.'
      - 'Segment discards properties with the same name as the reserved column name (for example, user_id)'
      - 'Instead of recording events like "Ordered Product 15", use a single property'
      - 'Segment sets the string column length limit at 512 characters and truncates longer strings.'
      - 'Data types are set up in your warehouse based on the first value that comes in from a source.'
      - 'resulting in a loss of precision'
      - 'received_at does not ensure chronology of events. For queries based on event chronology, use timestamp.'
  - url: https://www.twilio.com/docs/segment/guides/duplicate-data
    quotes:
      - 'Segment deduplicates messages going into a Warehouse (including Profiles Sync data) based on the messageId, which is the id column in a Segment Warehouse.'
  - url: https://www.twilio.com/docs/segment/connections/storage/warehouses/faq
    quotes:
      - 'Segment loads up to two months of your historical data when you connect a warehouse.'
      - 'For full historical backfills you''ll need to be a Segment Business plan customer.'
      - 'Users with workspaces in the EU must allowlist 3.251.148.96/29.'
      - 'It''s not possible to have different sources feed data into the same schema in your warehouse.'
  - url: https://www.twilio.com/docs/segment/connections/spec/common
    quotes:
      - 'These queued events won''t be sent until the app is re-opened'
order: 2
---

A warehouse, or an Amazon S3 copy, holds the complete record of your events,[^3] so it is where you settle arguments between tools. BigQuery, Snowflake, Redshift and Postgres are among those supported.[^4]

| Plan | Warehouses[^2] | Loads[^1] |
|---|---|---|
| Free | 1 | Once a day |
| Team | 1 | Twice a day |
| Business | Unlimited | Up to 24 times a day |

It is never live.[^1] For "what happened in the last hour" use the [Debugger](doc:segment/troubleshoot/debugging) or a streaming destination. A new warehouse starts with up to two months of history; loading all of it needs the Business plan.[^7]

## Tables

Each source gets its own schema.[^7]

| Table[^5] | Holds |
|---|---|
| `identifies` | Every identify call |
| `users` | The latest traits for each user ID |
| `groups`, `accounts` | Every group call; the latest traits for each group (`accounts` is marked beta) |
| `pages`, `screens` | Page and screen calls |
| `tracks` | Every track call, without its own properties |
| One per event, such as `order_completed` | That event with a column for each property |

## Rules that cause trouble

These come from Segment's schema rules.[^5]

- Names become snake case: `Order Completed` is the table `order_completed`.
- Objects become columns (`address_street`). **Lists become text**, so the products in an order arrive as one string you must parse.
- Text is cut at 512 characters. A long list of products may not survive whole.
- A column takes its type from the first value that arrives. If a price first arrives as `20`, the column is made for whole numbers and later cents are lost until support changes the type.
- A column appears only when a value arrives. A property that has always been empty has no column.
- A property named like a built-in column, such as `user_id`, is thrown away.
- Names built from values make a table for each value. See [Plan your tracking](doc:segment/setup/plan).

Segment removes repeats by message ID, the `id` column.[^6] Two events with different IDs stay, even if they describe the same order.

Events can arrive late, for example when a phone app was closed before it sent them.[^8] Filter queries by `received_at` to find what is new, and report by `timestamp`, when the event happened.[^5]

## If a load fails

Open **Connections → Destinations**, choose the warehouse, then the source, to see each load with its errors. The common causes are a firewall blocking Segment, a warehouse that is not reachable from outside, and a database user without the right permissions. The next load retries what failed.[^1] Segment lists the [addresses to allow](https://www.twilio.com/docs/segment/connections/storage/warehouses/faq) through your firewall, which differ between the US and the EU.[^7]
