---
title: Privacy settings
summary: Universal Analytics offered optional IP masking and separate retention controls for user and event data. Check old tags and exports for both.
status: reviewed
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/2763052
    quotes:
      - "In Universal Analytics, IP-address masking is opt in"
      - "gtag('config', '<GA_MEASUREMENT_ID>', { 'anonymize_ip': true })"
      - "&aip=1"
      - "the last octet of IPv4 user IP addresses and the last 80 bits of IPv6 addresses to zeros in memory shortly after being sent to Google Analytics"
      - "The full IP address is never written to disk in this case."
      - "IP masking is not necessary since IP addresses are not logged or stored"
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "S(\"anonymizeIp\",\"aip\")"
      - "[\"ga-disable-\"+a]"
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-client.go
    quotes:
      - "When present, the IP address of the sender will be anonymized."
      - "parameters are present in the payload: &aip=, &aip=0, or"
  - url: https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/analytics.v3.json
    quotes:
      - "The length of time for which user and event data is retained."
      - "Set to true to reset the retention period of the user identifier with each new event from that user"
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "all data will be deleted"
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "\"ga-disable-\"+a"
  - https://web.archive.org/web/20180522083915/https://support.google.com/analytics/answer/7667196
order: 9
---
To audit an old installation, check the tracking code for IP masking and the property settings for data retention. A masking flag alone tells you nothing about the retention period.[^1][^4]

## IP addresses

Masking was off by default and set in the code:[^1][^2]

```javascript
ga('set', 'anonymizeIp', true);                              // analytics.js
gtag('config', 'UA-XXXXX-Y', { anonymize_ip: true });        // gtag.js
```

When it was on, the request carried `aip=1` and Google zeroed the last part of an IPv4 address, or the last 80 bits of an IPv6 address, before writing it to disk. The address had still been sent to Google.[^1] The third-party go-ogle-analytics client documented that even `aip=0` requested masking.[^3] GA4 does not log or store IP addresses, so there is no setting.[^1]

## How long data was kept

From May 25, 2018 a property could delete user and event records after 14, 26, 38 or 50 months, or never.[^7] An option could restart the clock each time a person came back.[^4]

This did not touch the standard reports, which were built from totals. It did limit segments and unusual custom reports to the period chosen.[^7]

Google scheduled the deletion of hosted data when the product [shut down](doc:universal-analytics/history/shutdown).[^5]

## Opting out

Setting this before the tag ran stopped it for that property, in `ga.js` and `analytics.js` alike:[^2][^6]

```javascript
window['ga-disable-UA-XXXXX-Y'] = true;
```

Old consent scripts often contain this line. It names one ID, so it does nothing for a GA4 property with a `G-` ID. When you replace the tag, check the consent script too, and test what the replacement sends after a visitor declines. See [consent in GA4](doc:google-analytics/setup/consent).

## Personal data in addresses

If you keep old exports or BigQuery tables, search the page columns for `@` and `%40`. Check form and password reset URLs first. Inspect matches before treating them as email addresses.

For a first pass over a CSV, count suspect rows without printing addresses. This example expects a column named `Page`. Replace it with the exact header from your export.

```python
import csv
import re

with open("pages.csv", encoding="utf-8-sig", newline="") as source:
    rows = csv.DictReader(source)
    if "Page" not in (rows.fieldnames or []):
        raise ValueError("Check the header row and column name")
    marker = re.compile(r"@|%(?:25)*40")
    print(sum(bool(marker.search(row["Page"] or "")) for row in rows))
```

The pattern also catches `%2540`, a twice-encoded @ sign. A row containing two matches counts once. A zero count still leaves other identifiers, such as phone numbers and reset tokens, unchecked.
