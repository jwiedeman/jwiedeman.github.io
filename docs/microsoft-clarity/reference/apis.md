---
title: APIs
summary: The browser API's commands and the Data Export API, which returns up to three days of dashboard metrics as JSON with 10 calls a day; Clarity has no server-side collection API for the web.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/team-management
  - https://www.npmjs.com/package/@microsoft/clarity
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode
order: 2
---

## Browser commands

All are called as `window.clarity(command, ...)` after the tag, or queued before it loads. No key is needed beyond the project ID in the tag.

| Command | Arguments | Use |
|---|---|---|
| `consentv2` | `{ ad_Storage, analytics_Storage }`, each `'granted'` or `'denied'` | [Pass consent](doc:microsoft-clarity/setup/consent) |
| `consent` | `true` or `false` | Older consent call; `false` erases cookies |
| `identify` | user ID, then optional session ID, page ID, friendly name | [Identify users](doc:microsoft-clarity/setup/user-id) |
| `set` | key, value or array of values | [Custom tags](doc:microsoft-clarity/setup/track-events#custom-tags) |
| `event` | event name | [Custom events](doc:microsoft-clarity/setup/track-events#events-from-code) |
| `upgrade` | reason | Prefer this session's recording when sampling |
| `metadata` | callback | Read session state, including consent. Documented only as a consent check |

HTML attributes `data-clarity-mask="true"` and `data-clarity-unmask="true"` control [masking](doc:microsoft-clarity/setup/masking).

## Data Export API

Returns the dashboard's aggregate numbers, not recordings or raw events.

1. A project Admin creates a token in **Settings → Data Export → Generate new API token**. Names are 4 to 32 characters: letters, digits, `-`, `_`, `.`.
2. Call the endpoint with the token as a bearer token:

```bash
curl 'https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=1&dimension1=OS' \
  -H 'Authorization: Bearer YOUR_TOKEN'
```

We have not run this request; `YOUR_TOKEN` is a placeholder.

| Parameter | Values |
|---|---|
| `numOfDays` | `1`, `2` or `3`: the last 24, 48 or 72 hours |
| `dimension1` to `dimension3` | Browser, Device, Country/Region, OS, Source, Medium, Campaign, Channel, URL |

The response is a JSON array of metrics, including traffic, scroll depth, engagement time, popular pages, dead clicks, rage clicks, quick backs, excessive scrolling, script errors and error clicks, in UTC.

Limits: 10 requests per project per day (then `429`), no more than 3 days back, 1,000 rows with no paging. Because of that, a daily scheduled pull is the practical way to build history.

When someone leaves the team, Microsoft advises deleting any tokens linked to them. It does not say that removing the person revokes them.

## No server-side collection

There is no documented endpoint for sending events from a server for websites. All web data comes from the browser tag. Apps use the [mobile SDKs](doc:microsoft-clarity/setup/mobile-apps).
