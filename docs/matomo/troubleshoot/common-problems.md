---
title: Common problems
summary: "The Matomo faults people meet most, with cause and fix: no data, data in the Visits Log but empty reports, double counting, Others rows, missing unique visitors, visitors who always look new, and a locked-out interface."
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/troubleshooting/faq_58/
    quotes:
      - 'go to Matomo > Visitors > Visits log, and select “today” in the calendar'
      - 'it means that the visitor tracking is working, but maybe there is a problem with reports archiving'
      - 'that it mentions the right URL of your Matomo installation'
      - 'make sure you selected the right website in the website selector'
      - 'the Matomo Javascript code is not executed in your browser'
      - 'then Matomo will wait for explicit user consent before tracking'
      - 'If your host uses mod_security to block requests containing URLs'
      - 'you should exclude matomo.php and matomo.js from this authentication'
      - 'Check your webserver error logs'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/Config.php
    quotes:
      - '"doNotTrackEnabled" => ["type" => "boolean", "default" => false]'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/CoreAdminHome/Tasks.php
    quotes:
      - '$this->weekly("notifyTrackingFailures", null, self::LOWEST_PRIORITY);'
      - '$superUsers = Piwik::getAllSuperUserAccessEmailAddresses();'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/CoreAdminHome/lang/en.json
    quotes:
      - 'only the most common kind of tracking failures are recorded and not all of them'
      - 'The site does not exist.'
      - 'Request was not authenticated but authentication was required.'
      - '"MenuDiagnostic": "Diagnostic"'
  - url: https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
    quotes:
      - 'raw data has been collected for that time period and archiving did not successfully happen'
      - 'tmp/logs/matomo.log'
      - 'archiving uses a separate PHP configuration for the PHP CLI module'
  - url: https://matomo.org/docs/setup-auto-archiving/
    quotes:
      - 'If you are on the Matomo Cloud, this is automatically taken care of for you as well.'
      - 'It is recommended to run your crontab as the same user as your web server user'
      - 'Once a day/week/month/year is complete and has been processed, it will be cached and not re-processed by Matomo.'
      - 'you must increase the memory allocated to PHP'
  - url: https://matomo.org/faq/how-to/faq_155/
    quotes:
      - 'Before invalidating and reprocessing reports, ensure the relevant log data is still stored in the database.'
      - './console core:invalidate-report-data --dates=2025-01-01,2025-01-31 --sites=1,3,5'
      - 'open System > Invalidate Reports in Administration settings'
      - 'It does not immediately rebuild them.'
  - url: https://matomo.org/faq/how-to/faq_54/
    quotes:
      - 'When these limits are reached, some data may be aggregated into an Others row.'
  - url: https://matomo.org/faq/general/faq_113/
    quotes:
      - 'In Matomo Cloud, the Unique Visitors metric is processed for days and weeks only'
      - 'By default, unique visitors are processed for days, weeks and months'
      - 'the SQL query to process unique visitors/users is quite costly'
      - 'enable_processing_unique_visitors_year = 1'
      - 'you will need to force Matomo to re-process your historical data'
  - url: https://matomo.org/faq/general/faq_156/
    quotes:
      - 'all visits without cookies will be counted as if they were new visitors'
      - 'With cookieless tracking, the conversion is not attributed to the original newsletter link'
  - url: https://matomo.org/faq/general/faq_21418/
    quotes:
      - 'the config_id changes daily (by default)'
      - 'By default, Matomo looks back 30 minutes when matching visitors by config_id.'
  - url: https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
    quotes:
      - 'The block is IP-based, not account-based, and it expires automatically after 12 to 24 hours.'
      - 'try logging in from a different network'
      - 'Follow the steps in this guide to reset the Superuser in the database.'
      - 'you will need to contact Matomo Support from a verified company domain'
  - url: https://matomo.org/faq/on-premise/what-is-the-trusted-host-check-feature-in-matomo/
    quotes:
      - 'Navigate to Administration > System > General Settings > Trusted Matomo Hostname'
  - url: https://matomo.org/changelog/matomo-6-0-0/
    quotes:
      - 'add both the public hostname and the hostname used to access Matomo to trusted_hosts'
      - 'Installations using older versions must upgrade them before updating Matomo.'
      - 'Matomo 6 requires PHP 8.1 or newer and MySQL 8.0 or MariaDB 10.6.'
      - 'may be the most time-consuming part of the upgrade'
  - url: https://developer.matomo.org/guides/tracking-consent
    quotes:
      - 'it is important that you call setConsentGiven on every page'
  - url: https://matomo.org/faq/how-to/faq_23654/
    quotes:
      - 'In Administration settings, go to Websites > Tracking Code'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/Login/SystemSettings.php
    quotes:
      - '''allowedRetriesTimeRange'', 60'
order: 1
---

Start every investigation in **Visitors → Visits Log** for today. If your visit is there, tracking works and the problem is in building the reports. If not, the hit never arrived or was refused.[^1]

## Nothing in the Visits Log

| Cause | Check and fix |
|---|---|
| Wrong site ID or Matomo address in the tag, or no tag | View the page source and compare with [[fact:matomo#tracking_code_path]][^16] |
| Wrong website or date selected in Matomo | Pick the site and "today"[^1] |
| Your browser blocks it | Ad blockers stop the tracking code from running.[^1] Test in a clean browser; consider a [tracker proxy](doc:matomo/setup/install#ad-blockers) |
| Consent never given | With `requireConsent`, nothing is sent until consent.[^1] If you use `setConsentGiven`, it must run on every page, because Matomo does not remember it[^15] |
| Do Not Track | Off by default in Matomo 6.0.1,[^2] though an older FAQ says otherwise. Check the privacy settings and your browser |
| `matomo.php` fails | Look at the request in the browser's network panel, then the web server's error log. Two known causes are `mod_security` rules and password protection on the Matomo folder[^1] |
| Content Security Policy | The browser console shows a CSP error. See [CSP](doc:matomo/setup/install#content-security-policy) |

**Administration → Diagnostic → Tracking failures** lists hits that Matomo refused because the site ID does not exist or a token was missing. It records only the most common kinds.[^4] Super Users also get a weekly email about them.[^3]

## Visits Log has data, reports are empty or stop on a date

Archiving has not run, or has failed.[^5] Cloud runs it for you,[^6] so there you contact support. On-Premise:

1. If browser-triggered archiving is off, a cron job must run `core:archive`. Check that it exists and runs as the same user as the web server.[^6]
2. Read the archiving output and `tmp/logs/matomo.log`.[^5]
3. Check PHP on the command line. It has its own configuration, separate from the web server's,[^5] so its memory limit may be too low[^6] even when the interface works.

## Old dates are wrong after a change

A finished day, week or month is built once and not again.[^6] On-Premise, mark the dates as invalid, with the free InvalidateReports plugin or on the command line:[^7]

```bash
./console core:invalidate-report-data --dates=2025-01-01,2025-01-31 --sites=1
```

They are rebuilt the next time archiving runs. This only works while the [raw data](doc:matomo/admin/data-retention) for those dates still exists.[^7]

## Everything counts twice

Two trackers send page views: the plain code and a Tag Manager tag, a plugin and pasted code, or JavaScript tracking plus [log import](doc:matomo/setup/server-side#import-server-logs) for the same site. Open one visit in the Visits Log and look for each page listed twice. Remove one tracker.

## Long lists end in "Others"

The report reached its [row limit](doc:matomo/reference/limits#report-row-limits).[^8] Find what makes so many distinct rows, usually query parameters in URLs or IDs in event names, and exclude or clean them.

## Unique visitors missing for a month, year or custom range

This metric is costly to compute, so it is limited. On-Premise shows it for days, weeks and months. For years and date ranges, set `enable_processing_unique_visitors_year = 1` or `..._range = 1` in `config.ini.php` and rebuild the old reports. Cloud shows days and weeks;[^9] for months, [ask support](doc:matomo/reference/limits#unique-visitors). Do not add up daily numbers instead: someone who came on five days counts five times.

## Visitors look new every time

Without cookies, Matomo recognizes a visitor by a hash of browser and network details. By default it looks back only 30 minutes, and the hash changes daily.[^11] So every visit without cookies counts as a new visitor, and a purchase is not credited to the campaign of an earlier visit.[^10]

Look for `disableCookies`, refused cookie consent, [browsers that shorten cookies](doc:matomo/reference/cookies#browsers-cut-these-lifetimes-short), or [cross-domain](doc:matomo/setup/cross-domain) traffic that is not linked.

## Can't log in, or "trusted host" warning

- **Login blocked after failed attempts.** The block is on your IP address, and Matomo says it lifts after 12 to 24 hours. Try another network.[^12] In the 6.0.1 source, failed logins count for 60 minutes by default,[^17] so a self-hosted block may end sooner.
- **Trusted host warning after a move.** Matomo does not know its new host name. A Super User adds it under **Administration → System → General Settings → Trusted Matomo Hostname**.[^13] Behind a proxy that uses `proxy_host_headers`, list both the public and the internal name in `trusted_hosts` before you update to Matomo 6.[^14]
- **No Super User left.** On-Premise, reset one in the database. On Cloud, write to support from your company domain.[^12]

## Upgrade to Matomo 6 refused

Matomo 6 needs [[fact:matomo#requirements]]. Upgrade PHP and the database first. On large installs the update itself can be slow, because it changes the visits table and creates a new one for time on page.[^14]
