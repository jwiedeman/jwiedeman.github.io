---
title: 'Load options'
summary: 'The documented second argument to analytics.load in the website library: each option, its default and what it changes.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'you must be on snippet version 4.1.0 or later'
      - 'You can only call .load on page load, or reload (refresh).'
      - 'if you add All: false to your Load call, you must also add Segment.io: true to the integrations object to pass data to enabled destinations'
      - 'The obfuscate value is false by default.'
      - 'helps prevent words that are flagged by ad blockers to not be detected in your URL'
      - 'By default, the Analytics.js library will convert ISO8061 strings to a Date object before passing it to downstream device-mode integrations.'
      - 'all analytics method calls will be a no-op, and no network calls will be initiated'
      - 'you can pass an array of strings with fields you would like to request to the highEntropyValuesClientHints option'
      - 'Use the deliveryStrategy.config.headers option to specify the headers'
      - 'all fetch requests with the keepalive flag are subject to a 64 KB size limit'
      - 'This competition for resources can lead to data loss in some scenarios.'
      - 'Batching requires both parameters.'
      - 'No, batching won''t impact billing or throughput.'
      - 'Batching won''t work on Internet Explorer.'
      - 'this batching only impacts events sent to Segment'
      - 'Analytics.js retries up to 10 times, with increasing backoff intervals between attempts.'
      - 'A maximum of 100 events can be queued to avoid using too much local storage.'
      - 'Events are stored in localStorage when available, with an in-memory fallback.'
      - 'Note that localStorage variables don''t expire because the browser defines that functionality.'
      - 'The Timeout method sets the length (in milliseconds) of callbacks and helper functions.'
      - 'trackLink delays the navigation event by 300 ms before proceeding'
      - 'Calling the Debug method turns on debug mode, which logs helpful messages to the console.'
      - 'The Ready method isn''t invoked if any destination throws an error'
      - 'When this value is true, the library has successfully initialized, even if some destinations are blocked.'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/cookie-validity-update
    quotes:
      - 'domain The domain to set the cookie to.'
      - 'despite domain configuration. Top-level domain'
      - 'Browsers may clear cookies before this time elapses. 1 year'
      - 'Lax secure This determines whether cookies can only be transmitted over secure protocols such as https. false'
      - 'Chrome has a maximum limit of 400 days for cookies.'
      - 'Analytics.js doesn''t set third-party cookies and only sets first-party cookies.'
      - 'You can override how and where the user ID and traits are stored when loading Analytics.js by passing in a user object to the load method.'
      - 'You can override how and where the group ID and properties are stored when loading Analytics.js by passing in a group object to the load method.'
      - 'LocalStorage -> Cookie -> InMemory'
      - 'You can completely disable client-side persistence when loading Analytics.js by setting disableClientPersistence to true.'
      - 'This can cause increased MTU usage if the anonymous usage can''t be associated with a userId.'
      - 'ajs_anonymous_id'
      - 'ajs_user_traits'
      - 'ajs_group_properties'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/querystring
    quotes:
      - 'you can entirely disable query string processing by setting useQueryString to false'
      - 'You can also keep query string processing on, but enforce validation rules.'
      - '// set a pattern for anonymousId'
  - url: https://www.twilio.com/docs/segment/connections/destinations/catalog/actions-google-analytics-4-web
    quotes:
      - 'Refer to it as Google Analytics 4 Web in the Integrations object'
order: 3
---

With the snippet, options go in the second argument: `analytics.load('YOUR_WRITE_KEY', { ... })`. With the npm package they go in the second argument of `AnalyticsBrowser.load({ writeKey }, { ... })`.[^2] They are read once per page load; changing them later has no effect until the page reloads. The snippet must be version 4.1.0 or later.[^1]

## Options

| Option | Default | What it does |
|---|---|---|
| `integrations`[^1] | All on | Which destinations load. `{ All: false, 'Segment.io': true, 'Google Analytics 4 Web': true }` loads only those named, here the browser version of GA4.[^4] With `All: false` you must also set `'Segment.io': true`, or the destinations you named get no data |
| `cookie`[^2] | See below | Domain, lifetime and flags of Segment's cookies |
| `user`[^2] | Persist | Where the user ID and traits are kept, and under which names |
| `group`[^2] | Persist | The same for the group ID and properties |
| `storage`[^2] | localStorage, then cookie, then memory | Order in which stores are tried, for example `{ stores: ['cookie', 'localStorage', 'memory'] }` |
| `disableClientPersistence`[^2] | `false` | Keep nothing between pages. Unless you pass the identity on every page, visitors count as new, which raises your [bill](doc:segment/admin/plans) |
| `useQueryString`[^3] | On | `false` ignores Segment's `ajs_` parameters, such as `ajs_uid`, `ajs_aid` and `ajs_event`, in the address. `{ aid: /…/, uid: /…/ }` accepts only IDs that match |
| `obfuscate`[^1] | `false` | Loads destination code from addresses without words that ad blockers look for |
| `disable`[^1] | `false` | `true` turns every call into a no-op with no network requests. Useful for test environments |
| `disableAutoISOConversion`[^1] | `false` | `true` stops date strings being turned into `Date` objects for device-mode destinations |
| `highEntropyValuesClientHints`[^1] | None | Asks the browser for extra device details, such as `model` and `platformVersion` |

## Cookie settings

| Field[^2] | Default |
|---|---|
| `domain` | The top-level domain |
| `maxage` | 1 year, set in days. Chrome caps any cookie at 400 days |
| `path` | `/` |
| `sameSite` | `Lax` |
| `secure` | `false` |

If a Segment cookie already exists on the top-level domain, subdomains keep using its value whatever `domain` says. Segment sets only first-party cookies: `ajs_anonymous_id`, `ajs_user_id` and `ajs_group_id`.[^2] Traits live in local storage as `ajs_user_traits` and `ajs_group_properties`, which never expire on their own.[^1]

## Delivery to Segment

These go under `integrations['Segment.io'].deliveryStrategy`:[^1]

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

| Setting[^1] | Effect |
|---|---|
| `strategy: 'batching'` with `size` and `timeout` | Sends events in groups. Needs both values. Does not change billing, does not work in Internet Explorer, and only affects the trip to Segment |
| `config.keepalive: true` | Lets events leave during a hard redirect. All keepalive requests on the page share 64 KB, so events can be lost |
| `config.headers` | Adds or replaces request headers |

Failed sends are retried up to 10 times, from a queue of at most 100 events kept in local storage.[^1]

The sample follows Segment's documentation; we have not run it.

## Calls that are not load options

`analytics.timeout(500)` sets how long callbacks, `trackLink` and `trackForm` wait; the default is 300 milliseconds. `analytics.debug(true)` logs calls to the console. `analytics.ready(fn)` runs once all device-mode destinations have loaded, and never runs if one of them fails. To test only that the library itself is up, read `analytics.initialized`.[^1]
