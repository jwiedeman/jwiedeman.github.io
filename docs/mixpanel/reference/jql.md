---
title: JQL and what replaces it
summary: JQL, Mixpanel's JavaScript query language, is in maintenance mode and Mixpanel advises against using it. What it does, its limits, and which API or report to move each query to.
status: proven
checked: 2026-12-30
sources:
  - url: https://docs.mixpanel.com/docs/reports/apps/jql
    quotes:
      - "JQL is currently in maintenance mode. We recommend discontinuing use of JQL and using an alternate method to get the data you need."
      - "Raw Event export: Export API or Data Pipelines"
      - "User Profile export: Engage Query API or Data Pipelines"
      - "Other reporting: Query API or in-app Core Reports"
      - "The JQL JavaScript code must define a main() function."
      - "your developer team will be responsible to write and maintain the query logic"
      - "You can combine (join) events and profile data using join(Events(), People()) expression."
      - "expressed as milliseconds since January 1, 1970 in your project’s timezone, not UTC"
      - "this built-in samples the numeric stream"
      - "The result may also fluctuate between runs."
  - url: https://docs.mixpanel.com/reference/query-jql
    quotes:
      - "The JQL endpoint has a rate limit of 60 queries per hour and a maximum of 5 concurrent queries."
      - "Each JQL query also counts toward the Query API limits of 60 queries per minute and 200 queries per hour."
      - "Queries will timeout after 2 minutes of run-time."
      - "You cannot make remote network requests (using XMLHttpRequest) from JavaScript."
      - "A single query can process up to 5 GB of data and return up to 2 GB of output data."
      - "-u YOUR_API_SECRET:"
      - "Required if using service account to authenticate request."
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
    quotes:
      - "The project API secret is deprecated and will be retired on March 3, 2027."
      - "Newly created projects no longer have access to this authentication method."
  - url: https://docs.mixpanel.com/reference/query-api.md
    quotes:
      - "The Query API allows you to obtain the same calculated and formatted results that you see from a report in our web app."
      - "https://eu.mixpanel.com/api/query"
      - "https://in.mixpanel.com/api/query"
  - url: https://docs.mixpanel.com/reference/rate-limits.md
    quotes:
      - "A maximum of 100 concurrent queries, 60 queries per hour, and 3 queries per second."
  - url: https://docs.mixpanel.com/changelogs
    quotes:
      - "The limit of 5 concurrent queries and the JQL limit of 60 queries per hour are unchanged."
---

JQL (JavaScript Query Language) lets you query Mixpanel events and profiles with a script. It is in maintenance mode, and Mixpanel recommends that you stop using it.[^1] We found no shutdown date in Mixpanel's documentation.

## Which replacement to use

Mixpanel names these alternatives:[^1]

| If the script | Use |
|---|---|
| Exports raw events | The Export API, or the Data Pipelines add-on |
| Exports user profiles | The Engage endpoint of the Query API, or Data Pipelines |
| Calculates a report | The Query API, or a report in the app |

The Query API returns the same figures as a report in the app,[^4] so rebuild the calculation as an Insights or Funnels report first and compare it with the script's output. Mixpanel names no replacement for a script that joins events to profiles or chains several steps. Our advice is to export both sets of data and do that work in your warehouse.

## What breaks first

The older way to sign in to JQL is the project's API secret, still shown in Mixpanel's own example.[^2] Mixpanel retires those secrets on March 3, 2027, and new projects do not have one.[^3] A JQL job that must run past that date has to use a service account, which also needs the `project_id` parameter.[^2] If you have to touch the job anyway, that is a good moment to replace it.

## Limits

| Limit | JQL[^2] |
|---|---|
| Queries | 60 an hour, 5 at once |
| Run time | 2 minutes |
| Data read by one query | 5 GB |
| Output of one query | 2 GB |
| Network requests from a script | Not allowed |

Each JQL query also counts toward the Query API's own limits of 60 a minute and 200 an hour.[^2] When Mixpanel raised that hourly limit in December 2026, it left JQL's at 60.[^6] The Export API allows 60 queries an hour, 3 a second and 100 at once.[^5]

## Read an old script

Every script has a `main()` function that starts from `Events()`, `People()` or `join(Events(), People())` and passes the result through steps such as `filter` and `reduce`.[^1] This one counts a day's events by name:

```javascript
function main() {
  return Events({ from_date: "2026-12-01", to_date: "2026-12-01" })
    .groupBy(["name"], mixpanel.reducer.count());
}
```

It follows Mixpanel's examples. We ran it against a stand-in for the query engine, not a real project. In a report, it is "All Events" broken down by event name.

Two details can make results differ from a report. Event times in JQL are in the project's time zone, not UTC, and the built-in percentile function works on a sample, so its answer can change between runs.[^1]

EU and India projects use `eu.mixpanel.com` and `in.mixpanel.com` for the Query API.[^4]
