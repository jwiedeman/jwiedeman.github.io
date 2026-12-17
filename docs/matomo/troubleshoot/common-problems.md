---
title: Common problems
summary: "The Matomo faults people meet most, with cause and fix: no data, data in the Visits Log but empty reports, double counting, Others rows, missing unique visitors, lost consent and a locked-out interface."
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/troubleshooting/faq_58/
  - https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
  - https://matomo.org/docs/setup-auto-archiving/
  - https://matomo.org/faq/how-to/faq_54/
  - https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
  - https://developer.matomo.org/guides/tracking-consent
  - https://matomo.org/changelog/matomo-6-0-0/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/config/global.ini.php
  - https://github.com/matomo-org/matomo/blob/5.x-dev/plugins/PrivacyManager/Config.php
order: 1
---

Start every investigation in **Visitors → Visits Log** for today. It reads raw data, so it tells you at once whether the problem is collection (nothing arrives) or processing (hits arrive but reports are wrong).

## Nothing in the Visits Log

| Cause | Check and fix |
|---|---|
| Tag missing, or wrong site ID or Matomo address | View the page source and compare with [[fact:matomo#tracking_code_path]] |
| Wrong website or date selected in Matomo | Pick the site and "today" |
| Your browser blocks it | Ad blockers and privacy extensions block `matomo.js`. Test in a clean browser; consider a [tracker proxy](doc:matomo/setup/install#ad-blockers) |
| Consent never given | With `requireConsent`, nothing is sent until consent. Accept the banner and check that `setConsentGiven` or `rememberConsentGiven` runs |
| Your visits are excluded | Excluded IPs, user agents or a Do Not Track setting in the website or global settings. Do Not Track support defaults to off in current source, but check the privacy settings |
| `matomo.php` fails | Look at the request's status in the browser network panel, then the web server's error log |
| Content Security Policy | The browser console shows a CSP error. See [CSP](doc:matomo/setup/install#content-security-policy) |

Matomo also lists rejected requests under **Administration → Diagnostic → Tracking failures** and emails Super Users weekly about them.

## Visits Log has data, reports are empty or stop on a date

Archiving has not run, or has failed. On Cloud, contact support. On-Premise:

1. If browser-triggered archiving is off, a cron job must run `core:archive`. Check it exists and runs as the right user.
2. Read the archiving output and `tmp/logs/matomo.log`. Errors here are the most common cause of blank reports.
3. Archiving uses PHP on the command line, which has its own `php.ini`, memory limit and error log, separate from the web server's.
4. After fixing it, reports for past days may need invalidating so they are rebuilt.

## Old dates are wrong after a change

Reports are built once. A new goal, segment, excluded IP or custom dimension does not change days already archived. On-Premise, invalidate the affected dates and re-archive; this only works while the [raw data](doc:matomo/admin/data-retention) for those dates still exists.

## Everything counts twice

Two trackers send page views: the plain code and a Tag Manager Matomo tag, a plugin and pasted code, or JavaScript tracking plus [log import](doc:matomo/setup/server-side#import-server-logs) for the same site. The Visits Log shows two page views a second apart. Remove one.

## Long lists end in "Others"

The report reached its [row limit](doc:matomo/reference/limits#report-row-limits). Find what makes so many distinct rows, usually query parameters in URLs or IDs in event names, and exclude or clean them. On-Premise you can also raise the limit and re-archive.

## Unique visitors missing for a year or a custom range

By default Matomo computes unique visitors for days, weeks and months, but not for years or date ranges, because it is costly. A Super User can turn on `enable_processing_unique_visitors_year` and `..._range` in `config.ini.php`.

## Visitors look new every time

Cookies are disabled, consent for cookies was refused, Safari or another browser shortened the cookie's life, or [cross-domain](doc:matomo/setup/cross-domain) traffic is not linked. Without cookies, Matomo's daily-salted fingerprint makes the same person a new visitor each day.

## Can't log in, or "trusted host" error

- **Login blocked after failed attempts.** The block is per IP and lifts after 12 to 24 hours. Try from another network.
- **Trusted host warning after a domain move.** Add the new host name to `trusted_hosts[]` in `config.ini.php`. From Matomo 6, installs behind a proxy must list both the public and internal names.
- **No Super User left.** On-Premise, follow Matomo's FAQ to reset one in the database. On Cloud, write to support from your company domain.

## Upgrade to Matomo 6 refused

Matomo 6 needs [[fact:matomo#requirements]]. Upgrade PHP and the database first. Expect the first update to run a long `ALTER TABLE` on `log_visit` on large installs.
