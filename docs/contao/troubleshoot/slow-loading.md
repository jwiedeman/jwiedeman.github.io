---
title: Slow loading (LCP)
summary: 'Page caching is off until you set a timeout. After that, look for cookies that bypass the cache and at the settings of your image sizes.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/Controller/AbstractController.php
    quotes:
      - 'Do not cache the response if caching was not configured at all or'
      - 'if ($pageModel->cache < 1 && $pageModel->clientCache < 1)'
      - '$response->headers->set(''Cache-Control'', ''no-cache, no-store'');'
  - url: https://docs.contao.org/5.x/manual/en/site-structure/website-root/
    quotes:
      - 'If you do not select this option, the cache settings are inherited from a parent page.'
      - 'Shared cache timeout (Server cache timeout)'
      - 'Private cache timeout (Client cache timeout)'
      - 'pages are only cached if they are not protected and no user is logged on to the back end'
  - url: https://docs.contao.org/5.x/manual/en/performance/http-caching/
    quotes:
      - 'the cache proxy is disabled entirely'
      - 'All responses will have a Contao-Cache header'
      - 'the response is served directly from the cache'
      - 'The Contao cache could not find a cache entry. Contao is started, generates the response but it cannot be stored in the cache.'
      - 'it is very popular to protect installations using Basic Authentication during development'
      - 'Every single cookie implicitly means that the reverse proxy is bypassed'
      - 'COOKIE_ALLOW_LIST=PHPSESSID,csrf_https-contao_csrf_token,csrf_contao_csrf_token,trusted_device,REMEMBERME'
      - 'you may have to allow additional cookies of extensions you installed'
      - 'we can set the cache duration for the shared cache relatively high'
  - url: https://docs.contao.org/5.x/dev/framework/caching/
    quotes:
      - 'the whole page will only be cached for one hour'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/EventListener/HttpCache/StripCookiesSubscriber.php
    quotes:
      - '''_ga.*'', ''_gid'','
      - '''_pk_id.*'', ''_pk_ref.*'','
      - '// Facebook Pixel ''_fbp'','
      - '// Cookiebot Cookie Consent ''CookieConsent'','
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_image_size.xlf
    quotes:
      - 'Defer loading the image until it is scrolled into the viewport.'
      - 'Here you can select which image formats shall be converted.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/dca/tl_image_size.php
    quotes:
      - '''formats'' => array'
      - '''sql'' => array(''type''=>''string'', ''length''=>1024, ''default''=>'''')'
      - '''lazyLoading'' => array ( ''inputType'' => ''checkbox'', ''eval'' => array(''tl_class''=>''w50''), ''sql'' => array(''type''=>''boolean'', ''default''=>false)'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/Controller/ImagesController.php
    quotes:
      - '$this->resizer->resizeDeferredImage($image);'
  - url: https://docs.contao.org/5.x/manual/en/cli/resize-images/
    quotes:
      - 'With this command you can process all deferred images that were not yet resized.'
      - 'it might make sense to use a value lower than 0.5'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_layout.xlf
    quotes:
      - 'Combine the .css and .js files (recommended).'
  - url: https://github.com/contao/image/blob/main/src/DeferredResizer.php
    quotes:
      - '$this->storeResizeData($image->getPath(), $path, $coordinates, $options);'
order: 3
---

Start with the page cache. Until someone sets a timeout, Contao builds every page for every visit and tells browsers not to store it.[^1] That delays everything that follows, including the [largest image](doc:concepts/web-performance/lcp).

## Turn on the page cache

Edit the website root in the page structure and select **Set cache timeouts**. Pages below inherit the values.[^2]

- **Shared cache timeout** is for the copy on the server.[^2] It can be long, because Contao removes affected pages when you change content.[^3]
- **Private cache timeout** is for the copy in the visitor's browser.[^2] Keep it short. You cannot take that copy back.

Protected pages are not cached, and neither is anything you request while signed in to the back end.[^2] A module can also shorten the time. By default, if one part of a page may be cached for only an hour, so may the whole page.[^4]

## Check that it works

The cache that comes with the Contao Managed Edition reports its result in a `Contao-Cache` header:[^3]

```bash
curl -sI https://example.com/ | grep -i contao
```

| Value | Meaning |
|---|---|
| `fresh` | Served from the cache |
| `miss/store` | Built now and stored, so the next request should be `fresh` |
| `miss` | Built now and not stored |

Two things make a working setup look broken: debug mode switches the cache off, and so does password protection (Basic Authentication) on a staging site.[^3]

## Cookies that bypass the cache

If the test with `curl` is fast but visitors get slow pages, look at their cookies. Contao first drops the cookies on a built-in list of harmless ones. If even one other cookie is left, the request is not answered from the cache.[^3] The list has the usual cookies of Google Analytics, Matomo and Cookiebot. Of the Meta pixel's cookies it has `_fbp` but not `_fbc`.[^5] A cookie from another consent tool, chat widget or test tool may be missing too, and then each visitor who has it gets a freshly built page.

The fix is to name only the cookies the site needs, in an environment variable:[^3]

```
COOKIE_ALLOW_LIST=PHPSESSID,csrf_https-contao_csrf_token,csrf_contao_csrf_token,trusted_device,REMEMBERME
```

Add the cookies of extensions that depend on one, such as a shop.[^3] If you forget one, visitors can be shown a page that ignores their cart or settings.

## Image sizes

Loading behavior and format belong to an **image size**, set up once in the theme and then selected in each element.

- **Enable lazy loading** is a checkbox in the image size[^6] and off by default.[^7] Make one size with it for images further down, and one without it for the main image at the top. A shared size with lazy loading [delays the main image](doc:concepts/web-performance/lazy-loading).
- **Convert image formats** adds formats such as WebP next to the original.[^6] Nothing is selected by default.[^7]

Contao resizes an image when a browser first asks for it,[^8] so the first visitor after a launch or a purge of the image cache waits. You can process the waiting images yourself:[^9]

```bash
php vendor/bin/contao-console contao:resize-images --concurrent=0.5
```

The command only knows images that Contao has already listed while building a page,[^11] so open the new pages first. A `--concurrent` value below 1 adds pauses between images. The manual suggests less than 0.5 on shared hosting.[^9]

## Style sheets and scripts

In a default layout, keep **Combine scripts** on, which joins CSS and JavaScript into fewer files.[^10] What it cannot fix is a theme that loads one large style sheet everywhere. See [render-blocking resources](doc:concepts/web-performance/render-blocking-resources).
