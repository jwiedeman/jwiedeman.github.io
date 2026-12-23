---
title: APIs
summary: Chartbeat's five APIs read data out (real-time, historical, headline tests, conversion, Data Lab); send your key in the X-CB-AK header, and expect 200 requests per minute on the real-time API.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/api/real-time-apis/getting-started-with-our-real-time-api
    quotes:
      - "Our current rate limit is 200 requests per minute per host."
      - "never directly embed your API calls into your production website code, and instead cache the results server-side"
      - "we cache queries for 3 seconds"
      - "X-RateLimit-Limit and X-RateLimit-Remaining"
      - "To be passed in the HTTP Header with \"X-CB-AK\""
      - "Make sure to select an API key that has access to all calls for your domain."
      - "You can create and access your API key here under your account settings."
      - "the host value is your site ID prepended with \"video@\""
  - url: https://docs.chartbeat.com/cbp/api/real-time-apis/traffic-data
    quotes:
      - "Your API key should no longer be set as a query param; instead, pass it in the HTTP header"
      - "Our Real-Time Traffic Data API endpoints are accessible to all customers regardless of your plan."
      - "GET https://api.chartbeat.com/live/toppages/v3/"
      - "Number of pages to return (Default returns 10)"
      - "GET https://api.chartbeat.com/live/quickstats/v4/"
  - url: https://docs.chartbeat.com/cbp/api/historical-api/one-time-queries
    quotes:
      - "Run a /submit/ call to submit your new query and receive a query ID."
      - "Continue running as frequently as every ten seconds or so until you receive a completed status for your query."
      - "run a /fetch/ call with the original query ID to download your completed query results"
      - "The /fetch/ endpoint will return the data for a completed query (default is in .csv format)."
  - url: https://docs.chartbeat.com/cbp/api/historical-api/getting-started-with-our-historical-api
    quotes:
      - "Large calls are susceptible to 504 gateway timeouts, so we recommend setting no more than 10,000 rows."
      - "should be completed (available to fetch) by 4AM"
      - "Recurring queries are only submitted once"
  - url: https://docs.chartbeat.com/cbp/api/headline-testing-api/getting-started-with-our-headline-testing-api
    quotes:
      - "can be used to retrieve active and archive headline test data for your site in JSON format"
      - "The API can be accessed by users with \"View Only\" or \"Run Headline Tests\" permissions for a site, using an \"all\" API key."
  - url: https://docs.chartbeat.com/cbp/api/conversion-api/getting-started-with-our-conversion-api
    quotes:
      - "allowing you to fetch the top articles that drove a given event"
  - url: https://docs.chartbeat.com/cbp/api/data-lab-api/getting-started-with-data-lab-api
    quotes:
      - "to return a CSV or JSON gzipped file"
      - "https://dashapi.chartbeat.com/datalab_api/get_data"
  - url: https://chartbeat.com/apiterms/
    quotes:
      - "Customer must keep credentials secure and confidential, use them only server‑side"
      - "Customer must refresh any API Data that it caches at least every twenty‑four hours."
      - "only for internal business purposes"
      - "If Chartbeat authorizes any public display or disclosure of API Data, Customer must provide conspicuous attribution"
---

These APIs read data. Collecting it is the job of the [web snippet](doc:chartbeat/setup/install), the AMP tag and the app SDKs.

| API | Returns |
|---|---|
| Real-time | Live top pages, referrers, locations and totals. On every plan[^2] |
| Historical (Advanced Queries) | One-time and recurring reports as CSV or JSON[^4] |
| Headline Testing | Active and archived tests, as JSON. The key's owner needs the "View Only" or "Run Headline Tests" permission[^5] |
| Conversion | The articles that drove an event, such as subscriptions[^6] |
| Data Lab | Data Lab columns as a compressed CSV or JSON file, from a different host: `dashapi.chartbeat.com`[^7] |

## Send the key in a header

Older examples put `apikey=` in the address. Chartbeat now says to send it in the `X-CB-AK` header instead.[^2] This matters for security too: addresses end up in logs.

```bash
curl --header "X-CB-AK: YOUR_API_KEY" \
  "https://api.chartbeat.com/live/toppages/v3/?host=example.com&limit=10"
```

Built from Chartbeat's documented example; not run. `host` is your site ID, not the page's domain. For the video endpoints, put `video@` in front of it.[^1]

Keys are created in your account settings.[^1] Create production keys under an account that will outlast any one employee.

## Real-time limits

The limit is [[fact:chartbeat#realtime_api_limit]]. Every response reports what is left in `X-RateLimit-Remaining`. Results are cached for 3 seconds, so asking more often gains nothing.[^1]

Never call the API from the page itself. For a "most read" box, fetch the list on your server and cache it.[^1] The API terms require server-side keys, a refresh of cached data at least every 24 hours, and internal use only unless Chartbeat agrees to a public display, which then needs an attribution.[^8] Ask before you launch the box.

## Historical queries

A one-time query takes three calls:[^3]

1. `/query/v2/submit/page/` returns a query ID.
2. `/query/v2/status/` says when it is done. Poll about every ten seconds.
3. `/query/v2/fetch/` downloads the result, as CSV unless you add `format=json`.

Ask for no more than 10,000 rows, or the call may time out. A recurring query is submitted once and then runs every day, week or month; results are due by 4 a.m. in the query's time zone.[^4] That makes it the simplest way to [keep history past the standard period](doc:chartbeat/admin/data-retention).
