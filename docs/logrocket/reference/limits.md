---
title: Limits and retention
summary: LogRocket's monthly session quota is shared by web, mobile and every project; recording stops when it runs out unless overage is on, and you can cap projects, block traffic or keep only sessions that match rules.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/why-have-my-sessions-stopped-recording
  - https://docs.logrocket.com/docs/recording-settings
  - https://docs.logrocket.com/docs/impose-session-limit
  - https://docs.logrocket.com/docs/overage-sessions
  - https://docs.logrocket.com/docs/conditional-recording
  - https://docs.logrocket.com/docs/your-plans-page
  - https://docs.logrocket.com/docs/extended-session-retention
  - https://docs.logrocket.com/docs/what-defines-a-session
  - https://docs.logrocket.com/reference/track
  - https://docs.logrocket.com/reference/identify
---

## Session quota

Each plan includes a number of sessions per month (or per year on annual quotas), shared by the web and mobile SDKs and by all projects in the organization. [[fact:logrocket#plans_path]] shows the quota, usage per project and the reset date. When it is used up, a red warning appears and **new sessions are not recorded** until the reset. LogRocket does not sample automatically.

| Control | Where | Effect |
|---|---|---|
| Pause Recording | [[fact:logrocket#recording_settings_path]] | Stops new sessions for the project |
| Quota Session Limit | Same page | Caps one project's share of the quota |
| Daily Session Limit | Same page | Caps sessions per day; resets at midnight UTC |
| Location, IP, app version, user-agent blocks | Same page | Blocked sessions are not recorded and do not count. Google's crawlers are never recorded; other known bots only if you turn on **Block well-known bots** |
| Overage sessions | [[fact:logrocket#plans_path]] | Keeps recording past the quota at a per-session overage rate, up to a limit you set. Needs a card on file; billed separately |

Recording Settings is Admin-only. Deleted sessions still count against the quota.

## Conditional Recording

An add-on for Pro and Enterprise. Instead of keeping every session, you keep those that match a condition, optionally at a sampling rate: a click on a given element, a visited URL ("20% of users who reach checkout"), session length, active time, a network error or slow request, visible text, a log message, a custom event or a platform. Each kept session includes up to about 10 MB of activity from before the condition was met. Separate conditions are alternatives; filters within one condition must all match.

## Sessions

| Rule | Value |
|---|---|
| Web session ends after inactivity (no mouse movement, clicks or scrolls), across all tabs | [[fact:logrocket#session_timeout]] |
| Web session ends after leaving the app (tab closed, other domain) | 2 minutes |
| Mobile session ends after leaving the app | 5 minutes |
| Longest mobile session | 24 hours |

New tabs of the same app join the current session.

## Retention

Session retention (replays) and analytics retention (session data for charts and search) are set per plan and shown on [[fact:logrocket#plans_path]]. LogRocket's docs and pricing page do not publish the default periods. On Pro and Enterprise, **Extended Session Retention** keeps any session a teammate watched for more than one second for 12 months from recording, up to 5% of the monthly quota; it can be switched off in **Settings → Project Settings**.

## SDK limits

| Call | Limit |
|---|---|
| `identify` | 10 calls per page; trait search uses the first 512 characters |
| `track` | Property names under 100 characters; 2,000 properties per session |
| `<style>` elements | Over 10,000 bytes are not captured |
