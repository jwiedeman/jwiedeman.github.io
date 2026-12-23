---
title: Slow loading and layout shift
summary: "What slows a GetSimple page or makes it jump: a stylesheet that is never cached, uploads at full size, no page cache, and theme images and fonts without reserved space."
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress.php
    quotes:
      - add_action('theme-footer', 'wp_simple_frontend_bar_render');
      - if (!sp_is_authenticated()) { return false; }
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress/css/frontend.css
    quotes:
      - body.sp-has-frontend-bar{padding-top:32px!important}
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/massiveAdmin.php
    quotes:
      - if ($checkTurnOn == 'on') {
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/setup.php
    quotes:
      - $xmls->addChild('TEMPLATE', 'ResponsiveCE');
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/header.inc.php
    quotes:
      - css/style.css?v=<?php echo rand(); ?>">
      - css/all.min.css">
      - style="width:60px;">
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/functions.php
    quotes:
      - $logo = 'https://avatars.githubusercontent.com/u/119761508?v=4';
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/js/script.js
    quotes:
      - <i class="fas fa-chevron-down fa-xs"></i>
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/theme/Innovation/header.inc.php
    quotes:
      - <link href='//fonts.googleapis.com/css?family=Yanone+Kaffeesatz' rel='stylesheet' type='text/css'>
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/W3-Startup/header.inc.php
    quotes:
      - "background-image: url(\"<?php get_theme_url(); ?>/assets/images/mac.jpg\");"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/upload.php
    quotes:
      - move_uploaded_file($_FILES["file"]["tmp_name"][$i], $file_loc);
      - genStdThumb($subFolder,$base);
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/imagemanipulation.php
    quotes:
      - $thumbnailFile = $thumbsPath . "thumbnail." . $name;
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/temp.gsconfig.php
    quotes:
      - define('GSIMAGEWIDTH', '200');
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/temp.gsconfig.php
    quotes:
      - define('GSIMAGEWIDTH','480');
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/index.php
    quotes:
      - "# Hook to load page Cache"
      - include(GSTHEMESPATH .$TEMPLATE."/".$template_file);
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/caching_functions.php
    quotes:
      - add_action('index-header','getPagesXmlValues',array(false));
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/plugin_functions.php
    quotes:
      - if ($en=='true' && file_exists(GSPLUGINPATH . $file)){
      - require_once(GSPLUGINPATH . $file);
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/lang/en_US.php
    quotes:
      - "\"FLUSHCACHE\" => \"Flush All Caches\""
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/template_functions.php
    quotes:
      - $cachepath = GSCACHEPATH;
      - foreach(glob($cachepath.'*.txt') as $file){
  - url: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
    quotes:
      - The Cloudflare CDN does not cache HTML or JSON by default.
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/temp.htaccess
    quotes:
      - "# Enable gzip compression #AddOutputFilterByType DEFLATE"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/css/pico.min.css
    quotes:
      - img{max-width:100%;height:auto;border-style:none}
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) and [Cumulative Layout Shift](doc:concepts/web-performance/cls) explain the metrics. This page covers what is particular to GetSimple, checked on 3.3.16 and on Community Edition (CE) 3.3.23.1.

Measure in a private window, signed out. For anyone signed in, the SimplePress plugin in CE adds a toolbar at the end of the page,[^1] unless you switch it off, and it pushes everything down by 32 pixels.[^2] Massive Admin has a toolbar too, off until you turn it on.[^3] Visitors see neither.

## The default CE theme defeats the browser cache

ResponsiveCE is the theme of a new CE site.[^4] It adds a random number to the address of its stylesheet,[^5] so the browser downloads the file again on almost every page, and nothing is shown until it arrives. In `header.inc.php`, replace `<?php echo rand(); ?>` with a fixed number and raise it when you change the CSS.

Two more things to change in that theme:

- **The logo** comes from GitHub's servers until you set `$logo` in `functions.php` to a file of your own.[^6] It has a width of 60 pixels and no height,[^5] so the header grows when it arrives. In `header.inc.php`, replace `style="width:60px;"` with the size, for example `width="60" height="60"`.
- **`all.min.css`** holds the whole Font Awesome icon set.[^5] The theme itself uses it only for the arrows on submenus.[^7] Remove the line if you have no submenus and use no icons.

Work on a copy of the theme, because [a CE update overwrites the bundled one](doc:getsimple-cms/setup/add-scripts#in-the-theme).

## Other bundled themes

- **Innovation** (3.3.16) loads the narrow font Yanone Kaffeesatz from Google before the page can show.[^8] Text set in it changes width when the font arrives, and lines can break in new places. [Host the font and match the fallback](doc:concepts/web-performance/font-loading), or remove the line and use a system font.
- **W3-Startup** (CE) sets its full-height home page photo as a CSS background.[^9] The browser finds such an image late. Compress your replacement, and add `<link rel="preload" as="image" href="...">` to `header.inc.php`.

## Uploads are served at full size

GetSimple stores an uploaded photo as it is and makes a small copy.[^10] A 6 MB photo from a phone is a 6 MB image on the page. Resize and compress before you upload.

The copy is `data/thumbs/thumbnail.<file name>`.[^11] It is 200 pixels wide in 3.3.16[^12] and 480 in CE.[^13] You can change `GSIMAGEWIDTH` in `gsconfig.php`, but only new uploads use the new width.

## Every visit runs PHP

The core has no page cache, only a place where a plugin could add one.[^14] Each request loads the index of all pages[^15] and the code of every active plugin,[^16] then runs the theme. On a site with a few dozen pages this is quick. If the first byte is slow on an empty test page, turn off plugins one by one, then look at the host.

**Settings → Flush All Caches**[^17] does not help. It clears temporary files in `data/cache/`,[^18] not anything that visitors load.

To cache pages, do it in Nginx or a CDN. Cloudflare does not cache HTML unless you add a rule.[^19] Leave out `/admin/`, and purge after you publish.

## Compression and cache times

The `.htaccess` file sets no cache times for images, CSS or fonts. CE's version has a line that turns on gzip, but it is commented out.[^20] Check whether your host already compresses pages, and if not, remove the `#`. See [caching](doc:concepts/web-performance/caching) for the cache times.

## When images or banners move the page

Give every image in pages and components a `width` and a `height`. The theme's CSS must also contain `img { max-width: 100%; height: auto; }`, or large images are stretched or run off small screens. ResponsiveCE has it.[^21] Innovation and Cardinal, the two themes of 3.3.16, do not, so add it to `style.css`.

A banner or cookie bar from a [component or script](doc:getsimple-cms/setup/add-scripts) should lie over the page, not above it in the flow.
