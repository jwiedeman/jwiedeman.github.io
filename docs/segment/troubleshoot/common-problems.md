---
title: Common problems
summary: The Segment faults people meet most, as symptom, cause and fix, from silent rejections and doubled events to a jump in billed users and campaign data that disappears.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
  - https://www.twilio.com/docs/segment/guides/duplicate-data
  - https://www.twilio.com/docs/segment/connections/spec/common
  - https://www.twilio.com/docs/segment/connections/sources/schema/schema-unique-limits
  - https://www.twilio.com/docs/segment/privacy/data-retention-policy
order: 2
---

To find where an event is lost, follow [Debugging](doc:segment/troubleshoot/debugging) first.

## Nothing arrives

| Cause | Fix |
|---|---|
| Wrong write key, or the key of another source | Copy it again from [[fact:segment#write_key_path]] |
| EU workspace, events sent to the US address (or the reverse) | Server and mobile libraries must use the [EU endpoint](doc:segment/setup/server-side#old-events-and-the-eu) |
| Server event with neither `userId` nor `anonymousId` | Send one. The API still replies `200` |
| Snippet blocked by an ad blocker or content policy | Allow the hosts in your [content security policy](doc:segment/setup/install#content-security-policy); consider a proxy |
| `load` never called because consent never fired | Check your [consent code](doc:segment/setup/consent) |
| `disable: true` left in from testing | Remove it from the [load options](doc:segment/reference/load-options) |

## Some destinations get nothing

The Debugger shows the event but the tool does not.

- **The destination is off, or attached to a different source.** A destination receives only the sources it is connected to.
- **No mapping matches.** Newer destinations send only events a mapping selects. Add one or widen the trigger.
- **The `integrations` option names it as false**, or `All: false` is set. A value in code also overrides a schema integration filter.
- **A consent category blocks it**, or the event carries no consent for that category.
- **Google Analytics ignores server page calls without `url`**, and Amplitude does not receive page calls unless you turn them on in its settings.

## Every event counted twice

| Cause | Fix |
|---|---|
| The tool's own snippet is still on the page as well as the Segment destination | Remove the tool's snippet |
| The same event sent from browser and server | Choose one; the two copies have different message IDs, so Segment keeps both |
| A single-page app calls `page()` in the snippet and again in the router | Remove the one in the snippet |
| The confirmation page reloads | Send orders from the server, or remember they were sent. Segment removes repeats by `messageId` only |

## Billed users jump

- **`reset()` called too often**, for example on every page for logged-out visitors. Each call makes a new anonymous ID.
- **Identity overwritten** by `analytics.user().anonymousId(...)` or `identify` with a new ID. Check the value is empty before setting it.
- **A new domain or an iframe**, which gets its own anonymous ID.
- **Bots and crawlers** that run JavaScript.
- **`disableClientPersistence: true`**, which gives every page view a new ID.

See [Plans and billing](doc:segment/admin/plans#what-raises-the-count).

## The numbers do not match the tool's

Each tool counts users and sessions its own way, and some reject what Segment sends. Expect differences. The [warehouse](doc:segment/use/warehouses) holds what Segment actually received, so use it to tell which side lost data.

## Campaign data is missing

UTM values are read only on the landing page and are not carried to later events. See [Campaign data](doc:segment/setup/track-events#campaign-data). Some Safari versions strip query parameters, which removes them before Segment sees them. An empty `campaign` object means the address had parameters but none were UTM.

## Events have dates in the past or future

Segment corrects the browser's clock using the time the request was sent and received. Dates are still wrong when a phone queued events offline, when someone set `timestamp` by hand, or when a bot sends a fake one. Report by `timestamp`; find new rows by `received_at`.

## An event is missing from the Schema page

The Schema page lists only the first 4,000 event names and 300 properties per event. Events beyond that are still delivered. Clear old entries under **Settings → Schema Configuration**.

## Warehouse users lost their old traits

Segment deletes user records not updated within its [retention period](doc:segment/admin/data-retention#the-record-purge-that-changes-your-warehouse), then overwrites the warehouse row when the person returns. Send all traits in every identify call.

## A cookie warning names segment.com

It comes from cookies Segment's own website set when you visited it. Your visitors do not see it unless they also visited segment.com.
