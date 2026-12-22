---
title: Layout shift (CLS)
summary: "The official themes print a size on product images, so look at the home page slider, banners at the top of the page, text fonts and review stars."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/modules/ps_imageslider/views/templates/hook/slider.tpl
    quotes:
      - 'loading="lazy" width="1110" height="340"'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/_dev/css/components/imageslider.scss
    quotes:
      - '@include media-breakpoint-down(lg) { .carousel { .carousel-inner { height: auto; } } }'
      - '.carousel-inner { height: 340px; }'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/modules/ps_imageslider/views/templates/hook/slider.tpl
    quotes:
      - 'width="{$slide.sizes[0]}" height="{$slide.sizes[1]}"'
  - url: https://github.com/PrestaShop/ps_imageslider/blob/v3.2.2/views/templates/hook/slider.tpl
    quotes:
      - '<img src="{$slide.image_url}" alt="{$slide.legend|escape}" />'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Adapter/Image/ImageRetriever.php
    quotes:
      - '// Bound fitment can change the configured dimensions; other fitments need no file read here'
      - '''width'' => $thumbnail[''width''],'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/templates/catalog/_partials/product-cover-thumbnails.tpl
    quotes:
      - 'width="{$image.bySize.product_main.width}" height="{$image.bySize.product_main.height}"'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/templates/catalog/_partials/miniatures/product.tpl
    quotes:
      - 'width="{$product.cover.bySize.home_default.width}" height="{$product.cover.bySize.home_default.height}"'
  - url: https://devdocs.prestashop-project.org/9/modules/concepts/hooks/list-of-hooks/displayafterbodyopeningtag/
    quotes:
      - 'Use this hook for advertisement or modals you want to load first'
      - 'Very top of pages'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/_dev/css/partials/_fonts.scss
    quotes:
      - '.material-icons { display: inline-block; width: 1em; height: 1em;'
      - 'font-weight: 400; font-display: swap;'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/modules/ps_shoppingcart/ps_shoppingcart.tpl
    quotes:
      - '<i class="material-icons shopping-cart" aria-hidden="true">shopping_cart</i>'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/templates/_partials/preload.tpl
    quotes:
      - '{if file_exists($preloadFilePath)}'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/webpack/webpack.parts.js
    quotes:
      - 'filter: /(materialicons|inter-latin-(400|600)-normal)/i,'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/src/scss/prestashop/base/_fonts.scss
    quotes:
      - '@import "~@fontsource/inter/100.css"; @import "~@fontsource/inter/300.css"; @import "~@fontsource/inter/400.css"; @import "~@fontsource/inter/600.css"; @import "~@fontsource/inter/700.css";'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/src/scss/prestashop/modules/_productcomments.scss
    quotes:
      - '.product-miniature { .product-list-review { display: none;'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/src/js/modules/productcomments.ts
    quotes:
      - 'review.classList.add(''d-flex'');'
  - url: https://github.com/PrestaShop/productcomments/blob/v9.0.1/views/css/productcomments.css
    quotes:
      - '.product-list-reviews { position: absolute;'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/themes/_core/js/product.js
    quotes:
      - '.replaceWith(data.product_prices);'
      - '.replaceWith(data.product_variants);'
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - 'Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<wording>Positions</wording>'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. This page covers what PrestaShop 9.2.2 and its official themes, Hummingbird 2.1.3 and Classic 3.1.2, do that causes it. Switch a test copy to an official theme to tell whether a shift comes from your theme.

## Product images are usually fine

PrestaShop gives the theme a width and height for every thumbnail, including types that keep the original image's ratio.[^5] The official themes print them on product images.[^6][^7] If product images move the page, look for a bought theme that leaves the attributes out, or for CSS that overrides them.

Images you place in descriptions and content blocks are different. They are plain HTML, so add `width` and `height` yourself.

## The home page slider

| Theme | Size printed on each slide |
|---|---|
| Classic | Always 1110 by 340, whatever you upload [^1] |
| Hummingbird | The real size of the file [^3] |
| A theme without its own slider template | None [^4] |

In Classic, the slider has a fixed height of 340 pixels on large screens, so nothing moves there. Below that width the height follows the image.[^2] If your slides have another shape, the page jumps on phones when the image arrives. **Upload slides of 1110 by 340**, or another size with the same ratio.

Give all slides the same ratio. Where the height follows the image, the page below otherwise moves each time the slide changes.

For a theme without its own template, copy the slider template into your child theme and add `width="{$slide.sizes[0]}"` and `height="{$slide.sizes[1]}"` to the image, as Hummingbird does.[^3]

## Banners at the top

The `displayAfterBodyOpeningTag` hook prints at the very top of the page.[^8] Modules use it for consent bars, promotions and countdowns. If a script fills the space later, everything below moves.

Open **Design > Positions**,[^19] find that hook and check each module in it. A bar should either be in the HTML from the start or lie over the page with fixed positioning. The same goes for scripts that insert a promotion above the menu.

## Fonts and icons

Hummingbird's text font is Inter, in five weights.[^13] The theme preloads its icon font and the 400 and 600 weights,[^12] but only if the file `assets/preload.html` exists in the theme.[^11] If you build your own version of the theme, check that this file is in the package. Without it, text appears in a fallback font first, and line breaks can change when Inter arrives.

If you replace the font in a child theme, preload the new one too and choose a fallback of similar width. [Font loading](doc:concepts/web-performance/font-loading) shows how.

**Icons that flash as words are not a layout shift.** In Classic, the cart icon is the text `shopping_cart`,[^10] which the icon font turns into a picture. Visitors can see the word while the font loads, but the icon's box has a fixed size,[^9] so nothing around it moves.

## Review stars in product lists

The Product Comments module loads ratings after the page. In Hummingbird, the stars take up no space until then[^14] and are added to the card when the rating arrives,[^15] so cards with reviews grow. Reserve the height in your child theme's CSS:

```css
.product-miniature .product-list-review {
  display: flex;
  visibility: hidden;
  min-height: 1.5rem;
}

.product-miniature .product-list-review.d-flex {
  visibility: visible;
}
```

Adjust the height to your design. This also leaves an empty line on products without reviews, which keeps the rows even. The sample was not run on a live shop. With the module's own styles, which Classic uses, the stars lie over the card and move nothing.[^16]

## Choosing a variant

When a customer picks a size or color, PrestaShop replaces the price, the options and other parts of the product page.[^17] A shift within half a second of a click does not count toward CLS.[^18] A slow server takes longer than that, and then it does count. The cure is a [faster server response](doc:prestashop/troubleshoot/slow-loading#the-server-builds-every-page), and a fixed height for blocks that come and go, such as stock messages.
