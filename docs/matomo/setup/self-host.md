---
title: Self-hosting
summary: What a self-hosted Matomo needs (PHP 8.1+, MySQL 8.0+ or MariaDB 10.6+ for Matomo 6), and the three jobs you cannot skip — scheduled archiving, trusted hosts and updates.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/on-premise/installing-matomo/
    quotes:
      - 'Open your web browser and navigate to the URL to which you uploaded Matomo.'
      - 'Matomo will add the necessary tables to your database'
      - 'Enter the name and URL of the first website you want to track.'
  - url: https://matomo.org/faq/how-to-install/faq_18271/
    quotes:
      - 'It is not recommended to deploy Matomo in production directly from our Git repository'
  - url: https://matomo.org/faq/on-premise/matomo-requirements/
    quotes:
      - 'PHP version 8.1 or newer and database required MySQL 8.0 or newer / MariaDB 10.6 or newer'
      - 'Matomo 4.16 and Matomo 5: PHP 8 and MySQL version 5.5 or greater, or MariaDB.'
      - 'PHP extension pdo and pdo_mysql, or the mysqli extension'
      - 'the PHP GD extension that is used to generate the sparklines'
      - 'SELECT, INSERT, UPDATE, DELETE, CREATE, INDEX, DROP, ALTER, CREATE TEMPORARY TABLES, LOCK TABLES, FILE'
      - 'won’t work with a MySQL load balancer such as ProxySQL unless you can ensure that all queries within a given established connection are always sent to the same database server'
      - 'when tracking more than 1 million user actions/pageviews/events per month, we recommend to have at least two servers'
  - url: https://github.com/matomo-org/matomo/blob/5.x-dev/composer.json
    quotes:
      - '"php": ">=7.2.5"'
  - url: https://matomo.org/changelog/matomo-6-0-0/
    quotes:
      - 'Installations using older versions must upgrade them before updating Matomo.'
      - 'The update runs an ALTER TABLE operation, which may take time on installations with a large visits log.'
      - 'The database upgrade also creates the log_page_view_time table to store one row per page view.'
      - 'add both the public hostname and the hostname used to access Matomo to trusted_hosts'
  - url: https://matomo.org/docs/setup-auto-archiving/
    quotes:
      - 'If your website has more than a few hundreds visits per day'
      - 'www-data /usr/bin/php /path/to/matomo/console core:archive --url=http://example.org/matomo/'
      - 'It is recommended to run your crontab as the same user as your web server user'
      - 'browser_archiving_disabled_enforce = 1'
      - 'Archive reports when viewed from the browser: No'
      - 'Archive reports at most every X seconds : 3600 seconds'
      - 'users will experience a sluggish experience'
      - 'Oops, there was an error with the request'
      - 'your most important job as an administrator will be to check weekly, or daily, for any messages which arise during the archiving process'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/config/global.ini.php
    quotes:
      - 'time_before_today_archive_considered_outdated = 900'
      - 'process_new_segments_from = "beginning_of_time"'
      - 'If you directly edit this file, ; you will lose your changes when you upgrade Matomo.'
      - 'delete_logs_enable = 0'
      - 'If a request comes from an untrusted domain, a warning is shown, instead of processing the request.'
      - 'It is not necessary to set this ; for other additional hostnames (For example tracking, API, etc.)'
  - url: https://matomo.org/faq/on-premise/what-is-the-trusted-host-check-feature-in-matomo/
    quotes:
      - 'Matomo automatically sets the hostname used at that time as the initial trusted host'
      - 'Navigate to Administration > System > General Settings > Trusted Matomo Hostname'
  - url: https://github.com/matomo-org/plugin-QueuedTracking/blob/5.x-dev/README.md
    quotes:
      - 'instance or a MySQL queue instead of directly into the database'
      - 'Those peaks can be handled much better by using this queue.'
  - url: https://matomo.org/faq/on-premise/update-matomo/
    quotes:
      - 'You can use the one-click upgrade'
      - 'it is highly recommended that you run the database update process in the command line'
      - '$ ./path/to/matomo/console core:update'
      - 'Please back up your Matomo configuration file.'
      - '(along with your full database backup)'
      - 'When you put Matomo in maintenance mode, no data will be tracked.'
      - 'There is a way to backfill the tracking requests and not lose any data'
