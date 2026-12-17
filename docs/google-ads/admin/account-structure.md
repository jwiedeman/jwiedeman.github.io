---
title: Account structure
summary: How Google Ads accounts, manager accounts, campaigns and ad groups nest, who owns what, and how budgets are spent.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/6139186
  - https://support.google.com/google-ads/answer/7456530
  - https://support.google.com/google-ads/answer/7526520
  - https://support.google.com/google-ads/answer/9978556
  - https://support.google.com/google-ads/answer/2375423
  - https://support.google.com/google-ads/answer/10995103
  - https://support.google.com/google-ads/answer/3030657
  - https://support.google.com/adspolicy/answer/9703665
order: 1
---

| Level | Holds |
|---|---|
| **Manager account** (once "My Client Center", MCC) | Other accounts, and users who can work in all of them. Runs no ads itself |
| **Account** | Billing, users, conversion actions, audiences, linked products. Has a 10-digit customer ID like `123-456-7890` |
| **Campaign** | Budget, bidding strategy, networks, locations, languages, goals |
| **Ad group** | Keywords or audiences, and the ads |
| **Ads and assets** | Headlines, images, video, sitelinks |

Conversion actions live in the account. A manager account can instead own them and share them with the accounts below it (cross-account conversion tracking); those accounts can then see the actions but not change them, and cannot use their own conversion actions at the same time. Each campaign then picks which [goals](doc:google-ads/setup/track-events#primary-or-secondary) it bids toward.

## Manager accounts

Agencies, and companies with several accounts, use a manager account to sign in once and switch between accounts. Linking needs an invitation from the manager that an Admin of the account accepts.

- Linking an existing account does **not** make the manager its owner. Ownership has to be given separately. A manager that owns an account can manage its users and product links.
- An account can sit under only one manager within a hierarchy, and hierarchies are at most six levels deep.
- How many accounts one manager can hold depends on their spend. See [limits](doc:google-ads/reference/limits#manager-accounts).
- Before an agency unlinks its manager account, make sure your own people have Admin access to the account directly. Otherwise nobody on your side can manage it.

## Who should own the account

Create the account under your own business's Google identity and give agencies access, rather than letting an agency create it inside their manager account. The account, its history and its conversion data stay with whoever controls it. Payment details are a separate **payments profile**, whose users are managed outside Google Ads; changing them needs Google Ads support.

## Budgets and spend

Budgets are set per campaign as an average per day. Google can spend up to twice the daily budget on a given day and charges at most 30.4 times it in a month. Spend above that is not billed. Several campaigns can share one budget.

## Advertiser verification

Google is rolling out advertiser verification to all advertisers and tells each account when its turn comes. Only Admin users can start and complete it. Miss the deadline in the notice and some ads can be restricted; in some cases Google pauses the whole account until it is done.
