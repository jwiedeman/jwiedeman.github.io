---
title: Metrics
summary: A metric in Google Analytics is a number, such as users or sessions. How GA4 defines each main metric, which ones measure engagement, and how they differ from Universal Analytics.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/12253918
    quotes:
      - "An active user is any user who has an engaged session or when Analytics collects: the first_visit event or engagement_time_msec parameter from a website"
      - "The number of unique users who triggered any event in the specified date range."
      - "The number of new unique users who logged the first_open or first_visit event"
      - "The number of unique users who initiated at least one previous session"
      - "not all new users are active, so new users may exceed active users"
  - url: https://support.google.com/analytics/answer/9191807
    quotes:
      - "views a page or screen and no session is currently active"
      - "In the Settings section, select Show all to see all available options. Select Adjust session timeout."
      - "Adjust timer for engaged sessions: select the number of seconds it takes for a session to be considered an engaged session."
      - "Session and User metrics are calculated through an estimation."
  - url: https://support.google.com/analytics/answer/12798876
    quotes:
      - "a session ends (times out) after 30 minutes of user inactivity"
      - "The maximum value for \"Adjust session timeout\" is 7 hours and 55 minutes."
  - url: https://support.google.com/analytics/answer/12195621
    quotes:
      - "Lasts longer than 10 seconds Has a key event Has 2 or more screen or page views"
      - "The engagement rate is the percentage of engaged sessions on your website or mobile app."
      - "The bounce rate is the percentage of sessions that were not engaged."
  - url: https://support.google.com/analytics/answer/11109416
    quotes:
      - "the amount of time someone spends with your web page in focus or app screen in the foreground"
      - "The user navigates away from the app screen or web page"
      - "The amount of time is sent in an engagement_time_msec parameter and added to the next collected event."
  - url: https://support.google.com/analytics/answer/9143382
    quotes:
      - "The Active users metric appears as \"Users\" in Reports."
      - "Average engagement time = total user engagement durations / number of active users"
      - "The number of times users triggered an event."
      - "The number of times users triggered a key event."
      - "Session key event rate = number of sessions in which a key event happened / total number of sessions"
      - "This metric is calculated as the number of users who performed a key event action divided by the total number of users."
      - "Purchase revenue = purchases + in-app purchases + subscriptions - refund"
      - "Total revenue = purchases + in-app purchases + subscriptions + total ad revenue - refunds"
      - "The total revenue from items only, excluding tax and shipping, subtracted by refunds."
      - "Item revenue = price x quantity - refunds"
      - "A dimension or metric may be grayed out when it's incompatible with other applied dimensions or metrics"
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "Sessions aren't restarted at midnight or when new campaign parameters are encountered."
      - "In Universal Analytics, Bounce rate is the percentage of all sessions on your site in which users viewed only one page and triggered only one request to the Analytics server."
  - url: https://support.google.com/analytics/answer/10597962
    quotes:
      - "you may notice decimals or \"fractional credit\" for the first time in these columns"
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "a person views your website on three different web browsers, then Google Analytics attributes that activity to three different users"
      - "Ensure that your calculations use the correct user, session, item, or event level scope."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/basics
    quotes:
      - 'Metrics are the quantitative measurements of your'
      - 'Dimensions are qualitative attributes you can use'
  - url: https://support.google.com/analytics/answer/10075209
    quotes:
      - 'custom metrics (for numerical data)'
      - 'enable you to combine one or more existing metrics and/or custom metrics'
      - 'Calculated metrics 5 50'
      - 'Custom metrics 50 125'
order: 3
---

A **metric** in Google Analytics is a measurement: a number such as active users, sessions or revenue. A **dimension** is an attribute that describes the data, such as country or page.[^10] In a report, dimensions are the rows and metrics are the columns.

| Question | Metric to use |
|---|---|
| How many people came? | Active users |
| How many visits were there? | Sessions |
| Did they pay attention? | Engagement rate, average engagement time |
| Did they do what we wanted? | Key events, session key event rate |
| What did it earn? | Purchase revenue |

## Users

