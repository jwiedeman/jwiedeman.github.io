---
title: 'Slow loading'
summary: 'WordPress builds every page on request until you add a page cache. How to check that, why ad clicks can miss the cache, and what WordPress does to your main image.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/default-constants.php
    quotes:
      - 'define( ''WP_CACHE'', false );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/menu.php
    quotes:
      - '__( ''Site Health %s'' )'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/class-wp-site-health.php
    quotes:
      - 'Page cache is not detected and the server response time is slow'
      - 'Page cache is not detected but the server response time is OK'
      - 'apply_filters( ''site_status_autoloaded_options_size_limit'', 800000 )'
      - 'automatically loaded with every page load in WordPress'
      - '''posts_count'' => 1000,'
      - 'if ( is_multisite() ) { return true; }'
  - url: https://developer.wordpress.org/advanced-administration/performance/cache/
    quotes:
      - 'These static files are then served to users, reducing the processing load on the server.'
  - url: https://docs.wp-rocket.me/article/971-caching-query-strings
    quotes:
      - 'WP Rocket does not cache pages with query strings by default'
      - 'WP Rocket will ignore the query string and serve the standard cache file, regardless of any parameter values in the URL.'
      - 'as long as one of your specified parameters is present, the page will be cached'
      - 'Parameters in the URL must all be present in the ignored list for the page to be cached.'
      - 'example.com/about-us/?gclid=something'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/media.php
    quotes:
      - 'apply_filters( ''wp_omit_loading_attr_threshold'', 3 )'
      - 'apply_filters( ''wp_min_priority_img_pixels'', 50000 )'
      - '// For any resources, width and height must be provided, to avoid layout shifts.'
      - '* are converted to JPEGs.'
      - 'If the element is in the viewport (`true`), potentially add'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/blocks/cover.php
    quotes:
      - 'if ( ! ( $attributes[''hasParallax''] || $attributes[''isRepeated''] ) ) {'
      - '$styles .= ''background-image:url('' . esc_url( $current_featured_image ) . '');'';'
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - 'The LCP element requires a CSS background image.'
      - 'This is never optimal.'
      - 'Using lazy loading means that the resource won''t be loaded until after layout confirms the image is in the viewport'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/image.php
    quotes:
      - 'apply_filters( ''big_image_size_threshold'', 2560, $imagesize, $file, $attachment_id )'
      - 'scale the image and use it as the "full" size.'
  - url: https://developer.wordpress.org/plugins/cron/hooking-wp-cron-into-the-system-task-scheduler/
    quotes:
      - 'WordPress will continue to run WP-Cron on each page load.'
order: 3
---

Without a page cache, WordPress runs PHP and queries the database for every visit. The software has a place for such a cache but switches it off by default.[^1] So check the cache first, then the main image. For the metric and how to measure it, see [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## Check for a page cache

Open **Tools → Site Health**.[^2] If it says "Page cache is not detected and the server response time is slow",[^3] that is your answer. A second message, "not detected but the server response time is OK",[^3] means the same gap on a faster server. Many hosts provide a cache, so look in the hosting panel before you install a plugin such as W3 Total Cache, WP Super Cache or Cache Enabler. These save pages as static files and serve those.[^4] Do not run two at once.

## Ad clicks can miss the cache

Paid clicks arrive with something like `?gclid=` or `?utm_source=` in the address. Whether they get the fast page depends on the cache. WP Rocket ignores a list of known parameters, `gclid` among them, and serves the normal copy. But if the address also has one parameter that is not on the list, the page is not cached at all, unless you told WP Rocket to cache that parameter.[^5]

A custom campaign parameter can therefore make every ad click slow while your own tests look fine. Test with the full address from a real ad, and add your own parameters to the cache's ignore list.

## What happens to the main image

WordPress decides for you which images load late. In the main content it leaves the first three images and frames alone and adds `loading="lazy"` to those after them. The first image of at least 50,000 square pixels, about 250 by 200, gets `fetchpriority="high"`.[^6] Usually that is right. It goes wrong in these cases:

| Case | Result |
|---|---|
| The image has no `width` and `height` | WordPress adds neither attribute [^6] |
| A logo or banner above it is also over the size limit | The first one takes the high priority [^6] |
| A Cover block uses its featured image with a fixed or repeated background | The image becomes a CSS background,[^7] which the browser finds late [^8] |
| A plugin adds its own lazy loading | The main image may be delayed again |

View the page source and find the image. It should be an `<img>` tag, without `loading="lazy"` and with `fetchpriority="high"`. If a plugin delays it, exclude it there. For a Cover block, turn off the fixed and repeated background.

## Image files

If an upload is more than 2,560 pixels wide or high, WordPress makes a smaller copy and uses that as the full size.[^9] It does not change the format, apart from turning HEIC photos into JPEG.[^6] A JPEG or PNG stays one, so convert to WebP or AVIF before uploading, or use a plugin or CDN that does.

## When the uncached page is slow

Pages that differ per person, such as a cart or a member area, cannot come from a shared page cache, so the speed of PHP still matters. Site Health points at two common causes:

- **Autoloaded options.** Settings that plugins store are read on every page load. Site Health warns from about 800 KB.[^3] Settings left behind by removed plugins count too.
- **No persistent object cache.** Site Health suggests one, such as Redis, for every multisite network and for sites past thresholds such as 1,000 posts.[^3] The host has to provide the service.

WordPress also looks for due background tasks on each page load.[^10] On a busy site, [move them to the system scheduler](doc:wordpress/troubleshoot/common-problems#scheduled-posts-do-not-appear).
