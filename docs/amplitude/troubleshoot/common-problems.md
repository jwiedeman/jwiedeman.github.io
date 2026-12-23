---
title: "Common problems"
summary: "Symptom, cause and fix for events that never arrive, users counted twice, page views with the wrong title, lost campaigns, and charts that disagree with the event stream."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/verify-events
    quotes:
      - "The promise resolves to a Result after the upload attempt finishes"
      - "A 200 response means Amplitude's ingestion API accepted the event."
      - "If getOptOut() returns true, the SDK drops every event before any plugin runs."
      - "Amplitude can still exclude an accepted event from analysis later, for example when a block filter matches it."
      - "The SDK then logs each step"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started
    quotes:
      - "serverZone doesn't match the project's data center."
      - "400, Invalid API key: ..."
      - "The snippet loads after your code runs, or a Content Security Policy blocks it."
      - "An ad blocker or privacy extension blocks the CDN."
      - "0, Event skipped due to optOut config"
      - "the SDK gave up after five attempts"
      - "500, Event rejected due to exceeded retry count, after about 10 seconds"
      - "Ad blockers, a Content Security Policy, CORS on a proxy, or a server error cause this."
      - "init() never ran on this instance, so the call is still queued."
      - "Not an error. Set autocapture explicitly to silence it."
      - "The page loads both this snippet and the Unified Script or @amplitude/unified."
      - "If cookies stay blocked, set identityStorage: \"localStorage\"."
      - "init() runs on the server (Next.js, Nuxt, SvelteKit, Remix)."
  - url: https://amplitude.com/docs/analytics/debug-analytics
    quotes:
      - "Click Data in the top nav bar and select Sources from the left nav bar."
      - "Amplitude lists throttled users and devices from the last 30 minutes"
      - "navigate to Users > User Profiles"
  - url: https://amplitude.com/docs/data/troubleshooting/missing-data
    quotes:
      - "Amplitude can't record events when you switch this feature to \"strict,\" or when you use a private browser window."
      - "An event may appear in an event stream but not in a chart."
      - "If it doesn't, Amplitude doesn't store the event or its properties."
      - "Hidden or blocked events and properties still count toward your project's instrumentation limit."
      - "charts return the user property value at the time of an event"
      - "Campaign source changes Session continues New session begins"
      - "Time zones align between Amplitude and the other platform"
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "Amplitude removes the ID value from the event"
  - url: https://amplitude.com/docs/data/limits-and-quotas
    quotes:
      - "Once you reach a limit, Amplitude stops indexing new values."
      - "A low-volume value can be missing from a dropdown even though Amplitude ingested it and charts still query it correctly."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
    quotes:
      - "For bodies larger than 16 KB, switch to the beacon transport when the page hides"
  - url: https://amplitude.com/docs/data/remove-invalid-data
    quotes:
      - "Drop filters don't affect event streams."
  - url: https://amplitude.com/docs/data/sources/amplitude-id-assignment
    quotes:
      - "If you create a new user ID for an existing user, Amplitude recognizes them as different unique users."
      - "Merged user mapping doesn't apply to raw data in Amazon Redshift"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
    quotes:
      - "userProperty tracking reads the campaign only during init()."
      - "so the page view records the previous page's title"
order: 1
---

## Ask the SDK first

Every tracking call can tell you what became of it. In the browser console:

```javascript
const r = await amplitude.track("Test Event").promise;
console.log(r.code, r.message);
```

Not run against a live project. This works where `amplitude` is a global, as it is with the script loader.

| Result[^2] | Cause | Fix |
|---|---|---|
| `200` | Accepted | Look in Amplitude, below |
| `0`, `optOut` | This browser is opted out, and the choice is remembered | `amplitude.setOptOut(false)` |
| `400`, `Invalid API key` | Wrong key, or a key from the other region | Copy the key again. For the EU, set `serverZone: "EU"` |
| `500`, `exceeded retry count` | Five uploads failed: ad blocker, Content Security Policy, a faulty proxy or a server error | Look at the request in the Network tab |
| It never returns | `init()` did not run on this instance | Check the consent condition around it |
| `amplitude is not defined` | The snippet comes after your code, or the policy blocks it | Move it up. Allow `https://*.amplitude.com` |

The console warning that `options.defaultTracking` is set to undefined is not an error. Set `autocapture` to silence it.[^2]

## Nothing arrives from some visitors

- **Firefox.** In strict mode and in private windows, it blocks Amplitude.[^4]
- **Ad blockers** block the script and the uploads. See [install](doc:amplitude/setup/install#content-security-policy-and-ad-blockers).
- **Server-rendered pages.** `init()` must run in the browser, not on the server.[^2]
- **Events just before leaving the page.** Requests over 16 KB can be cut off. Switch to the `beacon` transport as the page hides.[^7]

## Accepted, but missing in Amplitude

A `200` means only that the upload was accepted.[^1] Then look here:

| Where it is missing | Cause |
|---|---|
| Everywhere | The event is blocked,[^1] or the tracking plan refuses events it does not know[^4] |
| In charts, but it is in the user's event stream | Someone hid it, or a drop filter removes it.[^4] Drop filters do not touch streams[^8] |
| In charts, for new event names only | The project is over its [event type limit](doc:amplitude/reference/limits)[^6] |
| In a menu of values | The value is rare. Charts still find it[^6] |
| Under the user ID you searched | The ID is under [[fact:amplitude#min_id_length]] and was removed[^5] |

Blocking an event does not free a place under the limit. Deleting it does.[^4]

To see one person's stream, open Users → **User Profiles** and search by user or device ID. For failed requests and throttled users across the project, open Data → Sources → **Ingestion Debugger**.[^3]

## Users counted twice

| Cause | Fix |
|---|---|
| The user ID changed, for example an email address[^9] | Use a [permanent ID](doc:amplitude/setup/user-id#choose-the-id) |
| A new device ID on each page, because cookies are blocked[^2] | `identityStorage: "localStorage"` |
| Two of your domains | [Pass both IDs in the link](doc:amplitude/setup/user-id#across-domains) |

If events, and not users, are doubled, look for two copies of Amplitude on the page, such as the snippet and the Unified SDK.[^2]

If a user has events that are not theirs, `reset()` is missing at [logout](doc:amplitude/setup/user-id#who-gets-the-anonymous-events).

## Wrong values

- **Page titles are one page behind.** The router sets the title after the address.[^10] See [page views in single-page apps](doc:amplitude/setup/track-events#page-views-in-single-page-apps).
- **The campaign is missing on the user.** It is read only at `init()`,[^10] so the router may have removed it first.
- **`(none)` in a chart.** The property was not set when the event happened. Setting it later does not fill in the past.[^4]

## Numbers differ from another tool

Compare time zones first: a project uses UTC until you change it. Then compare how each counts a session. Amplitude keeps a session going through midnight and through a change of campaign, and says that Google Analytics starts a new one.[^4] That is out of date: [Google Analytics 4](doc:google-analytics/reference/metrics#sessions) restarts for neither.

Raw data in Redshift shows more users than the charts, because the [merging of profiles](doc:amplitude/setup/user-id#who-gets-the-anonymous-events) is applied only in Amplitude.[^9]
