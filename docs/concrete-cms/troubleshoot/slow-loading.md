---
title: Slow loading
summary: Page and block caching are off on a new site. Turn them on, then fix the hero image, the image sizes and the theme's fonts.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/concrete.php
    quotes:
      - '''lifetime'' => 21600,'
      - '''overrides'' => false,'
      - '''blocks'' => false,'
      - '''pages'' => false,'
      - '''restrict_max_width'' => null,'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/optimization/cache.php
    quotes:
      - 'Stores the location and existence of source code files.'
      - 'Stores the output of blocks which support block caching'
      - 'On - If blocks on the particular page allow it.'
      - 'On - In all cases.'
      - 'Combines assets while loading pages to reduce web server requests. May slow initial page request time. Most sites can safely leave this disabled.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Cache/Page/PageCache.php
    quotes:
      - 'if (!$b->cacheBlockOutput()) { return false; }'
      - '$blocks = array_merge($c->getGlobalBlocks(), $blocks);'
      - '// this overrides any global settings'
      - 'if ($cookie->has($loginCookie) && $cookie->get($loginCookie)) { return false; }'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Block/BlockController.php
    quotes:
      - 'protected $btCacheBlockOutput = false;'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/page_list/controller.php
    quotes:
      - 'if (!$this->enableExternalFiltering && !$this->paginate) { $this->btCacheBlockOutput = true; } else { $this->btCacheBlockOutput = false; }'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/tags/controller.php
    quotes:
      - 'protected $btCacheBlockOutput = false;'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/hero_image/view.php
    quotes:
      - 'background-image: url(<?= h("\"{$image->getURL()}\"") ?>)'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/image/view.php
    quotes:
      - 'if (!empty($lazyLoad)) { $imageTag->setAttribute(''loading'', ''lazy''); }'
      - 'case "full_size": $imageTag->setAttribute("src", $f->getRelativePath());'
      - '$thumb = $im->getThumbnail($f, $maxWidth, $maxHeight, $cropImage);'
      - 'foreach ($selectedThumbnailTypes as $breakpointHandle => $ftTypeID)'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/themes/atomik/css/presets/default/_variables.scss
    quotes:
      - '@import url(//fonts.googleapis.com/css?family=Montserrat:500);'
      - '@import url(//fonts.googleapis.com/css?family=Raleway:800);'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Command/Task/Controller/PageCacheReportController.php
    quotes:
      - 'Check Page Cache Settings'
      - 'Checks page cache settings globally and on every page'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/single_pages/dashboard.xml
    quotes:
      - 'name="Image Options" path="/dashboard/system/files/image_uploading"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/files/image_uploading.php
    quotes:
      - 'images wider that this value will be scaled down'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Html/Image.php
    quotes:
      - '$this->usePictureTag = count($th->getThemeResponsiveImageMap()) > 0;'
      - 'foreach ($this->theme->getThemeResponsiveImageMap() as $thumbnail => $breakpointWidth)'
      - '$this->tag = HtmlObjectImage::create($path);'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/express_form/controller.php
    quotes:
      - 'class Controller extends BlockController implements NotificationProviderInterface, UsesFeatureInterface'
order: 4
---

Test in a private window. Logged-in users never get a page from the full-page cache,[^3] so the site always feels slower to its editors than to visitors.

If the server takes long to answer, start with the caches. If the answer is quick but the main image or text is late, skip to the images and fonts. The [LCP page](doc:concepts/web-performance/lcp) shows how to tell the two apart.

## Turn on the caches

Go to **[[fact:concrete-cms#cache_settings_path]]**. The first three are off by default in the configuration.[^1]

| Setting | Use on a live site |
|---|---|
| Overrides Cache | On. It remembers where source files are.[^2] Clear the cache after adding a file |
| Block Output Cache | On. It covers only blocks that support it [^2] |
| Full Page Caching | **On - If blocks on the particular page allow it** |
| CSS and JavaScript Post-Processing | Off. Concrete itself says most sites do not need it, and it can slow the first request [^2] |

The other choice for pages, **On - In all cases**, stores a page even if a block asks not to be stored. With a long lifetime that [breaks forms](doc:concrete-cms/troubleshoot/common-problems#a-form-says-invalid-form-token), and lists go out of date.

## Find the block that stops the cache

With "if blocks allow it", one block that cannot be cached keeps the whole page out of the cache.[^3] There is no message. These are the usual ones:

- **Form**, which keeps the default of not being cached.[^4][^14]
- **Page List** with paging or with filtering by address.[^5]
- **Tags**.[^6]
- Any custom or add-on block whose developer did not set `$btCacheBlockOutput`. The default is false.[^4]

A block in the global header or footer counts on every page,[^3] so check those first. For your own block, set this in its `controller.php` if the output is the same for all visitors:

```php
protected $btCacheBlockOutput = true;
```

A single page can also override the global setting in its caching settings.[^3] To see all the pages that do, run **Check Page Cache Settings** under **[[fact:concrete-cms#tasks_path]]**.[^10]

## Fix the main image

The **Hero Image** block uses the original file, at full size, as a CSS background.[^7] A photo straight from a camera is sent as it is, to phones too. Browsers also [find a background later](doc:concepts/web-performance/resource-hints#what-hides-a-file-from-the-preload-scanner) than an `<img>`. Resize the file before you upload it.

The **Image** block has a sizing option that decides what is sent:[^8]

| Sizing | File sent |
|---|---|
| Full Size | The original |
| Constrain Size | One smaller copy, at the maximum width and height you enter |
| Thumbnails | A copy for each screen width the theme defines. With the default option, a theme that defines none sends the original [^13] |

Its **Lazy load image** box is off until you check it.[^8] Check it for images further down, and leave it off for the main one.

To stop oversized uploads, set a maximum width under **Dashboard → System & Settings → Files → Image Options**.[^11] Wider images are then scaled down on upload.[^12] There is no limit by default.[^1]

## Fonts in the Atomik theme

The bundled Atomik theme loads its fonts from Google with `@import` lines in its stylesheet.[^9] The browser has to fetch the theme's CSS before it learns that it needs more CSS, and text waits for both. In your own theme, host the fonts yourself and [load them earlier](doc:concepts/web-performance/font-loading). This also stops sending visitors' addresses to Google.
