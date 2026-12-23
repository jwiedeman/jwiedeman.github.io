---
title: Common problems
summary: "Where Craft writes its errors, and fixes for missing emails, rejected forms, stuck jobs, stale pages and failed updates."
status: proven
checked: 2026-12-22
sources:
  - url: https://craftcms.com/docs/5.x/system/logging.html
    quotes:
      - "By default, Craft writes log files to the storage/logs/ directory."
      - "web-[Y-m-d].log: logs generated from front-end web requests"
      - "queue-[Y-m-d].log: logs generated from running queue jobs"
      - "low-level PHP errors are logged to phperrors.log"
      - "other exceptions are hidden from the front-end, and only available by examining logs"
  - url: https://craftcms.com/knowledge-base/what-dev-mode-does
    quotes:
      - "devMode is intended only for local development. Never enable it on a public server."
      - "including private security credentials, user data, and password reset codes"
  - url: https://craftcms.com/docs/5.x/reference/config/general.html
    quotes:
      - "Safe Mode disables all plugins and application config that can alter Craft's expected default behavior."
      - "CRAFT_SAFE_MODE=true"
      - "Whether CSRF values should be injected via JavaScript for greater cache-ability."
      - "Whether generated URLs should omit index.php"
      - "This can only be possible if your server is configured to redirect would-be 404s to index.php"
      - "false Defined by GeneralConfig::$omitScriptNameInUrls"
      - "CRAFT_OMIT_SCRIPT_NAME_IN_URLS=true"
      - "Configures Craft to send all system emails to either a single email address or an array of email addresses"
      - "Whether Craft should create a database backup before applying a new system update."
  - url: https://craftcms.com/knowledge-base/why-doesnt-craft-send-emails
    quotes:
      - "Sendmail is the default option"
      - "we recommend this as the most reliable built-in option"
  - url: https://craftcms.com/knowledge-base/troubleshooting-email-errors
    quotes:
      - "go to Settings → Email, scroll down to the bottom of the page, and press Test"
      - "php craft mailer/test"
  - url: https://craftcms.com/docs/5.x/development/forms.html
    quotes:
      - "Tokens can still be captured within {% cache %} tags"
      - "Any time a CSRF token is generated during a request, Craft sends no-cache headers"
      - "All POST requests are made through forms or Ajax, and require an action parameter and CSRF token."
  - url: https://craftcms.com/knowledge-base/resolving-failed-queue-jobs
    quotes:
      - "If Craft doesn’t see any activity from a job after 300 seconds (five minutes), its process is terminated and it is marked as “Failed”"
      - "This job is particularly sensitive to memory limitations and execution time limits"
  - url: https://craftcms.com/docs/5.x/system/queue.html
    quotes:
      - "At the end of every site request, Craft checks whether the queue contains waiting jobs."
      - "Users with the Queue Manager permission can view information about the queue from the Utilities section"
      - "php craft queue/run"
      - "For control panel requests, the JavaScript bundle included on every page performs a similar request"
      - "Long-running processes must be restarted to pick up code and schema changes after a deployment or migration!"
  - url: https://craftcms.com/docs/5.x/reference/twig/tags.html
    quotes:
      - "Your template caches will automatically clear when any elements (entries, assets, etc.) within the tags are saved or deleted."
      - "php craft invalidate-tags/template"
      - "If you change template code within a {% cache %} that uses a custom key, existing template caches will not automatically be purged."
  - url: https://craftcms.com/knowledge-base/cloud-static-caching
    quotes:
      - "As with Craft’s template caches system, there is not currently a mechanism in place to invalidate caches that would contain elements with a future Post Date."
  - url: https://craftcms.com/knowledge-base/failed-updates
    quotes:
      - "memory_limit is at least 256M, and max_execution_time is at least 120"
      - "your vendor/ folder will be in a partially updated state"
      - "first import the database backup that Craft saved in storage/backups/ before running the migration"
      - "you will find your previous composer.json and composer.lock files in storage/composer-backups/"
  - url: https://craftcms.com/knowledge-base/deployment-best-practices
    quotes:
      - "Perform Craft updates locally and commit changes to composer.lock after running migrations and testing."
      - "Run php craft up to apply pending Craft, plugin, and content migrations, as well as project config changes"
  - url: https://github.com/craftcms/craft/blob/5.x/config/general.php
    quotes:
      - "Prevent generated URLs from including"
      - "->omitScriptNameInUrls()"
  - url: https://github.com/yiisoft/yii2/blob/2.0.56/framework/web/Controller.php
    quotes:
      - "!$this->request->validateCsrfToken()"
      - "Unable to verify your data submission."
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/services/Composer.php
    quotes:
      - "Backs up the composer.json and composer.lock files to `storage/composer-backups/`"
