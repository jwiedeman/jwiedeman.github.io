---
title: Common problems
summary: A change does not show, a script is missing on one site, visitors see someone else's data, or the page is never cached. Most causes are caches or themes.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/devops/
    quotes:
      - 'clears only the system cache, even when you use a filesystem-based cache pool for persistence cache'
      - 'execute the cache:clear command on every web server'
      - 'clears the system cache for the dev environment by default'
      - 'The default cache pool is named cache.tagaware.filesystem.'
      - 'The default cache pool when running Redis or Valkey is named cache.redis.'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/content_aware_cache/
    quotes:
      - 'bin/console fos:httpcache:invalidate:tag l44 c33'
      - 'bin/console fos:httpcache:invalidate:tag ez-all'
      - 'While the system purges tags whenever API is used to change data'
      - 'webserver refusing to serve the page'
      - 'Fastly has a Surrogate-Key header limit of 16 kB, and this cannot be changed.'
      - 'you can encounter problems with too long cache header on responses'
      - 'limit of 8 kB, so if you face this issue consider using Nginx instead'
      - 'A ESI fragment should never set a cookie'
      - 'Fastly cache needs to be purged (Purge-all request) to remove this flag.'
      - 'You must be able to look both at responses and headers Cohesivo sends to HTTP cache'
      - 'ibexa.http_cache.tags.header_max_length'
  - url: https://doc.ibexa.co/en/6.0/templating/design_engine/design_engine/
    quotes:
      - 'If it cannot find the required template or asset in this theme, it proceeds to the next theme in the list'
      - 'php bin/console debug:container --parameter=ibexa.design.list --format=json'
      - 'you must clear the cache (php bin/console cache:clear), even if you work in the dev environment'
  - url: https://twig.symfony.com/doc/3.x/functions/parent.html
    quotes:
      - "it's possible to render the contents of the parent block when overriding a block by using the"
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/context_aware_cache/
    quotes:
      - 'variations of cache shared only among users that have the exact same permissions'
      - 'This should be done as Ajax/JS lookup to avoid the uncached request'
  - url: https://raw.githubusercontent.com/ibexa/core/6.0/src/lib/MVC/Symfony/Controller/Content/PreviewController.php
    quotes:
      - "public const PREVIEW_PARAMETER_NAME = 'isPreview';"
      - 'self::PREVIEW_PARAMETER_NAME => true,'
  - url: https://raw.githubusercontent.com/ibexa/core/6.0/src/lib/MVC/Symfony/View/ParametersInjector/CustomParameters.php
    quotes:
      - '$event->getParameterBag()->add($customParameters);'
  - url: https://doc.ibexa.co/en/6.0/update_and_migration/from_5.0/update_to_6.0/
    quotes:
      - 'Every block without a definition is removed from the page.'
      - 'publishes a new version of each affected published content item'
      - 'By default, the command is a dry run and changes nothing.'
      - 'command removes the blocks that have no definition, such as the Personalization blocks that were left in the content'
  - url: https://doc.ibexa.co/en/6.0/release_notes/cohesivo_v6.0_deprecations/
    quotes:
      - 'No longer translated into cache tags, and no longer removed from the response.'
      - "Existing Personalization blocks aren't migrated automatically."
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/reverse_proxy/
    quotes:
      - 'By default, Cohesivo always soft purges content on reverse proxies that support it (Varnish and Fastly)'
      - 'first and subsequent requests for the content are served from cache'
      - 'the request comes without a session cookie (anonymous user)'
order: 1
---

## A change does not show

There are three caches, and `cache:clear` empties only the first.[^1]

| Cache | Holds | Clear it with |
|---|---|---|
| System | Templates and configuration | `php bin/console cache:clear --env=prod`, on every web server[^1] |
| Persistence | Data from the database | `php bin/console cache:pool:clear cache.tagaware.filesystem`[^1] |
| HTTP | Finished pages in Varnish or Fastly | `php bin/console fos:httpcache:invalidate:tag ez-all`[^2] |

With neither `--env=prod` nor `APP_ENV` set, `cache:clear` clears the development cache and leaves the live site as it was.[^1] The pool is called `cache.redis` on Redis or Valkey. Before Symfony 7.4, `cache:clear` could also take the persistence cache with it, so older deployment scripts may now miss a step.[^1]

Content edits clear the HTTP cache themselves.[^2] A changed template does not, so purge after every deployment. For a single page, use tags instead of `ez-all`: `l44` is location 44 and `c33` is content item 33.[^2]

## A script is missing on one site

Each SiteAccess has a design, which is an ordered list of themes. The first theme that contains the template wins.[^3] If the campaign site has its own `pagelayout.html.twig`, your edit to the shared one never reaches it. List the themes of each design:

```bash
php bin/console debug:container --parameter=ibexa.design.list --format=json
```

Then look for a second copy of the file under `templates/themes/`. After creating a new theme folder, clear the cache, even in development.[^3]

If the script is missing only on some page types, their template replaces the block that holds it. Add `{{ parent() }}` inside that block to keep the original content.[^4]

## A visitor sees someone else's data

Cached pages are shared by all users with the same permissions.[^5] A name, cart or user ID printed in a template is stored and shown to the next visitor. Remove it from the template and purge the HTTP cache at once. The purge only marks pages as out of date, so visitors without a session can still get the old copy while a new one is made.[^10] Request the affected pages yourself until the data is gone. Then load the value in the browser from a route that is not cached.[^5]

## Editors' previews are counted as visits

The preview in the back office runs your real templates, tags included. The content view gets a variable called `isPreview` while it does so.[^6][^7] Wrap your tags:

```html+twig
{% if not (isPreview|default(false)) %}
    {# tags #}
{% endif %}
```

This comes from the source code, not the documentation, and we have not run it. Test it in the preview of a normal content item and in Page Builder.

## A page is never cached

First look at what the application sends, by asking the web server directly instead of Varnish or Fastly.[^2]

Look at `Cache-Control` and for a `Set-Cookie` header, then request each ESI fragment of the page the same way. A fragment that starts a session sets a cookie. Fastly then marks the fragment as uncacheable and every page that uses it becomes a miss. That mark stays after you fix the code, until you purge everything.[^2]

## "502 Headers too long"

Every page carries a header listing the content it shows, so the cache knows what to clear. Pages with many blocks or embeds can exceed the server's limit.[^2]

- **Varnish and Nginx**: raise the header limits.
- **Apache**: fixed at 8 kB. Ibexa advises Nginx.
- **Fastly**: fixed at 16 kB.[^2]

Where the limit is fixed, embed fewer items in one page. The setting `ibexa.http_cache.tags.header_max_length` caps the length, but tags can get lost, and a page that lost its tag stays old after a change.[^2]

## After the update to version 6

- **Personalization blocks stop working.** They are not converted,[^9] only left behind in the content without a definition. `php bin/console ibexa:page:remove-undefined-blocks` lists the affected pages and changes nothing. With `--force` it removes the blocks and publishes those pages again.[^8] Keep the list first.
- **A custom page stays old.** The `X-Location-Id` header no longer becomes a cache tag.[^9] Controllers that relied on it have to tag their responses themselves.
