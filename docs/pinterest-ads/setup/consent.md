---
title: Consent and limited data processing
summary: Load the Pinterest Tag only after consent, mark opted-out server events with opt_out, and flag US state privacy opt-outs with opt_out_type LDP on the tag or the API.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.pinterest.com/docs/api-features/limited-data-processing/
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
order: 6
---

## Consent

We found no consent-mode function for the Pinterest Tag in Pinterest's developer documentation. Where consent is required, load the base code only after the visitor agrees, through your consent tool or a tag manager rule. The `fp_cookie: false` and `fp_localStorage: false` settings stop the tag writing to your domain, but it still sends events.

On the Conversions API, `opt_out: true` marks an event from someone who opted out of web or offline tracking, or who limited ad tracking on their phone. If the law requires consent and the visitor refused, do not send the event at all.

## Limited data processing (US states)

The LDP flag tells Pinterest to act as a service provider for that person's data, under Pinterest's US state data terms. You decide who it applies to, and you must tell Pinterest the person's state. Pinterest lists the states where it currently has effect: California, Colorado, Connecticut, Delaware, Florida, Iowa, Maryland, Minnesota, Montana, Nebraska, New Hampshire, New Jersey, Oregon, Tennessee, Texas, Utah and Virginia.

On the tag, before any event code:

```js
pintrk('set', {
  opt_out_type: 'LDP',
  st: '<sha256 of the two-letter state code>',
  country: '<sha256 of the country code>'
});
```

On the image tag, add `&pd[opt_out_type]=LDP`. On the Conversions API, send `custom_data.opt_out_type` as `ldp`, with the hashed state in `user_data.st`. To say explicitly that LDP does not apply, send empty values or leave the fields out. These follow Pinterest's documentation and were not run against a live account.
