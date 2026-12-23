---
title: Slow loading
summary: Check that the server is not running in development mode, stop the theme from sending original photos, and put a cache in front, because Bolt builds every page anew.
status: proven
checked: 2026-12-22
applies_to: Bolt 6
sources:
  - url: https://github.com/bolt/project/blob/HEAD/.env
    quotes:
      - "APP_ENV=dev APP_SECRET=!ChangeMe!"
      - 'Run "composer dump-env prod" to compile .env files for production use'
  - url: https://github.com/bolt/docs/blob/5.2/docs/configuration/introduction.md
    quotes:
      - "Set <code>APP_ENV=prod</code> and <code>APP_DEBUG=0</code> in <code>.env</code> on production servers!"
  - url: https://github.com/bolt/docs/blob/5.2/docs/debugging/debug-bar.md
    quotes:
      - "you'll see the Symfony profiler bar at the bottom of all pages of both the frontend and the backend"
      - "used queries"
  - url: https://github.com/bolt/themes/blob/HEAD/base-2021/record.twig
    quotes:
      - '<img src="{{ record|image }}" class="absolute left-0 top-0 w-full h-full z-0 object-cover" />'
  - url: https://github.com/bolt/core/blob/6.1.10/src/Entity/Field/ImageField.php
    quotes:
      - "public function __toString(): string { return (string) $this->getPath(); }"
  - url: https://github.com/bolt/themes/blob/HEAD/base-2021/partials/_master.twig
    quotes:
      - "https://fonts.googleapis.com/css?family=Source+Sans+Pro:400,700"
      - "https://cdn.jsdelivr.net/gh/alpinejs/alpine@v2.x.x/dist/alpine.min.js"
  - url: https://github.com/bolt/project/blob/HEAD/config/bolt/config.yaml
    quotes:
      - "caching: related_options: 3600 canonical: 60 formatter: 60 selectoptions: 3600 content_array: ~ frontend_menu: 3600 backend_menu: 3600"
      - "Save files in the thumbs/ folder, so subsequent requests will serve file directly."
      - "save_files: true"
  - url: https://github.com/bolt/docs/blob/5.2/docs/performance/request-cache/symfony-proxy.md
    quotes:
      - "find the `caching:` key, and enabling the `request` parameter"
      - "http://symfony.com/doc/2.8/http_cache.html"
  - url: https://symfony.com/doc/6.4/http_cache.html
    quotes:
      - "Use the framework.http_cache option to enable the proxy for the prod environment"
      - "But being written in PHP, it cannot be as fast as a proxy written in C."
  - url: https://symfony.com/doc/6.4/reference/configuration/framework.html
    quotes:
      - "default_ttl type: integer default: 0"
      - "private_headers type: array default: ['Authorization', 'Cookie']"
      - "For 'short', a concise trace of the main request will be added as an HTTP header."
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/ImageController.php
    quotes:
      - "return sprintf( '%d_%d_%d_%s_%s', $this->parameters['w'] ?? 0,"
      - "$cacheFile = $this->server->makeImage($filename, $this->parameters);"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Utils/ThumbnailHelper.php
    quotes:
      - "return implode('×', array_filter([$width, $height, $quality, $fit, $location]));"
      - "return sprintf('/thumbs/%s%s', $paramString, $filename);"
  - url: https://github.com/thephpleague/glide-symfony/blob/master/src/Responses/SymfonyResponseFactory.php
    quotes:
      - "$response->setPublic(); $response->setMaxAge(31536000);"
  - url: https://github.com/bolt/docs/blob/5.2/docs/twig-components/method/cache.md
    quotes:
      - "The cache tag is part of the CacheExtension which is not installed by default."
      - "$ composer require twig/cache-extra"
  - url: https://symfony.com/doc/6.4/configuration.html
    quotes:
      - "After running this command, Symfony will load the .env.local.php file to get the environment variables and will not spend time parsing the .env files."
order: 3
---

Work through these in order. The first two cost nothing. If the wait is before the page starts to arrive, see [time to first byte](doc:concepts/web-performance/ttfb). If it is the main picture, see [largest contentful paint](doc:concepts/web-performance/lcp).

## Turn off development mode

A new project ships with `APP_ENV=dev`.[^1] In that mode Symfony collects debugging data on every request and shows a toolbar at the bottom of each page.[^3] If you see that bar on the live site, this is your problem, and it also shows visitors your queries and settings.

On the server, set both values,[^2] then compile them and clear the cache:

```bash
# in .env.local
APP_ENV=prod
APP_DEBUG=0
```

```bash
composer install --no-dev --optimize-autoloader
composer dump-env prod
bin/console cache:clear
```

After `dump-env`, changes to the `.env` files do nothing until you run it again.[^15]

## Stop sending original photos

The single-item page of `base-2021` prints the top picture with `{{ record|image }}`.[^4] That is the address of the uploaded file itself.[^5] If an editor uploads a 6 MB photo, every visitor downloads 6 MB.

In your copy of the theme, change that line in `record.twig`:

```twig
<img src="{{ record|thumbnail(1600, 700, fit='crop') }}"
     fetchpriority="high" alt=""
     class="absolute left-0 top-0 w-full h-full z-0 object-cover">
```

Do not add `loading="lazy"` to this one. For pictures further down, do. The same theme also loads a font from Google and a script from jsDelivr on every page.[^6] Host both yourself.

## Cache whole pages

Bolt caches parts of a page, such as menus and the options of select fields, for a time in seconds set under `caching` in `config/bolt/config.yaml`.[^7] The page itself is built again for each visitor.

Bolt's documentation still describes a `caching: request` setting and a `performance` section.[^8] Ignore it. It refers to the Symfony version of Bolt 3, and the current settings file has no such key.[^7] In Bolt 6, use Symfony's own cache, for example in `config/packages/http_cache.yaml`:

```yaml
when@prod:
    framework:
        http_cache:
            default_ttl: 300
            trace_level: short
```

`default_ttl` is needed because it is 0 otherwise.[^10] We did not run this on a Bolt site, so test it:

- Request a page twice without cookies, and read the `X-Symfony-Cache` header that `trace_level` adds.
- A visitor who sends any cookie, including one from an analytics tool, counts as private by default.[^10] So most returning visitors get no benefit.
- Editors have to wait for the time to run out before a change shows. Forms and pages for logged-in users must not be cached.

A CDN or Varnish in front of the server is faster than a cache written in PHP.[^9] It can also be told which cookies to ignore.

## Thumbnails still go through PHP

The setting `save_files: true` is meant to let the web server send finished thumbnails without starting PHP.[^7] In 6.1.10 the names do not match. The page asks for a folder such as `/thumbs/400×300×80×crop/`,[^12] while the saved copy goes into `400_300_80_crop_files`.[^11] The web server finds no file and passes the request to Bolt.

The picture is not calculated again, because a finished copy is kept.[^11] But a listing with 20 pictures can still mean 20 extra PHP requests. We read this in the source and did not test it. To check, compare the folder names in `public/thumbs` with the addresses in the page.

The remedy is a CDN for `/thumbs/`. Bolt marks thumbnails as public and valid for a year,[^13] so a CDN can keep them without special rules. [Replacing an image](doc:bolt-cms/troubleshoot/common-problems#a-replaced-image-still-shows-the-old-thumbnail) then needs a new file name.

## Find slow templates

If a page is still slow, open it on a development copy and look at the number of queries in the toolbar.[^3] A count that grows with the number of items on a listing means that the template looks something up for each one, usually related items. Show fewer items per page, or wrap that part in Twig's `cache` tag, which needs `composer require twig/cache-extra` first.[^14]
