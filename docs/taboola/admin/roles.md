---
title: Accounts and access
summary: Realize access is granted per account or per network by Taboola support; Taboola publishes no list of user roles, and each account has one fixed currency.
status: reviewed
checked: 2026-12-16
sources:
  - https://realize.com/help/en/articles/3878008-realize-account-organization
  - https://realize.com/help/en/articles/3878009-account-administration
  - https://developers.taboola.com/pixel/docs/network-pixel
  - https://developers.taboola.com/backstage-api/reference/authentication-basics
order: 2
---

## Structure

| Level | Holds | Notes |
|---|---|---|
| **Network** | Several accounts | For agencies and groups of brands. Created by Taboola support |
| **Account** | Campaigns, pixel, conversion rules, audiences, billing | Has a numeric account ID. Currency is set from the sign-up country and cannot change |
| **Campaign** | Budget, bid, targeting, tracking parameters | Campaigns can be grouped |
| **Ad** | Headline, image or video, landing URL | |

Conversion rules and audiences can live on the network, shared by every account in it, or on single accounts. A network pixel builds one audience across all your sites, so retargeting it from one brand may reach visitors of another. Use account pixels when brands must stay apart.

A second currency needs a second account.

## Roles

Taboola's advertiser help publishes no role names or permission matrix for Realize, and users are added only through Taboola. Ask your account manager what access a new user will get, and whether read-only or reporting-only access is available for your account. We could not confirm either from Taboola's documentation.

For API access, Taboola's Backstage API uses OAuth2 with a `client_id` and `client_secret` generated on the **API Keys** page. Access tokens last 12 hours.
