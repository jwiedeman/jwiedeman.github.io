---
title: "Plan your tracking"
summary: "Decide the user ID, the event names and the number of sources before writing code, because names are copied into every connected tool and are hard to change later."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/spec/track
  - https://www.twilio.com/docs/segment/connections/spec/identify
  - https://www.twilio.com/docs/segment/segment-app/set-up-envs
  - https://www.twilio.com/docs/segment/connections/storage/warehouses/schema
  - https://www.twilio.com/docs/segment/guides/how-to-guides/collect-on-client-or-server
  - https://www.twilio.com/docs/segment/connections/sources/schema/schema-unique-limits
order: 1
---

A mistake in one analytics tool stays in that tool. A mistake in Segment is copied to all of them, and to your warehouse. Settle these four things first.

## 1. What identifies a person

Use the ID from your own database. Do not use an email address or username: people change them, and the person then becomes two. Send the email as a trait. Segment recommends random IDs in UUID form.

## 2. What you record

Start with five to ten events that answer a question someone has. For each, write down:

| Field | Example |
|---|---|
| Event name | `Trial Started` |
| When it fires | After the server creates the trial |
| Properties and types | `plan` (text), `trial_days` (number) |
| Sent from | Server |
| Who uses it | Growth team |

Name events as object then past-tense verb, in title case: `Article Saved`, not `save_click`. Segment's own events follow this pattern. Where a [standard event](doc:segment/reference/events) exists, use its exact name and property names, because destinations recognize them.

Never build a value into the name. `Viewed Product 15` creates a new event, and a new warehouse table, for each product. Use one event with a `product_id` property.

## 3. Browser or server

| Send from the browser | Send from the server |
|---|---|
| Page views, clicks, scrolls | Payments, refunds, renewals |
| Anything needing campaign parameters or device details | Anything you would be upset to lose |
| Events for tools that only work in the browser | Values from your database, or private data |

Pick one place for each event. The same event sent from both is counted twice, because the two copies have different message IDs.

## 4. How many sources

Make one source for each site, app or server, and separate ones for testing. Keep them all in one workspace: billing is per workspace, and a person seen in several sources is counted once if they share a user ID.

Point test sources at test accounts of your tools, or leave the destinations off. The free plan allows only two sources, so one site plus one test source uses it up.

## Keep the plan enforced

On any plan, a shared spreadsheet and code review will do. The paid [Protocols](doc:segment/use/protocols) add-on checks incoming events against the plan and can block those that do not match.
