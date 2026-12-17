---
title: Advanced matching
summary: Send email, phone and your own user ID with ttq.identify, or let the pixel read them from forms, so TikTok can match more conversions to people who saw ads.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/advanced-matching-web
  - https://ads.tiktok.com/help/article/tiktok-pixel-helper-2.0
  - https://github.com/tiktok/gtm-template-pixel
  - https://docs.tealium.com/server-side-connectors/tiktok-events-connector
order: 5
---

Cookies alone tie a conversion to a TikTok user only when the browser still has the click ID or `_ttp`. Advanced matching adds hashed customer details, which TikTok compares with its own users' details.

| Mode | How it works | Choose it when |
|---|---|---|
| **Manual** | Your code passes the values with `ttq.identify` | You control what is sent; health, finance and other regulated sectors |
| **Automatic** | The pixel finds form fields (email, phone, name, ZIP) on pages where it runs, hashes and sends them | You cannot change the code, and you accept the pixel reading forms |

TikTok recommends both together. You choose the mode while setting up the pixel or Events API.

## Manual code

This sample was not run. The keys match those in TikTok's GTM template.

```js
ttq.identify({
  email: 'person@example.com',     // lowercase
  phone_number: '+15551234567',    // E.164: plus, country code, digits
  external_id: 'USER-42'           // your own customer ID
});
```

Call it before the event it should apply to, as TikTok's GTM template does. The pixel hashes plain values with SHA-256 before sending. If you hash yourself, use the keys `sha256_email` and `sha256_phone_number`, and normalize first: trim and lowercase the email, and format the phone as E.164. A value hashed in the wrong format matches nobody and gives no error.

Pixel Helper flags emails that are not lowercase and phone numbers that are not E.164.

## Server side

The Events API takes the same three fields, already SHA-256 hashed, plus the unhashed `ttclid`, `_ttp` value, IP address and user agent. See [server-side events](doc:tiktok-ads/setup/server-side).
