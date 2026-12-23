---
title: Plans and pricing
summary: Pendo charges by monthly active users and plan; Free covers 500 MAUs, while Base, Core and Ultimate are quoted, and going over the limit samples your reports on any plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.pendo.io/pricing/
    quotes:
      - "Pendo pricing combines two things: the number of Monthly Active Users (MAUs) you track and the functionality you choose"
      - "Number of monthly active users 500 Custom Custom Custom"
      - "$ = available for purchase as add-on"
      - "For teams ready to scale with analytics and in-app guidance. Request pricing"
      - "For teams who want to see the full user journey and take quick action to improve it. Request pricing"
      - "Sentiment (NPS, PMF, CSAT surveys) Orchestrate Listen Data Sync"
      - "You can use Pendo across multiple applications at no additional cost per application"
      - "The 30-day free trial gives you access to the entire platform"
  - url: https://support.pendo.io/hc/en-us/articles/6837988357659-Monthly-active-users-MAU
    quotes:
      - "the number of unique visitors who have used your app over the last 30 calendar days"
      - "each app calculates MAU independently"
      - "don't rely on the Total count shown in aggregated charts"
      - "older subscription-level pricing model (now only used by legacy contracts)"
      - "The value that contains (Used for billing) determines your pricing model"
      - "navigating to Settings > Subscription settings and locating the two MAU fields at the bottom of the Basic settings section"
      - "Anonymous visitors are only included in your subscription's MAU limit if you have Show anonymous visitor data turned on"
      - "only if all of their events within the last 30 days are excluded"
      - "leading to a temporary increase in MAU"
      - "your Pendo account representative will contact you"
      - "generalized trends based on a daily random sampling of 500 visitors"
  - url: https://support.pendo.io/hc/en-us/articles/15968607780123-MAU-limits
    quotes:
      - "a single visitor engages with both of those apps in a 30-day period, it counts as 2 MAU"
      - "based on generalized trends obtained from a daily random sampling equal to your MAU threshold"
      - "Paid, Pendo Free"
      - "You can only edit existing guides, NPS surveys, or segments and can't create new ones"
      - "you see generalized trends in your on June 1 and all of your data again on June 2"
  - url: https://support.pendo.io/hc/en-us/articles/6069107464091-Pendo-Free
    quotes:
      - "you must use a business email address"
      - "Tagging and usage data for Pages, Features, and Track Events"
      - "Retention, path, and funnel reports"
      - "Net Promoter Score (NPS) surveys (Pendo branded)"
      - "Third-party integrations"
      - "Session replays CNAME"
      - "Data Explorer Product Engagement Score (PES) Web analytics Resource Center"
      - "You won't have access to our API or third-party integrations until you upgrade to a paid subscription"
      - "you can access your event data in the Pendo UI for one year (12 months)"
      - "but that trial lasts 14 days"
  - url: https://www.pendo.io/pendo-free/
    quotes:
      - "If you're new to Pendo and looking for a free starting point, Novus is the better fit for most teams building software today"
      - "Existing Pendo Free customers can continue using it as-is"
      - "It will not have feature parity with Pendo"
  - url: https://support.pendo.io/hc/en-us/articles/360032203171-Time-on-page-and-app-calculations
    quotes:
      - "The Track Event is not considered application usage and is excluded from the MAU metric"
order: 1
---

| Plan | Monthly active users | Price | Contains[^1] |
|---|---|---|---|
| **Free** | [[fact:pendo#free_mau]] | $0 | Analytics, guides, Pendo-branded NPS |
| **Base** | By contract | Quoted | Analytics, guides |
| **Core** | By contract | Quoted | Base plus session replay |
| **Ultimate** | By contract | Quoted | Core plus surveys, Orchestrate, Listen and Data Sync |

The price depends on the plan and on how many MAUs you track. You do not have to buy Ultimate to get one feature: Base can add session replay, and Base and Core can add surveys or Orchestrate, each for an extra charge.[^1]

## How MAUs are counted

An MAU is a unique visitor ID seen in the last 30 days.[^2]

**The same person can count twice.** On current contracts each application counts on its own, so someone who uses your web app and your mobile app is 2 MAU.[^3] Pendo's pricing page says extra applications cost nothing, which is true of the application but not of the visitors in it.[^1] Legacy contracts count once per subscription. To see which you have, open **Settings → Subscription settings** and look for **(Used for billing)** beside the two MAU fields. With per-app counting, add up the app lines in charts; the Total line is not your bill.[^2]

| What | Effect on MAU |
|---|---|
| Anonymous visitors | Counted only when anonymous visitor data is on[^2] |
| Visitors on an exclude list | Not counted, if every one of their events is excluded[^2] |
| A new visitor ID format | Raises MAU for a while, since everyone becomes a new visitor[^2] |
| Visitors seen only through Track Events | Not counted unless **Count Track Events as time in app** is on[^6] |

## Going over the limit

Reports switch to a random sample of visitors, as large as your limit and redrawn each day. (Pendo's other MAU article says 500 visitors whatever the plan.[^2]) This applies to paid plans as well as Free. The count is a rolling 30 days, so the sampling can come and go from one day to the next.[^3] If a chart jumps for no reason, check this first.

On Free you also cannot create guides, NPS surveys or segments until you upgrade.[^3] On a paid plan your account representative gets in touch.[^2]

## What Free leaves out

Free includes tagging, Track Events, guides, segments, funnels, paths and retention. It has no API access, third-party integrations, session replay, Resource Center, Data Explorer or CNAME, and it shows only the last 12 months. You need a business email address to sign up.[^4]

Pendo now points new users to **Novus**, a different free product that reads your code repository, and says it will not match Pendo's features. Existing Pendo Free accounts carry on.[^5] To judge the real platform, ask for the 30-day trial.[^1] One started later from inside a Free account lasts 14 days.[^4]
