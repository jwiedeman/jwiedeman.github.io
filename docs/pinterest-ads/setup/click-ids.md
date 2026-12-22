---
title: Click IDs and cookies
summary: Pinterest adds epik to ad landing pages; the tag stores it in a first-party _epik cookie, which you should send as click_id with server events.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'The epik (External Pinterest ID Key) value is a unique identifier'
      - 'It is typically passed as a query parameter in your URLs, for example, after a click on a Pinterest ad.'
      - 'Use the _epik cookie instead of the &epik= query parameter.'
      - 'passing _epik cookie values is necessary when a URL parameter is missing or removed'
      - 'include &epik query string, a unique click identifier, in the URL'
  - url: https://help.pinterest.com/en/business/article/pinterest-tag-parameters-and-cookies
    quotes:
      - '_epik is set when a person visits a page from a Pinterest ad.'
      - '_derived_epik is placed when the Pinterest tag reports a match identified without using cookies, such as through enhanced match.'
      - '_pin_unauth is a first party cookie placed by the Pinterest tag when we are unable to match the user.'
      - '_pin_aem is a first-party cookie placed by the Pinterest tag in certain regions'
      - '_pinterest_ct_ua is the same as _pin_unauth, but as a third party cookie.'
      - 'The cookies are persistent for one year from when you install the tag but can be deleted by the person at any time.'
      - '_routing_id is a first party cookie placed by the Pinterest tag'
  - url: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
    quotes:
      - 'updating your base code to set the fp_cookie parameter to false'
      - 'updating your base code to set the fp_localStorage parameter to false'
  - url: https://help.pinterest.com/en/business/article/enhanced-match
    quotes:
      - 'It also lets you track cross-device checkouts, which cannot be done otherwise.'
  - url: https://help.pinterest.com/en/business/article/automatic-enhanced-match
    quotes:
      - 'either as a localStorage entry (_pin_aem_ls) or, in certain regions, as a cookie (_pin_aem)'
order: 5
---

## epik

`epik` (External Pinterest ID Key) is Pinterest's click identifier. After a click on an ad it arrives as a query parameter:[^1]

```
https://www.example.com/product?epik=123abc456def789ghi
```

A redirect that drops the query string loses it, so test your ad links through every redirect.

## Cookies the tag sets on your domain

| Cookie | Holds[^2] |
|---|---|
| `_epik` | The click identifier, set when someone arrives from an ad |
| `_derived_epik` | A match found without cookies, for example through enhanced match |
| `_pin_unauth` | A random ID that groups the actions of a visitor Pinterest cannot identify |
| `_pin_aem` | Hashed form data from automatic enhanced match, in some regions. Elsewhere it goes in local storage as `_pin_aem_ls`[^5] |
| `_routing_id` | A random value Pinterest uses to roll out changes to its own site |

Pinterest says they last one year.[^2] Browsers may delete them sooner. The tag also reads third-party cookies on Pinterest's own domains, such as `_pinterest_ct_ua`.[^2]

Set `fp_cookie: false` in the base code to do without first-party cookies, and `fp_localStorage: false` to do without local storage.[^3] You then lose the stored click identifier, so conversions on later pages are harder to match.

## Send it with server events

Put the `_epik` cookie value in `user_data.click_id` on [Conversions API](doc:pinterest-ads/setup/server-side) events. Pinterest also accepts the value from the address, but prefers the cookie because the parameter is often gone by the time someone converts.[^1] Do not hash it. Pinterest also asks for the `epik` parameter in the `event_source_url` of web events that follow a click on a Pin.[^1]

## When there is no cookie

[Enhanced match](doc:pinterest-ads/setup/install#options-on-load) can still match visitors who block cookies, using a hashed email address. Pinterest says cross-device checkouts cannot be tracked any other way.[^4]
