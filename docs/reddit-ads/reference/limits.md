---
title: Limits
summary: The numbers that constrain a Reddit Ads setup, from CAPI rates and event age to deduplication timing, pixel sharing and budgets.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
    quotes:
      - "There’s a rate limit of 1,000 requests/second, 10,000 events/second, and 1,000 events/request."
      - "events must be sent within seven days after they occur"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/verify-events
    quotes:
      - "Test events are subject to a rate limit of 10 events per second."
      - "Only one event per request will be displayed."
  - url: https://business.reddithelp.com/articles/Knowledge/event-deduplication
    quotes:
      - "Deduplication occurs every hour."
      - "Events must be sent within two days for proper deduplication."
      - "A log of deduplicated events is available for up to seven days."
      - "no more than five minutes pass between two consecutive events"
      - "Deduplication may take up to 24 hours from the time when Reddit receives the event from both the Pixel and CAPI."
  - url: https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
    quotes:
      - "can have up to 64 characters including spaces"
      - "only the twenty most recent events will be visible in the Events Manager and reporting"
  - url: https://business.reddithelp.com/articles/Knowledge/conversion-access-token
    quotes:
      - "You can generate up to 25 tokens"
  - url: https://business.reddithelp.com/articles/Knowledge/partner-sharing
    quotes:
      - "You can have up to 15 partnerships per business."
      - "An ad account can only be shared with one partner at a time."
      - "A Pixel can be shared with up to five partner businesses."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/business/system-users
    quotes:
      - "Each Business can have up to 10 System Users."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/data-deletion/delete-user-data
    quotes:
      - "A single job accepts between 1 and 200 identifiers"
      - "Requests are completed within 30 days or earlier where required by law."
  - url: https://business.reddithelp.com/articles/Knowledge/How-much-do-Reddit-Ads-cost
    quotes:
      - "your ad group may overspend its budget by up to 20%"
      - "Changes to budgets may take up to 60 minutes to take effect."
      - "Sales and lead generation objectives require at least 200 events in the last 28 days (L28D). App promotion objective requires at least 120 events in the L28D."
  - url: https://business.reddithelp.com/articles/Knowledge/Create-and-manage-your-Reddit-Ads-account
    quotes:
      - "This must contain between 3-20 characters letters and numbers."
      - "This can’t be changed later."
  - url: https://business.reddithelp.com/articles/Knowledge/Events-Manager
    quotes:
      - "The maximum recommended lookback period is one year from today’s date."
  - url: https://business.reddithelp.com/articles/Knowledge/Set-up-a-Reddit-Ads-Campaign
    quotes:
      - "This normally takes up to 48 business hours but may take a little longer"
      - "At least $100/day for Purchase events."
  - url: https://business.reddithelp.com/articles/Knowledge/custom-audiences
    quotes:
      - "This is set to 90 days by default, but it can be any number between one and 90."
      - "Audiences created in the Ads Manager are limited to a million users."
order: 2
---

## Events

| Limit | Value |
|---|---|
| CAPI event age | Within [[fact:reddit-ads#capi_max_age]] of the event[^1] |
| CAPI rate | 1,000 requests and 10,000 events per second[^1] |
| Events per CAPI request | 1,000[^1] |
| Test events | 10 per second; only one event per request is shown[^2] |
| Deduplication | Runs hourly, can take 24 hours; both copies must arrive within [[fact:reddit-ads#dedup_send_within]]; log kept 7 days[^3] |
| Session for session-based deduplication | Ends after 5 minutes without an event[^3] |
| Custom event name | 64 characters[^4] |
| Custom events shown in reports | [[fact:reddit-ads#custom_events_visible]][^4] |
| Events Manager history | One year back is the most Reddit recommends[^11] |
| Data deletion | 200 identifiers per job, completed within 30 days[^8] |

## Accounts

| Limit | Value |
|---|---|
| Conversion access tokens | 25[^5] |
| Partnerships | 15 per business[^6] |
| Partners per ad account | 1 at a time[^6] |
| Partners per pixel | 5[^6] |
| System Users | 10 per business[^7] |
| Username | 3 to 20 characters, cannot be changed[^10] |
| Ad review | Normally up to 48 business hours[^12] |
| Website retargeting lookback | 1 to 90 days, 90 by default[^13] |
| Audience created in Ads Manager | 1 million users[^13] |

## Budgets

| Limit | Value |
|---|---|
| Ad group overspend | Up to 20% over budget[^9] |
| Budget change | Up to 60 minutes to take effect[^9] |
| Target cost bidding (beta) | Needs 200 events in 28 days for sales and leads, 120 for app promotion[^9] |

The attribution windows are on [attribution](doc:reddit-ads/use/attribution#windows).

## Not published

We did not find a minimum budget (the $100 a day in the setup guide is a recommendation for `Purchase` campaigns[^12]), or how long Reddit keeps pixel and CAPI data, in the Reddit pages cited in this book.