order: 2
---

Matomo On-Premise is a PHP application with a MySQL-compatible database. Download the release from matomo.org, upload it to a web server and open it in a browser. The installer creates the database tables, the first Super User and the first website.[^1] Do not run a production site from the Git repository; Matomo advises against it.[^2]

## Requirements

| Item | Matomo 6 | Matomo 5 |
|---|---|---|
| PHP | 8.1 or newer[^3] | 7.2.5 or newer;[^4] PHP 8 advised[^3] |
| Database[^3] | MySQL 8.0+ or MariaDB 10.6+ | MySQL 5.5+ or MariaDB |

Both need the PHP extensions `pdo` and `pdo_mysql`, or `mysqli`, plus GD if you want graphs. The database user needs SELECT, INSERT, UPDATE, DELETE, CREATE, INDEX, DROP, ALTER, CREATE TEMPORARY TABLES, LOCK TABLES and FILE. Matomo does not work through a load balancer such as ProxySQL unless every query on a connection goes to the same database server. Above a million hits a month, Matomo recommends at least two servers, one of them for the database.[^3]

Upgrade PHP and the database before moving to Matomo 6. Its update adds a column to the `log_visit` table and creates a `log_page_view_time` table. On a large install that can take a long time, so plan a window.[^5]

## Build the reports on a schedule

Out of the box, reports are built when someone opens them in the browser. That is fine for a test site; on a busy one, users wait while the numbers are worked out and may see errors. Above a few hundred visits a day, Matomo's advice is:[^6]

1. Add a cron job that runs archiving every hour, as the web server's user. In `/etc/cron.d/`, with your own paths:

   ```bash
   5 * * * * www-data /usr/bin/php /path/to/matomo/console core:archive --url=https://matomo.example.com/ > /var/log/matomo-archive.log
   ```

   The `www-data` user must be able to write the log file.

2. Turn off archiving from the browser, either in **Administration → System → General Settings** or by adding `browser_archiving_disabled_enforce = 1` under `[General]` in `config/config.ini.php`.
3. Read the archiving output every week at least. Matomo calls this an administrator's most important job.

By default today's reports are rebuilt at most every 900 seconds.[^7] With an hourly job, Matomo suggests raising that to 3600 on the same settings screen.[^6] Archiving a new segment starts from the beginning of your data by default,[^7] which can take hours on a large site.

## Settings that bite later

- **Trusted hosts.** Matomo shows a warning instead of the interface when it is opened on a host name that is not listed in `trusted_hosts[]`. Tracking requests do not need the entry.[^7] The installer adds the name you used that day; add others under **Administration → System → General Settings** before you move to a new domain.[^8] If Matomo 6 will run behind a proxy with `proxy_host_headers` set, list both the public and the internal name before you upgrade.[^5]
- **Raw data grows without limit.** Nothing is deleted by default.[^7] Decide a [retention period](doc:matomo/admin/data-retention) early.
- **`config.ini.php` holds overrides only.** Defaults live in `config/global.ini.php`. Edits there are lost at the next update.[^7]
- **Traffic peaks.** The Queued Tracking plugin writes incoming hits to Redis or a MySQL queue first and processes them afterwards, so a burst does not overload the database.[^9]

## Updates

Back up the database and `config/config.ini.php` first. A Super User can then update in one click, or you can replace the files and open Matomo in a browser. On a large database, run `./console core:update` from the command line instead of the browser. Matomo records no hits while it is in maintenance mode, though missed requests can be backfilled afterwards.[^10]

Read the changelog before a major version: that is where requirements change.

## Logs as a data source

Matomo can also import web server access logs, instead of the JavaScript tag. See [server-side collection](doc:matomo/setup/server-side#import-server-logs).
