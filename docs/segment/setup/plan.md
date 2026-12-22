---
title: "Plan your tracking"
summary: "Decide the user ID, the event names and the number of sources before writing code, because names are copied into every connected tool and are hard to change later."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/spec/identify
    quotes:
      - 'Segment recommends using database IDs, in uuidv4 format, instead of email addresses or usernames because database IDs never change.'
      - 'Instead of using an email address or a username as a User ID, send them along as custom traits.'
  - url: https://www.twilio.com/docs/segment/protocols/tracking-plan/best-practices
    quotes:
      - 'Segment recommends starting with fewer events that are directly tied to one of your business objectives.'
      - 'Segment recommends Title Case for event names and snake_case for property names.'
      - 'Avoid adding values to event names that could be a property.'
  - url: https://www.twilio.com/docs/segment/connections/spec/track
    quotes:
      - 'Segment recommends event names built from a noun and past-tense verb'
      - 'We map these events to tools that support them whenever possible.'
  - url: https://www.twilio.com/docs/segment/connections/storage/warehouses/schema
    quotes:
      - 'Segment creates tables for each of your custom events in your warehouse'
      - 'Instead of recording events like "Ordered Product 15", use a single property'
  - url: https://www.twilio.com/docs/segment/connections/sources/schema/schema-unique-limits
    quotes:
      - 'only the first 4,000 events will be visible on the Schema page for a given Source'
  - url: https://www.twilio.com/docs/segment/guides/how-to-guides/collect-on-client-or-server
    quotes:
      - 'Things like page views, button clicks, page scroll length'
      - 'Things like UTM tags, operating system, device type'
      - 'Some destinations can only accept data when the event is sent from the browser.'
      - 'Server-side tracking tends to be more accurate than user devices'
      - 'Any data you don''t want exposed to users should be sent server-side.'
      - 'things that need to be calculated from a database query'
  - url: https://www.twilio.com/docs/segment/guides/duplicate-data
    quotes:
      - 'Segment deduplicates on the event''s messageId, not on the contents of the event payload.'
      - 'Segment''s libraries all generate messageIds for each event payload'
  - url: https://www.twilio.com/docs/segment/segment-app/set-up-envs
    quotes:
      - 'set up one workspace and make each of these environments a different source'
      - 'Segment bills per workspace'
      - 'For each source, you also get to choose which integrations you want it to send data to.'
  - url: https://www.twilio.com/docs/segment/connections/sources
    quotes:
      - 'Create a source for each website or app you want to track.'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
    quotes:
      - 'all the events from the same userId only generate one MTU, regardless of the source it came from'
  - url: https://www.twilio.com/en-us/products/connections/pricing
    quotes:
      - 'Free: Testing or small projects for 1,000 visitors, 2 sources, one warehouse destination.'
  - url: https://www.twilio.com/docs/segment/protocols
    quotes:
      - 'Protocols is a premium add-on feature available to Business Tier customers'
      - 'Any event or property that does not match the tracking plan will generate a violation.'
      - 'we offer strict controls to block non-conforming events'
order: 1
---

A mistake in one analytics tool stays in that tool. A mistake in Segment is copied to all of them, and to your warehouse. Settle these four things first.

## 1. What identifies a person

Use the ID from your own database. Do not use an email address or username: people change them, and the person then becomes two. Send the email as a trait. Segment recommends random IDs in UUID form.[^1]

## 2. What you record

Start with a few events that answer a question someone has.[^2] For each, write down:

| Field | Example |
|---|---|
| Event name | `Trial Started` |
| When it fires | After the server creates the trial |
| Properties and types | `plan` (text), `trial_days` (number) |
| Sent from | Server |
| Who uses it | Growth team |

Name events as object then past-tense verb,[^3] in title case, and properties in snake case:[^2] `Article Saved`, not `save_click`. Where a [standard event](doc:segment/reference/events) exists, use its exact name and property names, because Segment maps those to the tools that support them.[^3]

Never build a value into the name.[^2] `Viewed Product 15` creates a new event, and a new warehouse table, for each product. Use one event with a `product_id` property.[^4] The source's **Schema** page also stops listing new names after the first 4,000.[^5]

## 3. Browser or server

Segment's own split is close to this:[^6]

| Send from the browser | Send from the server |
|---|---|
| Page views, clicks, scrolls | Payments |
| Anything needing campaign parameters or device details | Anything you would be upset to lose |
| Events for tools that only work in the browser | Values from your database, or private data |

Pick one place for each event. The same event sent from both is counted twice, because the two copies have different message IDs and Segment compares nothing else.[^7]

## 4. How many sources

Make one source for each site or app,[^9] one for your server, and separate ones for testing. Keep them all in one workspace:[^8] billing is per workspace,[^8] and a person seen in several sources is counted once if they share a user ID.[^10]

Each source has its own list of destinations,[^8] so point test sources at test accounts of your tools, or leave the destinations off. The free plan allows only [[fact:segment#free_sources]] sources,[^11] so one site plus one test source uses it up.

## Keep the plan enforced

On any plan, a shared spreadsheet and code review will do. The [Protocols](doc:segment/use/protocols) add-on, sold to Business customers, checks incoming events against the plan and can block those that do not match.[^12]
