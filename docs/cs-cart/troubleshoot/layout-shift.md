---
title: Layout shift (CLS)
summary: Banners without a fixed size, uneven thumbnails, scripts that CS-Cart moves to the end of the page, and slow option updates.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/changing_attributes/change_image_size.html
    quotes:
      - "If you specify only one of the image dimensions (width or height), the images will vary in size, and the product grid may look uneven."
      - "If both height and width are specified, the image will be downsized and centered."
      - "go to Settings → General → Thumbnails"
      - "press the Clear thumbnails button"
      - "non-square images may have padding added"
  - url: https://forum.cs-cart.com/t/homepage-layout-shifts-degrading-seo-page-speed/87884
    quotes:
      - "a banner block with a template of \"original\" and linked to a banner"
      - "they lack a definied aspect ratio"
      - "we run 4.3.6"
  - url: https://docs.cs-cart.com/latest/history/4141.html
    quotes:
      - "The ability to set the size of images was added for the banner block."
      - "The text was not displayed until the custom font was loaded. Fixed."
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/changing_attributes/add_custom_js_code.html
    quotes:
      - "CS-Cart and Multi-Vendor move scripts to the end of the page code."
      - "to prevent the script from being moved to the end of the page, add the data-no-defer microformat"
  - url: https://docs.cs-cart.com/latest/developer_guide/core/front-end/microformats.html
    quotes:
      - "cm-reload - assigned to the changed block on option change. After that, all elements with this class are updated."
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - "Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations."
  - url: https://docs.cs-cart.com/latest/history/4171.html
    quotes:
      - "Google fonts are now hosted locally."
  - url: https://docs.cs-cart.com/latest/user_guide/addons/full_page_cache/technical_info.html
    quotes:
      - "session-dependent blocks (such as the cart) will be loaded without the cache via the ESI mechanism"
  - url: https://www.w3.org/TR/esi-lang/
    quotes:
      - "ESI allows for dynamic content assembly at the edge of"
      - "allows content assembly by HTTP surrogates"
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/layouts/blocks/block_types_properties.html
    quotes:
      - "Name of a custom CSS-class that you want to use for the block."
order: 4
---

Use Chrome's performance panel to [find what moved](doc:concepts/web-performance/cls#find-what-moved) first. On CS-Cart, check these places. The vendor documents little about layout shift, so the links between its settings and the score are our reading.

## Banners

A store owner on version 4.3.6 traced home page shifts to banner blocks that use the **original** template, because the images had no aspect ratio.[^2] Version 4.14.1 added a setting for the image size to the banner block.[^3] Use it. On an older version, reserve the space in your theme's CSS, with the proportions of your own banner:

```css
.my-banner img { width: 100%; height: auto; aspect-ratio: 1200 / 400; }
```

Enter `my-banner` in the block's **User-defined CSS-class** field.[^10] If one carousel holds several banners, export them all at the same proportions.

## Product grids

Under **Settings → General → Thumbnails**, fill in both the width and the height for product lists. With only one of them, thumbnails vary in size and the grid is uneven,[^1] so rows change height as pictures arrive. With both, every thumbnail has the same shape, at the price of some padding around images that are not square.[^1]

Click **Clear thumbnails** under **Website → Themes** afterwards.[^1] The next visitors wait while new ones are made, so do it at a quiet time.

## Widgets that arrive late

CS-Cart moves scripts to the end of the page.[^4] A review widget or promotion bar in an HTML block therefore draws itself after the content below it is already visible, and pushes that content down. Give its container a `min-height`. Adding `data-no-defer` makes the script run in place,[^4] but the page then waits for it, so use it only for a small script.

## Product options

When a shopper picks an option, CS-Cart reloads the price and other marked blocks from the server.[^5] Browsers forgive movement within 500 milliseconds of a click.[^6] A slower reply counts as a shift, and a slow server then hurts CLS as well. Keep room for the parts that come and go, such as an old price or a stock message, and work on [the server's response time](doc:cs-cart/troubleshoot/slow-loading#see-what-the-server-is-doing).

## Fonts

In older versions, text stayed hidden until the custom font had loaded. Version 4.14.1 fixed that,[^3] so text now shows first in a fallback font and can move when the real one replaces it. Since 4.17.1 the theme editor hosts Google fonts on your own server,[^7] which can shorten that gap. If the shift remains, pick a font closer in width to the fallback.

## What is not a cause

The full-page cache does not make the cart block appear late. It is [filled in through ESI](doc:cs-cart/troubleshoot/slow-loading#cache-whole-pages),[^8] which happens in Varnish before the page is sent,[^9] not in the browser.
