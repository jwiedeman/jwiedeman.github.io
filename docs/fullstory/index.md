---
title: Fullstory
summary: Fullstory captures every click, page change and form interaction on a site or app without tagging, for replay and product analytics; it is sold by session volume, with a capped free plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020623514
  - https://help.fullstory.com/hc/en-us/articles/360044349073
  - https://help.fullstory.com/hc/en-us/articles/360020624654
  - https://help.fullstory.com/hc/en-us/articles/360020623854
  - https://help.fullstory.com/hc/en-us/articles/360020623354
  - https://help.fullstory.com/hc/en-us/articles/4559287110039
  - https://help.fullstory.com/hc/en-us/articles/360020829513
  - https://developer.fullstory.com/server/getting-started/
---

Fullstory records sessions on websites and in mobile apps and indexes everything in them, so you can search for "people who clicked this button and then saw this error" without having set up an event for either. On top of replay it offers funnels, conversion analysis, dashboards, heatmaps (Page Insights) and exports to data warehouses.

## How it works

1. An Admin copies the account's snippet from [[fact:fullstory#snippet_path]]. It carries the account's **org ID**, such as `o-XXXXXX-na1`, where the suffix is the data center (`na1` for the US, `eu1` for the EU).
2. The snippet loads `fs.js` from `edge.fullstory.com`, sets the first-party `fs_uid` cookie, and streams page structure, changes, clicks, scrolls, input events, console errors and network timings to Fullstory.
3. [Masking rules](doc:fullstory/setup/masking) run in the browser, so masked and excluded content never leaves the device.
4. Fullstory indexes the session. Replays are rebuilt from the captured page data, not recorded as video.

You can add your own [events](doc:fullstory/setup/track-events), [user IDs and properties](doc:fullstory/setup/user-id), and [server-side events](doc:fullstory/setup/server-side).

## Capture everything, then pay for it

Fullstory's default is to capture 100% of sessions on every page where the snippet runs. Each plan has a session quota per cycle, and when it runs out **capture stops** until the cycle resets; there is no automatic sampling to spread the quota. Fullstory discourages sampling. The ways to capture less are to block domains, countries, IP addresses or user agents, or to start capture only when your code decides to. See [Limits](doc:fullstory/reference/limits).

## Who it suits

- Product and engineering teams who want to search sessions by behavior and errors, and replay them.
- Teams that will use the analytics side (funnels, metrics, warehouse export) as well as replay.
- Mobile apps as well as web, on paid plans.

## When to use something else

- **Low budget, high traffic.** Paid plans are arranged with sales and sized by session volume. The free plan is capped at [[fact:fullstory#free_sessions]] and needs a business email address.
- **On the free plan, data rights matter.** Fullstory's free terms give it rights to use anonymized collected data, including for AI training and sharing with partners. Paid plans keep full ownership with the customer.
- **You want only aggregate heatmaps.** Fullstory's strength is search across individual sessions, which you pay for whether you use it or not.

Start with [installing the snippet](doc:fullstory/setup/install), then decide your [privacy mode](doc:fullstory/setup/masking) before going live.
