---
title: Common problems
summary: "How to get from a blank page, a failed update or a missing back office page to its cause, without turning on debug mode in public."
status: proven
checked: 2026-12-22
sources:
  - url: https://build.prestashop-project.org/news/2026/prestashop-9-2-2-maintenance-release/
    quotes:
      - 'regenerate the secret of each Admin API client'
      - 'change the API keys of the third-party services configured in your modules'
      - 'Never enable it on a production shop, not even for a few minutes: automated scanners can detect it almost immediately.'
      - 'use a copy of your shop in a staging or local environment, or check your server error logs'
      - 'If you have no other option, restrict debug mode with the debug cookie setting so that it is only active for you.'
      - 'An anonymous visitor could read the files of the shop through the profiler, including app/config/parameters.php'
      - 'If your shop has ever run in debug mode while reachable from the internet, consider it exposed'
      - 'rotate the secrets of app/config/parameters.php first'
      - 'generate a new key for each webservice access and delete the ones you do not know'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/AdvancedParameters/Performance/DebugModeType.php
    quotes:
      - '''Debug cookie name'''
      - 'Insert a cookie name to enable the debug mode only when this cookie is set.'
      - '''Disable all overrides'''
  - url: https://devdocs.prestashop-project.org/9/development/configuration/configuring-prestashop/
    quotes:
      - 'PrestaShop’s default settings prevent customers from seeing any server error message or debugging code.'
      - 'define(''_PS_MODE_DEV_'', true);'
      - 'The Debug mode produces a significant performance hit'
      - 'You can override constant values from this file by setting them in /config/defines_custom.inc.php.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Command/ModuleCommand.php
    quotes:
      - '->setName(''prestashop:module'')'
      - '''enable'', ''disable'', ''reset'','
  - url: https://devdocs.prestashop-project.org/9/development/architecture/cache/
    quotes:
      - 'file contains the link between the class and the declaration file. If there is a caching issue, this file can be safely deleted.'
      - 'When the store''s front-end doesn''t quite reflect your changes and emptying the browser''s cache is not effective, try emptying the following folders'
      - '/var/cache/<ENV>/smarty/compile'
  - url: https://devdocs.prestashop-project.org/9/faq/upgrade/
    quotes:
      - 'It is not flagged for update yet.'
      - 'It will happen if PHP is either too low or too high.'
      - 'check whether the table ps_access grants access to the Back Office pages'
      - 'After updating my PrestaShop to a new version, I lost access to some Back-Office pages.'
      - 'The version of PrestaShop stored in database does not match the running code.'
      - 'it would be a sign of potential issues with the database structure or data'
  - url: https://devdocs.prestashop-project.org/9/basics/keeping-up-to-date/update/post-update-checklist/
    quotes:
      - 'If some images don’t appear in the front office, try regenerating thumbnails'
      - 'Your backup is available at {admin}/autoupgrade/backup and can be restored'
  - url: https://devdocs.prestashop-project.org/9/basics/keeping-up-to-date/update/update-from-the-back-office/
    quotes:
      - 'Be careful, if you have customized email templates, activating this option may cause you to lose your modifications.'
      - 'It is also important to create a manual backup'
      - 'set to “yes” by default'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Command/RegenerateThumbnailsCommand.php
    quotes:
      - 'name: ''prestashop:thumbnails:regenerate'','
  - url: https://devdocs.prestashop-project.org/9/modules/concepts/overrides/
    quotes:
      - 'if your module overrides one of PrestaShop’s behaviors, another module will not be able to use that behavior properly'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<wording>Performance</wording>'
      - '<wording>Image Settings</wording>'
order: 1
---

Before you change anything, write down the exact PrestaShop version, the PHP version and what changed last: an update, a new module, or the PHP version at the host.

## A blank page or a 500 error

PrestaShop hides the real error from visitors by default.[^3] Read it in the server's error log at your host. It usually names a file, and a path that contains `modules/` or `override/` tells you where to look.

**Do not turn on debug mode on a live shop.** Many guides say to, and a page in PrestaShop's own documentation still explains how and warns only that it is slow.[^3] In December 2026 the project warned never to do it on a public shop, not even for a few minutes.[^1] On every version 9 release before 9.2.2, debug mode let anonymous visitors read the shop's files, including the one with the database password.[^1] Use a copy of the shop.

If a copy is impossible, limit debug mode to your own browser. In **Advanced Parameters > Performance**,[^11] set **Debug cookie name** and **Debug cookie value** first, then turn debug mode on.[^2] Turn it off when you are done.

If debug mode was ever on while the shop was public, PrestaShop says to consider the shop exposed. Update, replace the secrets in `app/config/parameters.php`, make new webservice keys and Admin API client secrets, replace the API keys stored in your modules, and review modules and employees.[^1] The [release notes](https://build.prestashop-project.org/news/2026/prestashop-9-2-2-maintenance-release/) have the full steps.

## A module broke the shop

If the back office still opens, disable the module in **Modules > Module Manager**. If it does not, use the command line in the shop's folder:[^4]

```bash
php bin/console prestashop:module disable modulename
```

Two modules that override the same core behavior cannot both work properly.[^10] To see whether an override is the cause, turn on **Disable all overrides** under **Advanced Parameters > Performance** on a test copy.[^2] If the problem goes away, look in the `override` folder for the class named in the error.

## Changes do not show

Clear the cache under **Advanced Parameters > Performance**. If you cannot reach that page, empty these folders on the server. In a live shop, `<ENV>` is `prod`:[^5]

- `var/cache/<ENV>/smarty/cache`
- `var/cache/<ENV>/smarty/compile`

If PrestaShop still loads an old class or override, delete `var/cache/<ENV>/class_index.php`. PrestaShop's documentation calls this safe.[^5]

## Before and after an update

Make your own backup as well as the one the Update Assistant offers.[^8] Two of its options can surprise you, and both are set to yes by default:[^8]

- It deactivates modules that did not come with the shop. [Tracking stops](doc:prestashop/troubleshoot/events-not-firing#the-module-is-switched-off-without-an-error) until you turn them on again.
- It regenerates the email templates, which can overwrite your own changes to them.

| Problem | Cause or fix |
|---|---|
| A new version exists but is not offered | It is not released to the Update Assistant yet, or your PHP version is too low or too high for it [^6] |
| "The version of PrestaShop stored in database does not match the running code" | A sign that the database was not fully updated earlier. Have it checked before you change the stored version number.[^6] |
| Back office pages are gone after the update | Your role probably has no record for them in the table `ps_access` [^6] |
| Product images are missing | Regenerate the thumbnails [^7] |
| The shop is broken | Restore the backup in `autoupgrade/backup`, inside your admin folder [^7] |

Thumbnails are under **Design > Image Settings**.[^11] In a large catalog, use `php bin/console prestashop:thumbnails:regenerate`,[^9] because a browser request may time out.

## You are logged out again and again

The back office ends a session when your IP address changes. [How access works](doc:prestashop/admin/access-overview#logging-in) says where to change that.
