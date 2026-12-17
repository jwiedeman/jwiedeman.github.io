---
title: Cookies
summary: The __utm family came from urchin.js and ga.js. _ga, _gid and _gat came from analytics.js and gtag.js. GA4 still uses _ga, so do not delete that one.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20230101122227/https://developers.google.com/analytics/devguides/collection/analyticsjs/cookie-usage
  - https://web.archive.org/web/20221217040032/https://developers.google.com/analytics/devguides/collection/analyticsjs/cookies-user-id
  - https://web.archive.org/web/20170228220230/https://developers.google.com/analytics/devguides/collection/upgrade/reference/gajs-analyticsjs
  - https://web.archive.org/web/20050503220734/http://www.urchin.com/__utm63.js
  - https://www.google-analytics.com/analytics.js
---

All of these were first-party cookies, set on your own domain.

## Which one tells you what

| You see | It means |
|---|---|
| A new `__utma` or `__utmz` | `ga.js` or `urchin.js` is still running |
| `_gid` or `_gat...` | Universal Analytics code is still running |
| `_dc_gtm_UA-...` | The same, from Google Tag Manager |
| `_ga` | Either product |
| `_ga_XXXXXXX` | GA4 |

Test in a private window. In a normal one, old cookies can outlive the tag that set them by up to two years.

## urchin.js and ga.js

| Cookie | Life | Held |
|---|---|---|
| `__utma` | 2 years | Visitor ID, and dates and number of visits |
| `__utmb` | 30 minutes | Marked an open session |
| `__utmc` | Until the browser closed | Used with `__utmb` by `urchin.js`; later kept only for compatibility |
| `__utmz` | 6 months | Where the visitor came from |
| `__utmv` | 2 years | Visitor-level [custom variable](doc:universal-analytics/setup/custom-dimensions) |
| `__utmt` | 10 minutes | Limited the request rate |
| `__utmx`, `__utmxx` | 18 months | Experiments |

The values could be read, and many sites did:

```text
__utma = domain hash . visitor ID . first visit . previous visit . this visit . number of visits
__utmz = domain hash . time . visits . campaigns . utmcsr=google|utmccn=(organic)|utmcmd=organic|utmctr=shoes
```

In `__utmz`, `utmcsr` is source, `utmccn` campaign, `utmcmd` medium, `utmctr` keyword and `utmcct` content. Times are Unix seconds.

**Forms that copied `__utmz` into a CRM stopped working when the site moved to `analytics.js`,** because that script kept no source on the visitor's computer. A lead form with an always-empty "source" field is often this. Read the `utm_` parameters from the landing page address and store them yourself instead.

## analytics.js and gtag.js

| Cookie | Life | Held |
|---|---|---|
| `_ga` | 2 years, renewed on each visit | Client ID |
| `_gid` | 24 hours | A second ID |
| `_gat`, `_gat_...`, `_dc_gtm_<ID>` | 1 minute | Limited the request rate |
| `_gac_<ID>` | 90 days | Google Ads click |
| `AMP_TOKEN` | 30 seconds to 1 year | ID shared with AMP pages |
| `_gaexp`, `_opt_...` | Varied | Google Optimize |

`analytics.js` could import the visitor ID from an existing `__utma`, so returning visitors were not counted as new after the upgrade.

## Cleaning up

- **Keep `_ga`.** GA4 uses it to recognize returning visitors. Deleting it makes them all new.
- Leave the rest to expire once the old code is gone.
- Update the cookie policy and the consent banner's cookie list. They often still name `__utma` and `_gid`.
- Check server code and tag manager variables that read any of these by name.

The cookies GA4 sets today are in [tag settings and cookies](doc:google-analytics/reference/tag-settings).
