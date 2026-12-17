---
title: Limits
summary: The published numbers for X conversion tracking, including attribution windows, Conversion API rate limits and click ID cookie life.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.x.com/x-ads-api/measurement/web-conversions
  - https://docs.x.com/x-ads-api/measurement/gtm-server-side
  - https://business.x.com/en/help/campaign-setup/create-website-conversions-campaign
  - https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
order: 2
---

| Limit | Value |
|---|---|
| Post-engagement window | 1 to 30 days |
| Post-view window | Off to 30 days |
| Conversion API rate | [[fact:x-ads#capi_rate_limit]] |
| Identifiers per Conversion API event | At least one of click ID, hashed email, hashed phone; IP and user agent only as extras |
| `_twclid` cookie set by X's server GTM tag | About 390 days |
| OAuth tokens for apps approved before July 2023 | May be limited to five |

## Not published

We did not find, in X's public docs, a minimum budget, how long X keeps pixel data, or how old a conversion may be when sent through the Conversion API. Send server events promptly and keep your own records.
