---
title: Cookies
summary: "The cookies Adobe Advertising sets on its own everesttech.net domain and on your site, how long each lasts and what it is for."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
    quotes:
      - "After a redirect, the user is on the advertiser's domain, and the cookie is then treated as a third-party cookie."
  - url: https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/advertising.md
    quotes:
      - "Stores IDs and timestamps of display clicks. Determines if a click event on a display ad applies to an Adobe Analytics hit."
      - "| **`adcloud`** | 1 year | 50-150 bytes | First-party |"
      - "Also stores the `ef_id` that was created when the visitor clicked an ad."
      - "| **`id_adcloud`** | 91 days | 16 bytes | First-party |"
      - "| **`everest_g_v2`** | 1 year |"
      - "| **`everest_session_v2`** | Session |"
      - "| **`_tmid`** | 1 year |"
      - "| **`_tmae`** | 1 year |"
      - "| **`_lcc`** | 15 minutes |"
      - "Syncs the Adobe Advertising visitor ID with the partner ad exchange."
      - "creates first-party [CX Enterprise](experience-cloud.md) `s_ecid` cookies, not Adobe Advertising cookies"
  - url: https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/web-sdk.md
    quotes:
      - "31622400 (366 days), renewed each time the cookie is updated"
      - "The Web SDK writes this cookie when the page URL contains Adobe Advertising click parameters (`s_kwcid` or `ef_id`), or when"
      - "Present when the Adobe Advertising component (beta) is included in your Web SDK build and the visitor's consent is `in`."
      - "It stores URL-encoded JSON that can include search click data (`_les_lsc`), a hashed IP address, a LiveRamp RampID envelope"
      - "This cookie is set on the current hostname only."
      - "These resources can set their own cookies, which are not listed on this page."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
    quotes:
      - "[!DNL Safari] blocks all conversion tracking using this method."
      - "[!DNL Safari] allows only a seven-day conversion lookback, which is reset on repeat site visits during the lookback window."
      - "This method uses first-party conversion data, so it's not affected by third-party cookie limitations."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/javascript.md
    quotes:
      - "verify that the cookie contains `_les_v` (last visit) with a value of `y` and a UTC epoch timestamp that expires in 30 minutes"
order: 2
---

Adobe Advertising uses cookies to connect ad clicks and views to later conversions. The ones on Adobe's `everesttech.net` domain count as third-party once the visitor is on your site.[^1] The rest belong to your own domain.

| Cookie | Domain | Lasts | Holds[^2] |
|---|---|---|---|
| `everest_g_v2` | everesttech.net | 1 year | Browser and visitor ID, created on the first ad click |
| `everest_session_v2` | everesttech.net | Session | Session ID |
| `_tmid` | everesttech.net | 1 year | The DSP visitor ID |
| `_tmae` | everesttech.net | 1 year | Which ads the visitor saw or used, and when |
| `_lcc` | everesttech.net | 15 minutes | Recent display clicks |
| `ev_sync_*` | everesttech.net | Not stated | Date of the last ID sync with an ad exchange |
| `adcloud` | Your site | 1 year | Times of the last visit and last search click, and the click's `ef_id` |
| `id_adcloud` | Your site | 91 days | Visitor ID |

The conversion tag that works with the Experience Cloud ID service sets `s_ecid` on your domain instead.[^2] That cookie is described with the [Adobe Analytics cookies](doc:adobe-analytics/reference/cookies).

## With the Web SDK

If your Web SDK build includes the Adobe Advertising component (a beta), it writes `kndctr_<orgId>_advertising` on your site, for 366 days from the last update. It does so only when the visitor's consent is `in`, and either the URL has `s_kwcid` or `ef_id` or you have set up DSP advertisers in the SDK. The cookie can hold a hashed IP address and a LiveRamp ID as well as click data, so list it in your cookie notice as advertising. It covers the current hostname only, so `www` and `shop` do not share it.[^3]

The component also loads files from `pixel.everesttech.net`, which can set cookies of their own.[^3]

## What Safari does to them

- **Older conversion pixels** rely on the `everesttech.net` cookie, so Safari blocks them completely.[^4]
- **First-party tracking** gets seven days in Safari, counted again from each visit.[^4]
- **EF ID feeds** use your own sales data, so limits on third-party cookies do not affect them.[^4]

## Reset a visit for testing

The [Last Event Service script](doc:adobe-advertising/setup/install) calls Adobe only on the first page of a visit. It remembers the visit in the `adcloud` cookie, as `_les_v`, for 30 minutes.[^5] Delete `adcloud` to make the next page count as a new visit.
