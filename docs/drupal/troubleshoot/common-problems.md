---
title: Common problems
summary: "What to check when a Drupal site shows only an error sentence, ignores a change, rejects its own domain or loses modules after an upgrade."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/EventSubscriber/FinalExceptionSubscriber.php
    quotes:
      - 'The website encountered an unexpected error. Try again later.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/dblog/dblog.links.menu.yml
    quotes:
      - 'title: ''Recent log messages'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/dblog/config/install/dblog.settings.yml
    quotes:
      - 'row_limit: 1000'
  - url: https://github.com/drupal/drupal/blob/12.0.1/sites/example.settings.local.php
    quotes:
      - '$config[''system.logging''][''error_level''] = ''verbose'';'
      - 'example the database connection failed, we rely only on this value.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/system.links.menu.yml
    quotes:
      - 'title: Performance parent: system.admin_config_development'
      - 'title: ''Maintenance mode'' parent: system.admin_config_development'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/src/Controller/PerformanceController.php
    quotes:
      - '$cache_clear = $this->formBuilder()->getForm(ClearCacheForm::class);'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/src/Form/ClearCacheForm.php
    quotes:
      - '''#value'' => $this->t(''Clear all caches''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Command/CacheRebuildCommand.php
    quotes:
      - 'name: ''cache:rebuild'','
  - url: https://github.com/drupal/drupal/blob/12.0.1/sites/default/default.settings.php
    quotes:
      - 'you should specify all of the host patterns that are'
      - 'Note that any values you provide in these variable overrides will not be'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/DrupalKernel.php
    quotes:
      - 'The provided host name is not valid for this server.'
  - url: https://www.drupal.org/api-d7/node/3645774.json
    quotes:
      - 'deprecated-and-obsolete-modules-and-themes#s-search'
      - 'deprecated-and-obsolete-modules-and-themes#s-toolbar'
      - 'deprecated-and-obsolete-modules-and-themes#s-contact'
      - 'deprecated-and-obsolete-modules-and-themes#s-ban'
      - 'Sites should also check their installed modules and themes against the following list, and either uninstall the extension or require the contributed version'
      - 'do not uninstall the extension, since this would destroy the module or theme configuration.'
      - 'The status report will display errors about missing modules after upgrading.'
      - 'Drush may bypass warning and error messages that would be shown by'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/image/src/Controller/ImageStyleDownloadController.php
    quotes:
      - 'Unable to generate the derived image located at %path.'
      - 'Don''t start generating the image if the derivative already exists'
  - url: https://www.drupal.org/api-d7/node/3645755.json
    quotes:
      - 'generates a one-time login link for a user'
order: 1
---

## Only an error sentence

"The website encountered an unexpected error. Try again later." is Drupal's public text for a PHP error that nothing else handled.[^1] The real message is in the log.

1. If you can still open the administration pages, go to **Reports > Recent log messages**.[^2] It keeps about the last 1,000 entries,[^3] so on a busy site look soon.
2. If you cannot, read the PHP error log at your host.
3. If neither helps, add this line to `settings.php` for a moment. It prints the full error on the page, and works even when the database is down:[^4]

```php
$config['system.logging']['error_level'] = 'verbose';
```

Remove the line as soon as you have the message. Visitors see it too, including file paths.

## A change does not show

Open the page in a private window. If the change is there, your own browser had the old copy. If it is not, go to **Configuration > Development > Performance** and click **Clear all caches**.[^5][^6][^7] On Drupal 12 you can also run `vendor/bin/dr cache:rebuild`.[^8]

If the change is still missing, the old copy is outside Drupal, in a CDN or at the host. Purge it there. Clearing caches makes the next visits slow, so do not make a habit of it on a busy site.

A setting that goes back by itself after a deployment is something else: the deployment imported configuration over it. Export the change and commit it. If a setting has no effect at all, look for an override in `settings.php`. The administration pages do not show overridden values.[^9]

## "The provided host name is not valid for this server"

The domain is not on the list in `$settings['trusted_host_patterns']`.[^10] This happens after a site moves to a new domain or a copy is made for testing. Edit `settings.php` and list every name the site answers to, as patterns:[^9]

```php
$settings['trusted_host_patterns'] = [
  '^www\.example\.com$',
  '^example\.com$',
];
```

## Modules missing after moving to Drupal 12

Nine modules and three themes left core in Drupal 12 and became separate projects.[^11] Search, Contact and Toolbar are among them. If the site used one and the code is not there, the status report lists it as missing.[^11]

**Do not uninstall it to clear the error.** Uninstalling destroys its settings. Add the separate project with Composer instead. The right time is before the upgrade, while the site is still on 11.5.[^11] If you update with Drush, check the list by hand, because Drush may skip the warnings that the update page shows.[^11]

## Resized images are broken

Drupal makes each resized copy the first time someone asks for it.[^12] If originals load and resized copies do not, look in the log for "Unable to generate the derived image".[^12] Usual causes are a files folder the web server cannot write to, and a server rule that answers missing image files itself, so that the request never reaches Drupal.

## Nobody can log in

If the password is lost or email does not arrive, `vendor/bin/dr user:login` makes a one-time link. The command is in core from 11.5.[^13] [How access works](doc:drupal/admin/access-overview) covers the lockout after failed logins.

If visitors see an "under maintenance" page and administrators do not, someone left **Configuration > Development > Maintenance mode** on.[^5]
