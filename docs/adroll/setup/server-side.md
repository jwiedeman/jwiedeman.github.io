---
title: Conversions and Events API
summary: AdRoll's server-to-server API takes up to 100 events per request at srv.adroll.com/api; each needs an adct click ID or first-party cookie, and the access token comes from your account manager.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.nextroll.com/server-to-server-api/overview.html
    quotes:
      - "The S2S event API is under active development."
      - "Event processing is not yet fully complete."
      - "The S2S Event API complements the AdRoll pixel and Mobile Measurement Partner (MMP) integrations."
      - "By providing multiple identifiers for each event, AdRoll is more likely to match your events to marketing events."
      - "every event must include at least one of these identifiers: first_party_cookie or adct"
      - "adroll.get_cookie(function callback (result) {"
      - "The generated cookie should be valid for one year."
      - "email_sha256: SHA-256(LOWERCASE(email))"
  - url: https://apidocs.nextroll.com/server-to-server-api/reference.html
    quotes:
      - "make a POST request to the https://srv.adroll.com/api endpoint"
      - "the payload is validated and logged, but doesn't impact your audiences or attribution"
      - "You'll need to contact your account manager to access the Server Access Tokens (SATs) required for the S2S API."
      - "The share link expires after seven days, and the item can only be accessed once."
      - "Authorization: Token MYTOKEN"
  - url: https://apidocs.nextroll.com/server-to-server-api/events.html
    quotes:
      - "please limit it to no more than one hundred events"
      - "do not send an S2S pageView event for that same page. Sending both can lead to double counting in traffic metrics."
      - "The full URL where the event occurred."
      - "IPv4 or IPv6 user address."
      - "The pixel identifier associated with your AdRoll advertisable."
      - "When the journey begins on the web, capture and send the browser's user agent."
      - "UTC timestamp in seconds of when the event should be considered to have taken place. The current time will be used if omitted."
      - "Supports three-letter ISO 4217 currency codes."
      - "Its value is available in Granular Conversion Reports."
      - "This allows you to use URL audiences for campaign targeting."
  - url: https://raw.githubusercontent.com/AdRoll/server-to-server/HEAD/examples/client/id.js
    quotes:
      - "// Cookie expiration is 1 year from now."
      - "samesite=lax; expire="
      - "window.localStorage.setItem('adroll_adct', param[1]);"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "Cookies are session cookies if they do not specify the Expires or Max-Age attribute."
  - url: https://raw.githubusercontent.com/AdRoll/server-to-server/HEAD/examples/server/python/api.py
    quotes:
      - "fpc = flask.request.cookies.get('__adroll')"
      - "'__adroll_fpc',"
  - url: https://s.adroll.com/j/roundtrip.js
    quotes:
      - "b.get_cookie=function(){return a.get_cookie.apply(a,arguments)}"
      - '"identify"===c?a.identify.apply(a,f):"identify_email"===c?a.identify_email.apply(a,f):"track"===c&&a.track.apply(a,f)'
  - url: https://apidocs.nextroll.com/guides/pixel-javascript-api.html
    quotes:
      - "adroll.get_first_party_cookie(function(cookie) {"
  - url: https://apidocs.nextroll.com/guides/get-started.html
    quotes:
      - "Personal Access Tokens (PAT) are a simple way for developers to make API calls."
      - "you'll be able to create and revoke Personal Access Tokens"
      - "The default quota is 100 API requests per service per day."
      - "https://services.adroll.com"
      - "You'll also need to pass your application's client ID in the apikey query parameter."
  - url: https://apidocs.nextroll.com/guides/api-key-migration.html
    quotes:
      - "with a daily limit of 10,000 API calls"
  - url: https://zernio.com/adroll
    quotes:
      - "AdRoll does not dedupe a server event against its pixel"
      - "you cannot create it in your AdRoll settings"
      - "A Personal Access Token for AdRoll's other APIs does not work here."
order: 5
---

The Conversions and Events API sends events from your server instead of the visitor's browser. AdRoll's developer pages call it the Server-to-Server (S2S) API. Use it for what the pixel never sees: signed contracts, qualified leads in a CRM, phone orders. AdRoll describes it as a complement to the pixel, and warns that it is still in development and that event processing is not fully complete.[^1]

