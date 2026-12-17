---
title: Consent and privacy
summary: Load the snippet only after consent, keep IP capture off and decide on geolocation in Privacy & Security, redact page text, and choose the EU data center if needed.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271887185041-Heap-Privacy-Features
  - https://help.heap.io/hc/en-us/articles/37271965468305-How-do-I-block-the-collection-of-IP-or-geolocation-information
  - https://help.heap.io/hc/en-us/articles/37271939081617-What-cookies-does-Heap-set-and-what-are-they-used-for
  - https://developers.heap.io/docs/ignoring-sensitive-data-and-pii
  - https://developers.heap.io/docs/api-reference
  - https://developers.heap.io/docs/web
  - https://help.heap.io/hc/en-us/articles/37271923679889-Do-I-need-end-user-consent-for-session-replay
order: 5
---

Heap leaves legal compliance to you and offers no consent banner. The heap.js 5 API reference documents no opt-out call, so the reliable way to respect a refusal is not to load Heap.

## Load only after consent

Run the Heap snippet from your consent tool's "accepted" callback, or from a tag manager trigger that fires only with analytics consent. Until then Heap sets no cookies and sends nothing. If consent is withdrawn later, stop loading the snippet on later pages; cookies already set (`_hp5_meta.<ID>`, `_hp5_event_props.<ID>`) remain until they expire after 13 months or you delete them.

## IP address and location

In [[fact:heap#privacy_path]] an Admin controls two independent toggles:

| Toggle | Default | Effect |
|---|---|---|
| IP Autocapture | Off | Stores the visitor's IP address |
| Geolocation Autocapture | On | Derives country, region and city from the IP |

With IP capture off and geolocation on, Heap looks up the location and then discards the IP. Turn geolocation off too if location itself is a concern. Data already collected must be deleted through support.

## Text on the page

Heap records the visible text of clicked elements and page titles, but not what users type into fields. Remove text with:

- the **Target Text Autocapture** toggle in Privacy & Security, or `disableTextCapture: true` (page titles need `data-heap-redact-text`);
- `data-heap-redact-text` and `data-heap-redact-attributes` on specific elements;
- `heap-ignore` to drop an element entirely.

When both a toggle and code apply, the more private setting wins. Do not send sensitive data through `identify()` or properties; if you do, Heap asks you to contact support to have it deleted.

## Where data is stored

Heap accounts run in a US or an EU data center; the project picker shows which (for example `us-east-1`). EU sites use the `eu.` hosts in the snippet's CSP. Heap's DPA includes the EU Standard Contractual Clauses.

## Session replay

Replay uses Contentsquare's tag and sets its own cookies. Heap's position is that replay falls under the same cookie disclosure and consent as your analytics, so gate it the same way.

Deleting a person's data is covered in [data retention and deletion](doc:heap/admin/data-retention).
