---
title: Data retention and deletion
summary: Plausible keeps stats with no time limit while you pay, deletes them after a subscription lapses, and lets you reset or delete a site's stats in Site settings → Danger zone; single pages, goals or property values cannot be deleted on their own.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/data-policy
  - https://plausible.io/terms
  - https://plausible.io/docs/delete-site-data
  - https://plausible.io/docs/reset-site-data
  - https://plausible.io/docs/custom-props/introduction
  - https://plausible.io/docs/export-stats
order: 5
---

## How long stats are kept

There is no retention limit on Cloud while the subscription is active. Because Plausible stores no IP addresses, user IDs or cookies, there is no visitor-level record to expire; what is kept is the event stream with its derived fields. If a trial ends unpaid or a subscription lapses, collection stops and the team's stats are eventually deleted. Copies in Plausible's encrypted backups are removed within 30 days of a deletion.

On Community Edition, data stays in your own PostgreSQL and ClickHouse databases until you remove it.

## Reset or delete a site

Both are in the site's settings under **Danger zone**.

| Action | What happens |
|---|---|
| **Reset stats** | Clears the dashboard and keeps the site, its snippet and settings. Plausible notes this is not a permanent deletion; use delete for that |
| **Delete site** | Removes the site and all its stats permanently. Adding the domain again creates a new, empty site |

Deleting your account deletes every site's stats without undue delay.

## What you cannot delete

Stats for a single page, a single goal or a particular custom property value cannot be removed once recorded. If personal data reached Plausible in a URL or property, the only fix Plausible documents is deleting the site and adding it again, which loses its history. Prevent it instead: see [keeping personal data out](doc:plausible/setup/consent#keep-personal-data-out).

## Requests from individuals

Plausible stores nothing that ties a record to a person, so there is nothing to look up for an access or erasure request about one visitor. If you have sent personal data in properties or URLs, that is no longer true, and you cannot delete it selectively.

## Export before you leave

Dashboard reports export as CSV for any date range or segment. **Site settings** has an export of all native stats to date, which leaves out data imported from Google Analytics. The Stats API returns aggregates, and scheduled raw event exports are an Enterprise feature.
