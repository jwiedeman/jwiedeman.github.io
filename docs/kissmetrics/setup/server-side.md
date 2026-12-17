---
title: Server-side tracking
summary: Send events, properties and aliases from your server to trk.kissmetrics.io with an HTTP request or a Kissmetrics library, using the same identity the browser uses.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/reference/api-specifications-1
  - https://support.kissmetrics.io/reference/beacon-api-1
  - https://support.kissmetrics.io/docs/common-methods
  - https://support.kissmetrics.io/docs/detecting-duplicates
  - https://support.kissmetrics.io/docs/data-discrepancies-1
  - https://support.kissmetrics.io/docs/reusing-the-identities-set-by-the-javascript-library
  - https://support.kissmetrics.io/reference/overview
  - https://github.com/kissmetrics/kissmetrics-php
order: 6
---

Send payments, renewals, cancellations and refunds from the server. The browser misses some of them (ad blockers, closed tabs), and Kissmetrics recommends server tracking for revenue events for that reason.

## The HTTP API

Three addresses on [[fact:kissmetrics#tracking_host]], over GET or POST:

| Path | Does | Required parameters |
|---|---|---|
| `/e` | Record an event | `_k` API key, `_p` person, `_n` event name |
| `/s` | Set properties | `_k`, `_p` |
| `/a` | Alias two identities | `_k`, `_p` one ID, `_n` the other |

Any other parameter becomes a property. Identities are limited to 255 characters. To record something in the past, add `_t` (Unix time in seconds) **and** `_d=1`; `_t` alone is ignored.

```sh
curl "https://trk.kissmetrics.io/e?_k=YOUR_API_KEY&_p=user-48213&_n=Subscription+Renewed&Plan=Pro&Amount=99"
```

The sample follows the documented format; we have not run it. URL-encode every value.

**The reply is always `200 OK` with a 1×1 GIF**, whether or not the request was valid. A wrong key or missing name is lost silently. Check new server events in **Live**.

## Libraries

Kissmetrics publishes libraries for PHP, Ruby (including Rails), Python, iOS and Android, all with the same three methods: `identify`, `record` and `set`. The PHP library queues calls and sends them with `submit()`. Kissmetrics says its server libraries retry when the tracking server does not answer.

## Use the same identity

A server event joins the browser's history only if it uses the same ID.

- **Logged-in users:** send the same ID you pass to `identify` in the browser.
- **Visitors not yet identified:** read the `km_ai` cookie from the request. When they sign up, alias that value to the new ID, then use the new ID.

If the server and browser use different IDs for the same person, call `/a` once to join them.

## Duplicates

Kissmetrics drops a request only if identity, event name, timestamp and every property name and value all match exactly. A retry without `_t` gets a new timestamp and is counted twice. For events you might resend, always send the original time with `_t` and `_d=1`.

## Email opens and ad impressions

The same `/e` address works as an image:

```html
<img src="https://trk.kissmetrics.io/e?_k=YOUR_API_KEY&_n=Opened+Email&_p=user-48213" alt="">
```

Many email clients block images, so counts will be low.

## Reading data out

A REST query API (still labelled beta) and a raw data export to Amazon S3 are described under [Limits](doc:kissmetrics/reference/limits#getting-data-out).
