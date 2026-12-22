---
title: Common problems
summary: "Template changes that do not show, a site that drops out of Google, an installer that will not start, and pages that refuse to load in a frame."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Engine/TwigTemplate.php
    quotes:
      - "if ($this->debugMode) { $this->environment->enableAutoReload(); $this->environment->setCache(false); }"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Installer/Data/locale.xml
    quotes:
      - "Useful for when problems arise which possibly have something to do with the cache."
      - "Remember clearing the cache might cause some errors when a page is reloaded for the first time."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Console/Core/CacheClearCommand.php
    quotes:
      - "$this->setName('forkcms:cache:clear')"
      - "$symfonyCacheClearCommand = $this->getApplication()->find('cache:clear');"
      - "'frontend compiled templates'"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Header/Header.php
    quotes:
      - "// in debug mode we don't want our pages to be indexed."
      - "MetaData::forName('robots', 'noindex, nofollow'), true"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/.env
    quotes:
      - "FORK_DEBUG=0"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/autoload.php
    quotes:
      - "'prod' !== $_SERVER['FORK_ENV'];"
      - "$_SERVER['FORK_DEBUG'] ?? $_ENV['FORK_DEBUG']"
      - "$dotenv->load(__DIR__ . '/.env.local');"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/ForkCMS/Bundle/InstallerBundle/Resources/views/Installer/step3.html.twig
    quotes:
      - "<code>SetEnv FORK_DEBUG 1</code>"
  - url: https://docs.fork-cms.com/documentation/detail/installation/webservers
    quotes:
      - '# fastcgi_param FORK_DEBUG "1";'
      - "simple remove the line that says: Options +FollowSymlinks -Indexes"
      - "In that case, contact your hosting provider and ask them to change the AllowOverride directive."
      - "Another common problem is that the mod_rewrite module is not enabled on your webserver"
      - '.*\.md|app\/logs\/.*|app\/config\/.*|'
  - url: https://docs.fork-cms.com/documentation/detail/getting-started/publish-your-website
    quotes:
      - "The Debug mode should be disabled on every active website, otherwise Google won't index and no caching would be used."
  - url: https://docs.fork-cms.com/documentation/detail/installation/faq
    quotes:
      - "The reason why you don't see the installer is because the url rewriting isn't working properly."
      - "Some operating systems or ftp clients hide this file by default."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Common/EventListener/ResponseSecurer.php
    quotes:
      - "'X-Frame-Options' => 'deny',"
      - "if (!$responseHeaders->has($header)) {"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/app/config/config.yml
    quotes:
      - 'path: "%site.path_www%/var/logs/%kernel.environment%/error.log"'
      - "type: rotating_file"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/bin/console
    quotes:
      - "getenv('SYMFONY_ENV') ?: 'dev'"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/app/Kernel.php
    quotes:
      - "'/var/cache/' . $this->environment;"
order: 1
---

## Template changes do not show

Fork compiles each template once and keeps the result. Outside debug mode it does not look for changes to the original.[^1] After you edit a theme or upgrade Fork, clear the cache in one of two ways:

- [[fact:fork-cms#cache_path]] → **Clear cache**.[^2] If the menu has no **Tools**, your group [lacks the permission](doc:fork-cms/admin/roles#administrators-who-cannot-clear-the-cache).
- On the server, in the root folder of the site:[^3]

```bash
php bin/console forkcms:cache:clear --env=prod
```

Do not leave out `--env=prod`. The console starts in the `dev` environment unless told otherwise,[^13] and each environment has its own cache folder.[^14] Without it, the compiled templates of the live site stay where they are.

Use Fork's command and not Symfony's own `cache:clear`. Fork's version also empties its own folders of compiled templates, translations and minified files, and then runs the Symfony one.[^3] The first page load afterwards can show an error, which Fork itself warns about.[^2] Load a few pages yourself before you walk away.

## The site has disappeared from Google

Look in the page source for `<meta name="robots" content="noindex, nofollow">`. Fork puts it on every page while debug mode is on.[^4] It is easily left on after building a site, and the site looks normal otherwise.

The documentation says to change the mode in the parameters file.[^9] In version 5.12 it comes from a server variable, `FORK_DEBUG`. Look for it in these places, and set it to `0` or remove it:

- `SetEnv FORK_DEBUG 1` in `.htaccess` or the Apache configuration[^7]
- `fastcgi_param FORK_DEBUG "1"` in the Nginx configuration[^8]
- `.env` in the root folder, where it ships as `0`,[^5] and `.env.local` beside it, if there is one[^6]

If the variable is not set at all, any environment other than `prod` counts as debug mode.[^6] So check `FORK_ENV` too.

## `/install` opens but the installer does not

Address rewriting is not working.[^10] The usual cause is that `.htaccess` was not uploaded, because many programs hide files that start with a dot.[^10] If the file is there, the server may be ignoring it: ask the host to allow it with `AllowOverride` and to check that `mod_rewrite` is on.[^8] If you get an internal server error instead, the host may forbid the `Options` line at the top of the file. The makers say you can remove it.[^8]

## A page will not load inside another site or tool

Fork sends `X-Frame-Options: deny` with every page unless something else has set that header.[^11] This protects against [clickjacking](doc:concepts/security/clickjacking), but it also blocks heatmap viewers, visual editors and previews that open your site in a frame. To let one tool in, name its address in a `frame-ancestors` policy, which [takes precedence over this header](doc:concepts/security/clickjacking#mistakes-that-leave-the-page-open). Do not remove the header everywhere.

## Something fails without a message

Read the newest error log in `var/logs/prod/`.[^12]

On Nginx, make sure visitors cannot read it too. The sample configuration in the documentation blocks `app/logs`, but not `var/logs`.[^8] Block the whole `var` folder.

## Tracking

- Page views counted twice, or an empty Analytics screen in the back end: [Google Analytics](doc:fork-cms/with/google-analytics#choose-one-option).
- Data layer values that vanish: [Google Tag Manager](doc:fork-cms/with/google-tag-manager#it-replaces-the-data-layer).
- A script that is saved but not on the page, or a consent dialog that never appears: [add scripts and tags](doc:fork-cms/setup/add-scripts).
