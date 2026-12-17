---
title: Data retention and deletion
summary: Matomo keeps raw visit data and reports separately; On-Premise keeps both forever unless you set deletion under Administration → Privacy → Anonymize data, while Cloud keeps raw data 24 months and reports indefinitely.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/general/configure-data-retention/
  - https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
  - https://matomo.org/faq/new-to-piwik/how-to-exercise-user-rights-in-matomo/
  - https://matomo.org/pricing/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/config/global.ini.php
  - https://github.com/matomo-org/matomo/blob/6.x-dev/plugins/SitesManager/API.php
  - https://github.com/matomo-org/matomo/blob/6.x-dev/plugins/CoreAdminHome/Tasks.php
order: 5
---

Matomo stores two kinds of data, and you set a lifetime for each.

| | Raw data | Report data |
|---|---|---|
| What it is | Every visit, action and conversion, with visitor ID, masked IP and user ID | Aggregated tables per day, week, month and year |
| Where you see it | Visits Log, Visitor Profile, new segments, heatmaps and session recordings | Almost every report |
| On-Premise default | Kept forever | Kept forever |
| Cloud | [[fact:matomo#cloud_raw_retention]] on standard plans | Kept indefinitely |

## Delete old raw data

1. Open [[fact:matomo#anonymize_path]].
2. Under **Regularly delete old raw data**, tick the option.
3. Enter the number of days to keep (365 for a year), and save.

This deletes only the `log_*` tables. Reports already built stay. Before you turn it on, make sure every past day has been archived, or the days not yet processed are lost for good.

Deleting raw data has costs that are easy to miss. You can no longer rebuild reports for those dates, so a new segment, a new goal or a fix to a report cannot reach back past the cutoff. Heatmaps and session recordings are made from raw data and disappear with it. The Visits Log for those dates is empty.

## Delete old reports

In the same screen, **Delete old aggregated report data** removes reports older than a number of months. **Keep basic metrics** keeps the headline numbers with no labels attached, and you can choose report types to keep in full. Matomo's own Cloud default is never to delete reports. The usual reason to do it is disk space or a policy that forbids keeping anything past a date.

## Delete one person's data

For an access or erasure request, open [[fact:matomo#gdpr_tools_path]]. You need the Admin role on the site, or Super User.

1. Search by visitor ID, user ID, IP address or other visit fields.
2. Check that the visits found belong to that person.
3. Click **Export selected visits** for an access request, or **Delete selected visits** for erasure.

Deletion removes raw visits. Reports built earlier keep their counts, which no longer identify anyone. Matomo notes that data you anonymized can no longer be searched: with IP masking or User ID pseudonymization on, the original IP or ID will not find the visits. In [CNIL compliance mode](doc:matomo/setup/consent#consent-free-tracking-in-france), only visits from people who consented can be found at all.

## Delete a whole website

Deleting a website in [[fact:matomo#websites_path]] removes it at once, and a weekly task then purges its stored reports as orphaned archives. Matomo does not document whether the raw `log_*` rows are removed too; we could not confirm it, so if they must go, delete the visits with GDPR Tools before deleting the site. There is no undo. Export what you need first, with the API or the export link on each report.

## Writing your policy

Matomo's guidance is to keep data only as long as you use it and to state the period in your privacy notice. Matomo Cloud's 24 months is a reasonable starting point to compare against. If you track a user ID or ecommerce, the raw data contains personal data, so an unlimited default is hard to defend.
