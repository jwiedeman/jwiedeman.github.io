---
title: APIs
summary: Which Google API reads reports, changes settings, sends events or deletes users, plus a first working request and the official MCP server for AI tools.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/analytics/devguides/reporting/data/v1
  - https://developers.google.com/analytics/devguides/reporting/data/v1/quotas
  - https://developers.google.com/analytics/devguides/config/admin/v1
  - https://developers.google.com/analytics/devguides/config/userdeletion/v3
  - https://developers.google.com/analytics/devguides/mcp
  - https://support.google.com/analytics/answer/9164320
order: 6
---

| Job | Use |
|---|---|
| Read report numbers | Data API |
| Read raw events | [BigQuery export](doc:google-analytics/setup/bigquery-export), not an API |
| Create properties, dimensions, key events, links | Admin API |
| Manage user groups | User Groups Admin API, since October 2026 |
| Send events from a server | [Measurement Protocol or Data Manager API](doc:google-analytics/setup/server-side) |
| Delete one person's data | Admin API, `submitUserDeletion` (alpha) |
| Ask questions from an AI assistant | Google Analytics MCP server |

The old Core Reporting API and Management API worked only with Universal Analytics and are gone.

## Read a report

1. In Google Cloud, create a project and enable the **Google Analytics Data API**.
2. Create a service account.
3. In GA4, [add the service account's email](doc:google-analytics/admin/add-users) as a **Viewer**. Forgetting this is the usual cause of a permission error.
4. Find the numeric **Property ID** in **Admin → Property details**. It is not the `G-` ID.

```bash
curl -X POST "https://analyticsdata.googleapis.com/v1beta/properties/123456789:runReport" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{ "startDate": "28daysAgo", "endDate": "yesterday" }],
    "dimensions": [{ "name": "sessionDefaultChannelGroup" }],
    "metrics": [{ "name": "sessions" }, { "name": "keyEvents" }],
    "returnPropertyQuota": true
  }'
```

`ACCESS_TOKEN` must be an OAuth token with the `analytics.readonly` scope.

The API returns the same numbers as reports, with the same [thresholds, (other) rows and estimates](doc:google-analytics/troubleshoot/why-numbers-differ). It is not a way around them. Set `returnPropertyQuota` to see how much of your [allowance](doc:google-analytics/reference/limits) each request uses, and store results instead of asking again on every page load.

## MCP server

Google publishes an open-source server, the Python package `analytics-mcp`, that lets AI assistants query a property. It is read-only unless started with `--allow-write`. Give the account it uses the Viewer role only, and remember that whatever it reads goes to the AI provider you connect.
