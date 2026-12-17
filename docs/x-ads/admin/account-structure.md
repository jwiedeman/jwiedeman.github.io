---
title: Account structure
summary: An X ads account is funded separately from the X handles it promotes; people get one of five access levels per ads account, and campaigns hold ad groups that hold ads.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
  - https://docs.x.com/x-ads-api/measurement/web-conversions
  - https://help.x.com/en/business-and-advertising/multi-user-login-faq
order: 1
---

| Level | Holds |
|---|---|
| **Ads account** | Funding source, users, Events Manager (pixel and events), audiences |
| **Promotable users** | The X handles whose posts the account may promote |
| **Campaign** | Objective, funding, budget |
| **Ad group** | Targeting, bid, placements, schedule (called line item in the API) |
| **Ad** | A promoted post or other creative |

## Ads account and handle are different things

An **ads account** is registered at ads.x.com and has its own ID. It is not an X profile. It can promote posts from one or more **X handles**, and people reach it by logging in with their own handles, which an administrator has granted access to. This is called multi-user login. Nobody should share the login of the brand handle.

The handle that created the ads account becomes its first **Account administrator**.

## The pixel lives in the ads account

Each ads account has its own X Pixel event source in Events Manager. If two ads accounts advertise one site, each sees only its own pixel's events. We found no documented way to share a pixel between ads accounts.

## API terms

The Ads API calls the ad group a **line item** and uses `account_id` for the ads account and `user_id` for handles. A developer app can act on an ads account either with the advertiser's own token or with the token of a handle that was given access.
