---
title: Plans and pricing
summary: "Free covers page views only, for 30 days. The Simple plan starts at $15 a month and rises with page views and events; the export API, custom domains and IP blocking are not on its feature list."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.simpleanalytics.com/pricing.md
    quotes:
      - "Yearly plans cost 10 times the monthly price."
      - "Data kept: the last 30 days"
      - "Requires the Simple Analytics badge on your website"
      - "Not included: events, goals and the APIs"
      - "| Up to 20,000 | $15 | $150 |"
      - "| Up to 100,000 | $20 | $200 |"
      - "| Up to 250,000 | $30 | $300 |"
      - "| Up to 500,000 | $40 | $400 |"
      - "| Up to 1,000,000 | $60 | $600 |"
      - "| Up to 2,000,000 | $80 | $800 |"
      - "| Up to 5,000,000 | $120 | $1,200 |"
      - "| Up to 10,000,000 | $160 | $1,600 |"
      - "Users: 1 included, then $20 per extra user per month ($200 per year)"
      - "Websites: 10"
      - "Email reports: 3"
      - "Data retention: 3 years (1,096 days)"
      - "Features: Goals dashboard, Collect events, Automated events, Metadata analysis, Stats API, Trendlines, Annotations, Growth indicators, Exact numbers, Missing script alerts, Advanced robot blocking, Disable watermark, Email support"
      - "Free trial: 14 days, no credit card required."
      - "Enterprise: custom pricing"
      - "| More than 10,000,000 | $160 + $16 per extra 1,000,000 |"
      - "use the APIs and exports in your own reporting tools"
  - url: https://www.simpleanalytics.com/pricing
    quotes:
      - "first looking back one month, then the average of the previous three months"
      - "We send you an email when you go over your limit, you have one week to increase your limit. Otherwise, we'll do it for you."
      - "If your traffic exceeds our fair use limits, we'll notify you via email."
      - "After the trial period, we'll ask you to choose a plan to continue using Simple Analytics."
      - "The free 30-day proof of concept is an assisted evaluation alongside GA4."
      - "including support for proxies and custom domains where needed"
      - "You can pay in Euros, US Dollars or British Pounds."
      - "Bills from $500 can be paid via bank transfers and cost an additional 10% in banking and service fees."
  - url: https://docs.simpleanalytics.com/free-plan-badge
    quotes:
      - "You then have 14 days to add the badge."
      - "we lock dashboard data, API access, and exports for that website"
      - "We keep collecting your pageviews and events while access is locked."
      - "After you add the badge, click Check badge again in the dashboard notice."
  - url: https://docs.simpleanalytics.com/export-data
    quotes:
      - "You need a plan that includes the export API."
  - url: https://docs.simpleanalytics.com/bypass-ad-blockers
    quotes:
      - "You need a plan that includes the ad-blocker bypass."
      - "It requires technical knowledge, but is the least detectable by ad-blockers."
  - url: https://docs.simpleanalytics.com/exclude-ips
    quotes:
      - "You need a plan that includes IP blocking."
  - url: https://docs.simpleanalytics.com/custom-views
    quotes:
      - "You need a plan that includes custom views."
  - url: https://docs.simpleanalytics.com/change-plan
    quotes:
      - "the plan page shows what we will delete (for example users, websites, custom views, or goals) before you confirm"
  - url: https://docs.simpleanalytics.com/cancel-account
    quotes:
      - "Cancel subscription at period end"
      - "during a trial that button cancels your subscription right away"
      - "Canceling does not delete your account or data."
      - "If you pay by invoice or with PayPal, contact us to cancel your subscription."
order: 1
---

Prices in US dollars on 2026-12-22, from the vendor's own plan list:[^1]

| | Free | Simple | Enterprise |
|---|---|---|---|
| Price | $0 | From $15 a month | Quote |
| Users | 1 | 1, then $20 a month each | |
| Websites | 5 | 10 | |
| History | 30 days | 3 years | |
| Email reports | | 3 | |
| Events, goals, Stats API | No | Yes | |
| Badge on your site | Required | No | |

Yearly billing costs ten months. You can pay in euros, dollars or pounds.[^2]

## What the Simple plan costs

The price follows the number of page views and events together:[^1]

| Up to, per month | Monthly |
|---|---|
| 20,000 | $15 |
| 100,000 | $20 |
| 250,000 | $30 |
| 500,000 | $40 |
| 1,000,000 | $60 |
| 2,000,000 | $80 |
| 5,000,000 | $120 |
| 10,000,000 | $160, then $16 per extra million |

The pricing page opens on the $20 step, so a small site can miss that a cheaper one exists. Extra users cost more than traffic does: a team of three at 100,000 page views pays $60, not $20.

On monthly billing, usage is judged on the last month and then on the average of the last three, so one busy month raises the bill only a little. On yearly billing you estimate your traffic. If you go over, you get an email and a week to raise the limit before it is raised for you.[^2]

## Check these before you buy

The docs say that these need "a plan that includes" them, and none is on the published feature list for Simple.[^1] Ask which plan has them before you depend on one:

- Export API[^4]
- a custom domain to get past ad blockers[^5]
- IP exclusion[^6]
- custom views[^7]

The Enterprise description does mention APIs and exports,[^1] and help with proxies and custom domains.[^2]

For ad blockers there is another way: a [proxy on your own server](doc:simple-analytics/setup/server-side#proxy-or-custom-domain), which Simple Analytics calls the less detectable method.[^5]

## Free plan

Page views are unlimited under a fair-use policy.[^2] The site must show the badge. If it goes missing you get an email and 14 days; after that the dashboard, API and exports for that website are locked. Collection continues, and access returns once the badge is back and you click **Check badge again** in the dashboard notice.[^3]

## Trial, downgrade and cancel

The trial lasts 14 days without a card.[^1] It includes the advanced features, and at the end you choose a paid plan or the free one.[^2] Moving to a smaller plan can delete users, websites, custom views or goals; the plan page lists what will go before you confirm.[^8] The assisted 30-day proof of concept next to GA4 is a separate offer.[^2]

To cancel, open the plan page and click **Cancel subscription at period end**. In a trial, the **Cancel your subscription** button in account settings takes effect at once. Customers who pay by invoice or PayPal have to contact support. Cancelling does not [delete your data](doc:simple-analytics/admin/data-retention).[^9]
