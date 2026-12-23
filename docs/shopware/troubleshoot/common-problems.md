---
title: Common problems
summary: "Shopware 6 faults that are not about speed or tracking: changes that do not show, background jobs that stall, broken scripts, and an extension that takes the shop down."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/framework/caching/index.md
    quotes:
      - 'To clear all caches, you can execute the `cache:clear:all` command, which clears the HTTP-Cache and the object caches'
      - "The `cache:clear` command on the other hand will only clear the object caches, but won't invalidate the HTTP-Cache."
      - "the `cache:clear:http` command will clear the complete HTTP-Cache, but won't invalidate the object caches"
      - 'runs every 5 minutes (default setting)'
      - 'You can also manually invalidate the cache entries that are marked for delayed invalidation by running the `cache:clear:delayed` command'
      - "If your caches don't seem to be invalidated at all, please ensure that the scheduled tasks are running correctly."
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-settings-cache/snippet/en.json
    quotes:
      - '"mainMenuItemGeneral": "Caches & indexes"'
      - '"clearCachesButton": "Clear cache"'
      - 'Use this option to make changes to your shop data immediately visible without having to wait for the automatic cache refresh'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/themes/styling/add-css-js-to-theme.md
    quotes:
      - 'you need to compile your theme by running the `bin/console theme:compile` command'
      - 'JavaScript cannot be compiled by PHP'
      - 'by running the command `shopware-cli project storefront-build` your custom JS plugin is loaded'
  - url: https://docs.shopware.com/en/shopware-6-en/settings/saleschannel
    quotes:
      - 'In the Theme tab you can assign a theme to your sales channel.'
  - url: https://github.com/shopware/docs/blob/main/guides/hosting/infrastructure/message-queue.md
    quotes:
      - 'By default, tasks in Shopware are stored in the database and processed via the browser as long as you are logged into the Administration.'
      - 'It is recommended to run one or more `messenger:consume` workers.'
      - 'If you have configured the cli-worker, you should turn off the admin worker'
      - 'enable_admin_worker: false'
      - 'Make sure to set up the CLI worker also for the failed queue.'
  - url: https://github.com/shopware/docs/blob/main/guides/hosting/infrastructure/scheduled-task.md
    quotes:
      - '*/5 * * * * /usr/bin/php /var/www/html/bin/console scheduled-task:run --no-wait'
      - '`bin/console scheduled-task:list` shows the next execution, the last execution, the run interval and the status of every task.'
      - 'The scheduler does not select rows with status `failed`.'
      - 'Available starting with Shopware 6.7.2.0. ::: You can schedule a scheduled task with the command'
      - 'bin/console scheduled-task:schedule log_entry.cleanup --immediately'
      - '| shopware.sitemap_generate | 86400 |'
      - '| product_export_generate_task | 60 |'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/storefront/javascript/add-javascript-as-script-tag.md
    quotes:
      - 'Otherwise, the core JS functionalities of the Storefront will be overwritten and will stop working.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Plugin/Command/Lifecycle/PluginDeactivateCommand.php
    quotes:
      - "name: 'plugin:deactivate', description: 'Deactivates a plugin',"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Plugin/Command/PluginListCommand.php
    quotes:
      - "name: 'plugin:list', description: 'Lists all plugins',"
  - url: https://github.com/shopware/docs/blob/main/guides/hosting/infrastructure/filesystem.md
    quotes:
      - '**Theme or plugin assets are missing after the switch.**'
      - 'Run `bin/console asset:install` and `bin/console theme:compile` so they are written to the new storage.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Maintenance/SalesChannel/Command/SalesChannelMaintenanceDisableCommand.php
    quotes:
      - "name: 'sales-channel:maintenance:disable',"
      - 'extends SalesChannelMaintenanceEnableCommand'
  - url: https://github.com/shopware/docs/blob/main/guides/hosting/installation-updates/performing-updates.md
    quotes:
      - 'bin/console sales-channel:maintenance:enable --all'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-sales-channel/snippet/en.json
    quotes:
      - 'In maintenance mode the Sales Channel will be invisible to visitors. However, you will be able to access it, using white listed IPs.'
  - url: https://github.com/shopware/docs/blob/main/guides/development/tooling/shopware-toolbox.md
    quotes:
      - 'When you override a Twig block with `sw_extends`, the override can silently become outdated.'
  - url: https://github.com/shopware/docs/blob/main/guides/hosting/configurations/observability/logging.md
    quotes:
      - 'The log files are located in the `var/log` directory of your Shopware installation.'
  - url: https://github.com/shopware/docs/blob/main/concepts/framework/http_cache.md
    quotes:
      - 'listing pages cannot guarantee strict, immediate consistency under caching'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Adapter/Asset/AssetInstallCommand.php
    quotes:
      - "name: 'assets:install',"
