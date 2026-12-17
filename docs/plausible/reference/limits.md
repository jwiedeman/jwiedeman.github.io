---
title: Events and limits
summary: "The event names Plausible's script sends on its own (pageview, engagement, Outbound Link: Click, File Download, Form: Submission, 404), and the limits on properties, URLs, sites, members and API calls."
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/script-extensions
  - https://plausible.io/docs/script-update-guide
  - https://plausible.io/docs/metrics-definitions
  - https://plausible.io/docs/custom-props/introduction
  - https://plausible.io/docs/events-api
  - https://plausible.io/docs/subscription-plans
  - https://plausible.io/docs/form-submissions-tracking
  - https://plausible.io/docs/error-pages-tracking-404
  - https://plausible.io/docs/outbound-link-click-tracking
  - https://plausible.io/docs/file-downloads-tracking
order: 1
---

## Events the script sends itself

| Event name | Sent when | Switched on by |
|---|---|---|
| `pageview` | Page load and each `history.pushState` route change | Default |
| `engagement` | The visitor goes to another page or switches tabs; used for time on page and scroll depth | Default |
| `Outbound Link: Click` | A link to another domain is clicked | Site settings, **Outbound links** |
| `File Download` | A link to a file with a tracked extension is clicked | Site settings, **File downloads** |
| `Form: Submission` | A form is submitted | Site settings, **Form submissions** |
| `404` | Code on your 404 template calls it | **404 error pages** guide |

Plausible's billing page lists pageviews and custom events as billable and does not mention `engagement`; we could not confirm how it is treated. The click and form events count as custom events for billing and need a goal to appear in goal reports.

Tracked download extensions by default: pdf, xlsx, docx, txt, rtf, csv, exe, key, pps, ppt, pptx, 7z, pkg, rar, gz, zip, avi, mov, mp4, mpeg, wmv, midi, mp3, wav, wma, dmg. Change the list with `fileDownloads: { fileExtensions: [...] }` in `plausible.init()`.

## Limits on what you send

| Item | Limit |
|---|---|
| Custom properties per event | 30; extra ones are dropped |
| Property name | 300 characters |
| Property value | 2,000 characters; strings, numbers or booleans |
| URL path (Events API) | 2,000 characters; `data:` URLs rejected |
| Query parameters kept | Only campaign and referral parameters |

## Visits and visitors

| Rule | Value |
|---|---|
| Visit ends after inactivity of | [[fact:plausible#session_timeout]] |
| A visitor is the same visitor | Within one day, same IP, user agent and site |
| Source of a visit | The referrer or UTM tags of its first page view only |

## Account limits

| Plan | Sites | Team members |
|---|---|---|
| Starter | 1 | 1 |
| Growth | 3 | 3 |
| Business | 10 (more as an add-on) | 10 (more as an add-on) |

API and AI-assistant (MCP) calls share one hourly allowance per team: 300 an hour on Starter and Growth, 600 on Business. Stats API access itself starts on Business.
