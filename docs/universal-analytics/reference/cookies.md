---
title: Cookies
summary: The __utm family came from urchin.js and ga.js. _ga, _gid and _gat came from analytics.js and gtag.js. GA4 still uses _ga, so do not delete that one.
status: proven
checked: 2026-12-23
sources:
  - url: https://business.safety.google/adscookies/
    quotes:
      - "_gid Analytics Google Analytics 24 hours"
      - "_gac_<wpid> Advertising, Security Google Analytics 90 days"
      - "Analytics Google Analytics 1 minute"
      - "__utma Analytics Google Analytics 2 years"
      - "__utmb Analytics Google Analytics 30 minutes"
      - "__utmc Analytics Google Analytics Session"
      - "__utmt Analytics Google Analytics 10 minutes"
      - "__utmz Analytics Google Analytics 6 months"
      - "__utmv Analytics Google Analytics 2 years"
      - "AMP_TOKEN Functionality Google Analytics 30 seconds to 1 year"
      - "_dc_gtm_<property-id> Analytics Google Analytics, Google Tag Manager 1 minute"
      - "_gaexp Analytics Google Analytics, Optimize Set by customer; max of 93 days"
      - "_opt_awcid Analytics Google Analytics, Optimize 24 hours"
      - "_opt_expid Analytics Optimize 10 seconds"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/tag-options
    quotes:
      - "Used to distinguish users."
      - "Used to persist session state."
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "a=_udh+\".\"+_uu+\".\"+_ust+\".\"+_ust+\".\"+_ust+\".1\";"
      - "_ubd.cookie=\"__utmz=\"+_udh+\".\"+_ust+\".\"+_uns+\".\"+cn+\".\"+c"
      - "else if (a>=0 && b>=0 && c>=0)"
      - "_ust=Math.round(_udt.getTime()/1000);"
      - "return \"utmccn=(organic)|utmcsr=\"+_uEC(_uOsr[ii])+\"|\"+\"utmctr=\"+_uEC(k)+\"|utmcmd=organic\";"
      - "return \"utmccn=(referral)|utmcsr=\"+_uEC(h)+\"|\"+\"utmcct=\"+_uEC(k)+\"|utmcmd=referral\";"
      - "_ubd.cookie=\"__utmv=\""
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "\"__utmt_\"+G(b):\"__utmt\""
  - url: https://mixedanalytics.com/blog/google-analytics-cookie-expiration/
    quotes:
      - "An older version of GA had a utmc session cookie, but this has been deprecated."
      - "There is also a utmv cookie for custom variables"
      - "identifies which traffic source brought the user to the site"
      - "Universal Analytics instead uses just a single cookie to store a user ID, and then processes all the associated information on Google's servers."
      - "a visit's campaign information can't be viewed in a GA cookie anymore"
  - url: https://www.osr.com/cookie-privacy-policy/
    quotes:
      - "__utmx 18 months"
      - "__utmxx 18 months"
      - "this cookie determines if a user is included in an experiment"
      - "Identifies a user who was first given a ClientID on an AMP (Accelerated Mobile Page) version of your site."
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "T(\"cookieExpires\",void 0,63072E3)"
      - "T(\"cookieUpdate\",void 0,!0)"
      - "T(\"legacyHistoryImport\",void 0,!0)"
      - "c=Xc(\"__utma\",d,c)"
  - url: https://policies.google.com/technologies/cookies
    quotes:
      - "the main cookie used by Google Analytics, enables the service to distinguish one visitor from another and lasts for 2 years"
      - "Cookies that start with '_gac_' come from Google Analytics and are used by advertisers to measure user activity and the performance of their ad campaigns."
  - url: https://support.google.com/analytics/answer/2992042
    quotes:
      - "first-party cookie named _ga that stores a Google Analytics client ID"
---
All of these were first-party cookies, set on your own domain. The names and lifetimes are in Google's current [cookie list](https://business.safety.google/adscookies/),[^1] except where a row says otherwise.

## Which one tells you what

| You see | It means |
|---|---|
| A new `__utma` or `__utmz` | `ga.js` or `urchin.js` is still running |
| `_gid` or `_gat...` | Universal Analytics code is still running |
| `_dc_gtm_UA-...` | The same, from Google Tag Manager[^1] |
| `_ga` | Either product |
| `_ga_XXXXXXX` | GA4[^2] |

Test in a private window. In a normal one, old cookies can outlive the tag that set them by up to two years.

## urchin.js and ga.js

| Cookie | Life | Held |
|---|---|---|
| `__utma` | 2 years | Visitor ID, and dates and number of visits[^3] |
| `__utmb` | 30 minutes | Marked an open session |
| `__utmc` | Until the browser closed | Needed with `__utmb` for `urchin.js` to continue a session;[^3] later not needed[^5] |
| `__utmz` | 6 months | Where the visitor came from[^5] |
| `__utmv` | 2 years | Visitor-level [custom variable](doc:universal-analytics/setup/custom-dimensions)[^5] |
| `__utmt` | 10 minutes | Set by `ga.js`, not by `urchin.js`[^4] |
| `__utmx`, `__utmxx` | 18 months, according to a [site that listed them](https://www.osr.com/cookie-privacy-policy/)[^6] | Experiments |

The values could be read, and many sites did. This is the order in which `urchin.js` writes them:[^3]

```text
__utma = domain hash . visitor ID . first visit . previous visit . this visit . number of visits
__utmz = domain hash . time . visits . campaigns . utmccn=(organic)|utmcsr=google|utmctr=shoes|utmcmd=organic
```

In `__utmz`, `utmcsr` is source, `utmccn` campaign, `utmcmd` medium, `utmctr` keyword and `utmcct` content. Times are Unix seconds.[^3]

**Forms that copied `__utmz` into a CRM stopped working when the site moved to `analytics.js`,** because that script kept no source on the visitor's computer.[^5] A lead form with an always-empty "source" field is often this. Read the `utm_` parameters from the landing page address and store them yourself instead.

## analytics.js and gtag.js

| Cookie | Life | Held |
|---|---|---|
| `_ga` | 2 years, renewed on each visit[^7] | Client ID[^9] |
| `_gid` | 24 hours | A second ID |
| `_gat`, `_gat_...`, `_dc_gtm_<ID>` | 1 minute | Limited how often a request was sent |
| `_gac_<ID>` | 90 days | Google Ads campaign[^8] |
| `AMP_TOKEN` | 30 seconds to 1 year | Identified a visitor whose ID was first given on an AMP page[^6] |
| `_gaexp` | Up to 93 days | Google Optimize experiment |
| `_opt_...` | 10 seconds to 24 hours | Google Optimize |

`analytics.js` could import the visitor ID from an existing `__utma`, and did so by default,[^7] so returning visitors were not counted as new after the upgrade.

## Cleaning up

- **Keep `_ga`.** GA4 uses it to tell visitors apart.[^2] Deleting it makes returning visitors new.
- Leave the rest to expire once the old code is gone.
- Update the cookie policy and the consent banner's cookie list. They often still name `__utma` and `_gid`.
- Check server code and tag manager variables that read any of these by name.

The cookies GA4 sets today are in [tag settings and cookies](doc:google-analytics/reference/tag-settings).
