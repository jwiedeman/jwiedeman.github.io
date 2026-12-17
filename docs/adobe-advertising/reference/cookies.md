---
title: Cookies
summary: The cookies Adobe Advertising sets on its own everesttech.net domain and on your site, how long each lasts and what it is for.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/advertising.md
  - https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/web-sdk.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/javascript.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
order: 2
---

Adobe Advertising maps ad clicks and impressions to later conversions with cookies. Some live on Adobe's `everesttech.net` domain, set when a click passes through Adobe's redirect or an ad is served; on your site those count as third-party and are blocked by Safari and increasingly by other browsers. The rest are first-party, on your own domain.

| Cookie | Domain | Lifetime | Holds |
|---|---|---|---|
| `everest_g_v2` | everesttech.net | 1 year | Browser and visitor ID, created on the first ad click |
| `everest_session_v2` | everesttech.net | Session | Session ID |
| `_tmid` | everesttech.net | 1 year | The DSP visitor ID |
| `_tmae` | everesttech.net | 1 year | Encoded ad engagements, such as when an ad was last seen |
| `_lcc` | everesttech.net | 15 minutes | Recent display clicks, to decide whether a click applies to an Analytics hit |
| `ev_sync_*` | everesttech.net | | Date of the last ID sync with an ad exchange partner |
| `adcloud` | Your site | 1 year | Time of last visit and last search click, and the `ef_id` from the click. The Last Event Service uses it to fire only on the first page of a visit |
| `id_adcloud` | Your site | 91 days | Visitor ID |
| `kndctr_<org ID>_AdobeOrg_advertising` | Your site | 366 days | Set by the Web SDK's Adobe Advertising component (beta) when consent is in |

The ID service's `AMCV_` and `s_ecid` cookies are also used; see [Adobe Analytics cookies](doc:adobe-analytics/reference/cookies).

## What the browser limits mean

- **Legacy conversion pixels** depend on the `everesttech.net` cookie, so Safari blocks them completely.
- **First-party tracking** (Analytics, or the conversion mapping tag) works in Safari for up to seven days, and the window restarts on each visit.
- **EF ID feeds** use no cookies at conversion time and are unaffected.

For testing the Last Event Service, delete the `adcloud` cookie: the script only calls Adobe on the first page of a visit, and the cookie records that it already has.
