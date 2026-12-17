---
title: Limits
summary: The published numbers that constrain a Quora Ads setup, including minimum budget, conversion windows, event limits and reporting delays.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/14928208486669-Budget-Setting-Best-Practices
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360034626992-Can-I-change-the-clickthrough-or-viewthrough-conversion-windows
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360029101852-Custom-Events
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360021253692-Why-can-t-I-use-the-Optimize-for-X-conversions-bidding-option-with-my-Custom-Event
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010511748-Why-are-my-conversions-not-being-recorded-in-the-Quora-Ads-Manager
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/14483256559629-Account-level-Keyword-Exclusions
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010302507-How-can-I-create-a-second-advertiser-account
  - https://github.com/segmentio/action-destinations/tree/main/packages/destination-actions/src/destinations/quora
order: 2
---

| Limit | Value |
|---|---|
| Minimum daily budget | [[fact:quora-ads#min_daily_budget]] |
| Lifetime budget change | New total at least amount spent plus US$5, or plus the highest ad set bid if that is more |
| Click-through window | 1 to 90 days |
| View-through window | 1 to 30 days |
| Custom Events per account | [[fact:quora-ads#custom_event_limit]] |
| Conversion-optimized bidding | About [[fact:quora-ads#conversion_bidding_minimum]] |
| Pixel conversions in Ads Manager | Up to 1 hour |
| Conversion API conversions in Ads Manager | Up to 3 hours, sometimes a day |
| Pixels & Events counter | Last 15 minutes |
| Account-level keyword exclusions | 2,000 |
| Ads accounts per profile | 1, more through support |
| Conversion API batch | 1,000 events, per Segment's integration |
| Time zone | Pacific, fixed |

## Not published

We did not find how long Quora keeps pixel data, or how old a conversion may be when sent through the Conversion API.
