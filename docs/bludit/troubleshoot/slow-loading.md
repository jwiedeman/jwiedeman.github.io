---
title: Slow loading (LCP)
summary: "The usual Bludit causes: a cover image that the default theme loads late, uploads served at full size, whole posts on the home page, and no page cache."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/alternative/php/page.php
    quotes:
      - 'src="<?php echo $page->coverImage(); ?>" alt="<?php echo $page->title(); ?>" loading="lazy" itemprop="image" />'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/flavor/php/page.php
    quotes:
      - 'src="<?php echo $page->coverImage(); ?>" loading="lazy" />'
  - url: https://web.dev/articles/browser-level-image-lazy-loading
    quotes:
      - 'Always eager-load images visible in the first viewport'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/functions.php
    quotes:
      - '// Move the image to a proper place and rename'
      - "$Image->setImage($image, $site->thumbnailWidth(), $site->thumbnailHeight(), 'crop')"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/site.class.php
    quotes:
      - "'thumbnailWidth' => 400, // px"
      - "'thumbnailQuality' => 100,"
      - "'itemsPerPage' => 6,"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/pagex.class.php
    quotes:
      - 'Returns the first part of the content if the content is splited, otherwise is returned the full content'
      - 'public function thumbCoverImage()'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/views/settings.php
    quotes:
      - "'label' => $L->g('Items per page')"
      - "'label' => $L->g('Thumbnail generation')"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/flavor/php/head.php
    quotes:
      - 'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4'
  - url: https://tailwindcss.com/docs/installation/play-cdn
    quotes:
      - 'The Play CDN is designed for development purposes only, and is not intended for production.'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/rules/60.plugins.php
    quotes:
      - '// Load each plugin clasess'
      - '// $plugins[''all''] Array with all plugins, installed and not installed'
  - url: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
    quotes:
      - 'The Cloudflare CDN does not cache HTML or JSON by default.'
  - url: https://github.com/bludit/plugins-repository/blob/master/items/cachy/metadata.json
    quotes:
      - '"release_date": "2019-07-03"'
      - 'Plugin to cache the Bludit pages.'
  - url: https://docs.bludit.com/en/webservers/nginx
    quotes:
      - 'location ~ \.(jpg|jpeg|gif|png|css|js|ico|svg|eot|ttf|woff|woff2|otf)$ { access_log off; expires 30d; }'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/rules/69.pages.php
    quotes:
      - '// Execute the scheduler'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/alternative/php/home.php
    quotes:
      - '<?php echo $page->contentBreak(); ?>'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-plugins/tinymce/plugin.php
    quotes:
      - 'link pagebreak image media'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/variables.php
    quotes:
      - 'define(''PAGE_BREAK'', ''<!-- pagebreak -->'');'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. This page covers what is particular to Bludit 3.22.0.

## The cover image loads late

On a post with a cover image, that image is usually the largest thing on screen. Two bundled themes, Alternative (the default)[^1] and Flavor,[^2] mark it `loading="lazy"`, which tells the browser to wait. Images visible at the top should load normally.[^3]

[Copy the theme](doc:bludit#copy-a-theme-before-you-edit-it), open `php/page.php`, and in the cover image's tag replace `loading="lazy"` with `fetchpriority="high"`. The [layout shift page](doc:bludit/troubleshoot/layout-shift#give-the-cover-image-a-size) has a full replacement that also adds the size.

## Uploads are served at full size

Bludit moves an uploaded image into place without shrinking or recompressing it.[^4] A 6 MB photo from a phone is a 6 MB cover image. Resize and compress before you upload, to about the width of your content column doubled.

The only smaller copy is a thumbnail, by default 400 pixels wide and cropped,[^4][^5] which is meant for lists. The bundled themes do not use it for covers. In your own theme, `$page->thumbCoverImage()` returns its address.[^6] You can change its size under **Settings → General → Images**,[^7] but only new uploads use the new size.

## The home page prints whole posts

In Alternative, Blog X and Flavor, a post without a page break appears in full on the home page.[^6][^15] Popeye lists only titles and descriptions. With the default six posts per page,[^5] visitors download every picture in six articles.

Add a page break after the introduction of each post. The TinyMCE editor has a button for it,[^16] and in Markdown you type `<!-- pagebreak -->`.[^17] You can also lower **Items per page** under **Settings → General → Advanced**.[^7]

## The Flavor theme builds its CSS in the browser

Flavor loads Tailwind's browser script from a public CDN[^8] and works out its styles on each visit. The script tag sits in the page head without `async` or `defer`, so nothing is drawn until it has downloaded. Tailwind says this script is for development only.[^9] Replace it with a compiled stylesheet, or choose another theme.

## Every visit runs PHP

Core Bludit has no page cache. It reads its JSON files and loads the code of every plugin folder, active or not,[^10] on each request. If the first byte is slow on an empty test page, then plugins, the number of pages or the host is the cause, not images.

- Delete plugin folders you do not use. Deactivating them is not enough.
- Cache pages in front of PHP, in nginx or a CDN. Cloudflare does not cache HTML unless you add a rule.[^11] Leave out `/admin/`, and purge after you publish.
- The Cachy plugin in the directory dates from 2019.[^12] Test it before you rely on it.

A full-page cache has two side effects here: [scheduled posts wait](doc:bludit/troubleshoot/common-problems#a-scheduled-post-is-late), because visits trigger them,[^14] and Visits Stats stops counting cached views.

## Images and CSS without cache times

The vendor's nginx example lets browsers keep images, CSS and fonts for 30 days, but its list leaves out WebP.[^13] Add `webp` if you copy it. The `.htaccess` for Apache that comes with Bludit sets no cache times at all, so add them there or at the CDN. See [caching](doc:concepts/web-performance/caching).
