---
title: Slow loading (LCP)
summary: "Usual ProcessWire causes: originals served instead of resized images, no page cache, and a session on every visit that keeps CDNs from storing the page."
status: proven
checked: 2026-12-22
sources:
  - url: https://processwire.com/store/pro-cache/
    quotes:
      - '29 seconds: no cache enabled'
      - '6 seconds: built-in cache enabled'
      - '0.017 seconds: ProCache enabled'
      - 'we recommend you stop using the built-in page caching features when you are using ProCache'
      - 'It helps you get up and running with GZIP, Apache cache control headers and more.'
      - 'ProCache runs for non logged-in guest users.'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Process/ProcessTemplate/ProcessTemplate.module
    quotes:
      - "$field->addOption(0, $this->_('Disabled'));"
      - 'But caching should not be used on templates that need to process constantly changing data, like from forms or sessions.'
      - '3600 = 1 hour'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/Pageimage.php
    quotes:
      - 'Allow image to be upscaled? (default=true)'
      - "ProcessWire doesn't keep separate copies of images with different \"quality\" or \"upscaling\" values."
      - "If you change these and a variation image at the existing dimensions already exists, then you'll still get the old version."
      - 'To clear out an old version of an image, use the `Pageimage::removeVariations()` method'
  - url: https://processwire.com/api/ref/pageimage/
    quotes:
      - 'URL to the WebP version (creates it if missing).'
      - '// $thumb->webp->url -> 600x400.webp URL'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/config.php
    quotes:
      - "'webpAdd' => false, // set this to true"
      - "'useSrcUrlOnSize' => true, // Fallback to source file URL when webp file is larger than source?"
      - '$config->sessionAllow = function($session) use($config) {'
      - "if(strpos($config->requestPath(), '/processwire/') === 0) return true;"
      - 'if anything in the request calls upon $session->CSRF, then a session is'
      - '$config->sessionAllow = true;'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Inputfield/InputfieldImage/config.php
    quotes:
      - 'The resize is performed at upload time, and thus does not affect any images in the system, or images added via the API.'
      - "$this->_('Max width for uploaded images')"
      - 'Enter the value in number of pixels or leave blank for no limit.'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Fieldtype/FieldtypeTextareaHelper.php
    quotes:
      - "$this->_('Image lazy loading:')"
      - 'Populate loading="lazy" attribute to img tags at runtime'
  - url: https://web.dev/articles/browser-level-image-lazy-loading
    quotes:
      - 'Always eager-load images visible in the first viewport'
  - url: https://www.php.net/manual/en/function.session-cache-limiter.php
    quotes:
      - 'limiter to nocache disallows any client/proxy caching.'
      - 'Cache-Control: no-store, no-cache, must-revalidate'
  - url: https://www.php.net/manual/en/session.configuration.php
    quotes:
      - 'Defaults to nocache.'
  - url: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
    quotes:
      - 'The Cloudflare CDN does not cache HTML or JSON by default.'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/Pages.php
    quotes:
      - 'where you want to retrieve specific things without having to load the entire page'
      - 'the data returned from this method is raw and unformatted'
      - 'to entity encode all string values'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/WireCache.php
    quotes:
      - 'also generates the cache value with function when expired'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/PagesRaw.php
    quotes:
      - "requires the PagePaths module be installed"
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. First find out whether the wait is the server or the picture: open the page signed out and look at the [time to first byte](doc:concepts/web-performance/ttfb). If that is slow, begin with caching. If it is fast, begin with images.

## Serve a resized image

`$page->hero->url` is the address of the editor's original upload, however large. Ask for a size instead. ProcessWire makes the smaller file once and keeps it. We have not run this sample; it is for a field that holds one image.

```php
<?php if($page->hero): $img = $page->hero->size(1600, 0, ['upscaling' => false]); ?>
<img src="<?= $img->webp->url ?>" width="<?= $img->width ?>" height="<?= $img->height ?>"
     alt="<?= $sanitizer->entities1($img->description) ?>" fetchpriority="high">
<?php endif; ?>
```

- `upscaling` is on by default, so a small original is blown up and gets heavier. The sample turns it off.[^3]
- `webp->url` creates the WebP file if it is missing.[^4] If it turns out larger than the JPEG, you get the JPEG address.[^5] You do not need the `webpAdd` setting for this. That one makes a WebP copy of every new size, and it is off by default.[^5]
- After changing `upscaling` or the quality, files already made at that size stay in use until you call `removeVariations()` on the image.[^3]

The first visitor after an upload waits while the sizes are made. On a gallery page with many images, open the page once yourself.

To stop 12-megapixel uploads at the source, open the image field under **Setup → Fields** and fill in **Max width for uploaded images**. It has no limit by default, and it does not change images that are already there.[^6]

## Do not lazy-load the first image

Text fields that hold HTML have an option called **Image lazy loading**, which adds `loading="lazy"` to every image in the text.[^7] That includes one at the top of the article, which should load at once.[^8] If your articles open with a picture, put it in its own image field and print it as above.

## Cache whole pages

Without a cache, every visit runs PHP and the database. In the vendor's own test, 500 requests for one home page took 29 seconds with no cache, 6 with the built-in cache and 0.017 with ProCache.[^1] Your figures will differ, but the order will not.

**Built in, free.** Open **Setup → Templates → [template] → Cache**. It is disabled at first. Enable it and set a time in seconds, such as 3600 for an hour. Leave it off for templates with forms or a cart.[^2] Read [what the cache ignores](doc:processwire/troubleshoot/common-problems#a-search-or-filter-always-shows-the-same-result) before you turn it on.

**ProCache, paid.** It writes static files that the web server sends without starting PHP. It works for signed-out visitors only, and the vendor advises against using the built-in page cache alongside it.[^1]

## A CDN does not store your pages

ProcessWire starts a session for every visitor by default.[^5] PHP then sends `Cache-Control: no-store`, which forbids any CDN or browser to keep the page.[^9][^10] Cloudflare does not store HTML without a rule in any case.[^11]

To let a CDN keep pages, start sessions only where they are needed. This is the vendor's example for `/site/config.php`:[^5]

```php
$config->sessionAllow = function($session) use($config) {
  if($session->hasCookie()) return true;
  if(strpos($config->requestPath(), '/processwire/') === 0) return true;
  return false;
};
```

Replace `/processwire/` with your admin address, because the admin needs sessions. A form with ProcessWire's CSRF protection turns the session on by itself,[^5] but a cart or language choice stored in `$session` does not. Test those, and set the CDN to skip visitors who have the session cookie.

## Slow lists and menus

Two common fixes in template files:

- **Store the slow part.** `$cache->get('menu', 3600, function() { ... })` runs the function only when the stored value is older than an hour.[^13]
- **Fetch less.** `$pages->findRaw('template=post, limit=20, entities=1', ['title', 'url'])` returns plain arrays without loading whole pages. The values are unformatted, and `entities=1` escapes them for HTML.[^12] Asking for `url` fails unless the core module **Page Paths** is installed.[^14]

Always put a `limit` in a `find()` that can grow. A list of all posts gets slower with every one you publish.
