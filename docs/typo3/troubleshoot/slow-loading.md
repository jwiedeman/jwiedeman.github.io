---
title: 'Slow loading (LCP)'
summary: 'Why the main content appears late on TYPO3: images in content elements are lazy-loaded by default, parts of the page skip the cache, and version 14 dropped file merging and compression.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/fluid_styled_content/Configuration/Sets/FluidStyledContent/settings.definitions.yaml
    quotes:
      - 'styles.content.image.lazyLoading: default: lazy type: string enum: - lazy - eager - auto'
      - 'styles.content.textmedia.maxW: default: 600'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/10.3/Feature-90426-Browser-nativeLazyLoadingForImages.rst
    quotes:
      - 'by default for all images within Content Elements rendered with Fluid Styled Content'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/theme_camino/Resources/Private/Templates/Partials/Content/Hero.fluid.html
    quotes:
      - 'loading: ''eager'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/theme_camino/Resources/Private/Templates/Partials/Atoms/Image.fluid.html
    quotes:
      - 'default="lazy" description="Loading attribute: lazy, eager, or auto"'
      - '{mimeType} == \''image/jpeg\'' || {mimeType} == \''image/png\'''', then: ''webp'')'
  - url: https://docs.typo3.org/other/typo3/view-helper-reference/14.3/en-us/Global/Image.html
    quotes:
      - 'This ViewHelper allows you to pass arbitrary arguments not defined below'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Http/RequestHandler.php
    quotes:
      - '''X-TYPO3-Debug-Cache'''
      - '($typoScriptConfigTree->getChildByName(''debug'')?->getValue() || !empty($GLOBALS[''TYPO3_CONF_VARS''][''FE''][''debug'']))'
      - '''Cache-Control'' => ''private, no-store'''
      - '=== ''auto'' && $normalizedParams->isBehindReverseProxy()'
      - 'no client caching with logged in FE user'
      - '&& !$pageParts->hasNotCachedContentElements() // having not cached elements must disable client caching'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/DefaultConfigurationDescription.yaml
    quotes:
      - 'the total parsetime of the page is added as HTTP response header "X-TYPO3-Parsetime"'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/TopLevelObjects/Config.html
    quotes:
      - 'If this is set to 1, it disables the pages cache'
      - 'Instead of setting config.no_cache you can change dynamic (non-cacheable) content from USER to USER_INT'
      - 'config.sendCacheHeadersForSharedCaches = auto'
      - 'config.concatenateCss config.concatenateJs config.compressCss config.compressJs'
      - 'Changed in version 14.3.1'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ExtensionArchitecture/Extbase/Caching/NonCacheable.html
    quotes:
      - 'that action is rendered on every request, and the performance the page cache gave you for free becomes your responsibility'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/13.4.x/Important-107062-AvoidApplyingContent-Security-PolicyNonceSourcesWhenNotRequired.rst
    quotes:
      - 'implicitly leads to having a `Cache-Control: private, no-store` HTTP response header'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/CachingFramework/QuickStart/Index.html
    quotes:
      - 'By default, most Core caches use the database backend.'
      - 'It is advised to always enable the scheduler and run the "Caching framework garbage collection" task'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Breaking-107943-FrontendAndBackendHTTPResponseCompressionRemoved.rst
    quotes:
      - 'TYPO3 will no longer compress its HTTP responses itself.'
      - 'always disabled by default'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/DefaultConfiguration.php
    quotes:
      - '''webp'' => ''webp'''
      - '''default'' => ''png'''
      - '''reverseProxyIP'' => '''''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Feature-93981-SpecifyDefaultImageConversionProcessingFormat.rst
    quotes:
      - 'those images will retain their respective file formats'
      - 'The array notation allows defining a target (thumbnail) file extension for each original file extension individually'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/13.0/Feature-88537-WebPImageFormatSupportForImageProcessing.rst
    quotes:
      - 'a new report in the :guilabel:`System > Reports` module of TYPO3 backend shows, if TYPO3 is properly configured for generating WebP'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. This page covers what TYPO3 14.3.14 does that affects it. The samples were not run on a live site.

## First, see whether the page comes from the cache

Set `config.debug = 1` in TypoScript on a test copy and look at the response headers of the page, loaded twice in a private window. `X-TYPO3-Debug-Cache` appears when the page came from the cache.[^6] `X-TYPO3-Parsetime` is the time TYPO3 needed.[^7]

- **Header there, parse time low:** TYPO3 is not the problem. Go to the images.
- **Header there, parse time high:** part of the page is [never cached](#parts-that-are-never-cached).
- **Header missing on the second load:** something turns the cache off. Search the TypoScript for `config.no_cache = 1`, which does it for every page it covers.[^8]

## The main image is loaded late on purpose

With the standard content elements (Fluid Styled Content), every image gets `loading="lazy"`, including the one at the top of the page.[^2] The browser then waits before fetching the image that decides your LCP. The site setting `styles.content.image.lazyLoading` changes this, but for all images at once.[^1]

Better: output the top image from its own template or content element, and leave the setting alone for the rest.

```html
<f:image image="{hero}" width="1600" loading="eager" fetchpriority="high" />
```

`f:image` passes attributes it does not know to the tag.[^5] Camino, the theme that comes with version 14, already loads the image in its hero element eagerly.[^3] Its other images are lazy,[^4] so a normal text and image element at the top of the page has the same fault.

## Images stay in the old format

TYPO3 resizes images but keeps the format: a JPEG stays a JPEG.[^14] An uploaded WebP stays WebP. Formats that are not on the list, AVIF among them, become PNG when resized,[^13] which can make the file much larger.

Version 14 can convert everything to WebP. Add to `config/system/additional.php`:

```php
foreach (['jpg', 'jpeg', 'png'] as $type) {
    $GLOBALS['TYPO3_CONF_VARS']['GFX']['imageFileConversionFormats'][$type] = 'webp';
}
```

First check in the Reports module that the server can produce WebP.[^15] Then flush the caches. In version 13, set `fileExtension="webp"` on the image in the template instead. Camino does that by itself for JPEG and PNG.[^4]

## Parts that are never cached

A plugin can declare actions that must not be cached. TYPO3 takes the stored page, then runs those parts on every request.[^9] One slow list or a login box in the header is enough to slow down every page that shows it. Ask the developer which actions are marked this way and whether they need to be. Something small, such as a visitor's name, can be fetched by the browser after the page has loaded.

This is still far better than `config.no_cache = 1`, which rebuilds the whole page. TYPO3's own manual recommends the uncached part instead.[^8]

## A CDN that never keeps a page

By default TYPO3 sends `Cache-Control: private, no-store`,[^6] so a proxy or CDN passes every request on. To change that:

1. Set `config.sendCacheHeadersForSharedCaches = auto`. The proxy may then store the page, and browsers still ask each time.[^8]
2. Enter the proxy's address in `$GLOBALS['TYPO3_CONF_VARS']['SYS']['reverseProxyIP']`. It is empty by default,[^13] and `auto` works only when TYPO3 knows it is behind a proxy.[^6]
3. Clear the CDN when content changes. Since 14.3.1, a page can be marked as valid for up to 365 days.[^8]

Pages with uncached parts remain excluded, and so does every page for a logged-in website user.[^6] The same goes for pages with an [inline script that needs a nonce](doc:typo3/setup/add-scripts#content-security-policy).[^10]

## Settings that version 14 removed

`config.concatenateCss`, `concatenateJs`, `compressCss` and `compressJs` do nothing in version 14.[^8] A site that relied on them now loads many separate, uncompressed files after the upgrade. Bundle them in a build step. The option `compressionLevel` is gone as well, so the web server has to compress pages. It was off by default.[^12] Check for `Content-Encoding` in the response headers.

## The cache itself gets slow

Most TYPO3 caches, including the one for pages, live in the database. Old entries are not removed by themselves. Turn on the scheduler and run the task "Caching framework garbage collection" once a day. A large site can move the page cache to Redis.[^11]
