---
title: Slow loading (LCP)
summary: "Grav builds the HTML in PHP on every request, so start with PHP caches and page count, then look at Font Awesome, the main image and the CDN."
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.getgrav.org/2/advanced/performance-and-caching
    quotes:
      - 'You should run a PHP opcache and usercache (such as APCu) in order to get the best performance out of Grav.'
      - 'Avoid using network filesystems such as NFS with Grav.'
      - 'every time you request a Grav URL, Grav uses a highly optimized routing to run through all the files in the user/pages folder'
      - 'You will just need to manually clear the cache after changes are made.'
      - 'Core Grav caching for page objects.'
      - 'Twig caching of template files as PHP classes.'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/config/system.yaml
    quotes:
      - 'or auto (on for sites with 1,000 pages or more). Needs the PHP pdo_sqlite extension'
      - 'or the database-yetisql plugin on hosts without it'
      - 'interval: 2 # Seconds to reuse previous filesystem hash before rechecking (0 = every request)'
      - 'gzip: false # GZip compress the page output'
      - 'theme: quark2 # Default theme'
      - 'lazy: false # Start the session only when the request brings a session cookie'
      - 'so a proxy or CDN can cache them'
      - 'expires: 604800 # Page expires time in seconds'
      - 'clear_images_by_default: false # Processed images survive every cache clear and Grav update'
      - 'js_pipeline: false'
      - 'css_pipeline: false # The CSS pipeline is the unification of multiple CSS resources into one file'
      - 'auto_sizes: false # Automatically add height/width to image'
  - url: https://github.com/getgrav/grav-theme-quark2/blob/1.1.33/templates/partials/base.html.twig
    quotes:
      - "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"
      - 'Preload the critical latin subsets so headings + body text render in-font on first paint'
      - '{{ assets.css()|raw }}'
  - url: https://github.com/getgrav/grav-theme-quark2/blob/1.1.33/README.md
    quotes:
      - 'true = expect css/fontawesome/all.min.css in the theme; false = load from CDN'
  - url: https://learn.getgrav.org/2/content/media
    quotes:
      - 'automatically creates in-cache copies of the dynamically generated media when necessary'
      - 'Grav sets the sizes argument mentioned in the posts above to full viewport width by default.'
      - "{{ page.media['sample-image.jpg'].fetchpriority('high').html('Sample Image')|raw }}"
      - 'Grav will generate an image for 320, 420, 520, 620, and so on until it reaches its set maximum'
      - "derivatives(320,1600,300).sizes('(max-width:26em) 100vw, 50vw').html()|raw"
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/src/Grav/Framework/Session/Session.php
    quotes:
      - "'cache_limiter' => 'nocache',"
  - url: https://www.php.net/manual/en/function.session-cache-limiter.php
    quotes:
      - 'limiter to nocache disallows any client/proxy caching'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/src/Grav/Common/Page/Medium/ParsedownHtmlTrait.php
    quotes:
      - 'public function html($title = null, $alt = null, $class = null, $id = null, $reset = true)'
order: 3
---

Grav caches the parts of a page: the parsed content and the compiled templates.[^1] It still puts them together in PHP for every visitor, so a slow server delays everything after it. Measure the [time to first byte](doc:concepts/web-performance/ttfb) first. If it is good, skip to the theme and images. For what LCP is and how to find the element, see [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## The server answers slowly

- **Turn on OPcache and APCu.** Grav's own advice puts these first.[^1]
- **Keep the site on a local disk.** Grav checks the files in `user/pages` for changes, so a network drive such as NFS makes it slow.[^1] By default the result of a check is reused for 2 seconds.[^2]
- **On a large site, install `pdo_sqlite`.** From 1,000 pages, Grav 2 loads pages one at a time from an index instead of reading one big cache file. It needs that PHP extension, or the `database-yetisql` plugin on hosts that lack it.[^2]
- **If content only changes when you deploy,** set `cache: check: method: none`. Grav then stops looking for changes, and you must clear the cache after every edit.[^1]

## Let a CDN hold the pages

By default Grav starts a session for every visitor, and its session settings[^6] tell PHP to forbid any caching by browsers and proxies.[^7] A CDN in front of the site then serves images and scripts but fetches every page from PHP.

Setting `session: lazy: true` starts a session only when something needs it, so a CDN can store pages for anonymous visitors.[^2] Before you turn it on:

- Lower `pages: expires`. It is 7 days,[^2] and visitors' browsers follow it too.
- Test logins, forms and carts.
- Check any plugin that decides per visitor what to print. One visitor's page would be shown to all, as happens with [Google Analytics](doc:grav/with/google-analytics#defaults-that-lose-data).

Compression is off in Grav by default.[^2] Turn it on in the web server or CDN, or set `cache: gzip: true`.

## Quark 2 loads Font Awesome from another site

Quark 2, the default theme,[^2] links Font Awesome's stylesheet on cdnjs in the page head.[^3] The browser has to connect to a second server before it can draw the page. If you use few icons, turn Font Awesome off in the theme's settings. Otherwise put the files in `css/fontawesome/` in a [child theme](doc:grav/setup/add-scripts#every-page) and set `fontawesome: local: true`.[^4]

The theme's own two main fonts are already served from your site and preloaded.[^3]

## The main image

Grav does not mark any image as important unless you ask. In the template that prints the hero image:[^5]

```twig
{{ page.media['hero.jpg'].derivatives(320,1600,300).sizes('100vw').fetchpriority('high').html(null, 'Alt text')|raw }}
```

`derivatives` makes the smaller sizes. `sizes` tells the browser how wide the image is shown, and Grav assumes the full screen width if you leave it out,[^5] so a half-width image downloads too large. In `html()` the title comes first and the alt text second.[^8] We have not run this exact line on a live site.

The sizes are created when first needed and then kept.[^5] The first visitor after an upload can wait while PHP makes them, so open the page yourself after publishing. Clearing the cache does not delete them.[^2]

Grav also leaves out image width and height by default. Set `images: cls: auto_sizes: true`[^2] if the page [jumps while loading](doc:concepts/web-performance/cls).

## CSS and JavaScript

The pipelines that merge files are off by default.[^2] Turning on `css_pipeline` cuts the number of blocking requests when plugins each add a stylesheet. Be careful with `js_pipeline`, because it also [makes local copies of vendor tags](doc:grav/setup/add-scripts#every-page).
