---
title: Layout shift (CLS)
summary: Where Cornerstone-based themes already reserve space, and the logo, font, banner and app settings that still make the page jump.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/assets/scss/components/citadel/cards/_cards.scss
    quotes:
      - '@include lazy-loaded-padding("productgallery_size");'
      - 'object-fit: contain;'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/assets/scss/components/stencil/productView/_productView.scss
    quotes:
      - '@include lazy-loaded-padding("product_size");'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/assets/scss/components/stencil/heroCarousel/_heroCarousel.scss
    quotes:
      - 'height: 56.25vw;'
      - '&:not(.slick-initialized) :not(.heroCarousel-slide--first).heroCarousel-slide { display: none; }'
      - '&.is-square-image-type { .heroCarousel-image-wrapper { height: 100vw; } }'
      - '&.is-vertical-image-type { .heroCarousel-image-wrapper { height: 110vw; } }'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/assets/js/theme/common/carousel/index.js
    quotes:
      - '$carousel.on(''swipe'', handleImageAspectRatio);'
      - '$carousel.on(''click'', ''.slick-arrow, .slick-dots'', handleImageAspectRatio);'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/assets/js/theme/common/carousel/utils/handleImageAspectRatio.js
    quotes:
      - 'case imageAspectRatio > 0.8 && imageAspectRatio <= 1.2:'
      - 'if ($activeSlide.find(''.heroCarousel-content'').length) return;'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/components/common/store-logo.html
    quotes:
      - '{{#if theme_settings.logo_size ''==='' ''original''}} <img class="header-logo-image-unknown-size"'
      - '<div class="header-logo-image-container">'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/assets/scss/layouts/header/_header.scss
    quotes:
      - 'min-height: get-height(stencilString("logo_size"));'
      - 'height: $header-height;'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/layout/base.html
    quotes:
      - '{{getFontsCollection font-display=''block''}}'
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display
    quotes:
      - 'Gives the font face a short block period and an infinite swap period.'
      - 'Gives the font face an extremely small block period and no swap period.'
  - url: https://github.com/bigcommerce/paper-handlebars/blob/master/helpers/lib/fonts.js
    quotes:
      - 'const displayTypes = [''auto'', ''block'', ''swap'', ''fallback'', ''optional''];'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/components/common/header.html
    quotes:
      - '<div class="banners" data-banner-location="top">'
      - '{{{this.content}}}'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/components/products/card.html
    quotes:
      - '{{{region name="product_item_below_price"}}}'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/assets/scss/settings/global/screensizes/_screensizes.scss
    quotes:
      - '$screen-small: 551px;'
      - '$screen-medium: 801px;'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/catalyst/development/optimization
    quotes:
      - 'supports this pattern by displaying a fallback until a component is fully rendered'
order: 4
---

In a theme based on Cornerstone, product images and the carousel are rarely the cause, because their space is already reserved. Look first at the logo, the fonts and anything an app adds. For how the score works and how to record the shifts, see [Cumulative Layout Shift](doc:concepts/web-performance/cls).

This page was checked against the source of Cornerstone 6.23.0. Other themes, and older copies of this one, can differ.

## What is already stable

- **Product grids and the main product image.** The theme makes a box in the shape set for that image in the theme settings and fits the picture inside it.[^1] The product page does the same.[^2] A photo with another shape gets empty bands. It does not move the page.
- **The home page carousel on load.** The image area takes its height from the screen width, up to a cap, and only the first slide shows until the script starts.[^3]

If a grid does jump, someone has probably replaced the theme's image code. Look for `<img>` tags that do not use `components/common/responsive-img`.

## The logo pushes the header down

If the logo size is set to `original`, the theme prints the image with no width or height.[^6] It cannot reserve space for it. With a size set, the header is held open at the logo's height. This matters on screens of 801 pixels and wider.[^13] Below that, the header has a fixed height.[^7] Choose a size in the theme settings instead of the original.

## Text jumps when fonts arrive

Cornerstone asks for its Google fonts with `font-display: block`.[^8] Text stays invisible for a short time, then appears in a substitute font if the real one is late, and changes again when it arrives.[^9] Each change can move the lines.

In `templates/layout/base.html` you can write another value:

```handlebars
{{getFontsCollection font-display='optional'}}
```

`optional` gives the font a very short time to arrive and then keeps the substitute for that page view, so nothing changes later.[^9] New visitors on slow lines may see the substitute font. The helper also accepts `auto`, `swap` and `fallback`.[^10] Editing this file makes the theme a [custom one](doc:bigcommerce/troubleshoot/common-problems#the-theme-stopped-getting-updates).

## Banners, widgets and apps

The marketing banner above the header is printed as the HTML you typed.[^11] An image in it needs `width` and `height`, or the whole page moves when it loads.

Reviews, badges and installment messages are usually an empty element that a script fills later. Under the price in a product grid,[^12] that moves every row below. Give the element a `min-height` in the theme's CSS equal to its finished height. If the app allows it, put it below the content instead.

## The carousel changes height on phones

On screens narrower than 551 pixels,[^13] the box grows when a shopper swipes or taps to a slide whose image is square or tall and has no text on it.[^4] The theme works out the shape at that moment[^5] and nearly doubles the height.[^3] It does not happen on load, so lab tests miss it. Use wide images of the same shape for all slides. The change starts when the height is more than 0.8 of the width.[^5]

## Catalyst

Catalyst shows a placeholder while a slow part of the page loads.[^14] When you write or change one, give the placeholder the same height as the finished content.
