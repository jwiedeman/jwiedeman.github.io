---
title: Common problems
summary: A change that does not show, an empty slot, a blank Page Designer page, missing logs and visit counts that do not match.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-code-deployment.html
    quotes:
      - 'All templates, pipelines, scripts, and images are taken from this active version.'
      - 'You must assign custom cartridges to sites.'
      - 'selecting Administration > Site Development > Code Deployment'
      - 'To update code on these instances, replicate it from Staging.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-cartridges.html
    quotes:
      - 'On the Settings tab, enter one or more cartridge names in Cartridges, separated by colons.'
      - 'Cartridges take precedence in order from left to right.'
      - 'Click App Launcher and then select Administration > Sites > Manage Sites > site.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-content-cache.html
    quotes:
      - 'cache eviction is completed over a period of 15 minutes'
      - 'Despite multiple attempts to clear the cache, the site may retain outdated data since each clearing attempt resets the'
      - 'When data or code replication is performed, a site cache invalidation is automatically initiated.'
      - 'The page cache for remote includes and iscomponent elements aren''t automatically invalidated when the page cache for the pipeline that contains the rendering template is invalidated.'
      - 'B2C Commerce uses two caches for different kinds of content, each of which can be configured and invalidated separately.'
  - url: https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-troubleshooting-sfra.html
    quotes:
      - 'try activating a different code version and then reactivating the current code version'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-isslot.html
    quotes:
      - 'tag doesn''t render any content. An entry is written to the log file to identify this occurrence.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dev-best-practices.html
    quotes:
      - 'When a Page Designer page is rendered through dw.util.Template.render(), the generated output is limited to 3 MB.'
      - 'appearing as a blank page on the storefront'
      - 'such as a product listing bound to a category that contains a large number of products'
      - 'Because the related log is internal, the storefront gives no indication of the cause.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-log-files-overview.html
    quotes:
      - 'select Administration > Site Development > Development Setup. In the WebDAV Access section, click the Log files links.'
      - 'Custom debug and info logs are disabled by default.'
      - 'Each application server can write up to 10 MB per day into the customdebug, custominfo, customfatal, customerror, and customwarn log files.'
      - 'Logging is suspended until the next day (00:00) once the 10 MB limit has been reached.'
      - 'Production and Staging instance log files are captured daily, stored for 30 days, and then automatically deleted.'
      - 'After three days, the log files are moved into a log_archive directory'
      - 'in Greenwich Mean Time (GMT)'
      - 'One log file exists per log level, per application server.'
      - 'The debug log level is always disabled on production instances'
      - 'then selecting Administration > Operations > Custom Log Settings'
      - 'If a message appears more than 10 times in 3 minutes, it is suppressed'
      - 'The only exception is security log files, which are automatically deleted after 90 days.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-troubleshooting.html
    quotes:
      - 'If it''s a production system, note the session ID, URL, and exact time.'
      - 'use the Show Request Log to get more detailed error information'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/reports-dashboards-visits.html
    quotes:
      - 'SFRA and SiteGenesis sites use web adapter logs.'
      - 'so expect a gap'
      - 'If you switch late, new headless traffic isn''t counted.'
      - 'If you need to compare across a migration, compare orders and revenue.'
      - 'each site has its own setting'
      - 'Headless storefronts such as Storefront Next send events only after a shopper accepts tracking'
      - 'expect a large change in visits, up or down, even when real traffic hasn''t changed'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-troubleshooting-platform-performance.html
    quotes:
      - 'Code replication, code activation, and data replication clear the cache unless you specify not to in the job.'
order: 1
---

These faults come from how the platform releases code, caches pages and writes logs. For tags, see [events not firing](doc:salesforce-commerce-cloud/troubleshoot/events-not-firing). For speed, see [slow pages](doc:salesforce-commerce-cloud/troubleshoot/slow-loading).

## A change does not show on the store

This section is for SFRA and SiteGenesis. Check in this order:

1. **Active code version.** The store runs one version at a time, chosen under **Administration > Site Development > Code Deployment**. Code uploaded to any other version does nothing. On production, the new version must also have been replicated from staging.[^1]
2. **Cartridge path.** Go to **Administration > Sites > Manage Sites**, open the site and look at **Cartridges** on the **Settings** tab. Your cartridge must be listed, and it must be to the left of any cartridge it overrides.[^2]
3. **Page cache.** Clearing it takes 15 minutes. Clear it once and wait, because each new attempt starts the 15 minutes again.[^3]
4. **Included parts.** Clearing a page's cache partition does not clear the parts of that page that are fetched as remote includes. Clear their partition too.[^3]
5. **Images, CSS and JavaScript.** These sit in a separate static cache, which you clear separately.[^3]

If a sandbox still shows old code, activate another version and then activate yours again. Salesforce suggests this itself.[^4]

A replication starts a cache clear by itself, unless the job is set not to.[^10] So a store can show old and new pages side by side for a while after a release.

## A content slot is empty

A template can name a slot that nobody has set up in Business Manager. The tag then prints nothing, and the only sign is an entry in the log.[^5] Compare the slot ID in the template with the one in Business Manager on **that** instance.

## A Page Designer page is blank

A page built in Page Designer can produce at most 3 MB of HTML. Above that, shoppers get a blank page with no message. A common cause is a product list tied to a very large category.[^6] Choose a narrower category or show fewer products. If the page is still blank, open a case with Salesforce, because the log entry for this is internal to them.

## Logs are missing or stop partway through the day

Log files are under **Administration > Site Development > Development Setup**, through the **Log files** link.[^7]

| What you see | Reason |
|---|---|
| Your debug or info messages never appear | Both levels are off until you turn them on under **Administration > Operations > Custom Log Settings**. Debug stays off on production |
| Custom logging stops during the day | Each server writes up to 10 MB a day to each custom log, then stops until midnight GMT |
| An error or warning that repeats is missing | After 10 times in 3 minutes, the same message is held back for a while |
| Files older than three days are gone | They were moved to the `log_archive` folder |
| Files older than 30 days are gone | Staging and production delete them. Security logs are kept for 90 days. Development and sandboxes do not promise to keep any |

All rows come from Salesforce's log guide.[^7] Each level has its own file on each server,[^7] so noisy debug messages do not crowd out errors. Many different error messages can, so fix the noisy ones before you look for a rare one.

For an error on production, write down the session ID, the address and the exact time, which let you find the matching log entry. On other instances, use **Show Request Log**.[^8]

## Visits do not match another tool

Reports & Dashboards counts visits on SFRA from server logs. Google Analytics counts them in the browser. Salesforce tells you to expect a gap.[^9]

Expect a jump or a fall after a move to PWA Kit or Storefront Next, even if real traffic is the same.[^9] Those storefronts send events instead, and each site has a setting, **Source for Activities**, for which source to read. If nobody changed it at launch, the new traffic is not counted. Storefront Next also leaves out everyone who does not accept tracking.[^9] Compare orders and revenue across the move, not visits.
