---
title: Account structure and budgets
summary: 'A business holds people, ad accounts and datasets; an ad account holds campaigns, ad sets and ads. Budgets are set on the ad set, daily or lifetime, and the lifetime minimum is about $250.'
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'When you create an account in Spotify Ads Manager, a business account and an associated ad account will automatically be created for you'
      - 'A business is an object used to centrally manage multiple ad accounts'
      - 'a given ad cannot be linked to multiple ad sets'
      - 'Information about how, when, and where your campaign runs (e.g., start and end dates, bids, budgets, targeting, etc)'
      - 'SPEND may exceed the budget amount set by the advertiser but advertisers will only be billed up to their budget amount'
      - 'budget.type must be LIFETIME (DAILY budgets are rejected for fCPM products)'
      - 'Test account — no delivery, no billing'
      - 'Test accounts cannot be converted to production accounts, and production accounts cannot be converted to test accounts'
      - 'Reporting does not work with test accounts'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/shareBusinessDatasetWithAdAccount
    quotes:
      - 'Share a dataset with an ad account within a business.'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createAdSet
    quotes:
      - 'Users should specify one budget when creating an ad set.'
      - 'Allowed values: "DAILY", "LIFETIME"'
      - 'The unique identifier for a dataset attached to an adset.'
  - url: https://developer.spotify.com/documentation/ads-api
    quotes:
      - 'The minimum allowed lifetime budget is now ~$250 regardless of targeted country'
      - 'Ad sets now expose user_day_parts targeting'
      - 'Ability to set up conversion measurement for an ad set via new optional field dataset_id'
      - '180-day rolling retention window'
      - 'indicating that an ad set is paused because its ad account is inactive'
      - 'created_gte default of 30 days before the current time'
  - url: https://ads.spotify.com/en-US/news-and-insights/small-business-self-serve-ad-tips/
    quotes:
      - 'set a target daily spend amount, which Spotify uses to determine your monthly spending limit'
      - 'opt for a daily budget with open ad set dates'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createDataset
    quotes:
      - 'Create a Dataset in a business account'
      - 'capi_integration'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createBusinessInvitation
    quotes:
      - 'Invite a user to join a business.'
order: 1
---

Signing up for Ads Manager creates a business and one ad account inside it.[^1]

| Level | Holds |
|---|---|
| **Business** | Ad accounts,[^1] people and their [roles](doc:spotify-ads/admin/roles),[^7] and datasets[^6] |
| **Ad account** | Campaigns |
| **Campaign** | One or more ad sets |
| **Ad set** | Dates, bid, budget and targeting, plus its ads[^1] |
| **Ad** | The creative. An ad belongs to one ad set only[^1] |
| **Dataset** | A Spotify Pixel, a Conversions API connection, or both[^6] |

A business can run several ad accounts, for example one per brand. A dataset belongs to the business and is shared with ad accounts,[^2] so one pixel can serve all of them. Conversions are then measured for an ad set by attaching a dataset to it.[^4]

## Budgets

The budget sits on the ad set, not the campaign. Each ad set has one, either daily or lifetime.[^3]

| Type | How it behaves |
|---|---|
| Daily | A target, not a cap for each day: Spotify turns it into a monthly limit. The ad set can run with no end date[^5] |
| Lifetime | The minimum is [[fact:spotify-ads#min_lifetime_budget]], whatever country you target.[^4] Reserved, fixed-price campaigns accept only this type[^1] |

If Spotify overdelivers, you are billed only up to the budget. The Ads API's `SPEND` figure can still show the higher amount, so it may not match the invoice.[^1]

Ad sets can also be limited to parts of the day.[^4]

## Test accounts

Through the Ads API you can create an ad account with `test_account_type` set to `NO_DELIVERY_NO_BILLING`. It uses the real endpoints but never serves an ad or bills. Leave the field out and you get a real, billable account. A test account cannot be converted to a real one later, and reports from it are empty.[^1]

## Find out who changed something

The API keeps a change history for each ad account, but only for the last 180 days, and a request without a start date returns the last 30. If an ad set stops without anyone pausing it, look at its `pause_reason`: an inactive ad account pauses its ad sets.[^4]
