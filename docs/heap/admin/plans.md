---
title: Plans and pricing
summary: "Heap is free up to 10,000 sessions a month with six months of history. Growth is estimated after you install, and Pro and Premier are quoted by sales; no paid plan has a published price."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.heap.io/pricing
    quotes:
      - "Up to 10k monthly sessions"
      - "6 months data history"
      - "12 months data history"
      - "Sign up and install the free snippet to get an estimate!"
      - "Unlimited users & reports"
      - "Custom Session Pricing"
      - "1 Year (Add-on Additional Years)"
      - "3 (Add-on More)"
      - "Projects & Environments"
      - "2 environments included with Pro (with option to add more), unlimited with Premier"
      - "Session Replay as add-on"
      - "Add-on for Pro, included with Premier"
      - "Extend your analysis capabilities out to 3 years."
      - "Region specific storage"
      - "On web, a session ends after 30 minutes of pageview inactivity from the user."
      - "On mobile, a session ends after 5 minutes of inactivity, regardless of whether the app's background or foreground state."
      - "Once you exceed your plan's monthly limit, you'll receive an email asking you to upgrade to the appropriate tier. You'll need to do this before you can view your data again."
      - "we won't drop or throttle your data!"
      - "Advanced user permissions"
      - "Core analytics charts"
      - "Chart customization • CSV exports"
      - "Email support"
      - "Account analytics"
      - "Report alerts"
      - "Data warehouse integration"
      - "Custom User Permissions"
      - "PremierContact Us Audit Logs Show tooltip"
      - "PremierContact Us SCIM Show tooltip"
      - "User Privacy API"
  - url: https://www.heap.io/platform/security
    quotes:
      - "all customers have access to SSO"
order: 1
---

Heap is free up to [[fact:heap#free_sessions]]. It publishes no dollar price for its paid plans, Growth, Pro and Premier.[^1]

The charge depends on **sessions** per month. The number of events does not matter, so [autocapture](doc:heap/setup/track-events) does not raise the bill; traffic does.[^1]

| Plan | Sessions | History | Projects | Worth knowing |
|---|---|---|---|---|
| **Free** | Up to [[fact:heap#free_sessions]] | 6 months | 1 | Core charts |
| **Growth** | Estimated once the snippet is installed | 12 months | 1 | Unlimited users and reports, CSV export, email support |
| **Pro** | Quoted | 1 year, more as an add-on | 3, more as an add-on | Account analytics, report alerts |
| **Premier** | Quoted | 1 year, more as an add-on | Unlimited | Warehouse sync, custom permissions, SCIM, audit logs, region-specific storage |

Single sign-on is included on every plan, Free too.[^2] So is the [User Deletion API](doc:heap/admin/data-retention#delete-one-person), which the pricing table calls the User Privacy API.[^1]

Heap's pricing page contradicts itself on Pro: the comparison table gives three "Projects & Environments", while the "Projects" add-on says two environments are included.[^1] Get the number in writing.

## Get a price

For Growth, sign up and install the free snippet to get an estimate.[^1] For Pro and Premier, you ask sales. Before the call, count your monthly sessions with the [30-minute rule below](#what-counts-as-a-session), because another analytics tool may define a session differently. Then ask for three figures in writing: the price at your current volume, the price at double, and the cost of each add-on you need.

If you want a published price per unit, [PostHog](doc:posthog/admin/plans) and [Mixpanel](doc:mixpanel/admin/plans) both print theirs, but they charge by event, not by session.

## What costs extra

- **Experience Analytics** (session replay, heatmaps, error analysis): an add-on on both Pro and Premier, and not offered below them.[^1]
- **Heap Connect** (warehouse sync) and **Heap Activate** (sending data to engagement tools): add-ons on Pro, included in Premier.[^1]
- **Data history:** extends Pro and Premier to at most three years.[^1]

## If you go over the limit

Heap keeps collecting. It does not drop or throttle data, but you cannot view your data again until you move to a higher tier.[^1] A traffic spike on Free can therefore lock you out of your reports at the moment you want them.

## What counts as a session

A session is one user's period of activity, however many events it holds. It ends after [[fact:heap#session_timeout]].[^1] Someone reading one long page for 40 minutes and then moving on counts twice. Ask sales whether sessions in a development [environment](doc:heap/admin/account-structure) count toward the total; the pricing page does not say.
