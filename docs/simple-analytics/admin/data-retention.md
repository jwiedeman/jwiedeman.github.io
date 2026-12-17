---
title: Data retention and deletion
summary: The free plan keeps only the last 30 days; Simple Analytics removes unused teams that never collected data after warning; deleting a team deletes its websites and data; raw data points export as CSV or through the Export API.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.simpleanalytics.com/pricing
  - https://docs.simpleanalytics.com/delete-account
  - https://docs.simpleanalytics.com/export-data
  - https://docs.simpleanalytics.com/api
order: 5
---

## How long data is kept

On the free plan, the dashboard shows the last 30 days and older data is deleted automatically. For paid plans, Simple Analytics' pricing page lists history by tier; we did not find a general deletion schedule for paid accounts in its docs.

Because no IP address or identifier is stored, retained data is about page views, not people.

## Unused teams

Teams that never collected a single visit (free teams, and teams whose paid subscription ended) are removed automatically. A team becomes a candidate after seven days without any visitor; every active member gets an email with a link to keep it, which keeps it for at least 90 more days. Teams with a running subscription, a custom trial or a partner are never removed this way.

## Deleting data

| Action | Result |
|---|---|
| Delete a team (on account deletion, if you own it or are its only member) | Its websites and analytics data are deleted; other members are emailed and keep their accounts |
| Delete your account | Your user data is deleted; teams are kept unless you choose to delete them |

## Export

The dashboard exports data points as CSV, including metadata fields that occur in the chosen period, and the Export API returns the same raw data. Export before deleting a team or moving to the free plan.

## Requests from individuals

There is no stored identifier to search by, so access or erasure requests about one visitor normally have nothing to act on, unless personal data was put into metadata or paths against Simple Analytics' rules.
