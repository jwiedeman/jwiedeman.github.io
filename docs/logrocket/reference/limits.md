---
title: Limits and retention
summary: LogRocket's session quota is shared by web, mobile and every project; recording stops when it runs out unless overage is on, and you can cap projects, block traffic or keep only sessions that match rules.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/overage-sessions
    quotes:
      - 'Without overage sessions, LogRocket stops recording new sessions once you reach that quota and starts again when the quota resets.'
      - 'Web and mobile sessions share one quota'
      - 'You''re billed for each extra session, up to a limit you set.'
      - 'On an annual quota, overage applies only after you pass your quota for the year.'
      - 'Overage sessions are priced above your plan''s per-session rate'
      - 'A credit card on file is required.'
      - 'Overage session recording is paused if an overage invoice is unpaid for 3 days.'
      - 'Overage is billed on its own invoice, separate from your plan subscription.'
      - 'Go to Settings > Plans.'
  - url: https://docs.logrocket.com/docs/your-plans-page
    quotes:
      - 'how many of those sessions you''re currently using, by project'
      - 'Quota Reset Date: when your session quota will reset'
      - 'Session Retention: how long your session replays will be kept'
      - 'Analytics Retention: how long your session data will be kept'
  - url: https://docs.logrocket.com/docs/recording-settings
    quotes:
      - 'Session quota is shared by all projects in your organization'
      - 'Pause Recording: Turn this on to stop recording new sessions for the project.'
      - 'Quota Session Limit: Limit the number of sessions recorded for the project during the current quota period.'
      - 'The daily count resets at midnight UTC, and recording typically resumes within about 30 minutes afterward.'
      - 'Sessions blocked by these settings aren''t recorded and don''t count toward your session quota.'
      - 'NOTE: Google crawlers (e.g., Googlebot, AdsBot-Google) are never recorded, regardless of these settings.'
      - 'This is off by default.'
      - 'turning it on will stop recording that traffic, too'
      - 'Only users with the Admin role can access this page.'
      - 'Block App Versions'
      - 'An allowlist with Europe under Continent and United States under Country won''t record anything'
  - url: https://docs.logrocket.com/docs/impose-session-limit
    quotes:
      - 'Available to Pro and Enterprise Customers'
  - url: https://docs.logrocket.com/docs/deleting-sessions
    quotes:
      - 'Deleted sessions continue to count towards your session usage.'
  - url: https://docs.logrocket.com/docs/conditional-recording
    quotes:
      - 'Available as a separate add on for Pro and Enterprise customers'
      - 'and set the sampling rate'
      - 'record 20% of users who visit our checkout page'
      - 'All recordings record up to 10MB of activity prior to the recording condition being met.'
      - 'a session needs to meet only one condition in order to be recorded'
      - 'this means a session must contain all events in order to be recorded'
      - 'Capture sessions that are greater than a specified duration.'
      - 'Specific request and response bodies'
      - 'Capture sessions with certain log messages.'
      - 'Capture sessions where a user clicks on your'
      - 'Capture sessions based on a specific custom event'
      - 'Capture sessions where a specific element is visible'
      - 'we have seen this translate to several minutes or more of lookback'
  - url: https://docs.logrocket.com/docs/what-defines-a-session
    quotes:
      - 'a period of inactivity lasting longer than 30 minutes'
      - '"Activity" is defined as any user mouse movement, clicks, or scrolls.'
      - 'after the user has navigated away from your app for more than 2 minutes'
      - 'The user leaves your app for more than 5 minutes'
      - 'The session reaches 24 hours in length'
      - 'a user opening a link in your app in a new tab will count as the same session'
  - url: https://logrocket.com/pricing
    quotes:
      - 'Final price depends on seats, retention length, and add-ons like Streaming Export.'
  - url: https://docs.logrocket.com/docs/extended-session-retention
    quotes:
      - 'up to 12 months from the session''s recording date. This is capped at 5% of your session quota each month.'
      - 'A session watched by a member of your organization for over 1 second.'
      - 'Extended Session Retention is available on Pro and Enterprise plans.'
      - 'Navigate to Settings > Project Settings'
      - 'You can check your retention period under Plans in the Settings menu.'
  - url: https://docs.logrocket.com/reference/identify
    quotes:
      - 'LogRocket.identify() can be called up to 10 times per page.'
      - 'Any terms greater than this length will be discarded.'
      - 'we limit the search to 512 characters'
  - url: https://docs.logrocket.com/reference/track
    quotes:
      - 'Property names must be under 100 characters.'
      - 'A maximum of 2000 properties may be uploaded per session.'
  - url: https://docs.logrocket.com/docs/troubleshooting-sessions
    quotes:
      - 'There are no <style> elements with more than 10,000 bytes of content.'
