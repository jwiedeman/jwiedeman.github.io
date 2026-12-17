---
title: Attribution
summary: Quora credits conversions within a click-through window of 1 to 90 days and a view-through window of 1 to 30 days, set once per account, 28 days and 1 day by default, with clicks taking precedence.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360034626992-Can-I-change-the-clickthrough-or-viewthrough-conversion-windows
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360029101892-Conversion-Metrics
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/46220613643789-How-Quora-counts-conversions
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360051020592-Why-are-there-discrepancies-between-Quora-and-Google-Analytics
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010511528-I-use-another-tool-to-track-my-conversions-and-that-tool-shows-a-different-number-of-conversions-than-I-see-in-Quora-s-Ads-Manager-Why
order: 1
---

## Windows

Defaults are [[fact:quora-ads#default_windows]].

1. Open **Account Settings** and scroll to **Conversion Windows**.
2. Click **Edit**.
3. Enter a click-through window of 1 to 90 days and a view-through window of 1 to 30 days.
4. Click **Save**.

The change applies from then on; past conversions are not recounted. Quora's newer conversion article says oCPM campaigns set their windows on the ad set instead.

## Counting

- A conversion is counted as **either** click-through or view-through, never both. If both apply, the click wins.
- It is counted on the date the conversion happened, not the date of the click.
- Each label has its own columns: "Purchase Clickthrough Conversion", "Purchase Viewthrough Conversion".
- The total includes **modeled** conversions matched by IP address and user agent when nothing better was available. There is no column that separates them; Quora says they do not affect billing.

## Why Quora and your analytics disagree

- Quora counts every click; analytics counts users and sessions.
- Quora credits views and any click within 28 days. Analytics usually credits only the last click.
- The pixel depends on cookies that blockers remove, so Quora can also report **fewer** conversions than analytics. [Advanced Match](doc:quora-ads/setup/consent#advanced-match) and the [Conversion API](doc:quora-ads/setup/server-side) narrow that gap.
- Ads Manager reports in Pacific Time.

## The click ID

`qclid` identifies an ad click. Quora uses it as the strongest match for both pixel and API conversions. Keep it through redirects and store it with the lead so your server can send it.
