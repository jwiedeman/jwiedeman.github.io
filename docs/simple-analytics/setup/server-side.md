---
title: Server-side, API and custom domains
summary: POST page views and events as JSON to queue.simpleanalyticscdn.com/events with a realistic user agent; read data with the Stats, Export and Admin APIs using an Api-Key header; serve the script from your own domain to avoid blockers.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.simpleanalytics.com/events/server-side
  - https://docs.simpleanalytics.com/api
  - https://docs.simpleanalytics.com/api/authenticate
  - https://docs.simpleanalytics.com/bypass-ad-blockers
  - https://docs.simpleanalytics.com/proxy
order: 4
---

## Send data from a server or app

`POST https://queue.simpleanalyticscdn.com/events` with a JSON body:

```json
{ "type": "event", "hostname": "example.com", "event": "signup_completed", "ua": "MyApp/1.0 (+https://www.example.com/)" }
```

```json
{ "type": "pageview", "hostname": "example.com", "event": "pageview", "path": "/welcome", "ua": "MyApp/1.0 (+https://www.example.com/)" }
```

Rules that decide whether a hit counts:

- The `ua` must not look like a bot. Simple Analytics marks any user agent containing `bot`, `spider`, `crawl` or `agent` as a robot, and default user agents from HTTP libraries are risky too.
- If you send screen and viewport sizes, do not send the same size for both on a landscape screen; that is also treated as a robot.
- Event names are stored exactly as sent. Use only letters, digits and underscores to match the script's events.

Data appears in the dashboard within minutes. Metadata can be added to server-side hits. These payloads follow the documentation; we did not send them.

## Read data

| API | Use | Authentication |
|---|---|---|
| Stats API | Aggregated stats, for example `https://simpleanalytics.com/example.com.json?version=6&fields=histogram` | `Api-Key` header, unless the website's stats are public |
| Export API | Raw data points | `Api-Key` header |
| Admin API | Manage websites | `Api-Key` and `User-Id` headers |

Create keys in account settings; they start with `sa_api_key_` and need a plan with API access. Keys belong to your user, not the team, and stop working if you are removed from the team. Twenty failed attempts within 15 minutes lock the key for up to 15 minutes.

## Proxy or custom domain

To serve the script and collection from your own domain, add a CNAME record pointing to Simple Analytics' external host and save the custom domain in the website settings; Simple Analytics checks the record. Alternatively, run a proxy on your own server. Either way, update the script URL on your pages to the new domain.