order: 1
---

Some problems have their own pages:

- Slow pages: [slow loading](doc:shopware/troubleshoot/slow-loading)
- Content that jumps: [layout shift](doc:shopware/troubleshoot/layout-shift)
- Missing analytics data: [events not firing](doc:shopware/troubleshoot/events-not-firing)
- Nobody can log in: [get back in](doc:shopware/admin/add-users#get-back-in-from-the-command-line)
- "Missing permission" errors: [fix a role](doc:shopware/admin/roles#fix-missing-permission-errors)

## A change is not visible

Which command you need depends on what you changed:

| You changed | Run |
|---|---|
| A template | `bin/console cache:clear:all` |
| SCSS in a theme | `bin/console theme:compile`[^3] |
| JavaScript in a theme or plugin | `shopware-cli project storefront-build`, because PHP cannot compile it[^3] |

**`cache:clear` alone is the usual trap.** It clears the internal caches but leaves the stored pages, so visitors keep the old version. `cache:clear:http` does the opposite, and `cache:clear:all` does both.[^1] Without command-line access, use **Clear cache** under **Settings > System > Caches & indexes**.[^2]

If the change shows in one shop and not in another, check the **Theme** tab of the sales channel. Themes are assigned to each channel separately.[^4]

## Changes appear late, or background jobs do not run

**Symptoms:** edited products show old data for minutes or hours, the sitemap or product feed is out of date, or imports stay in the queue.

A delay of up to about five minutes is normal. Shopware collects cache updates and applies them in a scheduled task that runs every 5 minutes.[^1] To apply them now, run `bin/console cache:clear:delayed`,[^1] or use **Refresh cache** in the admin.[^2] Category and search pages can stay behind for longer, because Shopware does not catch every listing that a change affects.[^16]

If the delay is longer, the tasks are not running. **Out of the box, background work is done only while someone has the admin open in a browser.**[^5] The shop works by day and falls behind at night. On a live shop:

1. Run `messenger:consume` permanently, with systemd or Supervisor.[^5] Include the failed queue.
2. Run the scheduler from cron, for example every five minutes:[^6]
   ```bash
   */5 * * * * /usr/bin/php /var/www/html/bin/console scheduled-task:run --no-wait
   ```
3. Set `shopware.admin_worker.enable_admin_worker` to `false`, so the browser stops doing the same work.[^5]

`bin/console scheduled-task:list` shows the status of each task. One marked `failed` is not picked up again by itself. After fixing the cause, restart it with `bin/console scheduled-task:schedule <name> --immediately`, available from 6.7.2.0.[^6]

## An extension broke the shop or the admin

Deactivate it from the command line, which does not need the admin:

```bash
bin/console plugin:list
bin/console plugin:deactivate ExtensionName
bin/console cache:clear:all
```

Use the name from the list.[^8][^9] These commands are for plugins. If you cannot tell which one is at fault, look at the newest file in `var/log` first.[^15]

## Menus, cart or search stopped responding

If this began after a theme or plugin change, a template block was probably replaced without `{{ parent() }}`. In the head template, that removes Shopware's own JavaScript.[^7] Add the call and clear all caches.

After an update, compare your overrides with the new templates. An override keeps the old code and gives no warning when the original changes.[^14]

## The shop has no styling after a move or deployment

The compiled theme files are probably missing. Run `bin/console assets:install`[^17] and `bin/console theme:compile`,[^10] then clear all caches.

## Visitors see a maintenance page

Maintenance mode is set per sales channel, and people on the allowed IP list do not see it.[^13] That makes it easy to forget after an update. Turn it off with `bin/console sales-channel:maintenance:disable --all`,[^11] the counterpart of the command used before updates.[^12]
