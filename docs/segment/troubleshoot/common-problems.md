---
title: 'Common problems'
summary: 'The Segment faults people meet most, as symptom, cause and fix, from silent rejections and doubled events to a jump in billed users and campaign data that disappears.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
    quotes:
      - 'If you are located in the EU and use the https://api.segment.io/v1/ endpoint, you might not see any errors, but your events will not appear in the Segment app.'
      - 'Segment returns a 200 response for all API requests except errors caused by large payloads and JSON errors'
      - 'The HTTP API requires that each payload has a userId and/or anonymousId.'
  - url: https://www.twilio.com/docs/segment/connections/find-writekey
    quotes:
      - 'It lets Segment know which source is sending the data and which destinations should receive that data.'
      - 'in the Source, go to Settings and select API Keys'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'can use plugins or browser settings to block third-party scripts, including Segment'
      - 'you must call page() at least once per page load'
      - 'Analytics.js includes a Page call by default as the final line in the Analytics.js snippet.'
      - 'all analytics method calls will be a no-op'
      - 'Whenever the UTM parameters are no longer a part of the URL, Segment no longer includes them.'
  - url: https://www.twilio.com/docs/segment/connections/destinations
    quotes:
      - 'Segment prevents any data from reaching the destination'
      - 'Segment watches for data that matches the conditions you define for the subscription (called triggers).'
  - url: https://www.twilio.com/docs/segment/guides/filtering-data
    quotes:
      - 'Change this to ''All'': false to block data from all downstream destinations, except data warehouses'
      - 'Integration filters won''t override values in the integrations object.'
  - url: https://www.twilio.com/docs/segment/privacy/consent-management
    quotes:
      - 'enforces those preferences by only routing events to the categories consented to by an end user'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
    quotes:
      - 'By default, Segment doesn''t send standard Page calls or Screen calls to Amplitude'
      - 'generates a new anonymousId each time you call it'
      - 'you should check to make sure that the field you are changing is null first'
      - 'the user generates a new anonymousId for each domain'
      - 'the page in the iFrame generates its own anonymousId'
      - 'Different tools count users under different conditions, so comparing numbers between any two tools, or between Segment and a tool, rarely produces the same number.'
  - url: https://www.twilio.com/docs/segment/guides/duplicate-data
    quotes:
      - 'Segment deduplicates on the event''s messageId, not on the contents of the event payload.'
      - 'Segment''s libraries all generate messageIds for each event payload'
  - url: https://www.twilio.com/docs/segment/guides/ignore-bots
    quotes:
      - 'bot traffic will still make it to Segment, affecting your MTU count'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/cookie-validity-update
    quotes:
      - 'This can cause increased MTU usage if the anonymous usage can''t be associated with a userId.'
  - url: https://www.twilio.com/docs/segment/connections/sources/debugger
    quotes:
      - 'For a reliable, complete record of all events, set up a Warehouse or Amazon S3 destination.'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
    quotes:
      - 'Due to updates in certain Safari iOS and macOS versions, Segment''s Analytics.js and destinations tools might experience limitations in capturing query string parameters.'
      - 'Without any UTM parameters, the campaign object remains empty.'
      - 'Your users won''t see this warning unless they also visited http://segment.com'
  - url: https://www.twilio.com/docs/segment/connections/spec/common
    quotes:
      - 'Calculated by Segment to correct client-device clock skew'
      - 'When a manual timestamp is set in the payload with a date in the past'
      - 'These queued events won''t be sent until the app is re-opened'
      - 'Internet Bots can sometimes send requests with unusual timestamps'
  - url: https://www.twilio.com/docs/segment/connections/sources/schema/schema-unique-limits
    quotes:
      - 'only the first 4,000 events will be visible on the Schema page for a given Source'
      - 'can only show the first 300 properties by default'
      - 'navigate to Settings, then Schema Configuration'
  - url: https://www.twilio.com/docs/segment/privacy/data-retention-policy
    quotes:
      - 'the existing record in the warehouse will be replaced with the new object store record, resulting in possible loss of attribute data'
      - 'always send complete Identify and Group calls'
