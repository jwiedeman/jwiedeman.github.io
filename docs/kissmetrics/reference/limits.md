---
title: Limits
summary: Name lengths, the 65,535-name cap, value sizes, processing and alias delays, the oldest dates accepted, and how far back exports reach.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/technical-notes-on-events-and-properties
  - https://support.kissmetrics.io/docs/how-recent-is-my-data-1
  - https://support.kissmetrics.io/docs/identities
  - https://support.kissmetrics.io/docs/data-export
  - https://support.kissmetrics.io/reference/overview
  - https://support.kissmetrics.io/reference/authorization
  - https://support.kissmetrics.io/reference/api-specifications-1
  - https://support.kissmetrics.io/docs/how-we-secure-your-data
order: 2
---

## Data

| Limit | Value |
|---|---|
| Event or property name | Under 255 characters; commas and colons become spaces; not case-sensitive |
| Distinct event names per site | 65,535 |
| Distinct property names per site | 65,535 |
| Property value | Text or number, up to 512 characters; no JSON |
| Identity | 255 characters |
| Oldest date accepted | 2009. Imports of earlier data are refused |

A site that reaches the name cap, usually because IDs or values were built into names, cannot be cleaned. Kissmetrics' advice is a new site.

## Delays

| What | Delay |
|---|---|
| Reports, people search, person details | [[fact:kissmetrics#processing_delay]] |
| Metrics dashboard and populations dashboard | Recalculated every 24 hours |
| Live | Immediate |
| Identity merges (`identify`, `alias`) | Batched every 6 hours |

## Getting data out

- **Raw data export** writes every event and property as JSON files to your own Amazon S3 bucket. It covers the last six months up to yesterday, and runs a cycle every two hours.
- **CSV export** from any report.
- **REST query API**, which Kissmetrics labels beta and subject to breaking changes. It uses HTTP Basic authentication with your Kissmetrics login.

Export before you leave: data older than six months cannot be pulled through the raw export.

## Account

| What | Value |
|---|---|
| Seats on Free | [[fact:kissmetrics#free_seats]] |
| Login remembered | Up to two weeks from last login |
| Passwords | At least 8 characters with 2 numbers or symbols |

Kissmetrics publishes no data retention period. We could not confirm how long raw data is kept.
