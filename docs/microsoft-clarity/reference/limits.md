---
title: Limits and retention
summary: Clarity keeps up to 100,000 recordings per project per day, plays them back for 30 days, keeps heatmap and dashboard data for 9 months, and caps heatmaps, tags, labels and API calls.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/glossary-of-terms
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/smart-events
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
order: 1
---

Clarity is free and has no traffic cap for the dashboard. The limits are on what it keeps and for how long.

## Recording and sampling

Clarity keeps up to [[fact:microsoft-clarity#recordings_per_day]]. Above that it samples, so at 200,000 sessions a day it keeps about every other recording. The dashboard still counts every session. Use [`clarity('upgrade', ...)`](doc:microsoft-clarity/setup/track-events#keep-a-sessions-recording) to favor sessions you care about.

Even below the cap, Clarity says not every tracked session has a recording. While a visitor is idle, changing images and video are not captured and show grey in playback.

## Sessions

A session ends after [[fact:microsoft-clarity#session_timeout]] of inactivity. Without cookie consent in the regions where it is required, every page view is a session.

## Retention

| Data | Kept |
|---|---|
| Recordings (playback data) | [[fact:microsoft-clarity#playback_retention]] |
| Recordings you label or favorite | [[fact:microsoft-clarity#long_retention]] |
| Heatmaps and dashboard data | [[fact:microsoft-clarity#long_retention]] |
| Labels | Up to 9 months |

After that, data is deleted from servers and backups and cannot be recovered. Favorite or label recordings you need beyond 30 days. Clarity's FAQ also mentions a random sample of recordings kept for 9 months; you cannot choose which.

## Other limits

| Item | Limit |
|---|---|
| Page views per heatmap | 100,000 |
| Live sessions you can watch | 100 |
| Custom tags per page | 128 |
| Custom smart events | 20 per project |
| Labels | 5 per recording, 1,000 per project |
| Masked URL parameters | 50, each up to 128 characters |
| Pending team invitations | 10 at a time |
| Data Export API | 10 requests per project per day, last 1 to 3 days, 3 dimensions, 1,000 rows |
| Projects, team members | No limit |
