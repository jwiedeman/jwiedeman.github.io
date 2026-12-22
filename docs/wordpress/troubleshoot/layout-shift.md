---
title: 'Layout shift'
summary: 'Why WordPress pages jump while loading: images it cannot measure, fonts from the theme, embeds that size themselves late, and content held back by a speed plugin.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/admin-bar.php
    quotes:
      - '@media screen { html { margin-top: 32px !important; } }'
      - '@media screen and ( max-width: 782px ) { html { margin-top: 46px !important; } }'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/default-filters.php
    quotes:
      - 'add_filter( ''the_content'', ''wp_filter_content_tags'', 12 );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/media.php
    quotes:
      - 'if ( preg_match( ''/wp-image-([0-9]+)/i'', $tag, $class_id ) ) {'
      - 'if ( $attachment_id > 0 && ! str_contains( $filtered_image, '' width='' ) && ! str_contains( $filtered_image, '' height='' ) ) {'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/fonts/class-wp-font-face.php
    quotes:
      - '''font-display'' => ''fallback'','
      - 'array( ''auto'', ''block'', ''fallback'', ''swap'', ''optional'' )'
  - url: https://github.com/WordPress/gutenberg/blob/wp/7.2/packages/block-library/src/embed/style.scss
    quotes:
      - '// Add responsiveness to embeds with aspect ratios. .wp-embed-responsive .wp-has-aspect-ratio {'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/post-template.php
    quotes:
      - 'if ( current_theme_supports( ''responsive-embeds'' ) ) { $classes[] = ''wp-embed-responsive'';'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/theme.php
    quotes:
      - 'if ( ! wp_is_block_theme() ) { return; } add_theme_support( ''post-thumbnails'' ); add_theme_support( ''responsive-embeds'' );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/js/_enqueues/wp/embed.js
    quotes:
      - '/* Resize the iframe on request. */'
      - 'if ( height > 1000 ) { height = 1000; }'
      - 'height = 200;'
  - url: https://wp-rocket.me/docs/delay-javascript-execution/
    quotes:
      - 'delaying the loading of all JavaScript files and inline scripts until there is a user interaction (e.g. moving the mouse over the page, touching the screen, scrolling'
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - 'Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations.'
      - 'only able to measure layout shifts that occur during page load'
      - 'Continuous interactions such as scrolls, drags, or pinch and zoom gestures are not considered "recent input".'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. This page covers what WordPress 7.2 does that causes it, or fails to prevent it. Page builders and commercial themes have causes of their own. Switch to a default theme on a staging copy to tell which side a shift comes from.

Test logged out. The toolbar for logged-in users pushes the whole page down by 32 pixels, or 46 on narrow screens,[^1] which hides or invents problems with fixed headers.

## Images without a size

WordPress adds missing `width` and `height` attributes to images in the content,[^2] but only if it can tell which file in the media library the image is. It looks for a class such as `wp-image-123` on the tag.[^3] The editor writes that class when you insert an image. These usually lack it:

- Images pasted as HTML, or copied from another site
- Images from an import or a CDN address
- Images written by hand in a shortcode or a classic theme's template. The template ones do not pass through the content filter at all

For content, delete the image and insert it again from the media library. In a template, print images with `wp_get_attachment_image()` rather than a hand-written tag. For anything else, write both attributes yourself.

## Fonts from the theme

Fonts that WordPress prints from a block theme or the Font Library get `font-display: fallback` unless the theme says otherwise.[^4] The text appears in a system font and may change to the web font moments later, which can alter line breaks.

A theme can set another value for each entry under `fontFace` in `theme.json`. We have not run this sample on a live site:

```json
{ "fontFamily": "Inter", "fontDisplay": "optional", "src": [ "file:./assets/fonts/inter.woff2" ] }
```

`optional` avoids the late change, at the price that some first-time visitors see the system font. [Fonts](doc:concepts/web-performance/font-loading) explains the choices. Fonts loaded by a classic theme or a plugin do not follow this setting.

## Embeds

**Videos** keep their shape only if the theme supports it. The block editor marks an embed with its proportions, but the style that reserves the space [^5] applies only when the theme declares `responsive-embeds`.[^6] Block themes do so automatically.[^7] In a classic theme that does not, add one line to a child theme:

```php
add_action( 'after_setup_theme', function () {
    add_theme_support( 'responsive-embeds' );
} );
```

**Posts from other WordPress sites** are different. The embedded page reports its height after it loads, and a script then resizes the frame to somewhere between 200 and 1,000 pixels.[^8] Nothing can reserve the exact space. Put such an embed low on the page, or use a plain link.

## Content that waits for the first scroll

A speed plugin that delays JavaScript, such as WP Rocket, holds scripts until the visitor moves, touches or scrolls.[^9] Sliders, menus and banners that a script builds then appear at that moment, and push the page while the visitor is reading.

Lab tests typically measure only the shifts during page load, so they miss it.[^10] Real visitors' scores include it: shifts just after a tap or key press are forgiven, but those after a scroll are not.[^10] If field data is much worse than your lab results, turn the delay off on a staging copy and compare. Then exclude the script that draws the moving part, or give its container a fixed `min-height`.
