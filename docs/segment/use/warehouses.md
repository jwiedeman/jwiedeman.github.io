---
title: "Warehouses"
summary: "Segment loads raw events into your own database on a schedule. How often, what tables you get, and the naming rules that cause trouble."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/storage/warehouses/warehouse-syncs
  - https://www.twilio.com/docs/segment/connections/storage/warehouses/schema
  - https://www.twilio.com/docs/segment/guides/duplicate-data
  - https://www.twilio.com/en-us/products/connections/pricing
order: 2
---

A warehouse is the one destination that holds every event as it was sent, so it is where you settle arguments between tools. BigQuery, Snowflake, Redshift, Postgres and others are supported.

| Plan | Warehouses | Loads |
|---|---|---|
| Free | 1 | Once a day |
| Team | 1 | Twice a day |
| Business | Unlimited | Up to hourly |

It is never live. For "what happened in the last hour" use the Debugger or a streaming destination.

## Tables

Each source becomes a schema (a dataset in BigQuery).

| Table | Holds |
|---|---|
| `identifies` | Every identify call |
| `users` | The latest traits for each user ID |
| `groups`, `accounts` | Every group call; the latest traits for each group |
| `pages`, `screens` | Page and screen calls |
| `tracks` | Every track call, without its own properties |
| One per event, such as `order_completed` | That event with a column for each property |

## Rules that cause trouble

- Names become snake case: `Order Completed` is the table `order_completed`.
- Objects become columns (`address_street`). **Lists become text**, so the products in an order arrive as one string you must parse.
- A column appears only when a value arrives. A property that has always been empty has no column.
- A property named like a built-in column, such as `user_id`, is thrown away.
- Names built from values make a table for each value. See [Plan your tracking](doc:segment/setup/plan).
- Segment removes repeats by message ID, the `id` column. Two events with different IDs stay, even if they describe the same order.

Events can arrive late when a phone was offline. Filter queries by `received_at` to find what is new, and report by `timestamp`, when the event happened.

## If a load fails

Open **Connections → Destinations**, choose the warehouse, then the source, to see each load with its errors. The common causes are a firewall blocking Segment, and a database user without the right permissions. The next load retries what failed.
