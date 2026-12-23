---
title: Limits and retention
summary: Capture pauses when the plan's session quota runs out unless paid overages are on; sessions end after 30 minutes idle or 24 hours; replay and analytics data have separate retention periods.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020624654
    quotes:
      - "data capture within Fullstory will be paused until your next cycle"
      - "you'll still be able to login and access previously captured sessions"
      - "navigating to the Settings > Account Management > Subscription page in your account"
      - "Session replay retention includes all of the session data necessary for replaying user sessions."
      - "The Console and Network tabs are only available for sessions within your plan's Session replay retention."
  - url: https://help.fullstory.com/hc/en-us/articles/7466863344023
    quotes:
      - "Threshold notifications are only sent if your account is projected to exceed 95% of its total allotted sessions."
      - "Session Overages is disabled by default."
      - "increments of 100,000 sessions per block"
      - "120,000 sessions over contractual quota: Charged for 2 blocks"
      - "the overage rate differs from your contractual per-session rate"
      - "10 blocks of 100,000 sessions"
      - "Session Overages is not currently available for Umbrella Accounts."
      - "overage charges cannot be paid via an invoice"
  - url: https://help.fullstory.com/hc/en-us/articles/360020623854
    quotes:
      - "Block data by domain, geography, IP address, or user agent."
      - "modify your firing rules in GTM"
      - "Fullstory Support will not be able to assist with any issues you may encounter with said logic"
      - "We may need you to remove your sampling logic temporarily"
  - url: https://help.fullstory.com/hc/en-us/articles/360020622614
    quotes:
      - "Common bot traffic is blocked by default for newly created accounts."
      - "Admins can add or remove common bot traffic blocking in Settings > Data Capture."
  - url: https://help.fullstory.com/hc/en-us/articles/360020624614
    quotes:
      - "it ends after 30 minutes of inactivity (or 24 hours of active session capture)"
      - "the session will split in the middle of a single page"
      - "30 minutes of inactivity, across all open pages, will close the session"
      - "When the app is backgrounded (not in focus) for more than 30 minutes"
      - "When the app is terminated"
  - url: https://help.fullstory.com/hc/en-us/articles/4559287110039
    quotes:
      - "Your plan lets you specify how long to retain data for product analytics and session replay separately."
      - "one year of product analytics retention and one year of session replay retention"
      - "reach out to your Fullstory account executive, or click Adjust plan"
  - url: https://help.fullstory.com/hc/en-us/articles/360036645174
    quotes:
      - "Once the Session replay retention period has passed, these sessions are permanently deleted and non-recoverable."
  - url: https://help.fullstory.com/hc/en-us/articles/45281639389847
    quotes:
      - "Saved sessions stay available for playback after they would normally expire"
      - "Free 10 Business 50 Advanced 200 Enterprise 500"
      - "Only the session replay is kept."
      - "In the actions bar below the timeline, click Save Session."
  - url: https://help.fullstory.com/hc/en-us/articles/360020623234
    quotes:
      - "Up to 500 unique user properties"
      - "Up to 1,000 unique event names"
      - "Up to 5,000 unique event properties"
      - "The maximum payload size for a single Client API call is 512KB."
      - "Properties have a maximum value size of 8192 bytes."
      - "User properties have a burst limit of 10/second and a sustained limit of 30/minute."
      - "Events have a burst limit of 40/second and a sustained limit of 60/minute."
      - "Page properties have a burst limit of 10/second and a sustained limit of 30/minute."
      - "Event names must be strings no longer than 250 characters."
      - "new property names will be rejected and will not be captured by Fullstory"
      - "Events can still appear in the Event List in Session Replay even when the limit is reached. However, they cannot be indexed or searched for."
      - "The maximum property name length is 512 characters."
      - "Properties with the same property name but different event names are considered different properties"
      - "subsequent Client API calls within that time interval will not be captured in Fullstory"
  - url: https://developer.fullstory.com/browser/set-page-properties/
    quotes:
      - "Capture up to 50 unique properties (exclusive of pageName) on a single page."
      - "Capture up to 500 unique properties across all pages."
      - "limited to 7,500 unique pageName values across your site"
  - url: https://developer.fullstory.com/browser/identification/identify-users/
    quotes:
      - "Sustained calls are limited to 30 calls per page per minute with a burst limit of 10 calls per second."
order: 1
---

## Session quota

Your plan sets how many sessions you can capture per cycle. When they are used up, **capture pauses for everyone** until the next cycle; sessions already recorded can still be watched. [[fact:fullstory#subscription_path]] shows the quota, the usage and the reset time.[^1] The warning email goes out only if Fullstory projects that you will pass 95%, whatever threshold you set.[^2]

**Session Overages** keeps capture running past the quota. It is off by default. You pay by card for blocks of 100,000 sessions, at a rate that is not your contract rate, and you set how many blocks to allow, up to ten per cycle. A part-used block is charged in full. Umbrella accounts cannot use it.[^2]

To make a quota last, capture less on purpose:

- Block domains, regions, IP addresses or user agents in data capture settings.[^3] Start with bots: new accounts block the common ones, but older accounts may have to add them.[^4]
- Limit where or when capture starts, with [delayed capture](doc:fullstory/setup/consent#wait-for-consent) or your tag manager's triggers.[^3]

Fullstory will not support your own sampling code and may ask you to remove it while it investigates a problem.[^3]

## Sessions

| Rule | Value |
|---|---|
| Ends after inactivity, across all open pages | [[fact:fullstory#session_timeout]] |
| Longest continuous capture | 24 hours |
| Apps | Ends after 30 minutes idle, after 30 minutes in the background, or when the app is closed |

A visitor who comes back after the timeout starts a new session, even in the middle of a page.[^5]

## Retention

Replay data and analytics data are kept for separate periods, set by your plan. The free plan keeps both for one year. To change a period, ask your account executive or use **Adjust plan**.[^6]

| Period | Covers |
|---|---|
| **Session replay** | Playing sessions, session lists, user pages, Page Insights, and the Console and Network tabs |
| **Product analytics** | Metrics, dashboards, funnels, conversions, journeys and exports |

If replay retention is the shorter one, your charts reach further back than the sessions behind them.[^1] Sessions past the replay period are deleted and cannot be recovered.[^7]

To keep a particular replay longer, click **Save Session** under its timeline. An organization can hold 10 saved sessions on Free, 50 on Business, 200 on Advanced and 500 on Enterprise. Only the replay is kept, not its analytics data.[^8]

## Browser API limits

| Item | Limit |
|---|---|
| Events | 60 a minute, bursts of 40 a second |
| User properties and identity | 30 a minute, bursts of 10 a second[^11] |
| Page properties | 30 a minute, bursts of 10 a second |
| One call | 512 KB |
| One property value | 8,192 bytes |
| Event name | [[fact:fullstory#event_name_length]] |
| Property name | 512 characters, including the names of any parent properties |
| Different event names | 1,000 per organization |
| Different event properties | 5,000 per organization |
| Different user properties | 500 per organization |

Calls over the rate limit are dropped. New names over an organization limit are rejected: such an event can still show in a replay, but you cannot search for it.[^9] The same property under two event names counts twice,[^9] so many narrow events use up the allowance fastest.

Page properties have their own caps: 50 on a page, 500 across the site, and 7,500 page names.[^10]