Google's four user counts:[^1]

| Metric | Counts |
|---|---|
| **Active users** | People with an engaged session, a first visit, or any engagement time. This is what "Users" means in reports[^6] |
| **Total users** | Anyone who sent any event |
| **New users** | People with a `first_visit` or `first_open` event |
| **Returning users** | People who had at least one earlier session |

A "user" is a browser or app unless you send a [User-ID](doc:google-analytics/setup/user-id): one person in three browsers is three users.[^9] New plus returning need not equal active, because not all new users are active[^1] and one person can be new and returning in the same period. User and session counts in reports are estimates.[^2]

## Sessions

A session starts when someone opens a page and has none active.[^2] It ends after [[fact:google-analytics#session_timeout]] without activity.[^3]

- It does **not** restart at midnight, or when the person comes back through a new campaign.[^7]
- You can change the timeout under **Configure tag settings → Show all → Adjust session timeout**,[^2] up to 7 hours 55 minutes.[^3] Do it for long videos or forms, and note the date, because session counts will change.

## Engagement

The main engagement metrics in Google Analytics are four: engaged sessions, engagement rate, bounce rate and average engagement time. The first three definitions come from one help page:[^4]

| Metric | Definition |
|---|---|
| **Engaged session** | Lasted over 10 seconds, or had a key event, or had 2 or more page views |
| **Engagement rate** | Engaged sessions divided by all sessions |
| **Bounce rate** | The rest: 100% minus engagement rate |
| **Average engagement time** | Time the page was in focus, divided by active users[^6] |

The 10 seconds can be changed in the same settings screen.[^2] Bounce rate is not the old one: in Universal Analytics, one page with no further action was a bounce however long it was read.[^7] Do not compare the two.

Engagement time counts only while the page is in focus, and is sent with the next event, or when the visitor switches away or leaves.[^5]

## Results

As defined in Google's list of dimensions and metrics:[^6]

| Metric | Definition |
|---|---|
| **Event count** | All events, including automatic ones. Filter by event name to count one action |
| **Key events** | Times a [key event](doc:google-analytics/setup/key-events) happened. Can show decimals under data-driven attribution[^8] |
| **Session key event rate** | Share of sessions with a key event |
| **User key event rate** | Share of users with a key event |
| **Purchase revenue** | Purchases, including in-app purchases and subscriptions, less refunds |
| **Total revenue** | The same plus advertising revenue |

**Item revenue** is price times quantity from the `items` list, less refunds and without tax and shipping.[^6] Purchase revenue comes from the events themselves, so if you put tax or shipping in `value`, the two will not agree.

### Calculate both key event rates

Assume `purchase` is the only key event, [counted once per event](doc:google-analytics/setup/key-events). Three shoppers have five sessions between them.[^6]

| Shopper | Sessions | Sessions with a purchase | Purchases |
|---|---:|---:|---:|
| A | 2 | 1 | 2 |
| B | 1 | 1 | 1 |
| C | 2 | 0 | 0 |

The **session key event rate** is 2 out of 5, or 40%. The **user key event rate** is 2 out of 3, about 66.7%. Shopper A bought twice in one session, so there are three purchases but only two sessions with a purchase.[^6]

Dividing three purchases by five sessions gives 0.6 purchases per session. Label that number as an average. Reporting it as a 60% session key event rate would overstate how many sessions produced a sale.

## Metrics of your own

If the number you need is not here, there are two ways to add it. A **custom metric** collects a new number that your site sends, such as minutes watched. A **calculated metric** is a formula over metrics you already have, such as revenue divided by active users.[^11] A standard property can hold [[fact:google-analytics#calculated_metrics]] calculated metrics and [[fact:google-analytics#custom_metrics]] custom ones.[^11] [Custom dimensions and metrics](doc:google-analytics/setup/custom-dimensions) shows how to register them.

## Scope

Dimensions and metrics describe a user, a session, an event or an item.[^9] Be careful when you combine scopes, such as item name with sessions: the row may not mean what it seems to. GA4 grays out combinations it knows are incompatible.[^6]
