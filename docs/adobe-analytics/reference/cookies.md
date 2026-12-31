---
title: Cookies
summary: Every cookie Adobe Analytics can set, including s_ecid, s_vi, AMCV, kndctr and demdex, with its lifetime, its domain, whether it is first-party, and what it holds.
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
    quotes:
      - "Adobe's first-party cookies are limited to a 7-day expiry or, for click-throughs that Apple determines are coming from trackers, a 24-hour expiry"
      - "This affects Safari as well as all browsers on iOS and iPadOS"
  - url: https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/analytics.md
    quotes:
      - "**`s_ecid`** | 13 months"
      - "is used as a reference ID if the AMCV cookie expires"
      - "**`s_vi`** | 2 years | 44 bytes | First-party, or `*.omtrdc.net` (third-party)"
      - "**`s_fid`** | 2 years"
      - "if the standard `s_vi` cookie cannot be set due to third-party cookie restrictions"
      - "Determines if cookies are enabled"
      - "It contains information about the previous link clicked by the visitor"
      - "Once this cookie is set, it is deleted immediately"
      - "Visitor profiles are deleted after 1 year of inactivity"
      - "most modern browsers truncate the expiration to 13 months"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
    quotes:
      - "Setting this variable to a third-party domain forces AppMeasurement to use a fallback cookie, as most modern browsers reject third-party cookies"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/cookielifetime.md
    quotes:
      - "override the expiration date for cookies set by AppMeasurement"
      - "The Web SDK does not yet offer customization to the lifetime of cookies that it sets"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/uselinktracksessionstorage.md
    quotes:
      - "determines if AppMeasurement uses session storage for link tracking data instead of the `s_sq` cookie"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getpreviousvalue.md
    quotes:
      - "If this argument is not set, it defaults to `\"s_gpv\"`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getvalonce.md
    quotes:
      - "The name of the cookie that holds the value to check. Defaults to `\"s_gvo\"`"
  - url: https://github.com/AdobeDocs/id-service.en/blob/main/help/introduction/cookies.md
    quotes:
      - "The AMCV cookie contains the ECID or MID"
      - "The AMCV cookie is set in the first-party domain of a browser"
      - "Its value is always `1` and discontinues when the session has ended"
      - "The demdex cookie is set in the third-party, demdex.net domain in the browser"
      - "The demdex ID and your IMS org ID are the common values that allows the Visitor ID Service to return and identify a site visitor"
  - url: https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/web-sdk.md
    quotes:
      - "**`kndctr_<orgId>_identity`** | 34128000 (395 days)"
      - "**`kndctr_<orgId>_cluster`** | 1800 (30 minutes)"
      - "**`kndctr_<orgId>_consent`** | 15552000 (180 days)"
      - "**`kndctr_<orgId>_consent_check`** | 7200 (2 hours)"
      - "33696000 (390 days) when written by the Web SDK"
      - "It helps when transitioning to the Web SDK while some parts of the site still use `VisitorAPI.js`"
      - "**`s_ecid`** | 63115200 (2 years)"
      - "**`demdex`** | 15552000 (180 days)"
      - "when [`targetMigrationEnabled`]"
      - "(the default) and the browser allows third-party cookies by default"
      - "cookie scanners can report it as set before consent"
      - "Always set regardless of consent because it stores the consent preferences itself"
      - "**`kndctr_<orgId>_personalization`** | 34128000 (395 days)"
      - "**`kndctr_<orgId>_advertising`** | 31622400 (366 days)"
      - "**`mbox`** | 63072000 (2 years)"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
    quotes:
      - "Profiles are deleted after at least 13 months of inactivity regardless of any visitor ID cookie expiration"
  - url: https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/overview.md
    quotes:
      - 'The Visitor ID Service always sets first-party cookies'
      - 'If your data collection server matches your site''s domain, cookies are first-party'
      - 'Adobe sets a fallback cookie (`s_fid`) instead of the usual one'
      - 'cookies set using CNAME expire just as quickly as cookies set with JavaScript'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/identity/overview.md
    quotes:
      - 'as first-party cookies on your domain, regardless of which endpoint receives the data collection request'
  - url: https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/audience-manager.md
    quotes:
      - 'sets this cookie to assign a unique ID to a site visitor'
      - 'cookie has a time-to-live (TTL) interval of 180-days. The TTL is reset to 180-days upon each user interaction'
      - 'sets this cookie to record the last time it made a data synchronization call'
      - 'sets this cookie when there''s an error sending data to a'
      - 'In this case, the cookie TTL is set as 10 years'
      - 'reads this value and immediately removes the cookie'
order: 4
---

