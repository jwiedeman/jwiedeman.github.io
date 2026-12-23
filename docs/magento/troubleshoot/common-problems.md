---
title: Common problems
summary: "Find the cause of an error page, a missing change, stale prices, a lost admin address or a cron job that stopped."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/magento/magento2/blob/2.4.9/pub/errors/default/report.phtml
    quotes:
      - 'There has been an error processing your request'
      - 'Error log record number:'
  - url: https://github.com/magento/magento2/blob/2.4.9/pub/errors/processor.php
    quotes:
      - "/var/report/"
  - url: https://experienceleague.adobe.com/en/docs/commerce-on-cloud/user-guide/develop/test/log-locations
    quotes:
      - 'Exception log: var/log/exception.log'
      - 'System log: var/log/system.log'
  - url: https://experienceleague.adobe.com/en/docs/commerce-knowledge-base/kb/how-to/display-magento-error-report-number-instead-of-fastly-503-error-on-cloud
    quotes:
      - 'By default, Fastly hides all Adobe Commerce errors behind the 503 Service Unavailable error.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/setup/application-modes
    quotes:
      - 'Errors and exceptions are logged to the file system and are never displayed to the user'
      - 'you cannot enable or disable cache types using the Admin.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/manage-cache
    quotes:
      - 'Flush Cache Storage is equivalent to bin/magento cache:flush. Flush Magento Cache is equivalent to bin/magento cache:clean.'
      - 'Flushing a cache type purges the cache storage, which might affect other processes applications that are using the same storage.'
      - 'bin/magento cache:status'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/static-view/static-view-file-deployment
    quotes:
      - 'Production mode: Static files are not generated or cached.'
      - 'bin/magento setup:static-content:deploy'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/manage-indexers
    quotes:
      - 'bin/magento indexer:status [indexer]'
      - 'bin/magento indexer:reindex [indexer]'
      - 'This command reindexes one time only. To keep indexers up to date, you must set up a cron job.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/tutorials/admin-uri
    quotes:
      - 'bin/magento info:adminuri'
      - 'You can also view the Admin URI in <magento_root>/app/etc/env.php.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/configure-cron-jobs
    quotes:
      - 'All Commerce e-mails (including order confirmation and transactional)'
      - 'Customer Alerts/Notifications (product price change, product back in stock)'
      - 'Catalog price rules'
      - 'Commerce depends on proper cron job configuration for many important system functions, including indexing.'
      - 'bin/magento cron:install [--force]'
      - 'Use --force to rewrite an existing crontab.'
      - 'magento cron:install --force has no effect on any cron jobs outside the Commerce comments.'
      - 'The second cron run must occur on or after the scheduled_at time for every task.'
      - '* * * * * /usr/bin/php /var/www/html/magento2/bin/magento cron:run'
      - 'You must run cron twice: the first time to discover tasks to run and the second time'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/set-mode
    quotes:
      - 'All Magento CLI commands must be run by the file system owner.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Sales/etc/config.xml
    quotes:
      - '<async_sending>0</async_sending>'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/performance-best-practices/configuration
    quotes:
      - 'Enabling the Asynchronous email notifications setting moves processes that handle checkout and order processing email notifications to the background.'
      - 'Stores > Settings > Configuration > Sales > Sales Emails > General Settings > Asynchronous Sending'
order: 1
---

Many Magento faults come from three things: a cache, an index, or a cron job that stopped. Check those before you change code. Run every `bin/magento` command as the user that owns the files,[^11] or you add a permissions fault to the one you have.

## "There has been an error processing your request"

The page hides the real error and may show an "Error log record number".[^1] The details are in a file with that number under `var/report/`.[^2] The other two places to look are `var/log/exception.log` and `var/log/system.log`.[^3] In production mode, errors go only to files, never to the visitor.[^5]

On Adobe Commerce on cloud, Fastly shows a plain 503 page instead of the error. Adobe has steps for [reaching the store without Fastly](https://experienceleague.adobe.com/en/docs/commerce-knowledge-base/kb/how-to/display-magento-error-report-number-instead-of-fastly-503-error-on-cloud) to see the number.[^4]

## A change does not show

First, ask what changed:

| What changed | What to do |
|---|---|
| A setting, block or page | Run `bin/magento cache:clean`, the same as **Flush Magento Cache** in the Admin[^6] |
| CSS, JavaScript or a theme file | In production mode, Magento does not build these on request. Run `bin/magento setup:static-content:deploy`,[^7] then clean the cache |
| A price, category or stock level | Check the indexes, below |

Try `cache:clean` before `cache:flush`. A flush empties the whole cache storage, including anything another application keeps there.[^6]

If nothing seems to be cached at all, run `bin/magento cache:status`. In production mode, cache types can only be switched from the command line.[^5]

## Prices, categories or search are out of date

The storefront reads much of its catalog from indexes, not from the product record you edited. Run `bin/magento indexer:status`, then `bin/magento indexer:reindex` for what is behind. A reindex works once. If the same index falls behind again, the cause is cron.[^8]

## Cron is not running

Cron reindexes the catalog, applies catalog price rules and sends newsletters and stock alerts.[^10] When it stops, the storefront stays up, so the fault can go unnoticed for days.

1. Run `crontab -l` as the file owner. You should see a line that runs `bin/magento cron:run` every minute.
2. If it is missing, run `bin/magento cron:install`. Other cron lines of that user are kept. Add `--force` only to rewrite Magento's own block.
3. To test by hand, run `bin/magento cron:run` twice, a few minutes apart. The first run schedules the tasks. The second carries out those whose time has come.

The schedule, the commands and the need for two runs are from Adobe's cron guide.[^10] The guide also lists all email as cron's work, but order emails do not wait for it by default: **Asynchronous Sending** is off.[^12] If it is on, under **Stores > Settings > Configuration > Sales > Sales Emails > General Settings**,[^13] order emails stop with cron too. If it is off and they do not arrive, look at the mail server.

## The admin address returns a 404

Magento can use its own admin path, so `/admin` may not be it. Run `bin/magento info:adminuri`, or look in `app/etc/env.php`.[^9]

If the page loads but nobody can sign in, see [locked accounts and lost phones](doc:magento/admin/add-users#when-someone-cannot-sign-in).

## Other symptoms

- A tag works everywhere except checkout: [events not firing](doc:magento/troubleshoot/events-not-firing).
- Pages are slow to start: [slow loading](doc:magento/troubleshoot/slow-loading).
