---
title: "Server-side tracking"
summary: "Send events from your backend with a Segment library or the HTTP API, and join them to browser visits with the same IDs."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/node
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
  - https://www.twilio.com/docs/segment/guides/regional-segment
  - https://www.twilio.com/docs/segment/guides/duplicate-data
  - https://www.twilio.com/docs/segment/connections/spec/common
order: 8
---

Server events are not affected by ad blockers, closed tabs or private browsing. Use them for payments, subscriptions and anything your database knows better than the browser.

Create a separate source for the server so you can tell its events apart and keep its write key out of the page.

## Node

```sh
npm install @segment/analytics-node
```

```js
import { Analytics } from '@segment/analytics-node'

const analytics = new Analytics({ writeKey: 'YOUR_WRITE_KEY' })
analytics.on('error', (err) => console.error(err))

analytics.track({
  userId: '97980cfea0067',
  event: 'Subscription Renewed',
  properties: { plan: 'team', revenue: 120, currency: 'USD' }
})

await analytics.closeAndFlush() // before the process exits
```

It needs Node 18 or later. Events wait in memory and go out in groups of 15 or every 10 seconds, so a process that exits early loses them. In serverless functions, create the client inside the handler and flush before returning. Segment's documentation gives 20 as the group size in one place and 15 in others; set `flushAt` if it matters.

There are also libraries for Python, Java, Go, Ruby, PHP, C# and others.

## HTTP API

```sh
curl https://api.segment.io/v1/track \
  -H 'Content-Type: application/json' \
  -d '{
    "writeKey": "YOUR_WRITE_KEY",
    "userId": "97980cfea0067",
    "event": "Subscription Renewed",
    "properties": { "plan": "team" },
    "messageId": "renewal-10423"
  }'
```

The other paths are `/v1/identify`, `/v1/page`, `/v1/screen`, `/v1/group`, `/v1/alias` and `/v1/batch`. Instead of `writeKey` in the body you can send it as the user name in Basic authentication, with an empty password. Sizes and rates are in [Limits](doc:segment/reference/limits).

**A `200` reply does not mean the event was accepted.** Segment returns an error only for bad JSON or an oversized request. An event with no user ID, no event name or a wrong write key disappears quietly. Check the [Debugger](doc:segment/troubleshoot/debugging).

Set `messageId` to something fixed, such as the payment ID, and a retry within [[fact:segment#dedup_window]] is dropped as a duplicate.

These samples follow Segment's documentation and were not run against a live workspace.

## Join server events to the visit

Send the same `userId` the browser uses. For someone not logged in, read the `ajs_anonymous_id` cookie from the request and send it as `anonymousId`. Every event needs one or the other.

The server knows nothing about the browser unless you tell it. Destinations that need the page address, IP, device or campaign must get them from you:

```js
analytics.track({
  anonymousId: cookies.ajs_anonymous_id,
  event: 'Order Completed',
  properties: { order_id: '50314b8e', revenue: 25 },
  context: { ip: request.ip, userAgent: request.headers['user-agent'] }
})
```

Analytics tools often cannot attach a server event to a session without their own ID. Google Analytics, for example, also needs its client ID and session ID.

## Old events and the EU

Add `timestamp` to load past events. The destination must accept old dates, and many do not. Leave `timestamp` out for live events.

An EU workspace must use `https://events.eu1.segmentapis.com/v1`. Data sent to the wrong region is rejected, and the US address gives no error.
