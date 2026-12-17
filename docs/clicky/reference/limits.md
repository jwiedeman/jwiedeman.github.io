---
title: Limits
summary: Clicky's monthly traffic thresholds, site and sub-user caps, goal limit, history periods, API throttles and export size.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/pricing
  - https://clicky.com/help/faq/account/traffic-limits
  - https://clicky.com/help/faq/common/storage
  - https://clicky.com/help/faq/features/api/throttle
  - https://clicky.com/help/api
  - https://clicky.com/help/custom
order: 2
---

| Limit | Value | Over it |
|---|---|---|
| Monthly page views | Daily allowance × 30 (soft), plus 20% (hard) | Warning, then tracking off for all sites until month end or upgrade |
| Sites | 1 free, 10 Pro and Pro Plus, 30 Pro Platinum, up to 1,000 custom | |
| Sub-users | Equal to the site allowance | |
| Predefined goals per site | 30 | Dynamic goals are unlimited |
| Email report recipients | 10 per report | |
| Time-on-page pings | 10 minutes by default; 5 to 240 | Pings stop |
| History, free | [[fact:clicky#free_history]] | |
| Sessions and heatmaps, paid | [[fact:clicky#session_history]] | |
| Daily report detail, paid | 4 years, then monthly | |
| Page titles | One title per URL, refreshed about every 100 views | |

## API

| Limit | Value |
|---|---|
| Items per request | 1,000; use `page` for more |
| `visitors-list`, `actions-list`, `segmentation` | At most 31 days and 1,000 items per request |
| Concurrent requests | One at a time per IP address; a paid upgrade removes this |
| Authentication | `site_id` plus `sitekey`, sent by GET or, preferably, POST |
| Formats | XML, JSON, serialized PHP, CSV |
