---
title: Debugging
summary: Follow an event from the page to Segment to each destination, using the browser console, the Network tab, the source Debugger and Event Delivery, to find the step where it is lost.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/sources/debugger
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/connections/event-delivery
  - https://www.twilio.com/docs/segment/connections/test-connections
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
  - https://github.com/segmentio/analytics-next/blob/master/packages/browser/src/plugins/segmentio/index.ts
order: 1
---

An event passes four checkpoints. Find the first one it does not reach.

| Step | Where to look | Reached if |
|---|---|---|
| 1. The library loaded | Browser console | `analytics` is an object |
| 2. The call left the browser | Network tab, filter `segment` | A request to `api.segment.io` (or your proxy) per call |
| 3. Segment accepted it | Source **Debugger** | The event is listed |
| 4. The tool got it | Destination **Event Delivery**, or the Network tab for device-mode | Delivered, or a request to the tool's own domain |

Test in a browser with no ad blocker or privacy extension, or you are testing the blocker rather than your setup. Then repeat with one on, because some of your visitors use them.

## 1. In the browser

Open the console and type `analytics`. If it is `undefined`, the snippet is missing, broken, or blocked. If `analytics.initialized` is `false` long after the page loaded, the library itself did not finish.

Run `analytics.debug(true)` and reload: every call is then written to the console. Setting a cookie or local storage key named `debug` to `analytics.js` does the same.

Segment's Chrome extension, **Segment Inspector**, adds a Segment tab to developer tools. It shows the library version and active destinations, each event as it was called, after plugins ran and as it was sent, and the stored identity.

Known causes at this step:

- **The snippet appears twice**, even with different write keys. The page throws `Maximum call stack size exceeded`. Keep one; an npm copy alongside the snippet is allowed.
- **`ChunkLoadError`.** A damaged snippet, a stale browser cache, or Cloudflare caching Segment's file through a proxy.
- **A content security policy** blocks `cdn.segment.com`. See [Install](doc:segment/setup/install#content-security-policy).
- **Prototype.js** on the page overrides `Array.from`, which breaks destinations.

## 2. On the network

Each call is one request, or one per batch if [batching](doc:segment/reference/load-options#delivery-to-segment) is on. The address ends in the first letter of the call: `p` for page, `t` for track, `i` for identify, `g` for group (from the library's source code). A red or cancelled request at this point usually means a blocker, or a page that navigated away first (see `trackLink` in [Track events](doc:segment/setup/track-events#links-and-forms)).

## 3. In the Debugger

Open [[fact:segment#debugger_path]]. It streams a sample of recent events, up to 500, and can be paused and searched. Click an event and choose **Raw** to see exactly what Segment received, including `context`, timestamps and IDs.

The Debugger is a sample, not a record, and its order may differ from delivery order. To prove an event was or was not received, query a [warehouse](doc:segment/use/warehouses) or S3 copy.

For server sources, remember that the HTTP API answers `200` to almost everything. An event missing from the Debugger after a `200` was rejected: usually no `userId` or `anonymousId`, no event name, or the wrong write key or region.

## 4. At the destination

For cloud-mode destinations, open the destination and its **Event Delivery** tab. It shows delivered and failed counts, the slowest 5% delivery time, and each error with the tool's own reply. **Event Tester** sends one real event and shows the request and response.

Neither covers device-mode destinations. Look in the Network tab for a request to the tool's own domain, and check that its script loaded.

If an event reached Segment but not the tool, the usual causes are:

- the destination is switched off, or not connected to this source
- no mapping matches the event (newer destinations send only what a mapping selects)
- a [filter](doc:segment/use/filter-data), `integrations` option or consent category stopped it
- the tool rejected it, which Event Delivery reports, for example a missing required field
