---
title: Account structure and plans
summary: An Apple Ads account belongs to the legal entity Apple invoices and holds campaign groups, campaigns and ad groups; Advanced is cost per tap with no budget cap, Basic is cost per install capped at $10,000 a month per app.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.apple.com/app-store/help/get-started/0010-structure-your-account
    quotes:
      - 'Your account should be set up by the legal entity that is invoiced by Apple for all Apple Ads campaigns'
      - 'if you need to restrict user access to a subset of your campaigns, then create campaign groups'
      - "don't create a campaign group for your client within your agency account if your client wants to own their account or be billed directly"
      - 'Select Create Campaign Group.'
  - url: https://ads.apple.com/app-store/help/campaigns/0005-create-campaigns
    quotes:
      - 'A campaign is set up to run ads in one of several ad placements on the App Store'
      - 'Choose the app you want to promote.'
      - 'Choose one or more countries or regions where your campaign will run on the App Store.'
      - "Your monthly spend won't be more than your daily budget times the average number of days in a calendar month"
      - 'which is calculated as 30.4 days'
      - 'your spend may exceed your daily budget'
      - 'Target CPA is the ideal amount you want to spend per install.'
      - "we'll aim to meet it on average"
      - 'your ads will automatically start running when a valid payment method is added'
  - url: https://ads.apple.com/app-store/help/ad-groups/0017-understand-and-create-ad-groups
    quotes:
      - 'In Today tab, Search tab, and product pages campaigns, ad groups include bids and audience settings only.'
      - 'ad groups can contain bids, audience settings, keywords, negative keywords, and ad variations'
      - 'will define the start and end times for all of your ad groups and reporting metrics'
  - url: https://ads.apple.com/app-store/help/get-started/0004-set-up-an-account
    quotes:
      - 'once you set the time zone and currency for your account, you cannot change them'
      - 'Billing will be based on UTC, rather than the time zone you select.'
      - "They should create their own Apple Ads account and invite you as a user"
      - "Whether you're acting as an agent"
  - url: https://ads.apple.com/app-store/help/get-started/0052-solve-setup-and-access-issues
    quotes:
      - "Apple Accounts that use phone numbers only aren't accepted."
      - 'only the advertiser who owns both the app and the Apple Ads account can promote an app on the App Store in France'
      - 'whose company is either registered, established, or otherwise located in France'
      - "If you (or an account admin) never previously self-identified as an Agent/Not an agent in your Account Information, you'll need to answer"
      - 'Are you promoting the app on behalf of or for the benefit of a French company?'
      - 'You must be assigned the Admin, Legal, App Manager, or Marketing role in your App Store Connect account'
      - 'It can take up to 24 hours for your app to appear when you create a campaign.'
  - url: https://ads.apple.com/app-store/help/get-started/0012-link-app-store-connect-accounts
    quotes:
      - "you'll need to be assigned the Account Holder, App Manager, Admin, or Marketer role in App Store Connect and the Account Admin, Campaign Group Manager, or Link Accounts role in Apple Ads"
      - "You'll also need to use the same email address to sign in for both."
      - "Different payment methods can't be entered for each campaign group."
      - 'clear your web browser cache and sign in again'
  - url: https://ads.apple.com/app-store/help/apple-ads-basic/0001-compare-apple-ads-solutions
    quotes:
      - 'Run ads in App Store search results.'
      - 'No keywords or audience settings.'
      - 'Pay only for installs at a cost you choose.'
      - 'Up to $10,000 (U.S.) per app, per month'
      - 'Up to 50 apps'
      - 'No keyword data or access to the Apple Ads Platform API.'
      - 'No budget maximum.'
      - 'Pay only when a user taps your ad, up to a maximum price you choose.'
  - url: https://ads.apple.com/app-store/help/apple-ads-basic/0069-switch-apple-ads-solutions
    quotes:
      - 'Only one ad for the same app is eligible per auction'
  - url: https://ads.apple.com/app-store/help/bids-and-budget/0062-set-and-adjust-bids
    quotes:
      - 'the actual price you end up paying may be less than your max CPT bid amount'
  - url: https://ads.apple.com/app-store/help/bids-and-budget/0016-manage-budgets
    quotes:
      - 'All campaigns that used lifetime budget were paused in June 2026.'
      - 'were switched to use daily budget only'
order: 1
---

| Level | Holds |
|---|---|
| **Account** | Billing, currency, time zone, users[^4] |
| **Campaign group** | A set of campaigns that can have its own users. Made for agencies and for limiting access[^1] |
| **Campaign** | One app, one placement, a daily budget, one or more countries or regions[^2] |
| **Ad group** | Bids and audience settings. In search results campaigns also keywords, negative keywords and ad variations[^3] |

Payment belongs to the account: campaign groups cannot have different payment methods.[^6]

## Set up an account

Sign in at [ads.apple.com](https://ads.apple.com) with an Apple Account that has an email address; phone-only Apple Accounts are refused.[^5] Choose currency and time zone with care, because neither can be changed later. Billing uses UTC anyway,[^4] while reports and ad group start and end times use the time zone you picked,[^3] so a day in your reports and a day on your bill do not line up.

Apple says the account should be set up by the legal entity it invoices. An agency should not make a client a campaign group in its own account if the client wants to own the account or be billed directly.[^1] The client should open an account and invite the agency.

If you build a campaign before adding a payment method, it starts running as soon as you add one, unless you set it to paused.[^2]

## Link App Store Connect

To promote an app, link the account or campaign group to the App Store Connect account that publishes it. The person linking needs a role on both sides and the same email address for both:[^6]

- **Apple Ads:** Account Admin, Campaign Group Manager or Link Accounts.
- **App Store Connect:** Account Holder, Admin, App Manager or Marketer. Another Apple help page lists Admin, Legal, App Manager and Marketing.[^5] Admin and App Manager are on both lists.

After linking, clear the browser cache and sign in again.[^6] A new app can take 24 hours to appear.[^5]

## Advanced or Basic

The two plans compare like this:[^7]

| | Advanced | Basic |
|---|---|---|
| Pays per | Tap, up to your maximum bid | Install, at a cost you choose |
| Placements | Today tab, Search tab, search results, product pages | Search results only |
| Keywords and audiences | Yes | No |
| Budget | No maximum | Up to [[fact:apple-ads#basic_budget_cap]] |
| Apps | Unlimited | Up to 50 |
| APIs | AdServices and Platform API | AdServices only |

You can use both, but running the same app in both gains nothing: only one ad per app enters each auction.[^8]

## What you actually pay in Advanced

Your bid is a ceiling, and the price of a tap may be lower.[^9] Search results campaigns can use **Maximize Conversions** instead, which sets bids toward a target cost per install. That target is an average, not a cap.[^2]

The daily budget is an average too. A single day can go over it, but a month will not cost more than 30.4 times the daily figure.[^2] Lifetime budgets are gone: campaigns that used only a lifetime budget were paused in June 2026.[^10]

## France

Under the Sapin law, only the advertiser who owns both the app and the Apple Ads account can promote it on the French App Store. An agency or agent therefore cannot run ads there for a client whose company is registered, established or located in France. Accounts marked as an agent, and accounts that never said whether they are one, must answer whether they act for a French company. Their French campaigns show as "Incomplete" until they do.[^5]
