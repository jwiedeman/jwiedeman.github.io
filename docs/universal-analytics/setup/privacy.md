---
title: Privacy settings
summary: Universal Analytics stored full IP addresses unless you asked it not to. From May 2018 it also let you limit how long user-level data was kept.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/2763052
  - https://web.archive.org/web/20180522083915/https://support.google.com/analytics/answer/7667196
  - https://web.archive.org/web/20230118041559/https://developers.google.com/analytics/devguides/collection/analyticsjs/user-opt-out
  - https://web.archive.org/web/20220626224015/https://developers.google.com/analytics/devguides/collection/gajs
  - https://web.archive.org/web/20230104171839/https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters
  - https://web.archive.org/web/20230126152817/https://developers.google.com/analytics/devguides/collection/analyticsjs/field-reference
order: 9
---

This matters now mainly when someone asks what an old site collected.

## IP addresses

Masking was off by default and set in the code:

```javascript
ga('set', 'anonymizeIp', true);                              // analytics.js
gtag('config', 'UA-XXXXX-Y', { anonymize_ip: true });        // gtag.js
```

When it was on, the request carried `aip=1` and Google zeroed the last part of an IPv4 address, or the last 80 bits of an IPv6 address, before writing it to disk. The address had still been sent to Google. GA4 does not log or store IP addresses, so there is no setting.

## How long data was kept

From 25 May 2018 a property could delete user and event records after 14, 26, 38 or 50 months, or never. An option could restart the clock each time a person came back.

This did not touch the standard reports, which were built from totals. It did limit segments and unusual custom reports to the period chosen.

All of it was deleted when the product [shut down](doc:universal-analytics/history/shutdown).

## Opting out

Setting this before the tag ran stopped it for that property:

```javascript
window['ga-disable-UA-XXXXX-Y'] = true;
```

Old consent scripts often contain this line. It names one ID, so it does nothing for a GA4 property with a `G-` ID. When you replace the tag, check the consent script too, or people who refuse will be tracked by the new one. See [consent in GA4](doc:google-analytics/setup/consent).

## Personal data in addresses

Page addresses were stored as sent. Email addresses in query strings, from forms and password resets, were the usual leak. If you keep old exports or BigQuery tables, search the page columns for `@` and `%40`.