order: 2
---

To find where an event is lost, follow [Debugging](doc:segment/troubleshoot/debugging) first.

## Nothing arrives

| Cause | Fix |
|---|---|
| Wrong write key, or the key of another source[^2] | Copy it again from [[fact:segment#write_key_path]] |
| EU workspace, server events sent to the US address. There may be no error[^1] | Use the [EU endpoint](doc:segment/setup/server-side#old-events-and-the-eu) |
| Server event with neither `userId` nor `anonymousId`[^1] | Send one. The API still replies `200` |
| Snippet blocked by an ad blocker or content policy[^3] | Allow the hosts in your [content security policy](doc:segment/setup/install#content-security-policy). For ad blockers, send what matters from the server |
| `load` never called because consent never fired | Check your [consent code](doc:segment/setup/consent) |
| `disable: true` left in from testing[^3] | Remove it from the [load options](doc:segment/reference/load-options) |

## Some destinations get nothing

The Debugger shows the event but the tool does not.

- **The destination is off,**[^4] or attached to a different source.
- **No mapping matches.** Newer destinations, called Actions, send only events that match a trigger you define.[^4] Add a mapping or widen the trigger.
- **The `integrations` option names it as false**, or `All: false` is set. A value in code also overrides a schema integration filter.[^5]
- **A consent category blocks it.** With consent management on, events go only to categories the person agreed to.[^6]
- **The tool is not sent that kind of call.** Amplitude, for example, gets no page or screen calls unless you turn them on in its settings.[^7]

## Every event counted twice

Segment removes repeats by `messageId` only, and its libraries make a new ID for every call.[^8] So it keeps all of these:

| Cause | Fix |
|---|---|
| The tool's own snippet is still on the page as well as the Segment destination | Remove the tool's snippet |
| The same event sent from browser and server | Choose one |
| A single-page app calls `page()` in the snippet, where it is included by default,[^3] and again in the router on first load | Remove one |
| The confirmation page reloads | Send orders from the server, or remember they were sent |

## Billed users jump

- **`reset()` called too often**, for example on every page for logged-out visitors. Each call makes a new anonymous ID.[^7]
- **Identity overwritten** by `analytics.user().anonymousId(...)` or `identify` with a new ID. Check the value is empty before setting it.[^7]
- **A new domain or an iframe**, which gets its own anonymous ID.[^7]
- **Bots and crawlers** that run JavaScript.[^9]
- **`disableClientPersistence: true`**, which forgets the visitor between pages.[^10]

See [Plans and billing](doc:segment/admin/plans#what-raises-the-count).

## The numbers do not match the tool's

Each tool counts users its own way, and some reject what Segment sends. Expect differences.[^7] The [warehouse](doc:segment/use/warehouses) holds the complete record of what Segment received,[^11] so use it to tell which side lost data.

## Campaign data is missing

UTM values are attached only while they are in the page address, and are not carried to later pages.[^3] See [Campaign data](doc:segment/setup/track-events#campaign-data). Some Safari versions limit what Segment can read from the address. An empty `campaign` object means the address had parameters but none were UTM.[^12]

## Events have dates in the past or future

Segment corrects the browser's clock using the time the request was sent and received. Dates can still look wrong when an app queued events and sent them later, when someone set `timestamp` by hand, or when a bot sends a fake one.[^13]

## An event is missing from the Schema page

The Schema page lists only the first 4,000 event names and 300 properties per event. Events beyond that are still delivered. Clear old entries under **Settings → Schema Configuration**.[^14]

## Warehouse users lost their old traits

Segment deletes user records not updated within its [retention period](doc:segment/admin/data-retention#the-record-purge-that-changes-your-warehouse), then overwrites the warehouse row when the person returns. Send all traits in every identify call.[^15]

## A cookie warning names segment.com

It comes from cookies Segment's own website set when you visited it. Your visitors do not see it unless they also visited segment.com.[^12]
