---
title: Layout shift (CLS)
summary: The default theme reserves space for product images. The home page slider and the logo are the parts that move, and a CSS rule can hold their space.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Views/Shared/_ProductBox.cshtml
    quotes:
      - 'src="@picture?.ImageUrl" title="@picture?.Title" />'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Themes/DefaultClean/Content/css/styles.css
    quotes:
      - '.item-box .picture a:before { content: ""; display: block; padding-top: 100%;'
      - '.gallery .picture:before { content: ""; display: block; padding-top: 100%;'
      - '.bar-notification-container { position: fixed;'
      - '.eu-cookie-bar-notification { position: fixed;'
      - 'font-family: Arial, Helvetica, sans-serif;'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.Swiper/Views/_PublicInfo.Slide.cshtml
    quotes:
      - '<img class="slider-img" src="@Model.PictureUrl" alt="@Model.AltText"'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.Swiper/Content/css/styles.css
    quotes:
      - '.nop-slider .slider-img { max-width: 100%;'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.Swiper/Views/PublicInfo.cshtml
    quotes:
      - 'autoHeight: true,'
      - '<script asp-location="Footer"> var swiper6 = new Swiper(".nop-slider", {'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Views/Shared/Components/Logo/Default.cshtml
    quotes:
      - '<img alt="@Model.StoreName" src="@Model.LogoPath">'
order: 4
---

nopCommerce's templates print images without width and height.[^1] The default theme, DefaultClean, makes up for that in its stylesheet: product boxes and the main product image sit in a square that is there before the image loads.[^2] So with that theme, look first at the slider and the logo. With another theme, check the product images too.

This page is based on the code of 5.00.2, not on measurements. Confirm the moving element in your own store with the steps in [CLS](doc:concepts/web-performance/cls).

## Home page slider

The bundled Swiper slider has no reserved height. Its images carry no dimensions,[^3] its stylesheet only limits their width,[^4] and a script at the end of the page sets the height.[^5] Everything below it moves down when the first banner arrives.

Make all banners the same shape and give the image that shape:

```css
.nop-slider .slider-img {
  width: 100%;
  height: auto;
  aspect-ratio: 1200 / 400; /* the width and height of your banners */
}
```

If the phone layout uses other proportions, add a media query for them.

## Logo

The header logo is also printed without dimensions,[^6] and the whole page is below it. Set its real size:

```css
.header-logo a img {
  width: 250px;
  height: auto;
  aspect-ratio: 250 / 60; /* your logo's width and height */
}
```

Put both rules in your theme's stylesheet. As a quick test, paste them inside a `<style>` element in [Header custom HTML](doc:nopcommerce/setup/add-scripts).

## Another theme

Search the theme's stylesheet for `.item-box .picture`. If it has no `padding-top` or `aspect-ratio` there, product lists jump as images load. Copying the default rule works if your images are placed like the default theme's:

```css
.item-box .picture a { position: relative; display: block; }
.item-box .picture a::before { content: ""; display: block; padding-top: 100%; }
.item-box .picture a img {
  position: absolute; inset: 0; margin: auto;
  max-width: 100%; max-height: 100%;
}
```

Bought themes often load web fonts, another common cause. DefaultClean uses Arial and Helvetica,[^2] so it has no such problem.

## What does not cause it

The green "added to your cart" bar and the built-in cookie notice are fixed to the window.[^2] They cover content but do not move it. A consent banner or promotion bar from another vendor may push the page down; use its overlay setting.
