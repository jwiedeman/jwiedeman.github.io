---
title: Measurement Protocol
summary: Send GA4 events from your server with one HTTPS request. Reuse the visitor's client ID and session ID, and test first, because the live address does not report errors.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4
    quotes:
      - "augment automatic collection through gtag, Tag Manager, and Google Analytics for Firebase, not to replace it"
      - "we recommend building server-to-server event integrations using the Data Manager API"
      - "Rules for generating or renaming events aren't triggered by events sent with the Measurement Protocol"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events?client_type=gtag
    quotes:
      - "Under Data collection and modification, click Data streams."
      - "Click Measurement Protocol API secrets."
      - "allows unauthorized parties to send arbitrary or spam data to your Google Analytics property"
      - "A server-generated session_id starts a server-only session"
      - "Google Analytics might not populate session attribution dimensions such as source, medium, and landing page"
      - "The endpoint returns this status code even if the payload contains errors"
      - "Google Analytics receives them within 48 hours of the original client-side event timestamp"
      - "set timestamp_micros up to 72 hours before the collection time"
      - "If the validation_behavior is not set or is set to RELAXED, the Measurement Protocol accepts the event or user property but overrides its timestamp to 72 hours ago."
      - "If the validation_behavior is set to ENFORCE_RECOMMENDATIONS, the Measurement Protocol rejects the event or user property."
      - "Backdating timestamp_micros doesn't extend the session attribution"
      - "Requests can have a maximum of 25 events."
      - "Events can have a maximum of 25 parameters."
      - "The post body must be smaller than 130kB."
      - "The session_start event is a reserved event name"
      - "you use the firebase_app_id in the request URL and the app_instance_id in the JSON body"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference?client_type=gtag
    quotes:
      - "https://region1.google-analytics.com/mp/collect"
      - "events sent without these parameters may still appear in some reports, they won't contribute correctly to metrics like Average engagement time"
      - "these events may not be fully reflected in Realtime user counts"
      - "If you don't specify consent, Google Analytics uses the consent settings from corresponding online interactions"
      - "Optional. A unique identifier for a user."
      - "If you're using gtag.js, use gtag.js('get') to get this value."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events
    quotes:
      - "/debug/mp/collect"
      - "This request would yield an empty validationMessages array"
      - "Events sent to the validation server don't show up in reports."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases
    quotes:
      - "Send the request no later than 24 hours after the start of the online session."
      - "<= end of the session start's business day"
      - "Web: <= latest online event time + 30 days"
      - "Send the request no later than 63 days after the latest online event"
      - "The event must also arrive within the key event's attribution window."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "each stream will have its own secret"
      - "you're able to revoke api_secrets"
      - "api_secret is case-sensitive"
      - "When analytics_storage is denied, the Google tag doesn't write or read Analytics cookies"
      - "client_id - Include this ID in the POST body for the request. This ID uniquely identifies a given user instance of a web client."
      - "The validation endpoint doesn't verify api_secret, measurement_id, or firebase_app_id."
      - "exceeding 25 parameters can cause Google Analytics to drop session_id or engagement_time_msec"
      - "uses Unix epoch microseconds, not milliseconds or seconds"
      - "excludes them from standard reports when the Developer Traffic data filter is active"
      - "doesn't support all the features of the Measurement Protocol endpoint, such as deriving geographic and device information from tagging events"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/verify-implementation
    quotes:
      - "After sending an event using the Measurement Protocol, check the Realtime view for your property."
order: 13
---

Use it for things the browser never sees: refunds, subscription renewals, approved leads. It adds to the Google tag and does not replace it.[^1] Google now recommends its [Data Manager API](doc:google-analytics/setup/server-side) for new server integrations, so compare the two first.[^1]

## 1. Create a secret

