---
title: Limits and retention
summary: Clarity keeps up to 100,000 recordings per project per day, plays them back for 30 days, keeps heatmap and dashboard data for 9 months, and caps heatmaps, tags, labels and API calls.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
    quotes:
      - "Clarity keeps up to 100,000 session recordings per project per day."
      - "if your site gets 200,000 sessions in a day, Clarity keeps every other recording"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
    quotes:
      - "data shown on the Clarity portal or aggregated data per page on the website"
      - "Playback data is retained for 30 days. Labeled or favorited sessions are retained for 9 months. Heatmaps data is retained for 9 months."
      - "Data on Clarity servers, including backups, is deleted after the retention period and cannot be recovered."
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "You never encounter traffic limits or are compelled to upgrade to a paid version."
      - "You can run up to 10 reports per week per project, with a limit of 1 report per topic per week."
      - "Each topic can include 10 to 15 prompts or questions."
      - "Clarity tracks all sessions, but recordings might not be available for all sessions."
      - "Labels can be retained for up to 9 months."
      - "Heat maps are limited to up to 100,000 page views per heat map."
      - "You can view a maximum of 100 live sessions."
      - "a single page can have no more than 128 tags. Any more tags are ignored."
      - "You can only add five labels per recording."
      - "You can create up to 1,000 labels per project."
      - "There are absolutely no limits on the number of sites per account."
      - "If the app comes again into focus within a 30-minute interval from session start, recording resumes"
  - url: https://learn.microsoft.com/en-us/clarity/session-recordings/recordings-overview
    quotes:
      - "Clarity keeps 1% of your recordings or 10 recordings per day, whichever is higher, for up to 9 months."
      - "Clarity continues to capture actions until the user is inactive for 30 minutes, at which point the session ends."
  - url: https://learn.microsoft.com/en-us/clarity/session-recordings/clarity-labels
    quotes:
      - "Labels are retained for up to 90 days."
      - "The total number of characters allowed on each label is 50."
  - url: https://learn.microsoft.com/en-us/clarity/filters/custom-tags
    quotes:
      - "The tag and its value can't be longer than 255 characters."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/smart-events
    quotes:
      - "A maximum of 20 custom smart events can be created."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
    quotes:
      - "Each parameter name can contain up to 128 characters."
      - "You can configure up to 50 URL parameters for masking."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
    quotes:
      - "There's no limit on the number of users you can add to a project. However, only 10 pending invites are allowed at a time."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
    quotes:
      - "Maximum of 10 API requests are allowed per project per day."
      - "Data retrieval is confined to the previous 1 to 3 days."
      - "Maximum of three dimensions can be passed in a single request."
      - "The response is limited to 1,000 rows and can't be paginated."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent
    quotes:
      - "Each pageview creates a new session."
order: 1
---

Microsoft Clarity does not limit traffic.[^3] The limit on recordings is [[fact:microsoft-clarity#recordings_per_day]],[^1] and most are kept for [[fact:microsoft-clarity#playback_retention]].[^2]

## Recording and sampling

Above the daily limit Clarity samples, so at 200,000 sessions a day it keeps every other recording.[^1] Use [`clarity('upgrade', ...)`](doc:microsoft-clarity/setup/track-events#keep-a-sessions-recording) to favor sessions you care about.

Clarity also says that it tracks every session but that some may have no recording.[^3] A session missing from **Recordings** is not proof that the tag failed.

## Sessions

A web session ends after [[fact:microsoft-clarity#session_timeout]] of inactivity.[^4] In mobile apps the window runs from the start of the session: an app reopened within 30 minutes of that continues it.[^3] Without cookie consent in the regions where it is required, [every page view is a session](doc:microsoft-clarity/setup/consent#what-happens-without-consent).[^11]

## Retention

| Data | Kept |
|---|---|
| Recordings[^2] | [[fact:microsoft-clarity#playback_retention]] |
| Recordings you label or favorite[^2] | [[fact:microsoft-clarity#long_retention]] |
| A leftover sample of recordings: 1% or 10 a day, whichever is higher[^4] | Up to [[fact:microsoft-clarity#long_retention]] |
| Heatmaps and the data behind the dashboard[^2] | [[fact:microsoft-clarity#long_retention]] |
| Labels | Microsoft contradicts itself: 90 days on the labels page,[^5] 9 months in the FAQ[^3] |

After that, data is deleted from servers and backups and cannot be recovered.[^2] To keep a recording beyond 30 days, favorite it. Because of the conflict over labels, do not rely on a label alone.

## Other limits

| Item | Limit |
|---|---|
| Page views per heatmap[^3] | 100,000 |
| Live sessions you can watch[^3] | 100 |
| Custom tags per page[^3] | 128; the rest are ignored |
| Length of a custom tag's name or value[^6] | 255 characters |
| Custom smart events[^7] | 20 |
| Labels[^3] | 5 per recording, 1,000 per project |
| Length of a label[^5] | 50 characters |
| Masked URL parameters[^8] | 50, each name up to 128 characters |
| Topic Insights reports (AI Visibility)[^3] | 10 per project per week, 1 per topic per week, 10 to 15 prompts per topic |
| Pending team invitations[^9] | 10 at a time |
| [Data Export API](doc:microsoft-clarity/reference/apis#data-export-api)[^10] | 10 requests per project per day, last 1 to 3 days, 3 dimensions, 1,000 rows |
| Sites per account[^3] and team members[^9] | No limit |
