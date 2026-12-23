---
title: Hits and parameters
summary: Every request to Universal Analytics was a hit of one type. This lists the types and the short parameter names you will see in old requests, logs and code.
status: proven
checked: 2026-12-23
sources:
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-client.go
    quotes:
      - "For 'pageview' hits, either &dl"
      - "Specifies that a hit be considered non-interactive."
      - "This anonymously identifies a particular user, device, or"
      - "This is intended to be a known identifier for a user provided"
      - "Used to control the session duration. A value of 'start'"
      - "The geographical location of the user."
      - "The IP address of the user. This should be a valid IP address"
      - "The User Agent of the browser."
      - "Used to send a random number in GET requests to ensure browsers"
      - "Specifies the campaign content."
      - "between when the hit being"
      - "20 custom dimensions (200 for Premium accounts)"
      - "The transaction coupon redeemed with the transaction."
  - url: https://github.com/jpillora/go-ogle-analytics
    quotes:
      - "95% generated from the Parameter Reference"
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-event.go
    quotes:
      - "func NewEvent(category string, action string) *Event"
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-item.go
    quotes:
      - "func NewItem(iD string, name string) *Item"
      - "v.Add(\"ic\", h.code)"
      - "v.Add(\"iv\", h.category)"
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-social.go
    quotes:
      - "func NewSocial(network string, action string, actionTarget string) *Social"
  - url: https://github.com/peaksandpies/universal-analytics/blob/master/README.md
    quotes:
      - "Visitor#screenview(screenName, appName)"
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "S(\"timingCategory\",\"utc\")"
      - "S(\"timingVar\",\"utv\")"
      - "S(\"timingValue\",\"utt\""
      - "S(\"anonymizeIp\",\"aip\")"
      - "b.push(\"npa=1\")"
      - "S(\"nonInteraction\",\"ni\")"
      - "\"/j/collect\""
      - "https://stats.g.doubleclick.net/j/collect"
  - url: https://www.google-analytics.com/plugins/ua/ec.js
    quotes:
      - "{action:\"pa\",promoAction:\"promoa\",id:\"ti\",affiliation:\"ta\",revenue:\"tr\",tax:\"tt\",shipping:\"ts\",coupon:\"tcc\",step:\"cos\",label:\"col\""
  - url: https://github.com/googleanalytics/ecommerce-migration-helper/blob/main/measurement_protocol.js
    quotes:
      - "const UA_PRODUCT_REGEX = /&pr(\\d+)(\\w\\w)=?([^&]*)/g;"
      - "const UA_IMPRESSION_REGEX = /&il(\\d+)pi(\\d+)(\\w\\w)=([^&]*)/g;"
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "_ugifpath2=\"http://www.google-analytics.com/__utm.gif\""
      - "s+=\"&utmdt=\"+_uES(_ubd.title)"
      - "s+=\"&utmhn=\"+_uES(_udl.hostname)"
      - "s+=\"&utmr=\"+_ur;"
      - "s+=\"&utmp=\"+pg;"
      - "\"&utmac=\"+_uacct+\"&utmcc=\"+_uGCS()"
      - "s=\"&utmt=tran\""
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "\"/r/__utm.gif?\""
      - "https://ssl.google-analytics.com"
---
The names below come from three places: Google's own scripts, a code library whose comments were [generated from Google's parameter reference](https://github.com/jpillora/go-ogle-analytics),[^1][^2] and other published libraries. Google's own reference went offline with [the rest of the guides](doc:universal-analytics/history/shutdown#what-was-lost).

## Types

| `t=` | Recorded | Required |
|---|---|---|
| `pageview` | A page | `dl`, or `dh` and `dp`[^1] |
| `screenview` | An app screen. Early versions called it [`appview`](doc:universal-analytics/history/timeline) | `cd`, and `an`[^6] |
| `event` | An [event](doc:universal-analytics/setup/track-events) | `ec`, `ea`[^3] |
| `transaction` | An order, standard ecommerce | `ti` |
| `item` | One product in that order | `ti`, `in`[^4] |
| `social` | A like or share | `sn`, `sa`, `st`[^5] |
| `timing` | A duration in milliseconds | `utc`, `utv`, `utt`[^7] |
| `exception` | An error or crash | None |

Enhanced Ecommerce had no type of its own. Its data traveled on another hit, usually a page view or event. See [Ecommerce](doc:universal-analytics/setup/ecommerce).

## Parameters

The general parameters are in the generated library;[^1] the ecommerce ones are in Google's plugin[^8] and in a parser Google published.[^9]

| Group | Parameters |
|---|---|
| Always | `v=1`, `tid` property, `t` type, `cid` client ID or `uid` user ID |
| Page | `dl` full address, `dh` host, `dp` path, `dt` title, `dr` referrer |
| Campaign | `cn` name, `cs` source, `cm` medium, `ck` keyword, `cc` content, `ci` ID, `gclid` |
| Event | `ec` category, `ea` action, `el` label, `ev` value, `ni=1` non-interaction |
| Order | `ti` ID, `ta` shop, `tr` revenue, `tt` tax, `ts` shipping, `tcc` coupon, `cu` currency |
| Standard item | `in` name, `ic` SKU, `iv` category, `ip` price, `iq` quantity[^4] |
| Enhanced product | `pa` action; `pr1id`, `pr1nm`, `pr1br`, `pr1ca`, `pr1va`, `pr1pr`, `pr1qt` for product 1, then `pr2...` |
| Checkout | `cos` step, `col` option |
| List and promotion | `il1nm` list name, `il1pi1id` first product in it; `promo1id`, `promo1nm`, `promoa` |
| Custom | `cd1` to `cd200` dimensions, `cm1` to `cm200` metrics, `cg1` to `cg5` content groups |
| Session | `sc=start` or `sc=end`, `uip` IP override, `ua` browser override, `geoid` location |
| Privacy | `aip=1` mask the IP address, `npa=1` no personalized ads[^7] |
| Technical | `sr` screen, `vp` window, `ul` language, `qt` age in ms, `z` random number to defeat caches |

`cd` alone is a screen name. `cd` with a number is a custom dimension.

## Where hits were sent

| Address | Sent by |
|---|---|
| `www.google-analytics.com/collect`, `/j/collect`[^7] | `analytics.js`, gtag.js with a `UA-` ID, servers |
| `www.google-analytics.com/__utm.gif`, `/r/__utm.gif`, or the same on `ssl.google-analytics.com` | `urchin.js`,[^10] `ga.js`[^11] |
| `stats.g.doubleclick.net` | The same tags with advertising features on[^7] |
| `/g/collect` with `tid=G-` | Not Universal Analytics. This is GA4 |

`__utm.gif` requests use longer names: `utmac` property, `utmp` page, `utmdt` title, `utmr` referrer, `utmhn` host, `utmcc` cookies, `utmt` type (missing for a page view).[^10]
