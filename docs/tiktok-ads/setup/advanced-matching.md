---
title: Advanced matching
summary: Send email, phone and your own customer ID with ttq.identify, or let the pixel read them from forms, so TikTok can match more conversions to people who saw ads.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/advanced-matching-web
    quotes:
      - 'Match your website visitors with people on TikTok'
      - 'Automatically identifies form fields on pages where the Pixel is installed, and hashes and collects the customer information entered on those pages'
      - 'We recommend using both Manual and Automatic Advanced Matching at the same time to get better results.'
      - 'If you operate within a more regulated or sensitive industry such as financial services or healthcare, consider using Manual Advanced Matching instead of Auto Advanced Matching.'
      - 'Personal identifiable Information (such as name, zip, email and phone)'
      - 'You can choose Manual or Automatic Advanced Matching for your events when you set up Events API or the TikTok Pixel on your web page.'
  - url: https://github.com/tiktok/gtm-template-pixel/blob/main/template.js
    quotes:
      - 'callInWindow("ttq.identify", userData);'
      - 'if (data.sha256_email) userData.sha256_email = data.sha256_email;'
      - 'userData.sha256_phone_number = data.sha256_phone;'
      - 'if (data.phone) userData.phone_number = data.phone;'
      - 'if (data.external_id) userData.external_id = data.external_id;'
      - 'Prevent user from passing in SHA256 hash as "email" or "phone" to avoid double-hashing.'
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'case"email":t.email=nZ.isHash(l)&&!n.checkEmailFormat(l)?l:n.sha256(n.handleEmail(l));break'
      - 'r.handleEmail=function(t){return t.toLowerCase()}'
      - 'Leave your string empty when customer information isn''t available. Avoid spaces, "undefined", or other hardcoded values.'
      - 'The phone number format for your events doesn''t follow the E.164 format. This can affect Advanced Matching and your ad performance.'
  - url: https://docs.tealium.com/client-side-tags/tiktok-pixel-tag/
    quotes:
      - 'the values must follow the E.164 format: +{country code}{phone number}'
      - 'If provided in plain text, the TikTok library hashes the ID before ingestion.'
  - url: https://github.com/tiktok/gtm-template-eapi/blob/main/template.js
    quotes:
      - 'if (_email) user.email = hash(_email, true);'
      - 'if (ttclid) user.ttclid = ttclid;'
      - 'if (_ip) user.ip = _ip;'
order: 5
---

A cookie only ties a sale to a TikTok user while the browser still has it. Advanced matching adds hashed customer details, which TikTok compares with the details of its own users.[^1] The idea is the same as [enhanced conversions](doc:concepts/tracking/enhanced-conversions) elsewhere.

| Mode | How it works[^1] | Choose it when |
|---|---|---|
| **Manual** | Your code passes the values | You want to decide exactly what is sent |
| **Automatic** | The pixel finds form fields on every page it runs on, then hashes and collects what people type: email, phone, name, ZIP code | You cannot change the code, and you accept the pixel reading your forms |

TikTok recommends using both, but tells advertisers in regulated or sensitive fields, such as finance and health, to consider manual only.[^1] You choose while setting up the pixel or the Events API. If you did not set the pixel up yourself, check which mode is on, because automatic mode covers every page that has the pixel, not only the checkout.

## Manual code

This sample was not run. The keys are the ones TikTok's Google Tag Manager template sends.[^2]

```js
ttq.identify({
  email: 'person@example.com',
  phone_number: '+15551234567',    // E.164: plus, country code, digits
  external_id: 'USER-42'           // your own customer ID
});
```

Call it before the event it should apply to, as TikTok's template does.[^2]

- **Send plain values and let the pixel hash them.** It lowercases the email and applies SHA-256 by itself.[^3] It hashes a plain `external_id` too.[^4]
- **Write phone numbers in E.164.** Otherwise the match suffers.[^3]
- **If you hash first, use `sha256_email` and `sha256_phone_number`,** so a hash is not mistaken for a plain value and hashed again.[^2] Lowercase the email and format the phone before hashing.
- **Leave a missing value empty.** The word `undefined` or a filler address counts as invalid data.[^3]

## Server side

The [Events API](doc:tiktok-ads/setup/server-side) takes the same three fields, already hashed, together with the click ID, the `_ttp` value, the IP address and the user agent, which are not.[^5] There you do the lowercasing yourself.
