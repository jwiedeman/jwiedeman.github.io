---
title: Limits and sampling
summary: Check the daily session allowance, short-session filter and event limits before using Hotjar recordings to estimate traffic.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.hotjar.com/hc/en-us/articles/36820043374865-How-Does-Sampling-Work
    quotes:
      - "daily session capture limit, that applies to both Heatmaps and Recordings"
      - "captures data at an even rate and ensures even distribution over time"
      - "only from sessions that qualify based on your settings"
      - "Traffic coverage = Plan Daily Limit / Potential Traffic"
      - "traffic coverage widget on the top right corner"
      - "it ignores any targeting rules you might apply in site settings"
  - url: https://help.hotjar.com/hc/en-us/articles/36819990504593-Does-Hotjar-Track-All-Your-Users
    quotes:
      - "parts of the day may be missed from tracking during the first 7 days"
      - "Hotjar ignores sessions shorter than 30 seconds by default"
      - "adjust your Site Settings to include these shorter sessions"
      - "Hotjar will only capture pages within a session that are being sent over HTTPS"
      - "the recording associated with that session will be discarded"
      - "The session did not have any user activity"
      - "Input Change”, “Key Press”, “Mouse Click”, “Select Change” or “Viewport Scroll"
      - "Ask plan response allowances are reset on the first of each month"
  - url: https://help.hotjar.com/hc/en-us/articles/36819991204881-What-Is-a-Session
    quotes:
      - "Does not interact with your site for 30 minutes."
      - "The maximum length for a session is four hours."
      - "you won't get any new recordings or heatmap data until the next reset date"
      - "Leaves your site and does not return within 30 minutes."
      - "the session will begin after a matching event occurs or when a targeted page is visited"
  - url: https://help.hotjar.com/hc/en-us/articles/36819965075473-Events-API-Reference
    quotes:
      - "The event name must not exceed 250 characters"
      - "10,000 unique event limit per Hotjar site"
      - "some existing events may become unsearchable"
      - "Only the first 50 unique events in a single session will be searchable by filters."
      - "all 51 events will still be visible in the recording playback"
  - url: https://help.hotjar.com/hc/en-us/articles/36820006120721-Identify-API-Reference
    quotes:
      - "up to 100 user attributes on any site"
      - "User Attribute names have a maximum length of 50 characters"
      - "200 characters maximum"
      - "only use `email` to pass email addresses"
      - "using an ISO8601 date string"
  - url: https://help.hotjar.com/hc/en-us/articles/36819991007505-How-Long-Does-Hotjar-Keep-My-Data
    quotes:
      - "Recent Team Activity feed and analytics tools, such as Recordings and Heatmaps, retain data for 365 days"
      - "Hotjar does not automatically delete data for Surveys"
      - "Hotjar does not automatically delete Highlights"
      - "deletes that recording, then the Highlight will also be deleted"
      - "video and audio recordings, are deleted automatically after 2 years"
      - "Identified users (who have a user ID) will be deleted after 365 days assuming they have not visited"
      - "De-identified users (who do not have a user ID) will be deleted after 3 months"
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - "Included in session/CC sample?"
      - "Session was rate limited. Will stop sending websocket data."
      - "Session became too large. Will stop sending websocket data."
order: 1
---

## Sampling

Each site has a daily session limit shared by recordings and heatmaps. If traffic is higher, Hotjar records an even share of sessions through the day. With targeting rules, it samples only the sessions that qualify.[^1] If the allowance does run out, no new recordings or heatmap data arrive until the next reset.[^3]

Open the traffic coverage widget at the top right. It divides the plan's daily limit by potential traffic across the entire site, ignoring your targeting rules.[^1] A limit of 500 sessions against 2,000 potential visits gives 25% coverage. That percentage cannot tell you how many checkout visits were recorded.

If traffic exceeds the plan limit, Hotjar may miss parts of the day during the first seven days. Survey response allowances reset separately on the first of each month.[^2]

In the browser console, with [debug mode](doc:hotjar/setup/install#4-check-it) on, distinguish the sampling message `Included in session/CC sample?` from `Session was rate limited` and `Session became too large`. The latter two messages indicate that the script stopped sending data over the WebSocket.[^7]

## Sessions

A session ends after [[fact:hotjar#session_timeout]] of inactivity or an absence that long. It can last at most [[fact:hotjar#session_max]]. With URL or event targeting, capture may start only after the visitor meets the rule.[^3]

Hotjar captures HTTPS pages and excludes sessions shorter than 30 seconds by default. You can enable shorter sessions in **Site Settings**. It also discards recordings with no activity, meaning no scroll, key press, click, input change or selection change.[^2]

## Events and attributes

An event can appear in playback yet fail to match a filter. Only the first 50 distinct events per session are searchable, so a 51st distinct event can be visible only in playback. Names can contain up to 250 characters. Above 10,000 unique events per site, some names can disappear from filters.[^4]

Keep identifiers out of event names. For example, use one event named `order_complete` instead of a new name for every order.

The Identify API has separate limits.[^5]

| Field | Limit or format |
|---|---|
| Attributes per site | 100 |
| Attribute name | 50 characters |
| Text value | 200 characters |
| Email address | Only the `email` attribute |
| Date | ISO 8601 string |

## Data retention

Hotjar sets different retention periods by data type.[^6]

| Data | Retention |
|---|---|
| Recordings, heatmaps and Recent Team Activity | [[fact:hotjar#retention]] from capture |
| Surveys | Until manually deleted |
| Highlights | No automatic expiry. Deleting the associated recording through User Lookup also removes the highlight. |
| Engage interview video and audio | Two years |
| User attributes, users with an ID | 365 days without a visit |
| User attributes, users without an ID | Three months |

For early removal, [check what deleting each item removes](doc:hotjar/admin/delete-data).