order: 1
---

## Read the real error first

A visitor sees only a plain error page, because Craft keeps the details of most errors in its logs. They are in `storage/logs/`: `web-` and the date for page requests, `queue-` for background jobs, and `phperrors.log` for errors in PHP itself.[^1]

Do not switch on `devMode` on the live site to see the message. It can show visitors security credentials, user data and password reset codes.[^2] Reproduce the fault in a development copy instead.

To find out whether a plugin is to blame, set `CRAFT_SAFE_MODE=true` in the `.env` file of a development or staging copy. It turns off every plugin and any custom application config at once.[^3]

## Emails do not arrive

1. In the control panel, open **Settings → Email** and press **Test** at the bottom. If settings are locked, run `php craft mailer/test`.[^5]
2. If the test reports an error, look in today's log for the reason.
3. If it reports success and nothing arrives, the server accepted the message and lost it. Craft uses the server's `sendmail` by default. Change the transport to SMTP, which the vendor calls the most reliable built-in choice, or use a mail service's plugin.[^4]
4. If every message goes to one odd address, look for `testToEmailAddress` in the config. It redirects all system email and is meant for testing.[^3]

## A form is rejected

"Unable to verify your data submission" usually means that the form's security token is missing or out of date.[^14] Craft requires a token with every POST request. It tells caches not to keep a page that contains one, but a form inside a `{% cache %}` block still stores the first visitor's token.[^6]

Move the form out of the block, or write the field as `{{ csrfInput({ async: true }) }}`. The `asyncCsrfInputs` setting does that for every form.[^3] The page then fetches the token by JavaScript, so it can be cached safely.

## Background jobs are stuck

Image resizing, search indexing and bulk saves run in a queue. By default a visitor's browser starts it, at the end of a page request, and pages in the control panel do the same.[^8] A quiet site, or one served entirely from a CDN cache, may therefore leave jobs waiting.

Run the queue from the server instead, with `php craft queue/run` on a schedule. If you use a permanent worker, restart it after every deployment, because it keeps running the old code.[^8]

A job with no activity for five minutes is marked as failed. Image jobs are especially sensitive to PHP's memory and time limits.[^7] People with the Queue Manager permission can see jobs under **Utilities**.[^8]

## An edit or a scheduled entry does not show

Saving an entry clears the template caches that contain it.[^9] Three cases slip through:

- **A scheduled entry.** Nothing clears a cache at the moment a future post date arrives.[^10] Give lists that show scheduled content a short life, such as `{% cache for 15 minutes %}`.
- **A changed template.** A cache with its own key keeps the old markup. Run `php craft invalidate-tags/template` after deploying.[^9]
- **A CDN or full-page cache** outside Craft. Clear it separately.

## An update failed

Update in development, commit `composer.lock`, and run `php craft up` when you deploy.[^12] Updating through the control panel of a live site is where most of the trouble below comes from.

| What happened | What to do |
|---|---|
| Memory or time ran out | The `vendor/` folder is half updated. Raise `memory_limit` to 256M and `max_execution_time` to 120, then run `composer update` |
| A migration failed | Import the backup from `storage/backups/`, restore the previous `composer.json` and `composer.lock` from `storage/composer-backups/`, then run `composer install` |

Both recoveries follow Craft's own guide.[^11] It was written for Craft 3, but Craft 5 still keeps the Composer backups in the same place.[^15] The database backup exists only if `backupOnUpdate` is still on, which it is by default.[^3]

## "index.php" appears in links

Craft leaves `index.php` in the links it generates unless `omitScriptNameInUrls` is on, and the setting is off by default.[^3] The config file of a new Craft 5 project turns it on,[^13] so check whether yours has lost that line. One page with two addresses also splits your page reports.

Set `CRAFT_OMIT_SCRIPT_NAME_IN_URLS=true`. The server must send requests for missing files to `index.php`, or every page but the home page will return a 404.[^3]

## Other symptoms

- Settings is read-only: [this is usually deliberate](doc:craft-cms/admin/access-overview#why-settings-is-locked-on-the-live-site).
- Tags or events are missing: [events not firing](doc:craft-cms/troubleshoot/events-not-firing).
- Pages are slow: [slow loading](doc:craft-cms/troubleshoot/slow-loading).
