---
title: Load options
summary: Every documented second argument to analytics.load in the website library, with its default and what it changes.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/cookie-validity-update
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/querystring
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/identity
order: 3
---

With the snippet, options go in the second argument: `analytics.load('YOUR_WRITE_KEY', { ... })`. With the npm package they go in the second argument of `AnalyticsBrowser.load({ writeKey }, { ... })`. They are read once per page load; changing them later has no effect until the page reloads. Load options need snippet version 4.1.0 or later.

## Options

| Option | Default | What it does |
|---|---|---|
| `integrations` | All on | Which destinations load. `{ All: false, 'Segment.io': true, 'Google Analytics': true }` loads only those named. Without `'Segment.io': true`, nothing reaches Segment |
| `cookie` | See below | Domain, lifetime and flags of Segment's cookies |
| `user` | Persist | Where the user ID and traits are kept, and under which names |
| `group` | Persist | The same for the group ID and properties |
| `storage` | localStorage, then cookie, then memory | Order in which stores are tried, for example `{ stores: ['cookie', 'localStorage', 'memory'] }` |
| `disableClientPersistence` | `false` | Keep nothing between pages. Each page gets a new anonymous ID, which raises your [bill](doc:segment/admin/plans) |
| `useQueryString` | On | `false` ignores `ajs_uid`, `ajs_aid` and `ajs_event` in the address; an object of patterns accepts only matching values |
| `obfuscate` | `false` | Loads destination code from addresses without words that ad blockers look for |
| `disable` | `false` | Turns every call into a no-op with no network requests. Useful for test environments |
| `disableAutoISOConversion` | `false` | Stops date strings being turned into `Date` objects for device-mode destinations |
| `highEntropyValuesClientHints` | None | Asks the browser for extra device details, such as `model` and `platformVersion` |

## Cookie settings

| Field | Default |
|---|---|
| `domain` | The top-level domain |
| `maxage` | 365 days. Chrome caps any cookie at 400 days |
| `path` | `/` |
| `sameSite` | `Lax` |
| `secure` | `false` |

If a Segment cookie already exists on the top-level domain, subdomains keep using it whatever `domain` says. Segment sets only first-party cookies: `ajs_anonymous_id`, `ajs_user_id` and `ajs_group_id`. Traits live in local storage as `ajs_user_traits` and `ajs_group_properties`, which never expire on their own.

## Delivery to Segment

These go under `integrations['Segment.io'].deliveryStrategy`:

```js
analytics.load('YOUR_WRITE_KEY', {
  integrations: {
    'Segment.io': {
      deliveryStrategy: {
        strategy: 'batching',          // leave out to send each event at once
        config: { size: 10, timeout: 5000 }
      }
    }
  }
});
```

| Setting | Effect |
|---|---|
| `strategy: 'batching'` with `size` and `timeout` | Sends events in groups. Needs both values. Does not change billing, does not work in Internet Explorer, and only affects the trip to Segment |
| `config.keepalive: true` | Lets events leave during a hard redirect. All keepalive requests on the page share 64 KB, so large events can be lost |
| `config.headers` | Adds request headers, usually for a [custom proxy](doc:segment/setup/destinations#send-through-your-own-domain) |

Failed sends are retried up to 10 times, from a queue of at most 100 events kept in local storage.

The sample follows Segment's documentation; we have not run it.

## Calls that are not load options

`analytics.timeout(500)` sets how long `trackLink` and `trackForm` wait. `analytics.debug(true)` logs every call to the console. `analytics.ready(fn)` runs once all device-mode destinations have loaded, and never runs if one of them fails.
