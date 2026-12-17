---
title: Account structure and budgets
summary: A Spotify Ads Manager business holds people and ad accounts; each ad account holds campaigns, ad sets and ads, and pixel datasets are shared to ad accounts; US minimums are $15 a day or about $250 a flight.
status: reviewed
checked: 2026-12-16
sources:
  - https://adshelp.spotify.com/s/article/Update-business-or-ad-account-roles-US?language=en_US
  - https://adshelp.spotify.com/s/article/Add-people-to-your-business-and-ad-account-s-US?language=en_US
  - https://adshelp.spotify.com/s/article/Creating-a-Spotify-Pixel-US?language=en_US
  - https://adshelp.spotify.com/s/article/Setting-your-budget-US?language=en_US
order: 1
---

| Level | Holds |
|---|---|
| **Business** | People, business settings, billing for all ad accounts, datasets |
| **Ad account** | Campaigns, billing, tax and payment details, members with ad account roles |
| **Campaign → ad set → ad** | The objective; budget, schedule and targeting; the creative |
| **Dataset** | A Spotify Pixel or Conversions API source, shared with chosen ad accounts |

A business can have several ad accounts, for example one per brand or market. Datasets are created once and shared, so one pixel can serve several ad accounts.

## Budgets

| Budget | Minimum (US) | Notes |
|---|---|---|
| Average daily | [[fact:spotify-ads#min_daily_budget]] | Can run without an end date. One day can spend up to twice the daily figure; a month up to 30.4 times |
| Lifetime | [[fact:spotify-ads#min_lifetime_budget]] in local currency | Needs start and end dates. Allows dayparting in one-hour blocks |

Daily and monthly maximums are calculated in UTC; ad sets start and end at midnight in your own time zone. Delivery of the full budget is not guaranteed.
