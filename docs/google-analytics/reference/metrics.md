---
title: Metrics
summary: What GA4 means by users, sessions, engagement and bounce rate. Several differ from what the same words meant in other tools.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/12253918
  - https://support.google.com/analytics/answer/9191807
  - https://support.google.com/analytics/answer/12798876
  - https://support.google.com/analytics/answer/12195621
  - https://support.google.com/analytics/answer/11109416
  - https://support.google.com/analytics/answer/9143382
  - https://support.google.com/analytics/answer/11986666
order: 3
---

## Users

| Metric | Counts |
|---|---|
| **Active users** | People with an engaged session, a first visit, or any engagement time. This is what "Users" means in reports |
| **Total users** | Anyone who sent any event |
| **New users** | People with a `first_visit` or `first_open` event |
| **Returning users** | People who had at least one earlier session |

A "user" is a browser or app unless you send a [User-ID](doc:google-analytics/setup/user-id). Clearing cookies makes a new one. New plus returning does not equal active.

## Sessions

A session starts when someone opens a page and has none active. It ends after [[fact:google-analytics#session_timeout]] without activity.

- It does **not** restart at midnight.
- It does **not** restart when the person comes back through a new campaign.
- You can change the timeout, up to 7 hours 55 minutes, under **Configure tag settings → Show all → Adjust session timeout**. Do it for long videos or forms, and note the date, because session counts will change.

## Engagement

| Metric | Definition |
|---|---|
| **Engaged session** | Lasted over 10 seconds, or had a key event, or had 2 page views |
| **Engagement rate** | Engaged sessions divided by all sessions |
| **Bounce rate** | The rest: 100% minus engagement rate |
| **Average engagement time** | Time the page was in focus, divided by active users |

The 10 seconds can be raised in the same settings screen. Bounce rate is not the old one: in Universal Analytics, one page with no further action was a bounce however long it was read. Do not compare the two.

Engagement time counts only while the tab is in front. It is sent when the visitor leaves, so some is lost when a browser closes suddenly.

## Results

| Metric | Definition |
|---|---|
| **Event count** | All events, including automatic ones. Meaningless without a filter |
| **Key events** | Times a [key event](doc:google-analytics/setup/key-events) happened. May be fractional |
| **Session key event rate** | Share of sessions with a key event |
| **User key event rate** | Share of users with a key event |
| **Purchase revenue** | Value of purchases, less refunds |
| **Total revenue** | Purchases, subscriptions and advertising, less refunds |

Item metrics such as **Item revenue** are calculated from the `items` list, and event metrics from `value`. If tax or shipping is in one and not the other, they will not agree.

## Scope

Every dimension and metric belongs to a user, a session, an event or an item. Combining scopes, such as item name with sessions, gives blank or misleading rows. If a combination is greyed out, that is why.
