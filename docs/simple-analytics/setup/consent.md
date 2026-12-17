---
title: Privacy and consent
summary: Simple Analytics stores no IP addresses, cookies or visitor identifiers, anonymizes user agents and derives country from time zone, so it says no consent is needed; it also skips Do Not Track visitors unless you opt in.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.simpleanalytics.com/what-we-collect
  - https://docs.simpleanalytics.com/compliance
  - https://docs.simpleanalytics.com/dnt
  - https://docs.simpleanalytics.com/metadata
  - https://docs.simpleanalytics.com/exclude-ips
  - https://docs.simpleanalytics.com/block-your-visits-on-safari
order: 3
---

## What is collected

| Data | How |
|---|---|
| Page path, referrer, UTM parameters | From the page |
| Whether the page view is unique | Compared with the referrer's hostname |
| Timestamp | |
| Browser, operating system, device type | From the user agent, which is stored with long numbers zeroed out, or from client hints |
| Country | From the browser's time zone, not the IP |
| Screen and viewport size | From the browser |

Not collected: cookies or other device storage, IP addresses (dropped from every request, not hashed, and removed from server logs since a 2019 fix), and any identifier that links page views.

Simple Analytics' position is that this needs no consent under the GDPR, the ePrivacy Directive, the UK's PECR or Germany's TTDSG, because nothing is read from or stored on the device and nothing personal is processed. As with any vendor, check that against your own legal advice.

## What can still make it personal

- **Metadata.** Simple Analytics forbids personal data in it and may suspend accounts that send it.
- **Paths and allowed query parameters.** Most query parameters are dropped, but a path such as `/users/jane-doe` or a parameter you allow is stored as sent.

## Do Not Track

By default, visitors whose browser sends Do Not Track are **not** counted. Add `data-collect-dnt="true"` to count them. This is the opposite of most tools' default; decide which you want, because it changes your numbers.

## Exclude your own visits

On plans that include it, add IP addresses under **Excluded IP Addresses** in account settings. Only the addresses you enter are stored, and the exclusion applies from the moment you save it, not to past visits. You can also block your own visits locally through your computer's hosts file, and Simple Analytics documents a method for Safari.
