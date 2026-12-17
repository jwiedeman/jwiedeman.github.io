---
title: Account structure and plans
summary: An Apple Ads account is billed to one legal entity and holds campaign groups, campaigns and ad groups; Advanced is cost per tap with no budget cap, Basic is cost per install capped at $10,000 a month per app.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.apple.com/app-store/help/get-started/0004-set-up-an-account
  - https://ads.apple.com/app-store/help/get-started/0010-structure-your-account
  - https://ads.apple.com/app-store/help/get-started/0012-link-app-store-connect-accounts
  - https://ads.apple.com/app-store/help/get-started/0052-solve-setup-and-access-issues
  - https://ads.apple.com/app-store/help/apple-ads-basic/0001-compare-apple-ads-solutions
  - https://ads.apple.com/app-store/help/bids-and-budget/0062-set-and-adjust-bids
order: 1
---

| Level | Holds |
|---|---|
| **Account** (`orgId` in the API) | Payment, country, currency, time zone, users |
| **Campaign group** | A set of campaigns with its own users and App Store Connect link. Used by agencies and to limit access |
| **Campaign** | One app, a placement, a daily budget, one or more countries or regions |
| **Ad group** | Bids, audience settings, keywords (search results only), ads |

## Set up an account

Sign in at [ads.apple.com](https://ads.apple.com) with an Apple Account that has an email address; phone-only Apple Accounts are refused. Choose country, currency and time zone. Currency and time zone cannot be changed later, and billing uses UTC anyway.

The account should belong to the legal entity Apple invoices. Agencies should not set up a client as a campaign group inside the agency account if the client wants to own its account or be billed directly.

## Link App Store Connect

To promote an app, the campaign group must be linked to the App Store Connect account that publishes it. The person linking needs the Admin, Legal, App Manager or Marketing role in App Store Connect. A new app can take 24 hours to appear.

## Advanced or Basic

| | Advanced | Basic |
|---|---|---|
| Pays per | Tap, up to your max bid | Install, at a cost you set |
| Placements | Today tab, Search tab, search results, product pages | Search results only |
| Keywords and audiences | Yes | No |
| Budget | No cap | Up to [[fact:apple-ads#basic_budget_cap]] |
| Apps | Unlimited | Up to 50 |
| APIs | AdServices and Platform API | AdServices only |

Advanced bids are a ceiling: you pay at most your max cost per tap, often less. Search results campaigns can instead use **Maximize Conversions**, which bids automatically toward a target cost per acquisition.

## France

Under the Sapin law only the advertiser who owns both the app and the Apple Ads account can run ads on the French App Store. Agencies cannot run them from their own account.
