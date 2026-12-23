---
title: Slow loading (LCP)
summary: Check first whether pages come from Varnish or Fastly, how long they are kept and how many ESI fragments they use. Then check image variations.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/reverse_proxy/
    quotes:
      - 'By default, the Symfony reverse proxy is used to handle cache.'
      - 'Varnish is enabled by default when using Ibexa Cloud'
      - 'Using a different proxy is highly recommended as they provide better performance'
      - "Don't enable the Symfony reverse proxy in public/index.php if you intend to use Varnish or Fastly."
      - 'the request comes without a session cookie (anonymous user)'
  - url: https://raw.githubusercontent.com/ibexa/http-cache/6.0/docs/varnish/vcl/varnish9.vcl
    quotes:
      - '// Add X-Cache header if debugging is enabled'
      - 'if (client.ip ~ debuggers) {'
      - '// Remove all cookies besides Session ID, as JS tracker cookies and so will make the responses effectively un-cached'
      - "// Keep the Raptor anonymous visitor identifier cookie"
      - 'set resp.http.cache-control = "private, no-cache, no-store, must-revalidate";'
  - url: https://raw.githubusercontent.com/ibexa/core/6.0/src/bundle/Core/Resources/config/default_settings.yml
    quotes:
      - 'ibexa.site_access.config.default.content.default_ttl: 60'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/http_cache_configuration/
    quotes:
      - 'You may want to set a high default time to live (TTL) (default_ttl) to have a high cache hit ratio on your installation.'
      - 'As the system takes care of purges, the cache should not become stale'
      - "it's recommended to stay below 5 ESI requests per page"
      - 'because your reverse proxy has to wait for the back end and cannot deliver cached pages directly'
      - "it's taken into account for the TTL calculation for both the block and the whole page"
      - "It isn't possible to share ESIs across the SiteAccesses when using URI matching"
      - 'default_ttl: 7200'
  - url: https://doc.ibexa.co/en/6.0/templating/render_content/render_page/
    quotes:
      - "render_esi(controller('Ibexa\\\\Bundle\\\\FieldTypePage\\\\Controller\\\\BlockController::renderAction'"
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/context_aware_cache/
    quotes:
      - 'HTTP cache is unique per set of user permissions (roles and limitations)'
      - 'lowering cache hit ratio and increasing memory use'
  - url: https://raw.githubusercontent.com/ibexa/core/6.0/src/bundle/Core/Resources/views/content_fields.html.twig
    quotes:
      - "parameters.alias|default( 'original' )"
      - '<img src="{{ src }}" alt="{{ parameters.alternativeText|default(field.value.alternativeText) }}"'
  - url: https://doc.ibexa.co/en/6.0/templating/image_variations/
    quotes:
      - 'Built-in image variations include four versions that provide the image at a specific scale: tiny, small, medium, and large.'
      - 'Scales image down to fit the provided width. Preserves aspect ratio.'
      - 'After you change the image variation configuration, remove the existing variations'
      - 'php bin/console liip:imagine:cache:remove --filter=large'
  - url: https://doc.ibexa.co/en/6.0/content_management/images/fastly_io/
    quotes:
      - 'you need Fastly IO subscription'
      - "Fastly IO image filters aren't compatible with Ibexa built-in filters"
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/performance/
    quotes:
      - 'yarn encore prod'
      - 'Deploy a production build of your assets to reduce their size and improve loading time.'
order: 2
---

A page that comes from Varnish or Fastly skips PHP and the database. So the first question is whether visitors get one. For what the metric measures, see [LCP](doc:concepts/web-performance/lcp).

## Is the page cached?

Request the page twice in a private window and compare the time to first byte. A cached page answers much faster the second time.

Do not trust a missing `X-Cache` header. The Varnish configuration that ships with the product adds it only for addresses on its `debuggers` list.[^2] Add your own address there to see `HIT` or `MISS`.

Cookies from analytics and advertising scripts are not the reason. That same configuration removes every cookie except the session and a few used by the platform and Raptor.[^2] If you wrote your own Varnish rules, check that they do too. For pages that are never stored, see [common problems](doc:ibexa-dxp/troubleshoot/common-problems#a-page-is-never-cached).

## Use a real proxy

Out of the box, caching is done by a proxy written in PHP. Ibexa strongly recommends Varnish or Fastly instead, and Ibexa Cloud has Varnish switched on from the start.[^1] Use one or the other, and do not leave the PHP proxy switched on in `public/index.php` behind it.[^1]

Varnish and Fastly also soften the moment after a change: visitors without a session get the old copy while the new one is made.[^1]

## Keep pages longer

The core's fallback is 60 seconds,[^3] which means constant rebuilding on a quiet site. Look for `default_ttl` in your project, which may already set more:

```yaml
ibexa:
    system:
        default:
            content:
                default_ttl: 7200
```

A high value is safe for content, because publishing clears the affected pages.[^4] It does not clear pages after a template change.

One trap: a Page Builder block with a start or end date shortens the life of the whole page, not only its own.[^4]

## Count the ESI fragments

ESI lets the proxy assemble a page from parts that are cached separately. Ibexa recommends fewer than five per page, and only for parts shared across much of the site.[^4] Yet its sample layout for Page Builder loads every block this way.[^5] A page with 15 blocks makes 15 requests to the application when the cache is empty.

- Use fewer blocks on the pages that matter most, or render them without ESI in your layout template.
- Never use ESI for something that cannot be cached. The whole page then waits for it.[^4]
- If sites are told apart by the first part of the address, such as `/en`, they cannot share fragments.[^4]

## Logged-in visitors

The cache keeps a separate copy for each set of permissions.[^6] Ten customer groups with ten different roles mean ten copies of each page, and fewer hits on each. Give groups the same roles where you can. Ibexa strongly discourages adding your own conditions to that split.[^6]

## Send smaller images

`ibexa_render_field()` prints the original upload unless you name a variation.[^7] That is often the largest file on the page.

```html+twig
{{ ibexa_render_field(content, 'image', {'parameters': {'alias': 'hero'}}) }}
```

Four sizes exist from the start (`tiny`, `small`, `medium`, `large`).[^8] Define your own for the main image:

```yaml
ibexa:
    system:
        site_group:
            image_variations:
                hero:
                    reference: null
                    filters:
                        geometry/scalewidthdownonly: [1600]
```

After changing a variation, delete the files already made with `php bin/console liip:imagine:cache:remove --filter=hero`, then clear the cache.[^8] Otherwise the old size stays.

The default template prints one `src`, without `srcset`.[^7] For phones, write a field template that calls `ibexa_image_alias()` once for each size.

Fastly can resize images too. That needs a paid add-on, and its filters do not match Ibexa's, so the variations have to be defined a second time.[^9]

## Build assets for production

Deploy with `yarn encore prod`.[^10] A development build ships larger scripts and styles.
