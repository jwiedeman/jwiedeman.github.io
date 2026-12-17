---
title: Limits
summary: The numbers that constrain a TikTok setup, from minimum budgets and member caps to deduplication and cookie lifetimes.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/budget?lang=en
  - https://ads.tiktok.com/help/article/add-users-tiktok-business-center?lang=en
  - https://ads.tiktok.com/help/article/get-started-pixel
  - https://ads.tiktok.com/help/article/event-deduplication
  - https://ads.tiktok.com/help/article/using-cookies-with-tiktok-pixel
  - https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
  - https://github.com/rudderlabs/rudder-transformer/tree/develop/src/v0/destinations/tiktok_ads
order: 2
---

| Limit | Value |
|---|---|
| Campaign daily budget | [[fact:tiktok-ads#min_campaign_daily_budget]] |
| Ad group daily budget | [[fact:tiktok-ads#min_adgroup_daily_budget]] |
| Ad group lifetime budget | Daily minimum times the number of days, past days included |
| Members per Business Center | [[fact:tiktok-ads#bc_member_limit]] |
| Pixel name | 128 characters |
| Deduplication window | [[fact:tiktok-ads#dedup_window]] |
| Cookie lifetime | [[fact:tiktok-ads#cookie_lifetime]] after set or last use |
| Click-through window | Up to 28 days |
| View-through window | Up to 7 days |
| Events per Events API request | 1,000 according to RudderStack's integration; not confirmed in TikTok's own docs |

Budgets are in US dollars or the equivalent in the account currency.

## Not published

We did not find, in TikTok's help center, how long it keeps pixel and Events API data, how long Ads Manager reports stay available, or how old an event may be when sent through the Events API. Plan your own copy of anything you need to keep, and send server events promptly.
