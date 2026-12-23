---
title: Slow loading (LCP)
summary: "Separate a slow Twig template from a slow image, then fix the usual Craft causes: queries in loops, transforms made on the first visit, and bare srcset."
status: proven
checked: 2026-12-22
sources:
  - url: https://craftcms.com/docs/5.x/reference/twig/tags.html
    quotes:
      - "To enable the debug toolbar, visit your user profile in the control panel and check Show the debug toolbar on the front end within the Preferences tab."
      - "detects un-generated image transform URLs within it and holds off caching the template until the next request"
      - "By default, cached output will be kept by URL without regard for the query string."
      - "retrieving text from the cache is slower than just outputting it"
      - "Caches the output globally (for the current site), rather than on a per-URL basis."
      - "Your template caches will automatically clear when any elements (entries, assets, etc.) within the tags are saved or deleted."
  - url: https://craftcms.com/docs/5.x/development/eager-loading.html
    quotes:
      - "If there are 50 entries, this innocent-looking template will cost the page 51 queries!"
      - "Element queries in Craft have an .eagerly() query method that simplifies eager-loading of relational fields."
      - "For each transform, Craft needs to execute a query to see if the transform already exists."
      - "This problem can be solved with the withTransforms asset criteria parameter"
      - "['featureImage', { withTransforms: ['large'] }],"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/imagetransforms/ImageTransformer.php
    quotes:
      - "Add a Generate Image Transform job to the queue, in case the temp URL never gets requested"
      - "Return the temporary transform URL"
      - "Prevent the page from being cached"
      - "return UrlHelper::actionUrl('assets/generate-transform', ["
  - url: https://craftcms.com/docs/5.x/reference/config/general.html
    quotes:
      - "false Defined by GeneralConfig::$generateTransformsBeforePageLoad"
      - "Whether image transforms should be generated before page load."
      - "82 Defined by GeneralConfig::$defaultImageQuality"
      - "86400 (1 day) Defined by GeneralConfig::$cacheDuration"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/elements/Asset.php
    quotes:
      - "'srcset' => $sizes ? $this->getSrcset($sizes) : false, 'alt' => $this->thumbAlt(), ]);"
  - url: https://craftcms.com/docs/5.x/development/image-transforms.html
    quotes:
      - "Don’t forget to configure the corresponding sizes attribute"
      - "Auto (same as source image, if web-safe"
      - "Formats other than jpg, gif, and png must be supported by your server."
  - url: https://craftcms.com/docs/5.x/reference/twig/filters.html
    quotes:
      - "Modifies an HTML tag’s attributes"
  - url: https://craftcms.com/knowledge-base/cloud-assets
    quotes:
      - "generating and caching images at the edge, using special pre-signed URLs"
      - "our gateway may create and return a more modern WEBP or AVIF file, if the client supports it"
  - url: https://craftcms.com/knowledge-base/cloud-static-caching
    quotes:
      - "we provide a static caching system that automatically detects (and purges!) cacheable HTML responses"
      - "displaying dynamic cart data on every page (say, in the site’s header) means that Cloud will be unable to cache your site"
  - url: https://craftcms.com/docs/5.x/system/queue.html
    quotes:
      - "Generating image transforms;"
      - "php craft queue/run"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
    quotes:
      - "If the sizes attribute is not provided, it has a default value of 100vw (the viewport width)."
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/web/Application.php
    quotes:
      - "!($user && $user->admin && $user->getPreference($pref))"
order: 3
---

First find out which half is slow. In the browser's network panel, look at how long the HTML itself takes to start arriving. If that is most of the wait, the template is slow. If the HTML is quick and the main image is late, go to the image sections. [Largest Contentful Paint](doc:concepts/web-performance/lcp) explains how the measurement splits.

## The template is slow

An admin can turn on Craft's debug toolbar under their profile, in **Preferences**: **Show the debug toolbar on the front end**.[^1] It does not appear for other users.[^12] Open the slow page and look at the number of database queries. Hundreds usually means a loop that asks for one related item at a time.

A list of 50 entries that each fetch an image costs 51 queries. Add `.eagerly()` to the query inside the loop, and Craft fetches them together:[^2]

```twig
{% for post in craft.entries().section('news').limit(50).all() %}
  {% set image = post.featureImage.eagerly().one() %}
  {% if image %}{{ image.getImg('card') }}{% endif %}
{% endfor %}
```

Image transforms have a second cost, because Craft looks each one up separately. On long lists, load them with the entries through `withTransforms`:[^2]

```twig
{% set posts = craft.entries().section('news')
  .with([['featureImage', { withTransforms: ['card'] }]])
  .all() %}
```

### Cache what is left

Wrap the expensive part of a template in `{% cache %}` after fixing the loops. It keeps a copy for each URL,[^1] for one day by default,[^4] and clears it when an entry inside is saved.[^1] For a block that is the same everywhere, such as the footer, use `{% cache globally %}` so that Craft does not store it once per page. Do not wrap plain text: reading it from the cache is slower than printing it.[^1]

This still runs PHP for every visit. A full-page cache avoids that. Craft Cloud has one built in, and other hosts need a plugin or a CDN. One common mistake defeats Cloud's version: a cart count in the header of every page, which makes all of them uncacheable. Load the count by JavaScript.[^9]

## The first visitor waits for images

Craft makes resized images when they are first needed. Until a file exists, the page contains a temporary address that creates the image on request, and a job goes into the queue as a backup.[^3] So the page can be slow right after a deploy or a new article, and fast when you test it again. The `{% cache %}` tag also declines to store a block while it contains such an address,[^1] and Craft tells full-page caches not to keep the page.[^3] Craft Cloud is different, because it makes the images on its own network.[^8]

- Open important new pages once after publishing, or run `php craft queue/run` on a schedule so the backup job does the work.[^10]
- The `generateTransformsBeforePageLoad` setting, off by default, makes Craft finish the images before it sends the page.[^4] It moves the wait into the HTML of that first visit, so it suits a site behind a full-page cache, which can then keep the page at once.

## The main image is heavy or late

`getImg()` prints the source, size and alternative text, plus a `srcset` if you list the widths, and nothing else.[^5] Two things are left to you.

**`sizes`.** Without it, a browser assumes that the image fills the width of the screen[^11] and may download a larger file than it needs. Craft's documentation warns that it cannot work this out for you.[^6]

**Priority.** Nothing marks the main image as important. Add both with the `attr` filter, which changes the attributes of a finished tag:[^7]

```twig
{{ image.getImg({ width: 1200, height: 675, format: 'webp' }, ['600w', '900w', '1200w'])|attr({
  sizes: '(min-width: 1200px) 1200px, 100vw',
  fetchpriority: 'high',
}) }}
```

Use `loading: 'lazy'` in the same way for images further down, and never on the main one.

**Format.** A transform left on **Auto** keeps the format of the upload, so JPEG stays JPEG. Set `webp` or `avif`, if the server supports them.[^6] On Craft Cloud, leave it on Auto: the service may send a modern format by itself.[^8] The default quality is 82,[^4] which you can often lower for large photographs.