## Get a token

Ask your account manager for a **Server Access Token**. You cannot create one yourself.[^11] AdRoll sends it through a 1Password link that expires after seven days and opens once, so store the token as soon as you open it.[^2]

The Personal Access Token that AdRoll's other APIs use does not work here, according to Zernio, a company that builds on this API.[^11]

## Send an event

This request was put together from AdRoll's reference.[^2] We have not run it against a live account.

```bash
curl -X POST 'https://srv.adroll.com/api?advertisable=ADVERTISABLE_EID&dry_run=true' \
  -H 'Authorization: Token MYTOKEN' \
  -H 'Content-Type: application/json' \
  -d '[{
    "advertisable_eid": "ADVERTISABLE_EID",
    "pixel_eid": "PIXEL_EID",
    "event_name": "purchase",
    "page_location": "https://www.example.com/order-complete",
    "ip": "203.0.113.10",
    "user_agent": "VISITOR_BROWSER_USER_AGENT",
    "timestamp": 1797897600,
    "conversion_value": "113.56",
    "currency": "USD",
    "identifiers": { "adct": "VALUE_FROM_LANDING_URL" },
    "event_attributes": { "order_id": "ORDER-12345" }
  }]'
```

With `dry_run=true` the event is checked and logged but does not touch audiences or attribution.[^2] Remove it to go live.

| Field | Rule[^3] |
|---|---|
| `advertisable_eid`, `pixel_eid` | Required. The two IDs in your [pixel code](doc:adroll/setup/install#get-the-code) |
| `event_name` | Required. One of the names on the [events](doc:adroll/reference/events) page |
| `page_location` | Required, the full URL. For an app, build a made-up URL on a domain you own, so that URL audiences still work |
| `ip` | Required. The visitor's address, not your server's |
| `user_agent` | The visitor's browser user agent. Send it for anything that began on the web; optional for apps |
| `identifiers` | Required. At least `adct` or `first_party_cookie` |
| `timestamp` | Optional, UTC in seconds. Left out, AdRoll uses the current time, so always send it with delayed events |
| `currency` | Optional, a three-letter code |
| `external_data` | Optional JSON string. On a purchase it appears in the granular conversion report |

One request can carry up to 100 events.[^3]

## Capture the identifiers

An email address or user ID is not enough by itself. Every event needs a click ID or AdRoll's first-party cookie, though adding more identifiers improves the odds of a match.[^1] A CRM lead with neither cannot be sent, so save both when the visitor arrives.

- **Click ID.** Read `adct` from the landing page address and store it with the lead or order. See [click ID and cookies](doc:adroll/reference/click-id-and-cookies).
- **Cookie, with the pixel on the page.** Call `adroll.get_cookie(callback)`.[^1] Another AdRoll page calls it `adroll.get_first_party_cookie`,[^8] but the pixel script we read on December 22, 2026 exposes only `get_cookie` on that object. Call it after the pixel has loaded: the script replays earlier `track` and `identify` calls, but not `get_cookie`.[^7]
- **Cookie, without the pixel.** Generate one that lasts a year.[^1]

AdRoll's published examples for that last case have two faults:

- The browser sample writes `expire=` where the attribute is `expires`.[^4] Browsers treat a cookie without a valid expiry as a session cookie,[^5] so it is gone when the browser closes, not after the intended year.
- The Python sample reads the cookie `__adroll` but writes `__adroll_fpc`.[^6] It will not find the cookie it set, and makes a new visitor each time.

## Do not send an event twice

AdRoll warns that a server `pageView` on a page that already has the pixel can be counted twice.[^3] It says nothing about purchases. Zernio states that AdRoll does not remove duplicates between the two.[^11] Split by event: what happens in the browser goes through the pixel, what happens in the back office goes through the API.

Consent is still yours to check. The documented request has no field for it,[^3] so filter out people who refused before you send.

## Other APIs

Campaigns, audiences and reports have separate APIs at `services.adroll.com`. They take OAuth, or a Personal Access Token together with the client ID of an application you register.[^9] AdRoll's pages give two different default quotas: 100 requests per service per day[^9] and 10,000 calls per day.[^10] Ask before you design around either.
