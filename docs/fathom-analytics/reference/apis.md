---
title: API
summary: Fathom's REST API manages sites, event currencies and milestones and returns aggregated reports; it cannot record page views or events, and every call uses up a page view of your allowance.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/api
    quotes:
      - "The base URL is https://api.usefathom.com/v1."
      - "Use the API to manage sites, events and milestones, or pull custom reports."
      - "Each request counts towards your monthly pageviews."
      - "Manage sites, pull reports, and track events from your own code."
      - "v2 Coming soon"
  - url: https://usefathom.com/api/v1/authentication
    quotes:
      - "you must use the Authorization header with a bearer token"
      - "You should also send Accept: application/json so that errors are returned as JSON."
  - url: https://usefathom.com/api/v1/events
    quotes:
      - "This endpoint was removed on 24 September 2026 and now returns 410 Gone. Track the event on your site, then use List events and Set event currency."
      - "This doesn't delete the event's completion data"
      - "Events are sorted by name, up to 1,000 per response. limit is ignored on this endpoint."
      - "pass the last event's name as starting_after"
      - "The currency used for any value attached to this event's completions. If omitted, defaults to dollar."
  - url: https://usefathom.com/docs/features/api
    quotes:
      - "Go to Settings, then API."
      - "Full access: an admin key. It can do everything the API allows, including adding and deleting sites."
      - "Read all sites: read stats for every site, including sites you add later."
      - "Read some sites: read stats for up to 1,000 sites you pick."
      - "Manage some sites: read stats, and change and delete events, for up to 1,000 sites you pick."
      - "It can't delete a site."
      - "We only show a key once."
      - "To delete a key for good, disable it first, then click Delete."
  - url: https://usefathom.com/api/v1/reports
    quotes:
      - "Supported values for pageview entities: visits, uniques, pageviews, avg_duration and bounce_rate."
      - "Supported values for event entities: conversions, unique_conversions and value (value is returned in cents)."
      - "Reporting on an event by its goal code (entity_id with entity=event) is deprecated."
      - "It still works, but those responses include Deprecation and Sunset: Thu, 24 Sep 2026 23:59:59 GMT headers."
      - "Report on events using site_id and entity_name instead."
      - "All numeric values are returned as strings."
      - "Returns the total number of current visitors on a site."
  - url: https://usefathom.com/api/v1/reports
    quotes:
      - "Grouped reports (field_grouping) default to 500 rows unless you set limit. The maximum is 1000, and this endpoint has no pagination."
      - "hour grouping is only supported for date ranges of up to 7 days"
      - "This API endpoint is only accurate on data from March 2021 onwards."
      - "We now report using each site's configured timezone by default."
      - "BI tools such as Looker Studio / Data Studio that fire many aggregations at once will hit the concurrency cap"
      - "visits and uniques return the same number"
  - url: https://usefathom.com/api/v1/rate-limits
    quotes:
      - "Tier 1 Included 600 5"
      - "Tier 2 $19/mo 1,000 5 Tier 3 $39/mo 2,000 10 Tier 4 $79/mo 4,000 15 Tier 5 $199/mo 8,000 20 Tier 6 $399/mo 16,000 25"
      - "The API has two separate limits, both applied per account across every endpoint"
      - "When you exceed any limit we return a 429 with a Retry-After header."
  - url: https://usefathom.com/api/v1/errors
    quotes:
      - "a token that lacks permission for the action"
      - "an account that is locked for an unpaid invoice or for going over its plan"
      - "your account (or the team) has reached its site limit"
      - "or your token doesn't have access to it"
  - url: https://usefathom.com/api/v1/pagination
    quotes:
      - "limit: the number of objects to return, between 1 and 100 (default 10)."
order: 1
---

Fathom Analytics has a REST API for managing sites and reading reports. Its base address is `https://api.usefathom.com/v1`.[^1] Send the key as a bearer token, and ask for JSON or errors may come back as a web page.[^2]

```bash
curl "https://api.usefathom.com/v1/sites" \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Accept: application/json"
```

## It cannot record visits

The introduction to the API says you can "track events from your own code".[^1] You cannot. The endpoint that created events only registered a name and a currency, and it was removed on September 24, 2026; Fathom now tells you to track the event on the site.[^3] Nothing in the reference accepts a page view either. A server or a mobile app has no documented way to send data.

What it does do is create, change and delete sites, set event currencies, manage milestones (the notes on the chart) and read reports.[^1] "Delete event" is misnamed: it removes the event's currency and leaves its data.[^3]

## Keys

Make keys under **Settings → API**. A key is shown once and has one of four kinds of access:[^4]

| Access | Can do |
|---|---|
| Full access | Everything, including deleting sites |
| Read all sites | Read stats for every site, including ones added later |
| Read some sites | Read stats for up to 1,000 chosen sites |
| Manage some sites | The same, and change events on them, but not delete a site |

Give a reporting tool a read key. A key has to be disabled before it can be deleted,[^4] so disable an old one, wait to see what breaks, and then delete it. What happens to keys when somebody leaves is on [Remove a user](doc:fathom-analytics/admin/remove-users).

## Reports

`GET /aggregations` returns totals for an `entity`. For `pageview` you can ask for `uniques`, `pageviews`, `avg_duration` and `bounce_rate`; for `event`, `conversions`, `unique_conversions` and `value`, which is in cents.[^5] This returns the visitors and views of each page:

```bash
curl -G "https://api.usefathom.com/v1/aggregations" \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Accept: application/json" \
  --data-urlencode "entity=pageview" \
  --data-urlencode "entity_id=ABCDEFG" \
  --data-urlencode "aggregates=uniques,pageviews" \
  --data-urlencode "field_grouping=pathname" \
  --data-urlencode "sort_by=pageviews:desc"
```

The samples follow the reference and were not run against a live account. `GET /current_visitors` gives the live count.[^5]

Things that catch people out:

- A grouped report stops at 500 rows. You can raise `limit` to 1,000, but there are no further pages. Split the dates or filter to get the rest.[^6]
- `visits` is the same number as `uniques`, not sessions.[^6]
- Hourly grouping covers seven days at most, and data from before March 2021 is unreliable here.[^6]
- Times are in the site's own time zone.[^6]
- All numbers arrive as strings.[^5]
- Reports on an event need `site_id` and `entity_name`. The old way, a goal code in `entity_id`, is deprecated, and its announced end date, September 24, 2026, has passed.[^5]

Lists return 10 items unless you ask for up to 100, and continue with `starting_after`.[^9] The events list is different: it ignores `limit`, returns up to 1,000, and continues from an event's name.[^3]

## Limits and cost

Two limits apply to the whole account, across all keys and endpoints. Paid API plans raise them:[^7]

| API plan | A month | Requests an hour | At the same time |
|---|---|---|---|
| Tier 1 | Included | 600 | 5 |
| Tier 2 | $19 | 1,000 | 5 |
| Tier 3 | $39 | 2,000 | 10 |
| Tier 4 | $79 | 4,000 | 15 |
| Tier 5 | $199 | 8,000 | 20 |
| Tier 6 | $399 | 16,000 | 25 |

Over a limit you get a `429` with a `Retry-After` header.[^7] A dashboard in Looker Studio runs into the second limit, because it sends many queries at once.[^6]

Each request also uses up one page view of your main plan.[^1] A widget that asks for the live count once a minute makes about 43,000 requests in a month, over 40% of the smallest plan.

## Error codes that mislead

A key without permission gets a `400`, not a `403`, and so does an account locked over a bill or its plan limit. A `403` means you have run out of sites. A `404` can mean that the key has no access to that site.[^8]
