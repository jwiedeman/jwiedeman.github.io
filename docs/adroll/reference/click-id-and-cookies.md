---
title: Click ID and cookies
summary: AdRoll adds adct to every ad's landing URL and the pixel sets __adroll, __adroll_fpc, _adroll_shared and __ar_v4; keep adct intact through redirects or click-through conversions are lost.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/15849206955277-Future-proofing-attribution-and-conversion-measurement-using-a-URL-query-string-parameter
  - https://help.adroll.com/hc/en-us/articles/48086278746893-AdRoll-Conversions-and-Events-API
  - https://help.adroll.com/hc/en-us/articles/21402369325069-AdRoll-Cookies-and-Opt-Out-Options
  - https://help.adroll.com/hc/en-us/articles/360003797231-NextRoll-Data-Collection
  - https://www.nextroll.com/privacy
---

## The `adct` parameter

AdRoll appends `adct` to the landing page URL of every ad when the ad is served, so you will not see it in the ad's settings:

```text
https://example.com/page            becomes  https://example.com/page?adct=VALUE
https://example.com/page?utm_source=x  becomes  https://example.com/page?utm_source=x&adct=VALUE
```

The value is an internal identifier of up to 140 characters. It exists so that AdRoll can credit clicks without third-party cookies. AdRoll began adding it in 2023; its help article of that time said attribution still relied on third-party cookies, and the article has not said otherwise since. The Conversions and Events API uses `adct` directly, with a [[fact:adroll#click_id_window]] window.

What breaks it:

- A redirect that drops or rewrites the query string.
- A click tracker that does not pass the parameter on.
- A landing page without the pixel, which is what reads the value.

`adct` will appear in analytics tools that report full URLs. In GA4, exclude it from page reports or strip it with a filter; it does no other harm.

## Cookies

NextRoll's privacy notice names the advertising cookies as `__adroll`, `__ar_v4`, `_adroll_shared` and `__adroll_fpc`. AdRoll's help centre spells some of them differently (`_adroll`, `_adroll_fpc`); the privacy notice is the more exact source.

| Name | Purpose |
|---|---|
| `__adroll_fpc` | First-party cookie on your domain identifying the browser |
| `__adroll` | Links the browser to ad views and clicks. Holds `opt-out` if the person opted out |
| `_adroll_shared` | Cross-device matching |
| `__ar_v4` | Attribution and conversion tracking |
| `__consent`, `__adroll_consent_params` | Store choices made in AdRoll's consent banner |

Neither source gives cookie lifetimes. A visitor's audience membership lasts as long as the audience duration you set, [[fact:adroll#audience_duration]], and resets on each visit. NextRoll also honors Global Privacy Control as an opt-out.

Besides cookies, the pixel sends the page URL, referrer, IP address and user agent with each request, plus any order, product or email data you choose to send.
