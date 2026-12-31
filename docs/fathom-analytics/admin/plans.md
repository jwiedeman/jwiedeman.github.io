---
title: Plans and pricing
summary: Fathom Analytics costs $15 a month for up to 100,000 pageviews and $60 for a million. Every plan has every feature and at least 50 sites. There is no free plan, only a 7-day trial that needs a card.
status: proven
checked: 2026-12-30
sources:
  - url: https://usefathom.com/pricing
    quotes:
      - "$15/month Up to 100,000 monthly pageviews $25/month Up to 200,000 monthly pageviews $45/month Up to 500,000 monthly pageviews $60/month Up to 1,000,000 monthly pageviews $100/month Up to 2,000,000 monthly pageviews"
      - "$140/month Up to 5,000,000 monthly pageviews $200/month Up to 10,000,000 monthly pageviews $290/month Up to 15,000,000 monthly pageviews $380/month Up to 20,000,000 monthly pageviews $470/month Up to 25,000,000 monthly pageviews Custom Over 25,000,000"
      - "Prices are in USD and renew automatically unless cancelled. Yearly plans cost 10 times the monthly price."
      - "Every plan includes every feature, unlimited team members, and a 7-day free trial."
      - "Yearly invoicing and purchase orders are part of our custom plans"
      - "Do you offer a free plan? Nope"
  - url: https://usefathom.com/pricing
    quotes:
      - "Pageviews and custom events share your allowance across all sites"
      - "Requests to our Analytics API count too."
      - "Every plan includes at least 50 sites, and you can add extra sites in packs of 50 for $10/month."
  - url: https://usefathom.com/docs/troubleshooting/sites
    quotes:
      - "The 1M plan includes 75 sites, the 5M plan includes 150"
  - url: https://usefathom.com/docs/start/trials
    quotes:
      - "We also send you an email before charging you on the 7th day"
      - "During your trial, there are no limits on pageviews, email reports, or any other feature."
  - url: https://usefathom.com/docs/account/limits
    quotes:
      - "Going over your plan does not automatically change your subscription. We email you to request an upgrade when usage is substantially over your allowance in consecutive periods, or when a new account substantially exceeds its allowance in its first period."
      - "it does not stop analytics collection or delete your historical statistics. If you have a team, your team members can't open your sites while the lock is on."
      - "If your current usage returns within your existing plan, the next usage review can also clear the overage and unlock access."
      - "the link in our email lets you exclude yourself for a month (you can do this once a year)"
  - url: https://usefathom.com/terms
    quotes:
      - "In the event you fail to upgrade your account within seven days of our request, we reserve the right to suspend your account"
      - "We further reserve the right to delete your account in the event your account remains suspended for 2 consecutive months."
      - "All Fees paid by you to us are non-refundable, except if required by law."
  - url: https://usefathom.com/docs/troubleshooting/locked
    quotes:
      - "If an invoice is still unpaid 15 days after it was issued, we lock your dashboard, shared dashboards, email reports and API access"
      - "Your sites are still tracked while your account is locked"
  - url: https://usefathom.com/docs/account/upgrade-downgrade
    quotes:
      - "you won't be able to select a plan that's well under your recent monthly page views (we look at the higher of your last two months)"
      - "visiting Settings, then Billing, and clicking Change plan on the Plan tab"
  - url: https://usefathom.com/docs/account/close
    quotes:
      - "going to Settings, then Billing, and clicking Cancel subscription on the Plan tab"
      - "Your subscription will cancel at the end of your current billing period"
      - "we will queue up the deletion of your sites and analytics data. This can take up to 60 days."
      - "at this time, accounts cannot be paused or suspended"
  - url: https://usefathom.com/docs/script/local
    quotes:
      - "This also prevents non-live pageviews from counting against your plan quota."
order: 1
---

Fathom Analytics costs from [[fact:fathom-analytics#plans_from]]. There is no free plan. Every plan has every feature, so the price depends only on volume. Prices are in US dollars, and paying yearly costs ten times the monthly price.[^1]

| Pageviews, up to | A month | A year |
|---|---|---|
| 100,000 | $15 | $150 |
| 200,000 | $25 | $250 |
| 500,000 | $45 | $450 |
| 1,000,000 | $60 | $600 |
| 2,000,000 | $100 | $1,000 |
| 5,000,000 | $140 | $1,400 |
| 10,000,000 | $200 | $2,000 |
| 15,000,000 | $290 | $2,900 |
| 20,000,000 | $380 | $3,800 |
| 25,000,000 | $470 | $4,700 |

Above that, and for purchase orders or yearly invoicing, there are custom plans.[^1] For the same volumes at other vendors, see [Plausible, Fathom and Umami compared](doc:plausible/admin/plans#compared-with-fathom-and-umami).

## What counts

Page views, custom events and requests to the API all draw on the same allowance, added up across every site.[^2] A busy event, such as one per product click, can move you up a tier without any extra traffic. Local and staging sites count too until you [block them](doc:fathom-analytics/setup/consent#exclude-your-own-visits).[^10]

Every plan includes [[fact:fathom-analytics#sites_included]] sites, and more on larger ones: 75 at a million page views and 150 at five million.[^3] Extra packs of 50 cost $10 a month.[^2] Heavy API users may also need a [separate API plan](doc:fathom-analytics/reference/apis#limits-and-cost).

## Trial

The trial is [[fact:fathom-analytics#trial]]. It has no usage limits, and Fathom emails before the first charge on day seven.[^4] Use the week to run it beside your current analytics and see which tier you need.

## Going over

The plan never upgrades itself. If usage is well over the allowance in consecutive periods, or in a new account's first one, Fathom emails you, reminds you, and finally locks the dashboard and the API. Collection continues and history is kept, but team members are shut out too. Upgrading unlocks it, and so can a later usage review if traffic has fallen back. For a single spike, a link in the email excuses you for a month, once a year.[^5]

The terms are stricter than that help page. They allow a suspension seven days after the request to upgrade, and deletion of an account that stays suspended for two consecutive months.[^6] Do not leave a locked account sitting.

An unpaid invoice locks the dashboard, shared dashboards, email reports and the API, 15 days after it was issued. Your sites are still tracked meanwhile.[^7]

## Change or cancel

Both are under **Settings → Billing**, on the **Plan** tab.[^8][^9] You cannot drop to a tier well below your traffic; Fathom looks at the higher of the last two months.[^8]

**Cancel subscription** takes effect at the end of the paid period. After that your data is queued for deletion, so [export it first](doc:fathom-analytics/admin/data-retention#export-before-you-leave). An account cannot be paused,[^9] and fees are not refunded unless the law requires it.[^6]
