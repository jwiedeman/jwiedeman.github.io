---
title: Measurement Protocol (version 1)
summary: A public web address that accepted hits from any server or device, with no password. It still returns 200 today but records nothing.
status: proven
checked: 2026-12-23
sources:
  - url: https://analytics.googleblog.com/2012/10/universal-analytics.html
    quotes:
      - "via the new Measurement Protocol (an API that enables you to send your data to Google Analytics)"
      - "October 29, 2012"
  - url: https://github.com/theiconic/php-ga-measurement-protocol/blob/master/README.md
    quotes:
      - "The required parameters for all hits are Protocol Version, Tracking ID and at least one of these: Client ID or User ID."
      - "with a limit of 20 hits"
      - "The Google Analytics Measurement Protocol does not return HTTP error codes, even if a Measurement Protocol hit is malformed or missing required parameters."
      - "you must get and set the ClientId to be same as the GA Cookie"
  - url: https://github.com/theiconic/php-ga-measurement-protocol/blob/master/src/Analytics.php
    quotes:
      - "'://www.google-analytics.com/debug/collect'"
      - "'://www.google-analytics.com/batch'"
      - "'://www.google-analytics.com/collect'"
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-client.go
    quotes:
      - "Used to collect offline / latent hits. The value represents"
      - "four hours may lead to hits not being processed."
  - url: https://www.cardinalpath.com/blog/comparing-universal-analytics-to-google-analytics-4-15-key-differences-to-know
    quotes:
      - "With just the Google Analytics Universal property ID, it's easy for bad actors to populate someone's Google Analytics property with spam data using the Measurement Protocol."
      - "The property will not accept Measurement Protocol hits that don't include the correct secret API key."
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "You will not have access to any current or historical Universal Analytics data"
order: 8
---
It arrived with Universal Analytics in October 2012.[^1] `analytics.js` sent its hits in the same format. Shops, call centers, tills and email systems used it to record things that did not happen in a browser.

```http
POST /collect HTTP/1.1
Host: www.google-analytics.com
Content-Type: application/x-www-form-urlencoded
Content-Length: 58

v=1&tid=UA-XXXXX-Y&cid=555&t=event&ec=order&ea=refund&ni=1
```

Every request needed `v=1`, the property (`tid`) and a visitor (`cid` or `uid`).[^2] `t` gave the hit type. The other parameters are in [Hits](doc:universal-analytics/reference/hits).

- `/batch` accepted up to 20 hits in one request.[^2][^3] There were also [size limits](doc:universal-analytics/reference/limits#collection).
- `qt` gave the age of a late hit in milliseconds. A hit more than four hours old could be ignored.[^4]
- To credit an action to the right visit, the server had to send the same client ID as the browser.[^2] Many did not, which created extra users with no source.

## Two weaknesses

- **No check on who was sending.** A property ID was visible in every page's source, so anyone could send invented traffic to it.[^5]
- **No errors.** A malformed hit did not get an error reply.[^2] A separate address, `/debug/collect`, checked test hits.[^3]

## Today

No property is left to receive a hit.[^6] But when we tried on 23 December 2026, `/collect` still answered `200` with a tiny image, even for a request with no property ID, and `/debug/collect` returned `404`. A successful reply therefore proves nothing. Old server jobs can run for years without anyone noticing that their data goes nowhere.

Search your servers for `google-analytics.com/collect`, `google-analytics.com/batch` and `tid=UA-`, and remove those jobs or rewrite them. The GA4 version needs a secret key[^5] and a different format: [Measurement Protocol in GA4](doc:google-analytics/setup/measurement-protocol).
