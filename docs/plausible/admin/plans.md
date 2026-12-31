---
title: Plans and pricing
summary: Plausible costs $9 a month (Starter), $14 (Growth) or $19 (Business) for up to 10,000 monthly pageviews, and $19, $29 or $39 for up to 100,000. The trial is 30 days without a card.
status: proven
checked: 2026-12-30
sources:
  - url: https://plausible.io/#pricing
    quotes:
      - "Up to 10k monthly pageviews"
      - "Starter /year /month $9 /month"
      - "Growth /year /month $14 /month"
      - "Business /year /month $19 /month"
      - "Email/Slack reports Google Analytics import Goals and custom events Saved Segments Annotations"
      - "Up to 3 sites Up to 3 team members Team Management Shared Links Embedded Dashboards Shared Segments"
      - "Up to 10 sites Up to 10 team members Custom Properties Stats API"
      - "Data Studio Connector Ecommerce revenue attribution Funnels and user journeys Consolidated View"
      - "Sites API access Single Sign-On (SSO) Managed Proxy Scheduled raw event data exports"
      - "No retention limit"
      - "response.json()).then(data => currency=data.currency)"
  - url: https://plausible.io/docs/subscription-plans
    quotes:
      - "Save 2 months by choosing yearly billing."
      - "It applies to Business plans with annual billing only."
      - "based on the total number of pageviews and custom events across all the sites in a team"
      - "Custom events include outbound link clicks, file downloads, form submissions, 404 error tracking and any manually tracked events."
      - "Adding a pageview goal does not count towards your usage."
      - "Email report recipients and people who view shared links do not."
      - "A single month over your limit requires no action."
      - "If you don't upgrade within a week of our notice, your dashboards will be temporarily locked."
      - "Dashboards are automatically unlocked at the start of the next billing cycle if your usage drops back"
      - "Up to 500 $50/month"
      - "Each extra person is $15 a month"
      - "each extra 1,000 requests an hour on top of those is $100 a month"
      - "SSO, the Sites API and a managed proxy can each be added to a Business plan on their own."
      - "Every custom plan is shown as Enterprise in the Subscription section of your settings"
      - "you keep access to your stats until the end of the current billing period"
  - url: https://plausible.io/docs/billing
    quotes:
      - "Traffic you block with Shields (by IP address, country, page or hostname) isn't recorded and doesn't count towards your usage."
      - "Paddle retries it 3, 5 and 7 days after the first failure"
      - "If all the retries fail, your subscription is paused and your dashboards are locked"
  - url: https://plausible.io/docs/trial
    quotes:
      - "During the trial you have access to all Business plan features and limits"
      - "Your trial never converts into a paid subscription automatically."
      - "we keep recording stats for a few more days"
  - url: https://plausible.io/terms
    quotes:
      - "If your trial expires without a paid subscription, or your paid subscription lapses, we will stop collecting new stats and eventually permanently delete"
  - url: https://raw.githubusercontent.com/plausible/analytics/master/priv/plan_prices.json
    quotes:
      - '"910413": 9, "910414": 90, "910415": 19, "910416": 190, "910417": 29, "910418": 290, "910419": 49, "910420": 490, "910421": 69, "910422": 690, "910423": 89, "910424": 890, "910425": 129, "910426": 1290, "910427": 169, "910428": 1690'
      - '"910429": 14, "910430": 140, "910431": 29, "910432": 290, "910433": 44, "910434": 440, "910435": 74, "910436": 740, "910437": 104, "910438": 1040, "910439": 134, "910440": 1340, "910441": 194, "910442": 1940, "910443": 254, "910444": 2540'
      - '"910445": 19, "910446": 190, "910447": 39, "910448": 390, "910449": 59, "910450": 590, "910451": 99, "910452": 990, "910453": 139, "910454": 1390, "910455": 179, "910456": 1790, "910457": 259, "910458": 2590, "910459": 339, "910460": 3390'
  - url: https://raw.githubusercontent.com/plausible/analytics/master/priv/plans_v5.json
    quotes:
      - '"kind": "starter", "generation": 5, "monthly_pageview_limit": 100000, "monthly_product_id": "910415", "yearly_product_id": "910416"'
      - '"kind": "growth", "generation": 5, "monthly_pageview_limit": 1000000, "monthly_product_id": "910437", "yearly_product_id": "910438"'
      - '"kind": "business", "generation": 5, "monthly_pageview_limit": 10000000, "monthly_product_id": "910459", "yearly_product_id": "910460"'
  - url: https://usefathom.com/pricing
    quotes:
      - "$15/month Up to 100,000 monthly pageviews"
      - "$25/month Up to 200,000 monthly pageviews $45/month Up to 500,000 monthly pageviews $60/month Up to 1,000,000 monthly pageviews $100/month Up to 2,000,000 monthly pageviews"
      - "$140/month Up to 5,000,000 monthly pageviews $200/month Up to 10,000,000 monthly pageviews"
      - "Every plan includes every feature, unlimited team members, and a 7-day free trial."
      - "Every plan includes at least 50 sites"
      - "Unlimited data retention"
  - url: https://umami.is/pricing
    quotes:
      - "Hobby $0/ month"
      - "Pro Most popular $20/ month"
      - "Events (included) 100K 1 million 10 million Custom"
      - "Business $200/ month"
      - "Websites 1 Up to 20 Unlimited Unlimited"
      - "Data retention 6 months 2 years 5 years Custom"
