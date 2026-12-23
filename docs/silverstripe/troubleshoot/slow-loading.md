---
title: Slow loading (LCP)
summary: Stop Silverstripe from lazy loading the main image, serve images at the size shown, and let pages be cached. Ad clicks can skip a static cache.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.silverstripe.org/en/6/developer_guides/files/images/
    quotes:
      - 'Silverstripe CMS automatically adds the loading="lazy" to images added in an HTML editor field and to images rendered via a SS template file.'
      - 'If you are manually writing <img> tags in your SS template, those images will not be automatically lazy loaded.'
      - '$Logo.LazyLoad(false)'
      - 'Returns a 200x100px image (like Fit but prevents up-sampling)'
      - 'is off by default to conserve resources'
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - 'Never lazy-load your LCP image, as that will always lead to unnecessary resource load delay'
  - url: https://userhelp.silverstripe.org/en/6/creating_pages_and_content/creating_and_editing_content/inserting_images/
    quotes:
      - 'Select Eager from the Loading dropdown field.'
  - url: https://docs.silverstripe.org/en/6/developer_guides/files/file_manipulation/
    quotes:
      - 'Convert an image to webp format and apply the FitMax manipulation to the result'
      - 'it will return null, and nothing will be displayed in the template'
  - url: https://docs.silverstripe.org/en/6/developer_guides/performance/http_cache_headers/
    quotes:
      - 'By default, Silverstripe CMS sends headers that prevent caching: Cache-Control: no-cache, must-revalidate.'
      - 'But any subsequent requests by this visitor will also carry a session'
      - 'HTTP Cache headers are disabled in developer environments by default'
      - 'It will also prevent caching of content generated with an active session'
  - url: https://github.com/silverstripe/silverstripe-staticpublishqueue/blob/7.0.2/includes/functions.php
    quotes:
      - '// query strings are not yet supported so we need to bail is there is one present'
  - url: https://github.com/silverstripe/silverstripe-staticpublishqueue/blob/7.0.2/docs/en/03_handling-requests.md
    quotes:
      - 'RewriteCond %{QUERY_STRING} ^$'
  - url: https://github.com/silverstripe/silverstripe-staticpublishqueue/blob/7.0.2/docs/en/01_basic-configuration.md
    quotes:
      - 'since the token will also be cached and hence prevent submissions from being validated'
      - 'Without further configuration, your site won''t serve the static cache files.'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.0.0/
    quotes:
      - 'There is no default in-memory cache used by DefaultCacheFactory (APCu cache used to be used by default).'
      - 'We strongly encourage you to configure an appropriate in-memory cache'
  - url: https://docs.silverstripe.org/en/6/getting_started/environment_management/
    quotes:
      - 'SS_IN_MEMORY_CACHE_FACTORY'
order: 3
---

Start with the largest thing at the top of the page. If it is an image, Silverstripe has probably told the browser to load it late. If the HTML itself is slow, go to [let pages be cached](#let-pages-be-cached).

## Stop lazy loading the main image

Silverstripe adds `loading="lazy"` to images from the editor and to images printed by a template.[^1] That is right for images further down and wrong for the main one, which should never be lazy loaded.[^2]

- **In a template:** print it with `$HeroImage.LazyLoad(false)`, using your own field's name.[^1]
- **In the editor:** select the image, click **Insert from files**, and set **Loading** to **Eager**.[^3]
- **In a handwritten `<img>` tag:** nothing is added,[^1] so look for the attribute in the theme.

## Serve the size you show

`$HeroImage` on its own can send the file as the editor uploaded it. Silverstripe does not reprocess unchanged images unless you turn that on.[^1] Ask for a size, and for WebP:

```html
$HeroImage.Convert('webp').FitMax(1600, 900).LazyLoad(false)
```

`FitMax` shrinks an image to fit and never enlarges it.[^1] If the server cannot make WebP files, `Convert` prints nothing at all,[^4] so check the page on the live server and not only on your own machine. We have not run this line on a live site.

[Image optimization](doc:concepts/web-performance/image-optimization) covers choosing sizes.

## Let pages be cached

By default, Silverstripe tells browsers and CDNs not to reuse a page without asking again.[^5] Every view is built by PHP. For pages that are the same for everyone, allow a short lifetime in that page type's controller:

```php
protected function init()
{
    parent::init();
    \SilverStripe\Control\Middleware\HTTPCacheControlMiddleware::singleton()
        ->enableCache()
        ->setMaxAge(60);
}
```

Two things turn this off again:

- **A session.** A page built with an active session is not cached.[^5] A normal form starts one, and after that the visitor's other pages are not cached either.[^5] A newsletter form in the footer can do this to the whole site.
- **Development mode.** The headers are off there by default,[^5] so test on a staging copy.

## Static files, and ad clicks that skip them

The `silverstripe/staticpublishqueue` module saves pages as HTML files. It does nothing until you also set up the server to serve them.[^8] Leave out pages with a form, because the saved security token makes submissions fail.[^8]

The module does not serve a saved file when the address has a query string.[^6] Its sample Apache rules skip those addresses as well.[^7] Ad and email links carry `gclid`, `fbclid` or `utm_` values, so paid visitors can get the slow version while your own tests look fast. Test with `?gclid=test` on the end of the address.

To fix it, have the CDN or web server ignore those values when it looks for a saved page. Keep them in the browser's address, because [tags read them there](doc:google-ads/reference/click-ids).

## After the move to version 6

Version 6 no longer uses the APCu memory cache by default.[^9] A site that was quick on version 5 can slow down for that reason alone. Silverstripe strongly advises setting up a memory cache.[^9] Choose one with `SS_IN_MEMORY_CACHE_FACTORY` in the `.env` file.[^10]

If the page is still slow, [split the time into parts](doc:concepts/web-performance/lcp#split-the-time-into-four-parts) before you change more.
