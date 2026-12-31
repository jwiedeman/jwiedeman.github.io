---
title: Plans and pricing
summary: "PostHog is free up to 1 million analytics events a month, then charges from $0.00005 an event, falling with volume. Identified events cost extra, and Boost, Scale and Enterprise start at $250 a month."
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/pricing.md
    quotes:
      - "Each allowance resets every month, whether or not you have a card on file, and all of an organization's projects share it."
      - "There are no per-seat charges."
      - "Product analytics | 1,000,000 events | $0.00005 per event"
      - "Session replay | 5,000 recordings | $0.005 per recording"
      - "Feature flags & Experiments | 1,000,000 requests | $0.0001 per request"
      - "Surveys | 1,500 survey responses | $0.1 per survey response"
      - "Error tracking | 100,000 exceptions | $0.00037 per exception"
      - "| 1,000,001 – 2,000,000 | $0.00005 | | 2,000,001 – 15,000,000 | $0.0000343 | | 15,000,001 – 50,000,000 | $0.0000295 | | 50,000,001 – 100,000,000 | $0.0000218 | | 100,000,001 – 250,000,000 | $0.000015 | | Above 250,000,000 | $0.000009 |"
      - "| 1,000,001 – 2,000,000 | $0.000198 | | 2,000,001 – 15,000,000 | $0.0000697 | | 15,000,001 – 50,000,000 | $0.000036 | | 50,000,001 – 100,000,000 | $0.0000146 | | 100,000,001 – 250,000,000 | $0.0000037 | | Above 250,000,000 | $0.000001 |"
      - "It bills the Product analytics price plus the Identified events add-on."
      - "Product analytics | 10,000,000 events | $324"
      - "Product analytics + Identified events | 10,000,000 identified events | $1,080"
      - "Group analytics (Product analytics) | 1,000,000 events | $0.000071 per event"
      - "6 projects. 2-year data retention. Email support."
      - "No credit card required. Generous monthly usage limits on every product. 1 project. 1 year data retention. Community support."
  - url: https://posthog.com/docs/product-analytics/group-analytics
    quotes:
      - "Once you subscribe to group analytics, billing applies to all identified events in your project, not just events with group properties attached."
  - url: https://posthog.com/platform-packages
    quotes:
      - "Unlimited projects, white labeling, HIPAA BAA, SSO enforcement, and features for collaboration with team members. $ 250/mo"
      - "Priority support, SAML, and more features to scale your organization. Includes all features in the Boost package. $ 750/mo"
      - "RBAC, dedicated support, training, and more. Includes all features in the Scale and Boost packages."
      - "Custom pricing to fit your company's needs."
  - url: https://posthog.com/pricing
    quotes:
      - "On the free plan, any additional events are permanently dropped and feature flags will return a default quota limited response."
      - "up to 3 years on Boost, 5 years on Scale, and 7 years on Enterprise"
      - "you aren't billed until 1 month later"
  - url: https://posthog.com/docs/billing/limits-alerts
    quotes:
      - "To leave room for new data, set the new limit to your current spend plus your extra budget."
      - "Setting a billing limit means we will stop ingesting and processing your data so you are not charged over the set limit."
      - "Once you exceed the billing limit you set and any grace period ends, your additional data is lost forever."
      - "These emails are sent at 80% and 100% of the limit."
      - "If you do, it's billed first, up to the new limit."
      - "Logs custom retention can't have a billing limit."
      - "You’ll need to do this for each of the products."
  - url: https://posthog.com/handbook/story
    quotes:
      - "We cut pricing by up to 80% for our two most popular products"
  - url: https://mixpanel.com/pricing/
    quotes:
      - "Monthly events: Free – Up to 1M; Growth – First 2M free, up to 70M; Enterprise – Customizable."
      - "Session replays: Free – 10K monthly sessions"
      - "3M events/month on monthly billing: $94/month"
      - "5M events/month on monthly billing: $281/month"
      - "10M events/month on monthly billing: $720/month"
      - "20M events/month on monthly billing: $1,575/month"
  - url: https://docs.mixpanel.com/docs/privacy/gdpr-compliance
    quotes:
      - "As of September 1, 2025, Mixpanel's event retention period is 2 years."
  - url: https://amplitude.com/pricing
    quotes:
      - "The Free plan includes 2 million events and 10,000 session replays per month, unlimited seats, and unlimited feature flags. No credit card is required"
      - "Data access 1 year 2 years Unlimited Unlimited"
  - url: https://www.heap.io/pricing
    quotes:
      - "Up to 10k monthly sessions"
      - "6 months data history"
order: 1
---

