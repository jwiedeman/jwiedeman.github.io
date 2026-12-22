---
title: Layout shift (CLS)
summary: "Magento reserves space for product images but not for the logo height or messages. Fix those, then check critical CSS and fonts."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Catalog/view/frontend/templates/product/image_with_borders.phtml
    quotes:
      - 'aspect-ratio: {$width} / {$height};'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Catalog/view/frontend/templates/product/view/gallery.phtml
    quotes:
      - "$block->getImageAttribute('product_page_image_medium', 'height');"
      - '"mage/gallery/gallery": {'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/design/frontend/Magento/blank/Magento_Theme/layout/default.xml
    quotes:
      - '<argument name="logo_width" xsi:type="number">170</argument>'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/view/frontend/templates/html/header/logo.phtml
    quotes:
      - "$logoHeight ? 'height=\"'"
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/content-design/design/page-setup
    quotes:
      - 'The height of your logo image in pixels.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/view/frontend/templates/messages.phtml
    quotes:
      - '<!-- ko if: cookieMessagesObservable() && cookieMessagesObservable().length > 0 -->'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/view/frontend/layout/default.xml
    quotes:
      - '<container name="page.messages" htmlTag="div" htmlClass="page messages">'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/etc/adminhtml/system.xml
    quotes:
      - 'Other CSS files will be loaded asynchronously.'
      - 'Be sure that you have critical.css file for your theme.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/etc/config.xml
    quotes:
      - '<use_css_critical_path>0</use_css_critical_path>'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/design/frontend/Magento/luma/Magento_Theme/layout/default_head_blocks.xml
    quotes:
      - '<font src="fonts/opensans/regular/opensans-400.woff2"/>'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/design/frontend/Magento/blank/web/css/source/_typography.less
    quotes:
      - '@font-display: swap'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/design/frontend/Magento/luma/Magento_Theme/web/css/source/_module.less
    quotes:
      - 'position: fixed;'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/design/frontend/Magento/luma/theme.xml
    quotes:
      - '<parent>Magento/blank</parent>'
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - 'Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations.'
order: 4
---

The standard Blank and Luma themes already hold space for product photos, so look elsewhere first. How the score works is in [Cumulative Layout Shift](doc:concepts/web-performance/cls).

This is what core code does in 2.4.9. A bought theme may have replaced any of it.

| Part of the page | Space held by default? |
|---|---|
| Product images in lists | Yes, with an aspect ratio[^1] |
| Main product photo | Yes, the placeholder can carry a width and height until the gallery takes over[^2] |
| Logo | Only the width |
| Messages at the top | No |
| Magento's cookie notice | Not needed in Luma: it is fixed to the window[^12] |

## The logo has no height

The Blank theme, which Luma builds on,[^13] sets a logo width of 170 pixels and no height.[^3] The template prints a height only when one is set.[^4] Until the file arrives, the browser does not know how tall the header is.

Go to **[[fact:magento#design_config_path]]**, edit the store view, open **Header** and fill in **Logo Attribute Height**.[^5] Use the height that fits the width shown, not the size of the original file.

## Messages push the page down

"You added X to your cart" is drawn by JavaScript after the page loads[^6] in a container above the main content.[^7] Everything below it moves.

A shift within half a second of a click can be left out of the score.[^14] A message that takes longer, or that appears on the next page load, counts. If that happens often, for example after a redirect, reserve a line for the container in your theme's CSS or show the message over the page.

## Critical CSS without the file

**Use CSS critical path** is off by default.[^9] When it is on, Magento loads the other stylesheets late and expects the theme to have a `critical.css` file.[^8] If the file is missing, or was copied from another theme, the page appears unstyled and then jumps into place. Build the file from your own theme, or turn the setting off.

## Fonts swap

Luma preloads its Open Sans files.[^10] Blank tells the browser to show a fallback font first and swap.[^11] If you change the font, change the preload list in `default_head_blocks.xml` as well. Otherwise the browser fetches fonts nobody uses, and yours arrives late. Matching the fallback's size is covered in [font loading](doc:concepts/web-performance/font-loading).

## Changing the gallery or adding blocks

The product gallery replaces a placeholder image.[^2] If you change the image size in the theme's `etc/view.xml`, load a product page and check that the two are the same height.

Review stars, recommendation rows and payment messages from extensions can arrive late too. Watch for them on a slow connection, and give each one that does a container with a minimum height.
