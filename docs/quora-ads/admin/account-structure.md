---
title: Account structure
summary: A Quora ads account hangs off a personal Quora profile and holds campaigns, ad sets and ads; choose the currency, time zone and campaign objective carefully, because they are set up front.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "Account name, country, currency, and time zone"
      - "Objective, budget, and schedule. Set a daily budget even when you're also using a lifetime budget"
      - "Targeting, location, device, and bid"
      - "Format and creative. Two to four ads per ad set"
      - "Ads Manager is created from a personal Quora profile"
      - "the profile needs English enabled under Settings → Languages"
      - "They govern billing and reporting. Quora Ads Manager defaults to PST"
      - "Requires a mobile measurement partner"
      - "Each token maps to one ad account and can serve multiple campaigns"
      - "you can create additional advertiser accounts from your profile"
      - "write and publish answers on Quora under a business identity rather than an individual's"
  - url: https://business.quora.com/advertising/what-works
    quotes:
      - "Objective is locked at campaign creation. To change it, duplicate the campaign"
  - url: https://business.quora.com/resources/cpa-cpc-auto-bidding-best-practices
    quotes:
      - "budgets for High Volume Conversions and CPC auto-bidding are set at the ad set level"
      - "the campaign's daily budget must exceed the ad set's daily budget"
  - url: https://newage.agency/en/blog/quora-ads/amp/
    quotes:
      - "It is recommended to create a separate advertising account for each client"
      - "It does not offer a separate infrastructure like Business Manager"
order: 1
---

| Level | Set here[^1] |
|---|---|
| **Ads account** | Currency, time zone, billing, users, Conversion API token |
| **Campaign** | Objective, daily budget, optional lifetime budget, schedule |
| **Ad set** | Targeting, location, device, bid |
| **Ad** | Format and creative |

Auto-bidding is the exception to that split. With it, the budget is set on the ad set, and the campaign's daily budget must be larger than the ad set's.[^3]

## Accounts belong to a person's profile

Ads Manager is created from a personal Quora profile, and that profile needs English enabled.[^1] There is no Business Manager layer above it.[^4] A Business Profile, still in beta, is something else: a public identity for publishing answers as a company.[^1]

So the company's account depends on individuals. [Add at least two trusted people](doc:quora-ads/admin/add-users), so that losing one profile does not lock you out.

## A second account

You can create more ads accounts from the same Quora profile.[^1] An agency guide recommends a separate one for each client.[^4]

## Choose these before you start

- **Currency and time zone** govern billing and reporting. The default time zone is Pacific.[^1] If you leave it, daily totals will not line up with analytics that run on your local time. We could not confirm whether either can be changed later, so treat both as permanent.
- **Objective** is locked when the campaign is created. To change it, you duplicate the campaign.[^2] The App Installs objective needs a mobile measurement partner.[^1]
