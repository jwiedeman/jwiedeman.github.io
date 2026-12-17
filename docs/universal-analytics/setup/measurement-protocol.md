---
title: Measurement Protocol (version 1)
summary: A public web address that accepted hits from any server or device, with no password. It still returns 200 today but records nothing.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20230127003835/https://developers.google.com/analytics/devguides/collection/protocol/v1/devguide
  - https://web.archive.org/web/20230104171839/https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters
  - https://web.archive.org/web/20230118142632/https://developers.google.com/analytics/devguides/collection/analyticsjs/limits-quotas
  - https://analytics.googleblog.com/2012/10/universal-analytics.html
  - https://support.google.com/analytics/answer/9964640
  - https://support.google.com/analytics/answer/11583528
order: 8
---

It arrived with Universal Analytics in October 2012 and is what `analytics.js` used underneath. Shops, call centers, tills and email systems used it to record things that did not happen in a browser.

```http
POST /collect HTTP/1.1
Host: www.google-analytics.com

v=1&tid=UA-XXXXX-Y&cid=555&t=event&ec=order&ea=refund&ni=1
```

Every request needed `v=1`, the property (`tid`), a visitor (`cid` or `uid`) and a hit type (`t`). The other parameters are in [Hits](doc:universal-analytics/reference/hits).

- `/batch` accepted up to 20 hits, one per line, with 8 KB per hit and 16 KB in total.
- `qt` gave the age of a late hit in milliseconds. More than four hours could be ignored.
- To credit an action to the right visit, the server had to send the same client ID as the browser. Many did not, which created extra users with no source.

## Two weaknesses

- **No check on who was sending.** A property ID was visible in every page's source, so anyone could send invented traffic to it.
- **No errors.** The reply was the same whether the hit was accepted or thrown away. A separate address, `/debug/collect`, explained mistakes.

## Today

On 16 December 2026 `/collect` still answered `200` with a tiny image, even for a request with no property ID, and `/debug/collect` returned `404`. A successful reply therefore proves nothing. Old server jobs can run for years without anyone noticing that their data goes nowhere.

Search your servers for `google-analytics.com/collect`, `google-analytics.com/batch` and `tid=UA-`, and remove those jobs or rewrite them. The GA4 version needs a secret key and a different format: [Measurement Protocol in GA4](doc:google-analytics/setup/measurement-protocol).