---

## Session quota

Web and mobile sessions share one quota per period.[^1] So do all the projects in an organization.[^3] [[fact:logrocket#plans_path]] shows the quota, how much each project has used and the reset date.[^2] When the quota is used up, new sessions are not recorded until it resets,[^1] so one noisy project can blind the others.

These controls are in [[fact:logrocket#recording_settings_path]], which only Admins can open. They apply to one project at a time:[^3]

| Control | Effect |
|---|---|
| Pause Recording | Stops new sessions |
| Quota Session Limit | Caps the project's share of the quota. For Pro and Enterprise customers[^4] |
| Daily Session Limit | Caps sessions per day. Resets at midnight UTC, with recording back within about 30 minutes |
| Location, IP, app version and user agent rules | Blocked sessions are not recorded and do not use quota |

A location allowlist must match in every field you fill in, so Europe plus United States records nothing. Google's crawlers are never recorded. Other known bots are, until you turn on **Block well-known bots**, which also blocks your own Playwright, Cypress and uptime checks.[^3]

Deleting sessions does not give quota back.[^5]

### Overage

Overage keeps recording past the quota, up to a limit you set in [[fact:logrocket#plans_path]]. It needs a card on file, costs more per session than your plan does, and is billed on its own invoice. If that invoice is unpaid for 3 days, overage recording pauses. On an annual quota, overage starts only after the whole year's sessions are used.[^1]

## Conditional Recording

This is an add-on for Pro and Enterprise. Instead of every session, you keep those that match a condition, at a sampling rate you choose, such as 20% of users who visit checkout. Conditions can use a click, a visited URL, session length, a network error or slow request, a visible element, a log message or a custom event.[^6]

A kept session includes up to 10 MB of activity from before the condition was met, which LogRocket says is usually several minutes or more. A session needs to meet only one of your conditions, but within one condition it must match every filter.[^6]

## Sessions

A session ends after:[^7]

| Rule | Value |
|---|---|
| Web: no mouse movement, clicks or scrolls in any tab | [[fact:logrocket#session_timeout]] |
| Web: left the app (tab closed or other domain) | 2 minutes |
| Mobile: left the app | 5 minutes |
| Mobile: longest session | 24 hours |

By that definition a visitor who watches a long video without touching the page can be split into two sessions. Opening another tab of the same app continues the current session.[^7]

## Retention

There are two periods: session retention for replays and analytics retention for the data behind charts. Both are shown on [[fact:logrocket#plans_path]].[^2] The pricing page gives no standard length, only that retention affects the price.[^8]

On Pro and Enterprise, **Extended Session Retention** keeps any session a teammate watched for more than one second for up to 12 months from the recording date, capped at 5% of your session quota each month. You can switch it off in **Settings → Project Settings**.[^9]

## SDK limits

| Item | Limit |
|---|---|
| `identify` calls | 10 per page[^10] |
| Search text in the User Trait filter | 512 characters[^10] |
| `track` property names | Under 100 characters[^11] |
| `track` properties | 2,000 per session[^11] |
| `<style>` elements | Up to 10,000 bytes each, or styles may be missing from replays[^12] |
