---
title: Layout shift (CLS)
summary: Bundled themes load a late web font or a logo without a height, and the admin toolbar moves the page only for you. Measure while signed out.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress/css/frontend.css
    quotes:
      - 'body.sp-has-frontend-bar{padding-top:32px!important}'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress.php
    quotes:
      - "add_action('theme-footer', 'wp_simple_frontend_bar_render');"
      - 'if (!sp_is_authenticated()) { return false; }'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/header.inc.php
    quotes:
      - 'style="width:60px;">'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/functions.php
    quotes:
      - "$logo = 'https://avatars.githubusercontent.com/u/119761508?v=4';"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/theme/Innovation/header.inc.php
    quotes:
      - "<link href='//fonts.googleapis.com/css?family=Yanone+Kaffeesatz' rel='stylesheet' type='text/css'>"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/css/pico.min.css
    quotes:
      - 'img{max-width:100%;height:auto;border-style:none}'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/massiveAdmin.php
    quotes:
      - 'if ($checkTurnOn == ''on'') {'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. GetSimple adds little to a page by itself, so shifts come from the theme and from what you put in it. This was checked on 3.3.16 and on Community Edition (CE) 3.3.23.1.

## Measure while signed out

The SimplePress plugin in CE adds a toolbar to the public site for anyone who is signed in, unless you switch it off. It is added at the end of the page[^2] and pushes everything down by 32 pixels.[^1] Massive Admin has a toolbar too, off until you turn it on.[^7] Visitors see neither. Test in a private window before you change anything.

## The logo in ResponsiveCE

This theme prints the logo with a width of 60 pixels and no height,[^3] and the default image comes from GitHub's servers.[^4] The header grows when it arrives.

In `functions.php`, set `$logo` to a file of your own. In `header.inc.php`, replace `style="width:60px;"` with the size, for example `width="60" height="60"`. Do it in [a copy of the theme](doc:getsimple-cms/setup/add-scripts#in-the-theme).

## The font in Innovation

Innovation, a bundled theme of 3.3.16, loads the narrow font Yanone Kaffeesatz from Google.[^5] Text set in it changes width when the font arrives, and lines can break in new places. [Host the font and match the fallback](doc:concepts/web-performance/font-loading), or remove the line and use a system font.

## Images in pages and components

Give every image a `width` and a `height`. The theme's CSS must also contain `img { max-width: 100%; height: auto; }`, or large images are stretched or run off small screens. ResponsiveCE has it.[^6] Innovation and Cardinal, the two themes of 3.3.16, do not, so add it to `style.css`.

A banner or cookie bar from a [component or script](doc:getsimple-cms/setup/add-scripts) should lie over the page, not above it in the flow.
