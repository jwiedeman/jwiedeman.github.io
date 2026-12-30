---
title: APIs
summary: Which Google API reads reports, changes settings, sends events or deletes users, plus a first request and the official MCP server for AI tools.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1
    quotes:
      - "You can use the Data API to programmatically access Google Analytics report data."
      - "POST https://analyticsdata.googleapis.com/v1beta/properties/GA_PROPERTY_ID:runReport"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/reporting-data-expectations
    quotes:
      - "BigQuery Export for Google Analytics is the recommended method for advanced analysis of raw event data."
      - "the specific thresholds and algorithms can differ, leading to minor differences in reported values"
      - "the results are approximations rather than exact counts"
      - "Google Analytics may apply data thresholding to reports"
      - "Google Analytics may group less-common values into a row labeled as (other)"
  - url: https://developers.google.com/analytics/devguides/config/admin/v1
    quotes:
      - "Submit user deletion requests for a property (Alpha)."
      - "Manage key events."
      - "Manage custom dimensions."
      - "Manage properties."
      - "Manage links between Google Analytics properties and Google Ads accounts."
  - url: https://github.com/googleapis/googleapis/blob/master/google/marketingplatform/admin/v1alpha/marketingplatform_admin.proto
    quotes:
      - "Creates a user group in the specified GMP organization."
      - "Adds a member to the specified GMP user group."
  - url: https://developers.google.com/marketing-platform/devguides/api/admin/v1/changelog
    quotes:
      - "2026-09-18 New access management methods"
      - "manage the user groups in a GMP organization"
  - url: https://developers.google.com/analytics/devguides/reporting/core/v4
    quotes:
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/property-id
    quotes:
      - "API requests are required to specify a numeric Google Analytics property identifier."
  - url: https://developers.google.com/analytics/devguides/MCP
    quotes:
      - "By default, the MCP server runs in read-only mode."
      - "start the server with the --allow-write flag"
      - "Read-only tools. Grant at least the Viewer role."
      - "grant your Google user account (or the service account that you plan to use) the required minimum role on the target Google Analytics property"
      - "Service account impersonation. Generate a local ADC file by impersonating the service account with the gcloud CLI"
      - "enable both the Google Analytics Admin API"
      - "403 PERMISSION_DENIED error because of disabled APIs, insufficient scopes, or missing property permissions"
      - "connects your Google Analytics data to large language models (LLMs) and AI agents"
      - "The analytics-mcp package on PyPI"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport
    quotes:
      - "Requires one of the following OAuth scopes: https://www.googleapis.com/auth/analytics.readonly https://www.googleapis.com/auth/analytics"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/quotas
    quotes:
      - "details the tokens consumed by that specific request and the remaining quota balances"
      - 'You can specify "returnPropertyQuota": true in an API request to see the current property quota token status.'
  - url: https://docs.cloud.google.com/sdk/gcloud/reference/auth/application-default/print-access-token
    quotes:
      - "print an access token for your current Application Default Credentials"
  - url: https://docs.cloud.google.com/docs/authentication/set-up-adc-local-dev-environment
    quotes:
      - "You must have the Service Account Token Creator (roles/iam.serviceAccountTokenCreator) IAM role on the service account you are impersonating."
order: 6
---

| Job | Use |
|---|---|
| Read report numbers | Data API[^1] |
| Read raw events | [BigQuery export](doc:google-analytics/setup/bigquery-export), not an API[^2] |
| Create properties, dimensions, key events, links | Admin API[^3] |
| Manage user groups | Google Marketing Platform Admin API (alpha)[^4] |
| Send events from a server | [Measurement Protocol or Data Manager API](doc:google-analytics/setup/server-side) |
| Delete one person's data | Admin API, `submitUserDeletion` (alpha)[^3] |
| Ask questions from an AI assistant | Google Analytics MCP server[^8] |

The user group methods belong to a Google Marketing Platform organization, not to one Analytics account.[^4] They were added on September 18, 2026.[^5]

Code written for the old Universal Analytics APIs cannot be repointed at GA4. Universal Analytics has been unavailable since July 1, 2024.[^6]

## Read a report

1. In Google Cloud, create a project and enable the **Google Analytics Data API**.[^8]
2. Create a service account.
3. In GA4, [add the service account's email](doc:google-analytics/admin/add-users) as a **Viewer**. A missing role on the property is one of the causes of `403 PERMISSION_DENIED`; the others are an API that is not enabled and a missing scope.[^8]
4. Find the numeric **Property ID** in the property's settings in **Admin**. The API needs this number, not the `G-` ID.[^7]
5. With the `gcloud` command line tool, sign in as the service account[^8] and print a token.[^11] Your own Google account needs the **Service Account Token Creator** role on that service account:[^12]

```bash
gcloud auth application-default login \
  --impersonate-service-account=SERVICE_ACCOUNT_EMAIL \
  --scopes="https://www.googleapis.com/auth/analytics.readonly,https://www.googleapis.com/auth/cloud-platform"
ACCESS_TOKEN=$(gcloud auth application-default print-access-token)
```

6. Ask for the report:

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

The `runReport` method accepts either `analytics.readonly` or `analytics`. The read-only scope is sufficient for this report.[^9] We have not run these commands against a live property.

### Compare the response with the interface

The example requests 28 complete calendar days ending yesterday. Match that range in [Traffic acquisition](doc:google-analytics/use/reports) and compare sessions by **Session default channel group**. Keep all key events selected. Filtering the interface to purchases alone would answer a different question.

For example, a row with 100 sessions and 12 key events tells you how often the events happened. It does not establish that 12 sessions had a key event. See [how key event rates differ from counts](doc:google-analytics/reference/metrics#calculate-both-key-event-rates).

The API is not a way around the limits of reports. It has the same kinds of [thresholds, (other) rows and estimated user counts](doc:google-analytics/troubleshoot/why-numbers-differ), and because its sampling can differ from the interface, small differences between the two are normal.[^2] Set `returnPropertyQuota` to see how much of your [allowance](doc:google-analytics/reference/limits) each request uses,[^10] and store results instead of asking again on every page load.

## MCP server

Google publishes a server, the Python package `analytics-mcp`, that lets AI assistants query a property. It is read-only unless started with `--allow-write`, and reading needs only the Viewer role.[^8] Give the account it uses no more than that, and remember that whatever it reads goes to the AI provider you connect.
