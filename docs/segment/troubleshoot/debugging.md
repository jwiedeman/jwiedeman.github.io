---
title: 'Debugging'
summary: 'Follow an event from the page to Segment to each destination, using the browser console, the Network tab, the source Debugger and Event Delivery, to find the step where it is lost.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
    quotes:
      - 'Open the JavaScript console and enter analytics. If it returns an object'
      - 'If you get an undefined error, Analytics.js is not loading successfully'
      - 'You cannot load the Analytics.js snippet twice on the same page, even if different write keys are used.'
      - 'Uncaught RangeError: Maximum call stack size exceeded'
      - 'you could have both a snippet version and an npm version on one page, each with different write keys'
      - 'If you use Cloudflare to proxy Segment, disable caching for the Segment JS file.'
      - 'Clear the browser cache, as this is a common cause for ChunkLoadError.'
      - 'you can preserve the original Array.from method without letting the prototype override it'
      - 'Some destinations send data directly from the website to their servers. You can check the Network tab'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'When this value is true, the library has successfully initialized, even if some destinations are blocked.'
      - 'Subsequent Segment events generate messages in the developer console after you invoke debug.'
      - 'You can set the debug cookie to analytics.js to log debug messages from Analytics.js to the console.'
      - 'This tab shows the library versions and the list of active integrations that are running.'
      - 'Select the fx icon to see the payloads after plugins ran.'
      - 'This tab only shows the user''s traits that are on the client.'
      - 'go to the top menu bar of Chrome and navigate to View > Developer > Developer Tools and go to the Segment tab'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/upgrade-to-ajs2
    quotes:
      - 'Your CSP may also require whitelisting approved domains, in which case you''ll want to allow the following endpoints: api.segment.io api.segment.com track.segment.com cdn.segment.com'
  - url: https://github.com/segmentio/analytics-next/blob/master/packages/browser/src/plugins/segmentio/index.ts
    quotes:
      - 'const path = ctx.event.type.charAt(0)'
      - '`${remote}/${path}`'
  - url: https://www.twilio.com/docs/segment/connections/sources/debugger
    quotes:
      - 'The Debugger shows sampled events as they come in (up to 500 events).'
      - 'Pause the live stream by toggling Live to Pause'
      - 'The Raw view displays the complete JSON object that Segment received'
      - 'event order in the Debugger may not reflect how events are ordered downstream'
      - 'For a reliable, complete record of all events, set up a Warehouse or Amazon S3 destination.'
      - 'Click the Debugger tab.'
      - 'You can search the Debugger to find specific payloads'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
    quotes:
      - 'To debug events that return 200 responses but aren''t accepted by Segment, use the Segment Debugger.'
      - 'If you send events without either the userId or anonymousId'
      - 'All Track events sent to Segment must have an event field.'
      - 'you might not see any errors, but your events will not appear in the Segment app'
  - url: https://www.twilio.com/docs/segment/connections/event-delivery
    quotes:
      - 'This feature is only available for server side integrations (also known as cloud-mode destinations).'
      - 'Not available for Warehouses or Amazon S3'
      - 'This is the time it takes for Segment to deliver the slowest 5% of your data (known as P95 latency).'
      - 'Response from Destination - the response Segment received from the Partner API.'
  - url: https://www.twilio.com/docs/segment/connections/test-connections
    quotes:
      - 'The Event Tester sends a real event that appears in your end tool alongside your existing data.'
      - 'The Event Tester is only available for server-side, cloud-mode integrations.'
      - 'Events passed into the Event Tester bypass destination filters.'
  - url: https://www.twilio.com/docs/segment/connections/destinations
    quotes:
      - 'Segment prevents any data from reaching the destination'
      - 'Segment watches for data that matches the conditions you define for the subscription (called triggers).'
order: 1
---

An event passes four checkpoints. Find the first one it does not reach.

| Step | Where to look | Reached if |
|---|---|---|
| 1. The library loaded | Browser console | `analytics` is an object |
| 2. The call left the browser | Network tab, filter `segment` | A request to `api.segment.io` (or your proxy) per call[^3] |
| 3. Segment accepted it | Source **Debugger** | The event is listed |
| 4. The tool got it | Destination **Event Delivery**, or the Network tab for device-mode | Delivered, or a request to the tool's own domain |

Test in a browser with no ad blocker or privacy extension, or you are testing the blocker rather than your setup. Then repeat with one on, because some of your visitors use them.

## 1. In the browser

Open the console and type `analytics`. If it is `undefined`, the snippet is missing, broken, or blocked.[^1] If `analytics.initialized` is not `true` long after the page loaded, the library itself did not finish starting.[^2]

Run `analytics.debug(true)` and later calls are written to the console. To catch the calls made while the page loads, set a cookie named `debug` to `analytics.js` and reload.[^2]

Segment's Chrome extension, **Segment Inspector**, adds a Segment tab to developer tools. It shows the library version and active destinations, each event as it was called, after plugins ran and as it was sent, and the stored identity.[^2]

Known causes at this step:

- **The snippet appears twice**, even with different write keys. The page may throw `Maximum call stack size exceeded`. Keep one; an npm copy alongside the snippet is allowed if it uses another write key.[^1]
- **`ChunkLoadError`.** A damaged snippet, a stale browser cache, or Cloudflare caching Segment's file through a proxy.[^1]
- **A content security policy** blocks `cdn.segment.com`.[^3] See [Install](doc:segment/setup/install#content-security-policy).
- **Prototype.js** on the page overrides `Array.from`, which stops destinations loading.[^1]

## 2. On the network

Each call is one request, or one per batch if [batching](doc:segment/reference/load-options#delivery-to-segment) is on. Without batching, the address ends in the first letter of the call: `p` for page, `t` for track, `i` for identify, `g` for group, as the library's source code shows.[^4] A red or cancelled request at this point usually means a blocker, or a page that navigated away first (see `trackLink` in [Track events](doc:segment/setup/track-events#links-and-forms)).

## 3. In the Debugger

Open [[fact:segment#debugger_path]]. It streams a sample of recent events, up to 500, and can be paused and searched. Click an event and choose **Raw** to see exactly what Segment received, including `context`, timestamps and IDs.[^5]

The Debugger is a sample, not a record, and its order may differ from delivery order. To prove an event was or was not received, query a [warehouse](doc:segment/use/warehouses) or S3 copy.[^5]

For server sources, remember that the HTTP API answers `200` to almost everything. If an event got a `200` and never shows up, look for a missing `userId` or `anonymousId`, a missing event name, or an EU workspace fed through the US address.[^6]

## 4. At the destination

For cloud-mode destinations, open the destination and its **Event Delivery** tab. It shows delivered and failed counts, how long the slowest 5% take, and each error with the tool's own reply.[^7] It does not cover warehouses or S3; for those see [If a load fails](doc:segment/use/warehouses#if-a-load-fails).

**Event Tester** sends one real event, which will show up in the tool next to your real data, and shows the request and response. It skips destination filters, so an event that passes the test can still be filtered in real use.[^8]

Neither covers device-mode destinations.[^7][^8] Look in the Network tab for a request to the tool's own domain,[^1] and check that its script loaded.

If an event reached Segment but not the tool, the usual causes are:

- the destination is switched off,[^9] or not connected to this source
- no mapping matches the event (Actions destinations send only what a trigger selects)[^9]
- a [filter](doc:segment/use/filter-data), `integrations` option or consent category stopped it
- the tool rejected it, which Event Delivery reports, for example a missing required field
