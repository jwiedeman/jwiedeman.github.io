---
title: Server-side tracking
summary: Send events, properties and aliases from your server to trk.kissmetrics.io with an HTTP request or a Kissmetrics library, using the same identity the browser uses.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/reference/api-specifications-1
    quotes:
      - "https://trk.kissmetrics.io/e"
      - "https://trk.kissmetrics.io/s"
      - "https://trk.kissmetrics.io/a"
      - "Parameters (GET or POST)"
      - "255 char string"
      - "Set an arbitrary value to an arbitrary user property"
      - "you will also need to include _d option listed below for the timestamp to be applied"
      - "we'll respond with a 200 OK status, even if some of these parameters are \"incorrect\""
      - "The response will be a 1×1 GIF image"
      - "any special symbols like + and @ in your parameters should be URL-encoded"
      - "iOS v2 Android Ruby Ruby on Rails PHP Python"
      - "One of the person's identities"
  - url: https://support.kissmetrics.io/docs/data-discrepancies-1
    quotes:
      - "especially Revenue-related events"
      - "it's effective to use our server-side libraries or other integrations"
      - "Our server-side libraries include mechanisms for retrying the sending of data"
  - url: https://support.kissmetrics.io/docs/common-methods
    quotes:
      - "All of our alternative tracking libraries provide the same basic methods"
  - url: https://github.com/kissmetrics/kmts
    quotes:
      - "As of version 3.0, the default is true, which means data is saved to a local log file."
      - "log to a file and send in the background via cron"
      - "Please make sure that the directory exists"
      - "KMTS.record('bob@bob.com', 'Viewed Homepage')"
  - url: https://github.com/kissmetrics/kissmetrics-php
    quotes:
      - "Submit all that to KISSmetrics in one go"
      - "In case of errors this thing throws a KISSmetrics\\ClientException"
      - "no built-in cron support"
  - url: https://support.kissmetrics.io/docs/reusing-the-identities-set-by-the-javascript-library
    quotes:
      - "KM::alias($_COOKIE['km_ai'], $email);"
      - "do NOT set the km_ai cookie yourself"
  - url: https://support.kissmetrics.io/docs/detecting-duplicates
    quotes:
      - "if we see the same person doing the same event at the exact same time with the same property name/s that have the exact same property values, then we ignore any duplicates"
  - url: https://support.kissmetrics.io/reference/beacon-api-1
    quotes:
      - "The Beacon is primarily used for tracking email or ad impressions."
      - "many email clients don't load images immediately, so your reported numbers will likely be lower than your actual views"
  - url: https://scripts.kissmetrics.io/68e287cb2aee6731962a534de77239262a73deac.2.js
    quotes:
      - 'KM.sc("ai",a);else{var e;(e=KM.gc("ai"))&&KM.alias(a,e)}KM.sc("ni",a)'
      - 'a=a+"="+encodeURIComponent(b)+c'
  - url: https://support.kissmetrics.io/reference/ruby
    quotes:
      - 'Default is false, which means data is sent directly to Kissmetrics.'
order: 6
---

Send payments, renewals, cancellations and refunds from the server. The browser misses some of them, and Kissmetrics recommends server libraries for revenue events for that reason.[^2]

## The HTTP API

Three addresses on [[fact:kissmetrics#tracking_host]], over GET or POST:[^1]

| Path | Does | Required parameters |
|---|---|---|
| `/e` | Record an event | `_k` API key, `_p` person, `_n` event name |
| `/s` | Set properties | `_k`, `_p` |
| `/a` | Alias two identities | `_k`, `_p` one ID, `_n` the other |

Any other parameter becomes a property. Identities can be up to 255 characters. To record something in the past, add `_t` (Unix time in seconds) **and** `_d=1`; without `_d`, the time is not applied.[^1]

```sh
curl "https://trk.kissmetrics.io/e?_k=YOUR_API_KEY&_p=user-48213&_n=Subscription+Renewed&Plan=Pro&Amount=99"
```

The sample follows the documented format; we have not run it. URL-encode every value.[^1]

**The reply is `200 OK` with a 1×1 GIF even when parameters are wrong.**[^1] A bad key or a missing name gives no error, so check new server events in **Live**.

## Libraries

Kissmetrics has libraries for PHP, Python, Ruby and Rails, and for iOS and Android apps.[^1] They share the methods `identify`, `record` and `set`,[^3] except that the Ruby one takes the person as the first argument of each call.[^4] Two behave in ways that lose data if you do not know:

- **Ruby (`kmts`)** does not send by default. Since version 3.0 the `use_cron` option is on, so events are only written to a local log file for a cron job to send. The log directory must already exist.[^4] Without the job, nothing arrives. Set `use_cron: false` to send directly. The help center still gives `false` as the default,[^10] which was true of older versions.
- **PHP** queues calls until you run `submit()`, throws a `ClientException` on errors, and has no cron support.[^5] Catch the exception and keep the event so you can resend it. Kissmetrics says its server libraries retry failed sends,[^2] but this one leaves that to you.

## Use the same identity

A server event joins the browser's history only if it uses the same ID.

- **Logged-in users:** send the ID you pass to `identify` in the browser.
- **Visitors not yet identified:** read the `km_ai` cookie from the request and URL-decode it if your framework does not. When they sign up, alias that value to the new ID, then use the new ID. Read the cookie only; do not set it.[^6]
- **Skip that alias if a `km_ni` cookie is present.** The browser then already belongs to a named person, and `km_ai` was joined to them,[^9] so on a shared computer the alias would merge two customers for good.

If server and browser already use different IDs for one person, call `/a` once to join them. [An alias is permanent](doc:kissmetrics/setup/identify-users#alias-rarely).

## Resend without counting twice

Kissmetrics drops a request as a duplicate only if the identity, event name, timestamp and every property match exactly.[^7] For anything you might resend, always send the original time with `_t` and `_d=1`. A retry that is stamped with a new time is a second event.

## Email opens and ad impressions

The same `/e` address works as an image:[^8]

```html
<img src="https://trk.kissmetrics.io/e?_k=YOUR_API_KEY&_n=Opened+Email&_p=user-48213" alt="">
```

Many email clients do not load images at once, so counts will be low.[^8]

To read data back out, see [Limits](doc:kissmetrics/reference/limits#getting-data-out).
