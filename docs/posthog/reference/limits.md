---
title: Limits
summary: PostHog's limits on request and event size, ID length, browser capture rate, API calls, groups, projects and invitations, and what happens when each is reached.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/api/capture
    quotes:
      - "There is no limit on the number of events you can send in a batch, but the entire request body must be less than 20MB by default."
      - "distinct_id is limited to 200 characters. Longer values are shortened to the first 200 characters and the event is still ingested, with an ingestion warning."
      - "$group_key must be at most 400 characters long"
  - url: https://posthog.com/docs/api/capture-v1
    quotes:
      - "10MB on the analytics endpoint, 20MB on the AI endpoint 413, nothing stored"
      - "50MB on the analytics endpoint, 100MB on the AI endpoint"
      - "Not empty after trimming spaces, up to 200 bytes drop (missing_distinct_id, distinct_id_too_large)"
      - "Capture v1 drops an event whose name is over 200 bytes with event_name_too_long."
      - "Legacy capture has no limit on event name length."
      - "Limits count bytes in UTF-8, not characters."
      - "is stored with the time PostHog received it"
  - url: https://posthog.com/docs/data/ingestion-warnings
    quotes:
      - "PostHog discards $groupidentify events when the $group_type property exceeds 400 characters."
      - "the event lands without being linked to that group"
      - "PostHog discards events exceeding 1 megabyte in size after processing."
      - "These warnings are sampled, so the number of events affected may exceed the total displayed."
  - url: https://posthog.com/docs/product-analytics/troubleshooting
    quotes:
      - "By default, it allows an average of 10 events per second, with bursts of up to 100."
      - "Events over the limit are dropped in the browser. They aren't sent or retried"
      - "you can raise the limit with rate_limiting"
  - url: https://posthog.com/docs/api
    quotes:
      - "names the limited resources in the quota_limited field of the response body"
      - "an event over a billing quota gets a drop result that names the quota, and a request with no event left to store gets 402"
      - "the rate limits are 240/minute and 1200/hour"
      - "The query endpoint has a rate limit of 2400/hour."
      - "the rate limits are 480/minute and 4800/hour"
      - "For feature flag local evaluation (which is enabled in SDKs when you input a personal API key), the rate limit is 600/minute."
      - "Public POST-only endpoints such as event capture (/e, /i/v0/e) and feature flag evaluation (/flags) have no request-level rate limits."
      - "if a single distinct ID sends a high, sustained volume of events (roughly 5,000 per minute)"
      - "Most of these limits count per personal API key, not per team."
      - "you can send 50 invites per hour and 200 per day"
      - "Event capture still returns 200 when your project is over its billing quota"
  - url: https://posthog.com/docs/product-analytics/group-analytics
    quotes:
      - "Maximum of 5 group types per project"
      - "Deleted group types don't count toward your 5 group type limit."
  - url: https://posthog.com/docs/settings/organizations
    quotes:
      - "Invites are valid for 3 days after creation"
  - url: https://posthog.com/pricing.md
    quotes:
      - "Generous monthly usage limits on every product. 1 project. 1 year data retention."
      - "6 projects. 2-year data retention."
  - url: https://posthog.com/docs/data/events-retention
    quotes:
      - "Pay-as-you-go with Enterprise 2 years 7 years"
      - "All projects on the Free plan have a 1-year retention period."
  - url: https://posthog.com/docs/settings/access-control
    quotes:
      - "Each project can have up to 1,000 objects per resource type with individual access controls."
  - url: https://posthog.com/docs/api/personal-api-keys
    quotes:
      - "You can create up to 10 personal API keys."
  - url: https://posthog.com/platform-packages
    quotes:
      - "Unlimited projects, white labeling"
order: 2
---

## Sending events

| Limit | Value | If you pass it |
|---|---|---|
| Browser events | Average of 10 a second, bursts of 100 | Dropped in the browser and not retried. Raise it with `rate_limiting`[^4] |
| `/batch/` request | Under 20 MB, any number of events[^1] | |
| Capture v1 request | 10 MB as sent, 50 MB decompressed | `413`, nothing stored[^2] |
| One event | 1 MB after processing, person properties included | Discarded[^3] |
| `distinct_id`, older endpoints | 200 characters | Cut to 200, with a warning[^1] |
| `distinct_id`, capture v1 | 200 bytes | Event dropped[^2] |
| Event name, capture v1 | 200 bytes. The older endpoints have no limit | Event dropped[^2] |
| Group type | 400 characters | The `$groupidentify` event is discarded. Other events are kept without that group[^3] |
| Group key | 400 characters[^1] | |
| Timestamp in the future, capture v1 | 23 hours | Stored with the time of receipt[^2] |

Capture v1 counts bytes, so accented or non-Latin IDs reach the limit sooner.[^2]

PostHog's API documentation sets no request rate limit on events or flags. But one `distinct_id` that sends about 5,000 events a minute trips a protection, and PostHog [stops updating its profile](doc:posthog/troubleshoot/common-problems#events-do-not-appear).[^5] This happens when a server sends everything under one fixed ID.

## Reading data with the API

| Endpoint | Limit, counted for each personal API key[^5] |
|---|---|
| Analytics: insights, persons, recordings | 240 a minute, 1,200 an hour |
| Query | 2,400 an hour |
| Local evaluation of feature flags | 600 a minute |
| Other create, read, update and delete calls | 480 a minute, 4,800 an hour |

For regular bulk exports, use a batch export instead of the API.

## Account

| Limit | Value |
|---|---|
| Projects | 1 on Free, 6 on pay-as-you-go,[^8] unlimited with a package[^12] |
| Event history | [[fact:posthog#retention_free]] on Free, [[fact:posthog#retention_paid]][^9] |
| Group types in a project | 5. Deleted types free up a place[^6] |
| Invitations | Last 3 days;[^7] 50 an hour and 200 a day for the organization[^5] |
| Personal API keys | 10 for each user[^11] |
| Objects with their own access rules | 1,000 of each type in a project[^10] |

Spending limits are ones you [set yourself](doc:posthog/admin/plans#spending-caps). When one is reached, the older capture endpoints still answer `200` and name the exceeded limit only in the `quota_limited` field, so code that checks the status alone sees no error. Capture v1 reports a `drop` for each lost event, or answers `402` if it can store none.[^5]

Many of these problems appear in PostHog as [ingestion warnings](doc:posthog/troubleshoot/common-problems#events-do-not-appear). The warnings are sampled, so use them to learn that something is wrong, not how often.[^3]
