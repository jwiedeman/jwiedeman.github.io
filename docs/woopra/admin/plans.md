---
title: Plans
summary: Pro starts at $999 a month for 5 million events, with 24 months of data and 50 seats. Enterprise, also called AIRIS, is quoted and adds warehouse sync, company tracking and single sign-on.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.woopra.com/pricing
    quotes:
      - "Starting at $999/mo"
      - "beginning at 5 million events per month"
      - "2-Year Data Retention"
      - "24+ months 50+ months"
      - "AI Agent: Audience Agent"
      - "Start For Free"
      - "50 User Seats"
      - "Data Warehouse Sync"
      - "Data Stores Organization (B2B) Tracking"
      - "Single Sign-On (SSO)"
      - "Powerful AI Features (AI Predictions, AI Summary)"
      - "Dedicated Support & Onboarding"
      - "Copilot & AI Suggestions"
      - "optional extended retention available for AIRIS (Enterprise) plan"
      - "The first month is free; billing starts in the second month and recurs every 30 days."
      - "Woopra allows you to consolidate all projects for the same company under one subscription."
      - "Overage fees will apply if you surpass the limit of your plan."
  - url: https://docs.woopra.com/docs/overview
    quotes:
      - "For Pro Plan users, you can setup Automations and Triggers"
  - url: https://docs.woopra.com/docs/visitor-properties
    quotes:
      - "Enterprise accounts can define their own identifiers too."
  - url: https://docs.woopra.com/docs/estimating-total-event-count
    quotes:
      - "SaaS: Visitors × 20–50"
      - "eCommerce: Visitors × 10–20"
      - "Property updates and segment activity frequently account for 20–40% of total event volume."
      - "Segment joined events (tracking can be disabled in Woopra)"
  - url: https://www.woopra.com/terms
    quotes:
      - "each organization is eligible for only one free-trial"
      - "if your organization has previously utilized a free trial, you will be automatically charged according to your plan upon resubscription"
      - "Excess actions will result in an overage fee, which will be calculated and charged monthly"
      - "within seven (7) days after the expiration of free-trial period, you are entitled to a full refund"
      - "THE SERVICES WILL BE DOWNGRADED IN THE NEXT BILLING CYCLE"
      - "COMPANY WILL AUTOMATICALLY RENEW YOUR MEMBERSHIP ON EACH MONTHLY OR YEARLY ANNIVERSARY"
      - "YOU MAY CANCEL YOUR MEMBERSHIP AT ANY TIME BY CONTACTING COMPANY"
  - url: https://docs.woopra.com/docs/data-loader-overview
    quotes:
      - "Data Loader imports count toward the event quota"
order: 1
---

| | Pro | Enterprise (AIRIS) |
|---|---|---|
| Price | From [[fact:woopra#pro_price]] | Quoted |
| Events a month | From [[fact:woopra#pro_events]] | Custom |
| Data kept | [[fact:woopra#pro_retention]] | Custom, 50+ months |
| Seats | [[fact:woopra#pro_seats]] | Custom |
| Support | Online | Dedicated, with onboarding |
| AI | Copilot and suggestions | Also predictions, summaries and an audience agent |
| Only here | | Data warehouse sync, data stores, company (B2B) tracking, single sign-on, data governance |

The table is from Woopra's pricing page.[^1] Pro also includes triggers and other automations,[^2] while custom identifiers for matching people need Enterprise.[^3]

There is no permanent free plan, although the site's buttons say "Start For Free". A new project starts on Pro, the first month is free, and billing starts in the second. Projects of the same company can share one subscription, so a test project does not need its own.[^1]

## Before the trial ends

- Each organization gets one free trial. If you come back after a trial, you are charged from the start.[^5]
- The plan renews by itself, and the terms say to cancel by contacting Woopra.[^5]
- If you miss the end of the trial, you can still get the first charge refunded by cancelling and asking within seven days.[^5]
- An upgrade starts a new billing cycle at once. A downgrade waits for the next one, which matters on a yearly subscription.[^5]

## Estimate your volume

Woopra's own planning figure is 20 to 50 events per monthly visitor for software products and 10 to 20 for online stores.[^4] At that rate the entry tier covers about 100,000 to 250,000 monthly visitors to a software product, or 250,000 to 500,000 to a store.

Much of that is invisible. Woopra says property updates and segment changes often make up 20 to 40% of the total,[^4] and rows brought in by the Data Loader count too.[^6] If the quota is tight, switch off tracking of segment joins and exits first,[^4] then look for code that calls `identify` with a value that changes on every page.

Over the quota you pay an overage fee, worked out monthly.[^5] The terms point to the pricing page for the rate, and the pricing page does not give one. Get it in writing before you sign.
