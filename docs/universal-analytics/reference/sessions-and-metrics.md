---
title: Sessions and metrics
summary: How Universal Analytics defined a session, a user, a bounce, duration and conversion rate, and how each one differs from the GA4 metric with the same name.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/2731565
    quotes:
      - "By default, a session lasts until there's 30 minutes of inactivity, but you can adjust this limit"
      - "End of day is determined by your view timezone settings."
      - "Every time a user's campaign source changes, Analytics opens a new session."
      - "the campaign updates anytime the user arrives at your site via a search engine, referring website, or campaign-tagged URL"
      - "Because each click has its own gclid value, each click is treated as a separate campaign and creates a new session."
      - "Direct traffic, however, never updates or replaces an existing campaign source"
      - "time on page is calculated as the difference between the initiation of successive pageviews"
  - url: https://analytics.googleblog.com/2011/08/update-to-sessions-in-google-analytics.html
    quotes:
      - "August 11, 2011"
      - "When a visitor closes their browser."
      - "When any traffic source value for the user changes."
      - "by continuing a session when the user closes their browser for only a very short time, sessions will more accurately model a user's engagement"
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "Using UTM tagging on your own website isn't recommended since it will reset the session in Universal Analytics."
      - "Sessions aren't restarted at midnight or when new campaign parameters are encountered."
      - "An active user is any user who has an engaged session or when Analytics collects"
      - "You can compare Total Users from UA to Total Users in Google Analytics by using Explorations"
      - "Bounce rate is the inverse of Engagement rate."
      - "An engaged session is a session that lasts 10 seconds or longer, has 1 or more key events, or has 2 or more page or screen views."
      - "Total number of pages viewed. Repeated views of a single page are counted."
      - "Total number of pages viewed but duplicates are not counted"
      - "aka Views: Total number of app screens and/or web pages your users saw."
      - "UA counts only one conversion per session for each goal."
      - "Google Analytics usually counts multiple key events per session, for the same key event."
      - "Pageview discrepancies of up to 10% and user and session related discrepancies of up 20% can be expected and are not a cause for concern."
  - url: https://support.google.com/analytics/answer/2992042
    quotes:
      - "first-party cookie named _ga that stores a Google Analytics client ID"
      - "In early 2017, Google Analytics began updating the calculation for the Users and Active Users metrics"
      - "high accuracy and low error rate (typically less than 2%)"
  - url: https://support.google.com/analytics/answer/1033068
    quotes:
      - "a bounce is defined as a session containing only one interaction hit"
      - "any implementation of Event measurement that automatically executes on page load will result in a zero bounce rate for the page"
      - "a session containing a single page tagged with non-interaction events is counted as a bounce"
  - url: https://support.google.com/analytics/answer/1009409
    quotes:
      - "such as when a user opens a single page on your site and then exits without triggering any other requests"
      - "These single-page sessions have a session duration of 0 seconds since there are no subsequent hits after the first one"
  - url: https://support.google.com/analytics/answer/1006253
    quotes:
      - "The time of the last engagement hit on the last page - the first hit on the first page"
      - "The time of the first hit on the last page - the first hit on the first page"
  - url: https://support.google.com/analytics/answer/11109416
    quotes:
      - "the amount of time someone spends with your web page in focus or app screen in the foreground"
  - url: https://support.google.com/analytics/answer/2956047
    quotes:
      - "Entrances is incremented on the first pageview or screenview hit of a session. In contrast, Sessions is incremented on the first hit of a session, regardless of hit type."
  - url: https://kirro.io/ga4-conversion-rate
    quotes:
      - "UA's ecommerce rate was Transactions ÷ Sessions."
  - url: https://www.analyticsmania.com/post/conversion-rate-in-google-analytics-4/
    quotes:
      - "The percentage of total sessions that included at least one key event (equivalent to the session-based calculation in Universal Analytics)."
---
## Session

A session was a group of hits from one browser. It ended when any of these happened:[^1]

1. [[fact:universal-analytics#session_timeout]] passed without a hit. This could be changed.
2. Midnight passed, in the view's time zone.
3. The visitor arrived again from a different campaign, search or referring site.

The third rule began on 11 August 2011. Until then, closing the browser had ended a session, and a new campaign had not.[^2]

With auto-tagging on, every Google Ads click had its own ID, so each click started a session. A direct visit did not replace the earlier source, so it did not start one by itself.[^1]

The third rule is why `utm_` tags on links inside your own site were harmful. Each click ended the visit and started a new one from the fake campaign.[^3]

**GA4:** only the timeout ends a session. Midnight and new campaigns do not.[^3] Expect fewer sessions for the same traffic.

## User

One value of the `_ga` cookie,[^4] which usually means one browser on one device. Clearing cookies made a new user. From 2017 the number was an estimate, with an error Google put at typically under 2%.[^4]

**GA4:** "Users" means **active** users, such as people with an engaged session or a first visit. The old figure is closer to GA4's "Total users", which is available in Explorations.[^3]

## Bounce rate

The share of sessions with exactly one interaction hit. Reading one article for ten minutes and leaving was a bounce.[^6] An automatic event on the page meant nobody bounced, unless it was marked [non-interaction](doc:universal-analytics/setup/track-events#non-interaction-events).[^5]

**GA4:** bounce rate is the opposite of engagement rate. A session counts as engaged if it lasts 10 seconds or longer, has two page views, or has a key event.[^3] The two bounce rates cannot be compared.

## Session duration and time on page

Duration ran from the first hit to the last page view, or to the last interaction event on that last page.[^7] Time on page was the gap until the next page view.[^1] With no later hit there was nothing to measure, so every bounce counted as zero seconds.[^6] Averages were therefore too low, most of all on sites where people read one page.

**GA4:** measures the time the page is actually in focus.[^8]

## Page views, unique page views, entrances

- **Page views** counted every view, repeats included.[^3]
- **Unique page views** left out the repeats.[^3]
- **Entrances** counted sessions by their first page view. A session was counted on the page of its first hit of any kind, so a session that began with an event could count on one page and its entrance on another.[^9]

**GA4:** "Views" covers pages and app screens. There is no unique page views metric.[^3]

## Conversion rate

[Goal](doc:universal-analytics/setup/goals) completions, at most one per goal per session,[^3] divided by sessions.[^11] The ecommerce rate worked differently: transactions divided by sessions, so two orders in one visit counted twice. Google's page for that is gone; this is [Kirro's description](https://kirro.io/ga4-conversion-rate).[^10]

**GA4:** key events can count more than once per session.[^3]

## How far apart is normal

Google's own guidance is that page views can differ by up to 10% between the two products, and users and sessions by up to 20%, with nothing wrong.[^3] If you need a continuous chart, mark the change of tool on it rather than joining the two lines.
