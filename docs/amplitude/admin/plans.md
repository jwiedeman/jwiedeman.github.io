---
title: "Plans and pricing"
summary: "Amplitude is free for 2 million events a month with one year of data. Plus starts at $0 and charges by volume above that; Growth and Enterprise are quoted. Seats are unlimited on every plan."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/pricing
    quotes:
      - "The Free plan includes 2 million events and 10,000 session replays per month, unlimited seats, and unlimited feature flags. No credit card is required"
      - "Plus starts at $0, with the first 2 million events each month free; a credit card is required."
      - "Up to 700K MTU / 70M EV"
      - "Event based pricing"
      - "Saved charts 10 per org Unlimited Unlimited Unlimited"
      - "Custom events and formulas Not included Included"
      - "Data access 1 year 2 years Unlimited Unlimited"
      - "20 per organization"
      - "SSO and project-level permissions"
      - "Advanced permissions and SCIM"
      - "Experiment-results access is listed separately and is available on Growth and Enterprise."
      - "Accounts (Group) Available for Growth and Enterprise"
      - "Startups with under $10M in funding and fewer than 20 employees receive one free year on our Growth plan."
  - url: https://amplitude.com/docs/admin/billing-use/plans-and-billing
    quotes:
      - "Free 1 year Plus 2 years Growth 7 years Enterprise 7 years"
      - "If you exceed your included monthly tracked users (MTUs) or event volume, Amplitude charges usage fees at the same per-unit rate as your plan price."
      - "Unlimited custom behavioral cohorts. Plus includes 20."
      - "Completing a purchase requires the org Admin role."
  - url: https://amplitude.com/docs/admin/billing-use/mtu-guide
    quotes:
      - "counts a user who appears in multiple projects as a single MTU"
      - "Customers who use sampling aren't eligible for MTU-based pricing."
      - "For organizations on the Free MTU plan, this limit is 1,000 events per MTU."
      - "If you exceed your monthly limit, Amplitude adds synthetic MTUs to your monthly MTU count."
      - "All historical users who haven't triggered an event in the current calendar month count as new MTUs for that month."
      - "they don't affect your billing"
  - url: https://amplitude.com/docs/data/limits-and-quotas
    quotes:
      - "No. Amplitude never ingests them"
      - "Yes. Hidden in the UI, still ingested"
      - "Events that exceed the per-project event type limit still count toward monthly volume."
      - "Amplitude alerts admins by email and in-product when a paid account reaches 80%, 90%, 100%, and 110% of its limit. Free accounts get the first three alerts."
      - "If you're a non-paying customer and you exceed your monthly limit three times, Amplitude blocks your account."
      - "Amplitude deletes the account six months after the initial block"
      - "data sent while an event was blocked isn't retrievable"
      - "The cleanest fix is to never send unwanted events in the first place."
  - url: https://amplitude.com/docs/data/remove-invalid-data
    quotes:
      - "Custom events are a virtual grouping of your ingested events"
  - url: https://amplitude.com/docs/admin/account-management/manage-event-volume
    quotes:
      - "Scale is a paid add-on intended for extremely high volume customers. Amplitude does not sample by default."
      - "Amplitude upsamples metrics to provide highly accurate estimates on every chart and analysis"
order: 1
---

Amplitude is free for [[fact:amplitude#free_events]], with no credit card. Plus also starts at $0 and charges by volume above that. Growth and Enterprise are quoted.[^1]

| | Free | Plus | Growth | Enterprise |
|---|---|---|---|---|
| Price[^1] | $0, no card | First 2 million events a month free, then by volume. Card required | Quoted | Quoted |
| Volume[^1] | [[fact:amplitude#free_events]] | Up to 700,000 MTUs or 70 million events a month | Agreed | Agreed |
| Data kept[^2] | 1 year | 2 years | 7 years | 7 years |
| Saved charts[^1] | 10 for the organization | Unlimited | Unlimited | Unlimited |
| Your own cohorts[^1][^2] | None | 20 | Unlimited | Unlimited |
| SSO, project-level permissions[^1] | No | No | Yes | Yes |
| SCIM, custom roles[^1] | No | No | No | Yes |

Read in December 2026. Check [Amplitude's pricing page](https://amplitude.com/pricing) before you buy. The pricing table lists data access on Growth and Enterprise as "Unlimited", while the billing docs say seven years. Get the figure in your contract.

Two limits of the Free plan bite early: ten saved charts for everyone together, and no custom events or cohorts of your own.[^1] ("Custom events" here means events combined inside Amplitude. You can still send any event you like from code.)[^5] Free and Plus can run an experiment, but experiment results are listed for Growth and Enterprise only. Account-level (B2B) reporting is an add-on for those two.[^1]

A startup with under $10 million in funding and fewer than 20 employees can apply for a free year of Growth.[^1]

## Events or MTUs

A plan is metered by events or by **monthly tracked users** (MTUs), the distinct people who sent an event in the calendar month. Someone in several projects counts once.[^3]

An MTU plan also limits events per person, 1,000 on the Free MTU plan. Events above the allowance are converted into extra "synthetic" MTUs.[^3] A chatty app can therefore pay for users it does not have.

| Counts toward event volume | Does not |
|---|---|
| Hidden events | Blocked and deleted events |
| Backfilled events | Identify and group identify calls |
| Events past the event type limit, though you cannot query them | |

That table is from Amplitude's limits page.[^4] On MTU plans, experiment exposure and assignment events are free too, but a backfill is dangerous: every past user who has not been active this month counts as an MTU this month.[^3]

## When you go over

Amplitude warns admins at 80%, 90%, 100% and 110% of the limit. Free accounts get the first three warnings.[^4]

- **Plus** pays for the excess at the plan's own unit rate.[^2]
- **Free** is blocked from charts and dashboards after going over three times. If it keeps going over, the account is deleted six months after the block.[^4]

## Send less

1. Turn off the [automatic events](doc:amplitude/reference/events) you do not use.
2. Remove the code that sends events nobody reads. Amplitude calls this the cleanest fix.[^4]
3. Until that ships, [block them](doc:amplitude/admin/data-retention#data-sent-by-mistake) in Amplitude Data. What arrives while an event is blocked is lost.[^4]

Very large customers can buy **Scale**, which keeps a sample of users and scales the charts back up. Nothing is sampled unless you ask for it.[^6]

Buying needs the Admin role,[^2] at [[fact:amplitude#billing_path]].