PostHog is free for the first [[fact:posthog#free_events]]. On the paid plan, analytics then starts at $0.00005 an event, and the price falls as volume grows.[^1]

Each product is billed by its own usage. Allowances reset monthly and are shared by all projects in the organization, and there is no charge per seat.[^1]

| Product | Free each month | First price after that[^1] |
|---|---|---|
| Product and web analytics | [[fact:posthog#free_events]] | $0.00005 an event |
| Session replay | 5,000 recordings | $0.005 a recording |
| Feature flags and experiments | 1 million requests | $0.0001 a request |
| Error tracking | 100,000 exceptions | $0.00037 an exception |
| Surveys | 1,500 responses | $0.10 a response |

## What analytics events cost

Prices per event by monthly volume, as published in December 2026:[^1]

| Events a month | Every event | Identified events add |
|---|---|---|
| First 1 million | Free | Free |
| 1 to 2 million | $0.00005 | $0.000198 |
| 2 to 15 million | $0.0000343 | $0.0000697 |
| 15 to 50 million | $0.0000295 | $0.000036 |
| 50 to 100 million | $0.0000218 | $0.0000146 |
| 100 to 250 million | $0.000015 | $0.0000037 |
| Over 250 million | $0.000009 | $0.000001 |

An identified event pays both columns, so the penalty is largest at low volume: nearly five times the anonymous price between 1 and 2 million events. PostHog's own example: 10 million events a month cost $324 if all are anonymous and $1,080 if all are identified.[^1] Which one you send is decided by your [identify settings](doc:posthog/setup/user-id#anonymous-and-identified-events), not by the plan.

**Group analytics** is a third charge, from $0.000071 an event.[^1] Once you subscribe, it applies to *every* identified event in the project, not only those that carry a group.[^2]

### Monthly cost by volume

The first two columns are our own sums from the price table, except the 10 million row, which PostHog publishes itself.[^1] The last is Mixpanel's list price for the Growth plan billed monthly.[^7] All were read in December 2026, and none includes group analytics.

| Events a month | PostHog, all anonymous | PostHog, all identified | Mixpanel Growth |
|---|---|---|---|
| 3 million | $84 | $352 | $94 |
| 5 million | $153 | $560 | $281 |
| 10 million | $324 | $1,080 | $720 |
| 20 million | $643 | $1,928 | $1,575 |

Most sites fall between the two PostHog columns, because only events from visitors with a profile cost the higher rate. The same site can also produce a different number of events in each tool, above all with autocapture on, so compare with your own counts.

## The free tier against the alternatives

| Free plan | Each month | Event history |
|---|---|---|
| PostHog | [[fact:posthog#free_events]][^1] | [[fact:posthog#retention_free]][^1] |
| Mixpanel | [[fact:mixpanel#free_events]][^7] | 2 years for new projects[^8] |
| Amplitude | [[fact:amplitude#free_events]][^9] | 1 year[^9] |
| Heap | [[fact:heap#free_sessions]][^10] | 6 months[^10] |

Of the three that count events, Amplitude gives the most. Amplitude and Mixpanel also include 10,000 session replays a month,[^7][^9] against PostHog's 5,000. PostHog adds free allowances for error tracking and surveys.[^1] What PostHog does when you reach the limit is below.

## Plans and packages

| | Free | Pay-as-you-go |
|---|---|---|
| Card needed | No | Yes |
| Projects | 1 | 6 |
| Event history | [[fact:posthog#retention_free]] | 2 years |
| Support | Community | Email |

Those limits are from the price list.[^1] When Free runs out, further events are dropped for good and feature flags return a "quota limited" response, so do not run production flags on Free without watching usage.[^4]

Three packages sit on top of pay-as-you-go:[^3]

| Package | Price a month | Main additions | Event history up to[^4] |
|---|---|---|---|
| Boost | $250 | Unlimited projects, SSO enforcement, HIPAA agreement | 3 years |
| Scale | $750 | SAML, priority support | 5 years |
| Enterprise | Quoted | Role-based access, dedicated support | 7 years |

## Spending caps

Set a dollar limit for each product in the organization's billing settings. There is no single cap for the whole bill.[^5]

- When a limit is reached, PostHog stops ingesting that product's data, sometimes after a short grace period. What arrives after that is lost.[^5]
- Owners are emailed at 80% and 100% of each limit.[^5]
- If you raise the limit in the same billing period, the data from the grace period is billed first. PostHog advises setting the new limit to what you have already spent plus the extra you want.[^5]
- Paid log retention cannot be capped.[^5]

Older guides quote higher prices: PostHog cut its two most popular products by up to 80% in July 2024.[^6]
