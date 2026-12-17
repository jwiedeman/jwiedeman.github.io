---
title: Data retention and deletion
summary: Events are kept 1 year on Free and 2 years by default on paid plans (up to 7 with a package); delete a person and their events for privacy requests, and know that backups and some data are not covered.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/data/events-retention
  - https://posthog.com/docs/privacy/data-storage
  - https://posthog.com/docs/settings/organizations
  - https://posthog.com/docs/privacy/gdpr-compliance
order: 6
---

## How long data is kept

| Plan | Default | Maximum |
|---|---|---|
| Free | 1 year | 1 year |
| Pay-as-you-go | 2 years | 2 years |
| With Boost | 2 years | 3 years |
| With Scale | 2 years | 5 years |
| With Enterprise | 2 years | 7 years |

These apply to organizations that started paying on or after November 5, 2026. Organizations already paying before then keep seven years while they stay on the same or a higher package.

Other data has its own rules: person profiles stay until deleted, heatmaps 90 days, data pipeline logs 90 days, file exports one week. Self-hosted instances keep events until you delete them.

Retention runs on each event's `timestamp`. Historical events imported with old timestamps can expire as soon as they arrive.

## Change the period

Admins set it in **Settings → Organization → General → Events retention**, and can override it per project in **Settings → Project → Product analytics → Events retention**. Events older than the window are deleted at the next monthly cleanup and cannot be restored. A longer window needs a package first; adding the package does not raise the setting by itself.

## Delete one person

For GDPR or CCPA requests, delete the **person**: in the Persons list in PostHog, or with the API using a personal API key. You can delete their events and session recordings along with the profile. Deletion is processed in the background; do not reuse the deleted `distinct_id` for someone else. PostHog lists some data a person deletion does not remove, and deleted data remains in backups until they expire.

Shortening the retention window is not a way to answer an erasure request, because it only takes effect at the monthly cleanup.

## Delete more

- **A project or an organization** removes all its data.
- **Bad incoming data** can be dropped before storage with a data pipeline transformation (drop events, hash or remove properties).
