---
title: Hits and parameters
summary: Every request to Universal Analytics was a hit of one type. This lists the types and the short parameter names you will see in old requests, logs and code.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20230104171839/https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters
  - https://web.archive.org/web/20230126152817/https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference
  - https://web.archive.org/web/20230306000331/https://developers.google.com/analytics/devguides/collection/analyticsjs/changelog
  - https://web.archive.org/web/20050503220734/http://www.urchin.com/__utm63.js
  - https://www.google-analytics.com/analytics.js
  - https://www.google-analytics.com/ga.js
  - https://support.google.com/analytics/answer/9964640
---

## Types

| `t=` | Recorded | Required |
|---|---|---|
| `pageview` | A page | `dl`, or `dh` and `dp` |
| `screenview` | An app screen. Called `appview` until April 2014 | `cd`, and `an` |
| `event` | An [event](doc:universal-analytics/setup/track-events) | `ec`, `ea` |
| `transaction` | An order, standard ecommerce | `ti` |
| `item` | One product in that order | `ti`, `in` |
| `social` | A like or share | `sn`, `sa`, `st` |
| `timing` | A duration in milliseconds | `utc`, `utv`, `utt` |
| `exception` | An error or crash | None |

Enhanced Ecommerce had no type of its own. Its data traveled on a page view or event.

## Parameters

| Group | Parameters |
|---|---|
| Always | `v=1`, `tid` property, `t` type, `cid` client ID or `uid` user ID |
| Page | `dl` full address, `dh` host, `dp` path, `dt` title, `dr` referrer |
| Campaign | `cn` name, `cs` source, `cm` medium, `ck` keyword, `cc` content, `ci` ID, `gclid` |
| Event | `ec` category, `ea` action, `el` label, `ev` value, `ni=1` non-interaction |
| Order | `ti` ID, `ta` shop, `tr` revenue, `tt` tax, `ts` shipping, `tcc` coupon, `cu` currency |
| Standard item | `in` name, `ic` SKU, `iv` category, `ip` price, `iq` quantity |
| Enhanced product | `pa` action; `pr1id`, `pr1nm`, `pr1br`, `pr1ca`, `pr1va`, `pr1pr`, `pr1qt` for product 1, then `pr2...` |
| Checkout | `cos` step, `col` option |
| List and promotion | `il1nm` list name, `il1pi1id` first product in it; `promo1id`, `promo1nm`, `promoa` |
| Custom | `cd1` to `cd200` dimensions, `cm1` to `cm200` metrics, `cg1` to `cg5` content groups |
| Session | `sc=start` or `sc=end`, `uip` IP override, `ua` browser override, `geoid` location |
| Privacy | `aip=1` mask the IP address, `npa=1` no personalized ads |
| Technical | `sr` screen, `vp` window, `ul` language, `qt` age in ms, `z` random number to defeat caches |

`cd` alone is a screen name. `cd` with a number is a custom dimension.

## Where hits were sent

| Address | Sent by |
|---|---|
| `www.google-analytics.com/collect`, `/j/collect` | `analytics.js`, gtag.js with a `UA-` ID, servers |
| `www.google-analytics.com/__utm.gif`, `/r/__utm.gif`, or the same on `ssl.google-analytics.com` | `urchin.js`, `ga.js` |
| `stats.g.doubleclick.net` | The same tags with advertising features on |
| `/g/collect` with `tid=G-` | Not Universal Analytics. This is GA4 |

`__utm.gif` requests use longer names that came from Urchin: `utmac` property, `utmp` page, `utmdt` title, `utmr` referrer, `utmhn` host, `utmcc` cookies, `utmt` type (missing for a page view).
