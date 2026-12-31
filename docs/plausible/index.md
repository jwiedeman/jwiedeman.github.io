---
title: Plausible Analytics
summary: A paid, cookieless web analytics service from Estonia with a single-page dashboard; it counts visitors with a daily-rotating hash instead of an ID, and its code is open source for self-hosting.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/data-policy
    quotes:
      - "hash(daily_salt + website_domain + ip_address + user_agent)"
      - "The salt is rotated and deleted every 24 hours. Raw IP addresses and User-Agent data are never stored."
      - "It sets no cookies and writes nothing to local storage or the browser cache."
      - "you do not need cookie banners for analytics or to collect consent for tracking"
      - "All visitor data is securely processed and stored in the EU on infrastructure owned by European companies."
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "If a person visits from multiple devices or on multiple days, they are counted as separate visitors."
      - "Within the same day, a person counts as one unique visitor even if they have multiple sessions."
      - "ends when no action is taken for 30 minutes"
  - url: https://plausible.io/when-not-to-use-plausible
    quotes:
      - "Plausible has no new-vs-returning visitor segment."
      - "Plausible stores no user profiles. It keeps no cross-session history for individual visitors."
      - "It has no audience syncing, no pixel-based conversion tracking tied to ad platforms"
      - "Plausible does not record individual visitor sessions."
      - "Plausible is not HIPAA-compliant and does not offer a Business Associate Agreement (BAA)."
      - "If you need cohort analysis, feature flag measurement, retention curves"
  - url: https://plausible.io/self-hosted-web-analytics
    quotes:
      - "It’s a long term release published twice per year"
      - "Continuously developed and improved with new features and updates multiple times per week."
      - "Marketing funnels, user journeys, ecommerce revenue goals, SSO and sites API are not available"
      - "Basic bot filtering that targets the most common non-human traffic based on the User-Agent header and referrer spam domains."
      - "We exclude ~40,800 data center IP ranges"
      - "Self-hosting is community supported only."
      - "You never have to pay any fees to us."
  - url: https://plausible.io/procurement
    quotes:
      - "Plausible Analytics is developed and operated by Plausible Insights OÜ, a company registered in Estonia."
  - url: https://plausible.io/docs/subscription-plans
    quotes:
      - "Business: need funnels, user journeys, revenue tracking, custom properties, a consolidated view of several sites, Stats API or Data Studio"
      - "based on the total number of pageviews and custom events across all the sites in a team"
      - "Scheduled raw event data exports come with the full Enterprise plan."
  - url: https://plausible.io/#pricing
    quotes:
      - "Starter /year /month $9 /month"
      - "Growth /year /month $14 /month"
      - "Business /year /month $19 /month"
---

Plausible Analytics is a paid, cookieless web analytics service, a small and deliberately limited alternative to Google Analytics. A script on your pages sends page views and events to servers in the EU,[^1] and one dashboard shows visitors, sources, pages, locations, devices and goals. It is run by Plausible Insights OÜ, an Estonian company,[^5] and costs from [[fact:plausible#plans_from]].[^7]

## How it counts people

Plausible recognizes a visitor by a hash, not a cookie. The formula it publishes is:[^1]

```text
hash(daily_salt + website_domain + ip_address + user_agent)
```

The IP address and user agent come with every request and are never stored. The salt is a random value that is deleted every 24 hours, so the same person gets a new hash the next day.[^1]

The consequences are the whole trade-off of the product:

- **No banner needed for Plausible itself**, by Plausible's own account, because it sets no cookies and writes nothing to the device.[^1] EU guidance is less clear-cut; see [consent](doc:plausible/setup/consent#does-it-need-consent).
- **"Unique visitors" are unique per day and per device.** Someone who visits on Monday and Tuesday counts twice in a two-day range.[^2] Weekly and monthly totals are therefore higher than a cookie-based tool would show.
- **No new-versus-returning, cohort or retention reports.** Nothing links visits across days.[^3]
- **Visits** end after [[fact:plausible#session_timeout]] without activity.[^2]

## Who it suits

- Sites that want traffic and conversion numbers without a consent banner for analytics.
- Small teams and agencies who want a dashboard a client can read without training.
- Organizations that want an EU company with EU hosting, or the option to run the same code themselves.

## When to use something else

- **You need user-level analysis**: retention, session replay, logged-in journeys over weeks. Plausible keeps no user profiles.[^3]
- **You need to feed ad platforms.** There is no audience syncing and no conversion tracking tied to ad networks.[^3]
- **You handle US health data.** Plausible is not HIPAA-compliant and signs no BAA.[^3]
- **You need custom properties, funnels, revenue or the Stats API on a small plan.** They start on Business. Scheduled raw exports are Enterprise only.[^6]
- **You want the premium features for free by self-hosting.** Community Edition leaves most of them out.[^4]

## Cloud or Community Edition

The self-hosted version is free but is not the same product:[^4]

| | Plausible Cloud | Community Edition |
|---|---|---|
| Price | Subscription by monthly pageviews and events[^6] | Free; you pay for the server |
| Updates | Several times a week | Long-term release twice a year |
| Funnels, journeys, revenue, SSO, Sites API | By plan | Not included |
| Bot filtering | User agents, spam referrers, data-center IP ranges, traffic patterns | User agents and spam referrers only |
| Support | From the team | Community only |

See [plans, with prices next to Fathom and Umami](doc:plausible/admin/plans#compared-with-fathom-and-umami), and [self-hosting](doc:plausible/setup/self-host). Start with [installing the script](doc:plausible/setup/install).
