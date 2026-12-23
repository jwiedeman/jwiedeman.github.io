---
title: Common problems
summary: Tags or template changes that do not appear, templates that fail only in development, stuck thumbnails, late scheduled posts and errors after an upgrade to Bolt 6.
status: proven
checked: 2026-12-22
applies_to: Bolt 6
sources:
  - url: https://symfony.com/doc/6.4/reference/configuration/twig.html
    quotes:
      - "auto_reload type: boolean default: %kernel.debug%"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Configuration/Config.php
    quotes:
      - "// Verify if timestamps are unchanged. If not, invalidate cache."
      - "'.env.local',"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/Backend/ClearCacheController.php
    quotes:
      - "'command' => 'cache:clear', '--no-warmup' => true,"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Menu/BackendMenuBuilder.php
    quotes:
      - "$menu->getChild('Maintenance')->addChild('Clear the cache', ["
      - "$menu->getChild('Maintenance')->addChild('Extensions', ["
      - "$menu->getChild('Maintenance')->addChild('Log viewer', ["
  - url: https://github.com/bolt/project/blob/HEAD/config/packages/twig.yaml
    quotes:
      - "strict_variables: '%kernel.debug%'"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/Frontend/ListingController.php
    quotes:
      - "'records' => $records,"
  - url: https://github.com/bolt/core/blob/6.1.10/src/TemplateChooser.php
    quotes:
      - "// Second candidate: Content record has a templateselect field, and it's set."
      - "// Third candidate: defined specifically in the content type."
      - "// Fourth candidate: a template with the same filename as the name of"
      - "// Fifth candidate: Theme-specific config.yml file."
      - "// Sixth candidate: global config.yml"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/ImageController.php
    quotes:
      - "'cache' => $this->getPath($request, 'cache', true, 'thumbnails'),"
  - url: https://github.com/thephpleague/glide/blob/4.2.1/src/Server.php
    quotes:
      - "$cachedPath = hash('xxh3', $sourcePath . '?' . http_build_query($params));"
      - "if ($this->cacheFileExists($path, $params) === true) { return $cachedPath; }"
  - url: https://github.com/thephpleague/glide-symfony/blob/master/src/Responses/SymfonyResponseFactory.php
    quotes:
      - "$response->setPublic(); $response->setMaxAge(31536000);"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Utils/ThumbnailCacheClearer.php
    quotes:
      - "$path = $this->config->getPath('thumbs');"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Event/Subscriber/TimedPublishSubscriber.php
    quotes:
      - "KernelEvents::REQUEST => [['onKernelRequest', self::PRIORITY]],"
      - "WHERE status = \\'timed\\' AND published_at < :now"
      - "'Failed to publish/depublish timed content'"
  - url: https://github.com/bolt/core/blob/6.1.10/UPGRADING.md
    quotes:
      - "we have dropped database migrations from this application"
      - "Validate that your database is in sync with the code by running `bin/console doctrine:migrations:diff`."
      - "The `bolt_log` table has four columns (`context`, `extra`, `user` and `location`) which will be changed from `longtext` to `json`, which requires action on your part."
      - "In order to upgrade, you will need to squash your existing migrations."
      - "DoctrineMigrations: '%kernel.project_dir%/migrations'"
      - "(tested with MariaDB only)"
      - "we recommend to make a backup before trying the upgrade"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/Backend/ExtensionsController.php
    quotes:
      - "#[Route(path: '/extensions', name: 'bolt_extensions')]"
      - "#[Route(path: '/extensions/{name}', name: 'bolt_extensions_view', requirements: ['name' => '.+'])]"
  - url: https://github.com/bolt/docs/blob/5.2/docs/debugging/index.md
    quotes:
      - "In the production environment, the log is available in `var/log/prod.log`."
  - url: https://github.com/bolt/docs/blob/5.2/docs/howto/making-sure-htaccess-works.md
    quotes:
      - "it _is_ a hard requirement for using Bolt"
      - "Apache ignores the `.htaccess` file because of the following Apache configuration `AllowOverride none`."
  - url: https://github.com/bolt/core/blob/6.1.10/src/Configuration/PathResolver.php
    quotes:
      - "'var' => '%site%/var', 'cache' => '%var%/cache',"
  - url: https://github.com/bolt/core/blob/6.1.10/templates/pages/extensions.html.twig
    quotes:
      - "data-modal-title=\"{{ 'extensions.message_not_implemented'|trans }}\""
      - "{{ 'extensions.button_disable'|trans }}"
  - url: https://symfony.com/doc/6.4/configuration.html
    quotes:
      - "After running this command, Symfony will load the .env.local.php file to get the environment variables and will not spend time parsing the .env files."
  - url: https://github.com/bolt/core/blob/6.1.10/src/Command/ExtensionsListCommand.php
    quotes:
      - "$io->table(['Package name', 'Class', 'Extension name'], $rows);"
