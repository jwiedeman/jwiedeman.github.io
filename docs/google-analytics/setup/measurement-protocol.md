---
title: Measurement Protocol
summary: Send GA4 events from your server with one HTTPS request. Reuse the visitor's client ID and session ID, and test first, because errors are never reported.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events?client_type=gtag
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference?client_type=gtag
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
  - https://developers.google.com/tag-platform/gtagjs/reference
order: 13
---

Use it for things the browser never sees: refunds, subscription renewals, approved leads. It adds to the Google tag and does not replace it. For a large new integration, compare the [Data Manager API](doc:google-analytics/setup/server-side) first.

## 1. Create a secret

Go to [[fact:google-analytics#streams_path]], choose your stream, then **Measurement Protocol API secrets → Create**.

Keep it on the server. Anyone who has it can write fake data into your property.

## 2. Save the visitor's IDs in the browser

Store both with the order or lead:

```javascript
const getId = (field) => new Promise((resolve) => gtag('get', 'G-XXXXXXX', field, resolve));

async function analyticsIds() {
  const [client_id, session_id] = await Promise.all([getId('client_id'), getId('session_id')]);
  return { client_id, session_id };
}
```

Do not make up either ID on the server. An invented client ID creates a new user, and an invented session ID creates a visit with no source.

## 3. Send the event

For Node 18 or later, saved as an `.mjs` file:

```javascript
const url = new URL('https://www.google-analytics.com/mp/collect');
url.searchParams.set('measurement_id', 'G-XXXXXXX');
url.searchParams.set('api_secret', process.env.GA4_API_SECRET);

export async function sendRefund(order) {
  await fetch(url, {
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
}
```

- For collection in the EU, use `https://region1.google-analytics.com/mp/collect`.
- For an app stream, use `firebase_app_id` in place of `measurement_id`, and `app_instance_id` in place of `client_id`.
- Without `session_id` and `engagement_time_msec`, the event may be missing from Realtime user counts and engagement metrics.
- Add `user_id` if you use one. Add a `consent` object to state advertising consent; without it, GA4 uses what the browser last reported.

## 4. Test it

Send the same request to `https://www.google-analytics.com/debug/mp/collect` with `"validation_behavior": "ENFORCE_RECOMMENDATIONS"` in the body. An empty `validationMessages` list means the format is right. It does **not** check the measurement ID or secret, and test events are not recorded.

Then send a real one and look in Realtime. The live address returns `204` whether the event was kept or discarded, so a success code proves nothing.

## Time limits

| To have the event | Send it within |
|---|---|
| Share the session's source and location | 24 hours of the session start |
| Join browser events for key event attribution | 48 hours |
| Keep its own past timestamp (`timestamp_micros`, in microseconds) | 72 hours; older times are moved to 72 hours ago |
| Count towards a web audience | 30 days of the visitor's last online event |
| Reach Google Ads | 63 days of the last online event, and inside the attribution window |

## Other limits

25 events per request, [[fact:google-analytics#params_per_event]] parameters per event, 130 kB per request. If you send too many parameters, GA4 may drop `session_id`, and the event loses its source. Reserved events such as `session_start` and `first_visit` are refused. The create and modify event rules in Admin do not run on these events.

## Not arriving?

1. The secret belongs to a different stream, was revoked, or has the wrong capitals.
2. `client_id` is missing or invented.
3. `timestamp_micros` was sent in milliseconds.
4. `debug_mode` is on and a developer traffic filter removes the event.
5. You sent it to a Tag Manager server container. That works, but location and device are not filled in from the browser's data.
