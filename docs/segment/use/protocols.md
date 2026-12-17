---
title: "Protocols"
summary: "A paid Business add-on that checks events against a written tracking plan and can block or fix those that do not match."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/protocols
  - https://www.twilio.com/docs/segment/protocols/enforce/schema-configuration
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
  - https://www.twilio.com/en-us/products/connections/pricing
order: 3
---

Protocols has four parts: the tracking plan, violations (a list of events that break it), blocking, and transformations that rename events or properties without a code change.

## Roll it out in this order

1. Write the plan for events you already send. You can export the source's schema as a CSV to compare.
2. Connect the plan to a source. Nothing is blocked yet; violations are only listed.
3. Fix the code, or the plan, until violations are rare.
4. Turn on blocking under the source's **Settings → Schema Configuration**.

Blocking earlier loses real data. **Blocked events are gone for good** unless you forward them to a separate source. Forwarding adds one tracked user in total on normal plans, but adds to the count on plans billed by API calls.

## What blocking covers

| Setting | Device-mode destinations | Cloud-mode and warehouses |
|---|---|---|
| Block events not in the plan | Yes | Yes |
| Remove properties not in the plan | **No** | Yes |
| Block events with wrong types or missing fields | **No** | Yes |

Names must match exactly, capitals included. A plan listing `Subscription Cancelled` blocks `subscription_cancelled`.

Blocked events do not count toward your bill.

Without Protocols, the free alternative is to test events in your own build. Segment's Typewriter tool, which generates typed functions from a plan, needs a Protocols plan as its input.
