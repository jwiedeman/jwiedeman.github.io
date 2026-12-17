---
title: Click IDs and cookies
summary: Pinterest can add epik to ad landing pages; the tag stores it in a first-party _epik cookie, which you should send as click_id with server events.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
  - https://help.pinterest.com/en/business/article/enhanced-match
order: 5
---

## epik

`epik` (External Pinterest ID Key) is Pinterest's click identifier. After a click on a Pinterest ad it typically arrives as a query parameter:

```
https://www.example.com/product?epik=123abc456def789ghi
```

Redirects and forms that drop query strings lose it.

## The _epik cookie

When first-party cookies are allowed, the tag stores the click identifier in an `_epik` cookie on your domain. Pinterest does not give its lifetime in the documentation we read. Turn first-party cookies off with `fp_cookie: false` in the base code; local storage has a matching `fp_localStorage` switch.

## Send it with server events

Put the `_epik` cookie value in `user_data.click_id` on [Conversions API](doc:pinterest-ads/setup/server-side) events. Pinterest accepts the `epik` URL value too, but prefers the cookie because it is still there after the parameter has gone from the address. It is not hashed. For web events you can also include the landing address with `epik` in `event_source_url`.

## When there is no cookie

Visitors who block cookies, or who convert on another device, can still be matched by [enhanced match](doc:pinterest-ads/setup/install#options-on-load): a hashed email passed to the tag, or `em` on server events. Pinterest says this is the only way to see cross-device checkouts.
