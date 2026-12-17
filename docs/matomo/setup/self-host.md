---
title: Self-hosting
summary: What a self-hosted Matomo needs (PHP 8.1+, MySQL 8.0+ or MariaDB 10.6+ for Matomo 6), and the three jobs you cannot skip — scheduled archiving, trusted hosts and updates.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/on-premise/matomo-requirements/
  - https://matomo.org/changelog/matomo-6-0-0/
  - https://matomo.org/docs/setup-auto-archiving/
  - https://matomo.org/faq/new-to-piwik/what-is-the-difference-between-raw-data-and-report-data/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/config/global.ini.php
  - https://github.com/matomo-org/matomo/blob/5.x-dev/composer.json
order: 2
---

Matomo On-Premise is a PHP application with a MySQL-compatible database. Download it from matomo.org (the source download on GitHub needs extra build steps), unzip it on a web server, open it in a browser and the installer creates the database tables, the first Super User and the first website.

## Requirements

| Item | Matomo 6 | Matomo 5 |
|---|---|---|
| PHP | 8.1 or newer | 7.2.5 or newer; PHP 8 recommended |
| Database | MySQL 8.0+ or MariaDB 10.6+ | MySQL 5.5+ or MariaDB |
| PHP extensions | `pdo` and `pdo_mysql`, or `mysqli`; GD for graphs | Same |
| Database rights | SELECT, INSERT, UPDATE, DELETE, CREATE, INDEX, DROP, ALTER, CREATE TEMPORARY TABLES, LOCK TABLES, FILE | Same |

Matomo 6 refuses to update on older PHP or database versions, so upgrade those first. Its first update also adds a column to the `log_visit` table and creates a new `log_page_view_time` table; on a large install that `ALTER TABLE` can take a long time, so plan a window. Matomo does not work behind a load balancer such as ProxySQL unless every query on a connection goes to the same database server.

## Build the reports on a schedule

Out of the box, reports are built when someone opens them in the browser. That is fine for a test site and painful for anything else: a busy site makes users wait while months of raw data are processed. Matomo's advice for anything over a few hundred visits a day is:

1. Add a cron job that runs archiving every hour, as the web server's user. Matomo's example:

   ```bash
   5 * * * * www-data /usr/bin/php /path/to/matomo/console core:archive --url=https://matomo.example.com/ > /var/log/matomo-archive.log
   ```

2. Turn off browser-triggered archiving, either in **Administration → System → General settings** or by adding `browser_archiving_disabled_enforce = 1` under `[General]` in `config/config.ini.php`.
3. Read the archive log regularly. Archiving errors are the most common reason reports go blank or stop at a certain date.

Today's reports are considered stale after 900 seconds by default, so they refresh at most every 15 minutes when browser archiving is on. Archiving a new segment starts from the beginning of your data by default, which can take hours on a large site.

## Settings that bite later

- **Trusted hosts.** Matomo only accepts requests for host names listed in `trusted_hosts[]` in `config.ini.php`. Moving to a new domain without updating it locks you out of the interface. Matomo 6 also checks the effective host behind a proxy, so list both the public name and the internal one before upgrading.
- **Raw data grows without limit.** Nothing is deleted by default. Decide a [retention period](doc:matomo/admin/data-retention) early.
- **`config.ini.php` holds overrides only.** Defaults live in `config/global.ini.php`, which updates replace. Never edit `global.ini.php`.
- **Traffic peaks.** The Queued Tracking plugin buffers incoming hits in Redis or MySQL and writes them in batches, so a burst of traffic does not overload the database.

## Updates

Matomo shows an update banner to Super Users and can update itself in one click, or you can run `./console core:update` after replacing the files. Back up the database and `config/config.ini.php` first. Major versions (5 to 6) change requirements and run database migrations, so read the changelog before updating.

## Logs as a data source

Matomo can also import web server access logs with its Python 3 log importer, `import_logs.py`, instead of or alongside the JavaScript tag. See [server-side collection](doc:matomo/setup/server-side#import-server-logs).