order: 1
---

Start with the log. In production it is `var/log/prod.log`.[^15] The admin has one too, under **Maintenance → Log viewer**.[^4]

## A tag does not appear on the page

If it is wrapped in a check for `prod`, the server is probably still running as `dev`, which is what a new project ships with. [Add scripts and tags](doc:bolt-cms/setup/add-scripts) shows the setting.

If it appears on some pages only, those pages use a template that does not extend `_master.twig`, or the tag is in a single template. Bolt picks the template for an item in this order: the one chosen in the item, the content type's setting, a file named after the content type, the theme's setting, the site's setting.[^7]

## A template change does not show up

In production, Twig does not look for changed templates.[^1] Run `bin/console cache:clear`, or use **Maintenance → Clear the cache** in the admin,[^4] which runs the same command.[^3]

Changes to Bolt's own YAML files and to `.env` need no such step. Bolt compares the file dates and clears the cache itself.[^2] The exception is a server where `composer dump-env` was run: Symfony then reads `.env.local.php` and ignores the `.env` files,[^19] so run it again. If the old page is still there after that, the copy comes from a CDN or [page cache](doc:bolt-cms/troubleshoot/slow-loading#cache-whole-pages).

## A template works in production and fails in development

With debugging on, Twig stops at a variable that does not exist. With debugging off, it prints nothing and carries on.[^5] So the error message is right, and production is hiding the fault.

The usual case is `record` on a listing, where only `records` exists.[^6] Test for it first:

```twig
{% if record is defined and record %}
  {{ record|title }}
{% endif %}
```

## A replaced image still shows the old thumbnail

Bolt saves finished thumbnails in `var/cache/thumbnails`.[^8][^17] The saved copy is found by file name and size, not by date, and is used as long as it exists.[^9] So if you upload a new picture under the old name, the old thumbnail stays.

`bin/console cache:thumbs` is not enough, because it only empties the public `thumbs` folder.[^11] Delete the other one as well:

```bash
bin/console cache:thumbs
rm -rf var/cache/thumbnails
```

Browsers and CDNs are told to keep thumbnails for a year,[^10] so returning visitors may still see the old one. Uploading under a new file name avoids all of this. This section comes from reading the source, not from a test.

If the picture has the wrong shape, see [thumbnails that ignore the crop](doc:bolt-cms/troubleshoot/layout-shift#say-crop-or-the-size-is-only-a-maximum).

## A scheduled post goes live late

Bolt has no clock of its own. It checks for due posts when a request reaches PHP.[^12] On a quiet site, or behind a CDN that answers every request, nothing happens until somebody gets through. Have a cron job request an uncached page every few minutes, for example the login page.

If the status update fails, the visitor sees nothing and the reason is only logged at debug level.[^12]

## An extension breaks the site or loads a tag twice

**Maintenance → Extensions** lists extensions and their details.[^14] Its buttons to disable or remove one only open a "not implemented" message.[^18] Find the package name with `bin/console extensions:list`,[^20] then remove it with Composer:

```bash
composer remove vendor/package
```

If the console no longer starts either, run the same command with `--no-scripts` and delete `var/cache/prod`.

## Every page except the home page gives a 404

URL rewriting is not working, and Bolt cannot do without it. On Apache the usual cause is `AllowOverride None`, which makes the server ignore Bolt's `.htaccess`.[^16] Set it to `All` for the site's folder. Check also that the web root is the `public` folder, not the project folder.

## Database errors after an upgrade to Bolt 6

Bolt 6 no longer brings its own database migrations.[^13] `composer update` changes the code, but the tables stay as they were. Do this on a copy, with a backup:

1. Point `config/packages/doctrine_migrations.yml` at a `migrations` folder in your project, as the upgrade notes show.[^13]
2. Run `bin/console doctrine:migrations:diff`. It writes a migration with the differences.
3. Read it before you run it. Four columns of the `bolt_log` table change from text to JSON, so either empty that table first or convert it.[^13]
4. Combine your old migrations into one, as the upgrade notes describe.[^13]
5. Run `bin/console doctrine:migrations:migrate`, there and on the live server.

The [upgrade notes](https://github.com/bolt/core/blob/6.1/UPGRADING.md) have the code for the conversion. It was tested with MariaDB only.[^13]
