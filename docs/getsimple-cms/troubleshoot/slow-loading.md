---
title: Slow loading (LCP)
summary: "What slows a GetSimple page: a stylesheet that is never cached in the Community Edition's default theme, uploads served at full size, and no page cache."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/header.inc.php
    quotes:
      - 'css/style.css?v=<?php echo rand(); ?>">'
      - 'css/all.min.css">'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/setup.php
    quotes:
      - "$xmls->addChild('TEMPLATE', 'ResponsiveCE');"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/functions.php
    quotes:
      - "$logo = 'https://avatars.githubusercontent.com/u/119761508?v=4';"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/theme/Innovation/header.inc.php
    quotes:
      - "<link href='//fonts.googleapis.com/css?family=Yanone+Kaffeesatz' rel='stylesheet' type='text/css'>"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/W3-Startup/header.inc.php
    quotes:
      - 'background-image: url("<?php get_theme_url(); ?>/assets/images/mac.jpg");'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/upload.php
    quotes:
      - 'move_uploaded_file($_FILES["file"]["tmp_name"][$i], $file_loc);'
      - 'genStdThumb($subFolder,$base);'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/imagemanipulation.php
    quotes:
      - '$thumbnailFile = $thumbsPath . "thumbnail." . $name;'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/temp.gsconfig.php
    quotes:
      - "define('GSIMAGEWIDTH', '200');"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/temp.gsconfig.php
    quotes:
      - "define('GSIMAGEWIDTH','480');"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/index.php
    quotes:
      - '# Hook to load page Cache'
      - 'include(GSTHEMESPATH .$TEMPLATE."/".$template_file);'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/plugin_functions.php
    quotes:
      - "if ($en=='true' && file_exists(GSPLUGINPATH . $file)){"
      - 'require_once(GSPLUGINPATH . $file);'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/template_functions.php
    quotes:
      - '$cachepath = GSCACHEPATH;'
      - "foreach(glob($cachepath.'*.txt') as $file){"
  - url: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
    quotes:
      - 'The Cloudflare CDN does not cache HTML or JSON by default.'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/temp.htaccess
    quotes:
      - '# Enable gzip compression #AddOutputFilterByType DEFLATE'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/lang/en_US.php
    quotes:
      - '"FLUSHCACHE" => "Flush All Caches"'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/js/script.js
    quotes:
      - '<i class="fas fa-chevron-down fa-xs"></i>'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/caching_functions.php
    quotes:
      - 'add_action(''index-header'',''getPagesXmlValues'',array(false));'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. This page covers what is particular to GetSimple, checked on 3.3.16 and on Community Edition (CE) 3.3.23.1.

## The default CE theme defeats the browser cache

ResponsiveCE is the theme of a new CE site.[^2] It adds a random number to the address of its stylesheet,[^1] so the browser downloads the file again on almost every page, and nothing is shown until it arrives. In `header.inc.php`, replace `<?php echo rand(); ?>` with a fixed number and raise it when you change the CSS.

Two more things to change in that theme:

- The logo comes from GitHub's servers until you set `$logo` in `functions.php`.[^3] Use a file of your own.
- `all.min.css` holds the whole Font Awesome icon set.[^1] The theme itself uses it only for the arrows on submenus.[^16] Remove the line if you have no submenus and use no icons.

Work on a copy of the theme, because [a CE update overwrites the bundled one](doc:getsimple-cms/setup/add-scripts#in-the-theme).

## Other bundled themes

- **Innovation** (3.3.16) loads a font stylesheet from Google before the page can show.[^4] [Host the font yourself](doc:concepts/web-performance/font-loading) or remove the line.
- **W3-Startup** (CE) sets its full-height home page photo as a CSS background.[^5] The browser finds such an image late. Compress your replacement, and add `<link rel="preload" as="image" href="...">` to `header.inc.php`.

## Uploads are served at full size

GetSimple stores an uploaded photo as it is and makes a small copy.[^6] A 6 MB photo from a phone is a 6 MB image on the page. Resize and compress before you upload.

The copy is `data/thumbs/thumbnail.<file name>`.[^7] It is 200 pixels wide in 3.3.16[^8] and 480 in CE.[^9] You can change `GSIMAGEWIDTH` in `gsconfig.php`, but only new uploads use the new width.

## Every visit runs PHP

The core has no page cache, only a place where a plugin could add one.[^10] Each request loads the index of all pages[^17] and the code of every active plugin,[^11] then runs the theme. On a site with a few dozen pages this is quick. If the first byte is slow on an empty test page, turn off plugins one by one, then look at the host.

**Settings → Flush All Caches**[^15] does not help. It clears temporary files in `data/cache/`,[^12] not anything that visitors load.

To cache pages, do it in Nginx or a CDN. Cloudflare does not cache HTML unless you add a rule.[^13] Leave out `/admin/`, and purge after you publish.

## Compression and cache times

The `.htaccess` file sets no cache times for images, CSS or fonts. CE's version has a line that turns on gzip, but it is commented out.[^14] Check whether your host already compresses pages, and if not, remove the `#`. See [caching](doc:concepts/web-performance/caching) for the cache times.
