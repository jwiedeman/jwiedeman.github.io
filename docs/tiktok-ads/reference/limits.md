---
title: Limits
summary: The numbers that constrain a TikTok setup, from minimum budgets and account caps to deduplication and cookie lifetimes.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/budget?lang=en
    quotes:
      - 'Campaign level: Budget must exceed $50'
      - 'Ad group level: Budget must exceed $20'
      - 'Minimum Budget = Total Days (including past days) × Minimum Daily Budget'
  - url: https://ads.tiktok.com/help/article/ad-account-limits
    quotes:
      - 'Campaigns per ad account: 5,000'
      - 'Ad groups per campaign: 999'
      - 'Ads per ad group: 50.'
      - 'Each ad account is assigned a base quota determined by their highest monthly spend in the past 12 months.'
      - '$0 <= monthly spending < $1,500 50 active ad groups'
      - '$1,500 <= monthly spending < $150,000 200 active ad groups'
      - '1,000 active ad groups'
      - 'Active ad groups are ad groups that are either active or in review.'
  - url: https://ads.tiktok.com/help/article/add-users-tiktok-business-center?lang=en
    quotes:
      - 'Each Business Center can have up to 4,000 members.'
  - url: https://ads.tiktok.com/help/article/create-tiktok-business-center
    quotes:
      - 'each user can create up to 30 Business Centers'
  - url: https://ads.tiktok.com/help/article/get-started-pixel
    quotes:
      - 'The maximum character length is 128 characters, including spaces'
  - url: https://ads.tiktok.com/help/article/custom-events
    quotes:
      - 'Custom event name should not exceed 50 characters.'
  - url: https://ads.tiktok.com/help/article/event-deduplication
    quotes:
      - 'with the identical event and event_id parameters arriving within a 48-hour window from the first event'
  - url: https://github.com/rudderlabs/rudder-transformer/blob/develop/src/v0/destinations/tiktok_ads/config.js
    quotes:
      - 'const maxBatchSizeV2 = 1000;'
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'f={expires:390}'
      - '"number"==typeof e.expires&&(e.expires=new Date(X()+864e5*e.expires))'
  - url: https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
    quotes:
      - 'Click through attribution: Select 1 day, 7 day, 14 day, 28 day.'
      - 'View through attribution: Select Off, 1 day, 7 day'
order: 2
---

## Budgets

| Limit[^1] | Value |
|---|---|
| Campaign daily budget | [[fact:tiktok-ads#min_campaign_daily_budget]] |
| Campaign lifetime budget | More than $50 |
| Ad group daily budget | [[fact:tiktok-ads#min_adgroup_daily_budget]] |
| Ad group lifetime budget | $20 times the number of days, past days included |

## Accounts

| Limit | Value |
|---|---|
| Campaigns per ad account[^2] | 5,000 |
| Ad groups per campaign[^2] | 999 |
| Ads per ad group[^2] | 50. Does not apply to Smart Creative, split tests or Reach and Frequency buying |
| Members per Business Center[^3] | [[fact:tiktok-ads#bc_member_limit]] |
| Business Centers one person can create[^4] | 30 |

A separate cap applies to how many ad groups can be active or in review at the same time. It depends on the account's best month of spending in the past 12 months.[^2]

| Highest monthly spend | Active ad groups |
|---|---|
| Under $1,500 | 50 |
| $1,500 to under $150,000 | 200 |
| $150,000 or more | 1,000 |

## Measurement

| Limit | Value |
|---|---|
| Pixel name[^5] | 128 characters |
| Custom event name[^6] | 50 characters |
| Deduplication window[^7] | [[fact:tiktok-ads#dedup_window]] |
| Events in one Events API request[^8] | 1,000, according to RudderStack's connector |
| Lifetime of the `_ttp` cookie[^9] | [[fact:tiktok-ads#cookie_lifetime]] by default |
| Click-through window[^10] | Up to 28 days |
| View-through window[^10] | Up to 7 days |

## What we could not find

We found no figure in TikTok's help center for how long it keeps pixel and Events API data, how far back reports go, or how old a server event may be when it arrives. Export anything you need to keep, and send server events promptly.