order: 1
---

Plausible Analytics costs from [[fact:plausible#plans_from]].[^1] The plans differ in features, sites and team size, and the price of each rises with traffic. Yearly billing saves two months. Nonprofits, schools and open-source projects get 15% off, but only on Business billed yearly.[^2]

| Plan | At 10,000 pageviews | Sites | Team members | Adds[^1] |
|---|---|---|---|---|
| Starter | $9/month | 1 | Just you | Dashboard, email and Slack reports, goals and custom events, GA import, saved segments, annotations |
| Growth | $14/month | 3 | 3 | Teams, shared links, embedded dashboards, shared segments |
| Business | $19/month | 10 | 10 | Custom properties, funnels and user journeys, revenue, Stats API, Data Studio connector, consolidated view |
| Enterprise | Quote | More | More | SSO, Sites API, managed proxy, scheduled raw data exports |

No plan is called "Premium". The features people usually mean by it, such as funnels, custom properties and the Stats API, start at Business.[^1] The free version is the [self-hosted edition](doc:plausible/setup/self-host), which is a different product.

The trial is [[fact:plausible#trial]]. It never turns into a paid plan by itself.[^4] Because it includes Business features, check that nothing you set up during it, such as funnels or revenue goals, is missing from the plan you mean to buy.

## Price by traffic

Dollars a month on monthly billing, as listed in December 2026.[^6][^7] Yearly billing costs ten times the monthly price.[^6]

| Up to, a month | Starter | Growth | Business |
|---|---|---|---|
| 10,000 | $9 | $14 | $19 |
| 100,000 | $19 | $29 | $39 |
| 200,000 | $29 | $44 | $59 |
| 500,000 | $49 | $74 | $99 |
| 1,000,000 | $69 | $104 | $139 |
| 2,000,000 | $89 | $134 | $179 |
| 5,000,000 | $129 | $194 | $259 |
| 10,000,000 | $169 | $254 | $339 |

The pricing page shows these one at a time on a slider. We read them from the price list in Plausible's public code and compared them with the slider. The page sets the currency symbol for each visitor, so you may see the same figures in another currency.[^1] Paddle adds [VAT or sales tax](doc:plausible/admin/billing#find-an-invoice-or-change-billing-details) where it applies.

## Compared with Fathom and Umami

| | Plausible | Fathom[^8] | Umami Cloud[^9] |
|---|---|---|---|
| 100,000 a month | $19 to $39 by plan[^6] | $15 | Free (Hobby), or $20 (Pro) |
| 1,000,000 a month | $69 to $139 by plan[^6] | $60 | $20 (Pro) |
| Features | By plan | All on every plan | By plan |
| Sites | 1, 3 or 10[^1] | At least 50 | 1 on Hobby, 20 on Pro |
| Data kept while you pay | No limit[^1] | No limit | 6 months on Hobby, 2 years on Pro |

The allowances are not the same thing. Umami counts [every stored event property](doc:umami/admin/plans#event-properties-count-as-events) as an event, and Fathom counts [API requests](doc:fathom-analytics/admin/plans#what-counts). Up to 10,000 page views, Plausible's Starter and Growth cost less than Fathom's smallest plan. Above that and up to a million, Fathom costs less than any Plausible plan. Above a million, Starter is cheaper than Fathom again, but only for one site and one person. Umami is the cheapest at a million if you send few properties, and at 100,000 if one site and six months of data are enough. That does not hold at every size: its plan for 10 million events costs $200,[^9] as much as Fathom and more than Plausible Starter.

## What counts

The bill follows **pageviews plus custom events** across all sites in a team. Outbound-link, file-download, form-submission and 404 events are custom events and count. Pageview goals do not.[^2] Visits blocked by Shields are not counted.[^3]

Each team has its own subscription. Members, guests and pending invitations count toward the member limit; email-report recipients and shared-link viewers do not.[^2]

## Going over

One month over the tier changes nothing. Two months in a row bring a request to upgrade. If you do not upgrade within a week the dashboards lock, while collection continues. They unlock when you upgrade, or at the start of the next billing cycle if usage has dropped back.[^2]

A [failed renewal](doc:plausible/admin/billing#a-payment-fails) can lock the dashboards too, after the card has been retried for a week.[^3]

## Business add-ons

| Need[^2] | Price |
|---|---|
| Up to 500 sites | +$50/month |
| Each team member beyond 10 | +$15/month |
| Each extra 1,000 API requests an hour | +$100/month |

You arrange these by contacting Plausible. The account then shows the plan as "Enterprise", which does not mean it has the Enterprise features. SSO, the Sites API and the managed proxy can each be added to Business alone.[^2]

## When it ends

[Cancelling](doc:plausible/admin/billing#cancel) keeps your access until the end of the paid period.[^2] After a trial, recording goes on for a few days and then stops.[^4] In both cases the stats are eventually deleted,[^5] so read [export before you leave](doc:plausible/admin/data-retention#export-before-you-leave).