Go to [[fact:google-analytics#streams_path]], choose your stream, then **Measurement Protocol API secrets → Create**.[^2]

Keep it on the server. Anyone who has it can write fake data into your property.[^2]

## 2. Save the visitor's IDs in the browser

Read both with `gtag('get')`[^3] and store them with the order or lead:

```javascript
const getId = (field) => new Promise((resolve) => {
  if (typeof gtag !== 'function') return resolve();
  const timer = setTimeout(resolve, 1000);
  gtag('get', 'G-XXXXXXX', field, (value) => {
    clearTimeout(timer);
    resolve(value);
  });
});

async function analyticsIds() {
  const [clientId, sessionId] = await Promise.all([getId('client_id'), getId('session_id')]);
  return { clientId, sessionId };
}
```

The browser example has not been run against a live property. Save the returned `clientId` and `sessionId` fields with the order. The server example below reads those exact names. If an ad blocker stops the tag, the callbacks never run, so both values come back `undefined` after one second instead of holding up the page. If just one callback times out, the other ID is still available. Keep checkout independent of analytics success.

While analytics storage is denied, the tag does not read or write analytics cookies.[^6] Respect that choice when deciding whether to store or send identifiers.

Do not make up either ID on the server. The client ID is what identifies a browser,[^6] so an invented one belongs to nobody you have measured. An invented session ID starts a separate session that may have no source, medium or landing page.[^2]

## 3. Send the event

For Node 18 or later, saved as an `.mjs` file. Google's test address accepted a body of this shape on 2026-12-23; we have not run the code against a live property.

```javascript
const url = new URL('https://www.google-analytics.com/mp/collect');
url.searchParams.set('measurement_id', 'G-XXXXXXX');

export async function sendRefund(order) {
  if (!process.env.GA4_API_SECRET) throw new Error('Missing GA4_API_SECRET');
  if (!order.clientId || !order.id) throw new Error('Missing client or transaction ID');
  url.searchParams.set('api_secret', process.env.GA4_API_SECRET);
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: order.clientId,
      events: [{
        name: 'refund',
        params: {
          transaction_id: order.id,
          value: order.refundAmount,
          currency: order.currency,
          session_id: order.sessionId,
          engagement_time_msec: 1
        }
      }]
    })
  });
  if (!response.ok) throw new Error(`GA4 request failed (HTTP ${response.status})`);
}
```

- For collection in the EU, use `https://region1.google-analytics.com/mp/collect`.[^3]
- For an app stream, use `firebase_app_id` in place of `measurement_id`, and `app_instance_id` in place of `client_id`.[^2]
- Without `session_id` and `engagement_time_msec`, the event may be missing from Realtime user counts and does not count properly in engagement metrics.[^3]
- Add `user_id` if you use one. Add a `consent` object to state advertising consent; without it, GA4 uses the consent from the visitor's online activity.[^3]

## 4. Test it

Send the same request to `https://www.google-analytics.com/debug/mp/collect` with `"validation_behavior": "ENFORCE_RECOMMENDATIONS"` in the body. An empty `validationMessages` list means the format is right, and test events do not reach reports.[^4] It does **not** check the measurement ID or secret.[^6]

Then send a real one and look in Realtime.[^7] The live address returns `204` even when the payload contains errors, so a success code proves nothing.[^2]

## Time limits

| To have the event | Send it within |
|---|---|
| Share the session's source and location | 24 hours of the session start[^5] |
| Take the visitor's User-ID from the session, or add one to it | The end of the day the session started, in the property's time zone[^5] |
| Join browser events for key event attribution | 48 hours of the browser event[^2] |
| Keep its own past timestamp (`timestamp_micros`, in microseconds) | Up to 72 hours. Older timestamps depend on the validation setting.[^2] |
| Count towards a web audience | 30 days of the visitor's last online event[^5] |
| Reach Google Ads | 63 days of the last online event, and inside the key event's attribution window[^5] |

The limits are independent. Setting an earlier `timestamp_micros` does not extend the attribution windows.[^2]

For example, suppose a queued event arrives **80 hours late**. With the default or `RELAXED` validation, GA4 moves its timestamp to 72 hours before receipt, eight hours later than the event occurred. With `ENFORCE_RECOMMENDATIONS`, GA4 rejects the stale event.[^2] Check the age of queued events before retrying a backlog.

## Other limits

A request can hold 25 events and must be smaller than 130 kB, and an event can hold [[fact:google-analytics#params_per_event]] parameters.[^2] With more parameters than that, GA4 may drop `session_id`, and the event loses its source.[^6] Reserved events such as `session_start` cannot be sent.[^2] The create and modify event rules in Admin do not run on these events.[^1]

## Not arriving?

Google's troubleshooting guide covers each of these:[^6]

1. The secret belongs to a different stream, was revoked, or has the wrong capitals.
2. `client_id` is missing, or is not the one the tag created.
3. `timestamp_micros` was sent in milliseconds.
4. `debug_mode` is on and a developer traffic filter keeps the event out of standard reports.
5. You sent it to a Tag Manager server container. That works, but location and device are not filled in from the browser's data.