Adobe Analytics identifies a browser with a cookie that holds the visitor ID: `AMCV_<org ID>@AdobeOrg` with the ID service,[^8] `kndctr_<orgId>_identity` with the Web SDK,[^9] or `s_vi` on older sites.[^2] The first two are always [first-party](#first-party-or-third-party); `s_vi` may not be. Most of the others are backups and helpers. To see which setup a site has, look for `AMCV_` or `kndctr_` in the browser's cookie list.

Lifetimes below are the ones Adobe sets. Safari, and every browser on iOS and iPadOS, caps Adobe's first-party cookies at seven days, or 24 hours after some ad clicks.[^1] See [visitor identity](doc:adobe-analytics/setup/identity).

## AppMeasurement

| Cookie | Lifetime | Holds[^2] |
|---|---|---|
| `s_ecid` | 13 months | Copy of the visitor's ECID, set by the server after `AMCV_`. Used if `AMCV_` expires |
| `s_vi` | 2 years | The legacy Analytics visitor ID. First-party, or third-party on `omtrdc.net` |
| `s_fid` | 2 years | Fallback visitor ID, set by JavaScript when `s_vi` is refused as a third-party cookie |
| `s_cc` | Session | Test of whether cookies are enabled |
| `s_sq` | Session | Activity Map: the previous link clicked |
| `s_ac` | Deleted at once | Helper to find the right cookie domain |

Most current browsers reject a third-party `s_vi`,[^3] so sites without a first-party collection domain or ECID end up on `s_fid`. `cookieLifetime` overrides the lifetime of the cookies AppMeasurement sets,[^4] and `useLinkTrackSessionStorage` replaces `s_sq` with session storage.[^5]

Plugins add cookies of their own, and sites often rename them. The defaults include `s_gpv` from `getPreviousValue`[^6] and `s_gvo` from `getValOnce`.[^7]

## Experience Cloud ID service (VisitorAPI.js)

| Cookie | Domain | Holds[^8] |
|---|---|---|
| `AMCV_<org ID>@AdobeOrg` | Your domain | The ECID, stored under the key `MCMID` |
| `AMCVS_<org ID>@AdobeOrg` | Your domain | Session flag, always `1` |
| `demdex` | `demdex.net` (third party) | Adobe's cross-domain ID. With it, the ID service returns the same ECID on your other domains |

## Web SDK (alloy.js)

| Cookie | Lifetime | Holds[^9] |
|---|---|---|
| `kndctr_<orgId>_identity` | 395 days | The ECID and related identity data |
| `kndctr_<orgId>_cluster` | 30 minutes | The Edge Network region serving this visitor |
| `kndctr_<orgId>_consent` | 180 days | The visitor's consent choices. Set whatever the choice was |
| `kndctr_<orgId>_consent_check` | 2 hours | Tells the Edge Network to check consent again |
| `AMCV_<org ID>@AdobeOrg` | 390 days | Written while `idMigrationEnabled` is on (the default), so pages still on the ID service keep the same ECID |
| `s_ecid` | 2 years, which most browsers cut to 13 months[^2] | First-party backup of the ECID |
| `demdex` | 180 days | Only while `thirdPartyCookiesEnabled` is on (the default) and the browser allows third-party cookies |
| `com.adobe.alloy.getTld` | Deleted at once | Helper to find the top-level domain |

`getTld` is written when the library loads, before consent is checked, so a cookie scanner may report it as set before consent. It holds only its own name. If you use Adobe Target, expect `kndctr_<orgId>_personalization` (395 days), and `mbox` (2 years) while `targetMigrationEnabled` is on. The Adobe Advertising component adds `kndctr_<orgId>_advertising` (366 days).[^9] The Web SDK has no setting for cookie lifetimes.[^4]

## First-party or third-party

| Cookie | First-party when | Otherwise |
|---|---|---|
| `AMCV_`, `kndctr_` | Always. They are set on your site's domain[^11][^12] | |
| `s_vi` | Your collection domain matches your site's domain | Third-party. If the browser blocks it, `s_fid` is used instead[^11] |
| `demdex` | Never. It belongs to `demdex.net`[^8] | Always third-party |

Pointing a subdomain at Adobe by CNAME makes `s_vi` first-party, but no longer makes any cookie last longer in Safari: since November 2020 Apple limits those cookies as strictly as ones set by JavaScript.[^11]

## Audience Manager

These live on `demdex.net` and appear on sites that use Adobe Audience Manager:[^13]

| Cookie | Lifetime | Holds |
|---|---|---|
| `demdex` | 180 days, renewed at each interaction | Audience Manager's visitor ID, used for ID syncing and segments |
| `dextp` | 180 days | The time of the last sync call to each data provider |
| `dst` | 180 days | Destinations that data could not be sent to |
| `_dp` | Removed at once | Test of whether third-party cookies can be set |

When a visitor opts out, Audience Manager overwrites `demdex` with an opt-out string that lasts 10 years.[^13]

## Server-side profile

The visitor ID points to a profile on Adobe's servers that holds persisted eVar values. Adobe deletes it after at least [[fact:adobe-analytics#profile_inactivity]] without activity, whatever the cookie's lifetime.[^10] Its cookie page still says one year.[^2]
