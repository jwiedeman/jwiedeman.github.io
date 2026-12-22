---
title: Layout shift (CLS)
summary: Images placed in the editor hold their space. Images printed by a layout, product sliders and late banners may not.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/developers/markup/basics/smarter-media
    quotes:
      - 'All images and videos are wrapped in special container elements .edy-texteditor-container.'
      - 'while preserving aspect ratio if wrapping content gets smaller than the media'
  - url: https://www.voog.com/developers/markup/tags/image
    quotes:
      - '{% image object %} #=> <img src="//site_root/photos/photo_path.jpg" srcset="..." sizes="..." />'
      - 'height the height of the image width the width of the image'
  - url: https://www.voog.com/developers/markup/objects/image
    quotes:
      - 'width Return width in pixels for current image. height Return height in pixels for current image.'
      - 'Returns an array of image size variants sorted by width.'
      - 'These methods return best image variant for desired size'
  - url: https://www.voog.com/developers/markup/tags/gallery
    quotes:
      - '{% gallery product layout="product_slider" %}'
      - 'edys-gallery-product-slider-item-not-loaded'
  - url: https://www.voog.com/developers/markup/objects/site
    quotes:
      - 'It is advised to add this property on all page templates at the end of the HTML document.'
  - url: https://www.voog.com/support/stats-and-maintenance/cookies-notification
    quotes:
      - 'paste the code into the External tracking code field.'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/html-head.tpl
    quotes:
      - 'Google fonts for Design Editor'
      - 'https://fonts.googleapis.com/css?family=Anonymous+Pro:400,400i,700,700i|Arvo:400,400i,700,700i'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/layouts/common_page.tpl
    quotes:
      - '{% if editmode %} <button class="voog-bg-picker-btn js-background-settings"'
  - url: https://www.voog.com/pricing
    quotes:
      - 'Contributors Redirect tool API access & developer tools Fully customizable design'
order: 4
---

Test logged out. In edit mode the layouts print extra controls that visitors never get,[^8] and those can move the page. Then [find what moved](doc:concepts/web-performance/cls#find-what-moved) and match it to a cause below. The fixes in layouts need a plan with code access: [[fact:voog#code_plans]].[^9]

## Images placed in the editor are usually safe

Voog wraps images and videos in text areas in a container that keeps their proportions.[^1] On Voog's own help pages, checked on 22 December 2026, a box inside that container (`.edy-padding-resizer-wrapper`) reserves the height with a `padding-bottom` percentage in the HTML, before the image loads. Do not override that padding in your styles, or you lose this.

## Images printed by a layout

`{% image %}` accepts `width` and `height`, but Voog's example output has neither when you leave them out.[^2] Without them, the browser learns the shape only when the file arrives. The image object knows its own size,[^3] so print it:

```liquid
{% if page.image %}
<img
  src="{{ page.image.for-width-1280.schemeless_url }}"
  srcset="{% for size in page.image.sizes %}{{ size.schemeless_url }} {{ size.width }}w{% unless forloop.last %}, {% endunless %}{% endfor %}"
  sizes="100vw"
  width="{{ page.image.width }}"
  height="{{ page.image.height }}"
  style="max-width: 100%; height: auto;"
  alt="{{ page.title | escape }}">
{% endif %}
```

This is built from Voog's reference and was not run on a live site. Set `sizes` to the real width of the image in your design.

## Product sliders

In Voog's sample, the product slider arrives as empty boxes marked `not-loaded`, with the image addresses in data attributes.[^4] A script has to fill them. If the area below jumps, reserve the space on the element that wraps the gallery:

```css
.gallery-block { aspect-ratio: 4 / 3; }
```

`gallery-block` is the wrapper in Voog's sample.[^4] Use your own class and the shape of your photos.

## Fonts

Voog's boilerplate design loads Google Fonts through an address without a `display` setting,[^7] and several standard designs use the same line. The text can reflow when the font replaces the fallback. [Stop the text from moving](doc:concepts/web-performance/font-loading#stop-the-text-from-moving) covers the cure, and [slow loading](doc:voog/troubleshoot/slow-loading#remove-the-fonts-you-do-not-use) shows where the line is.

## Cookie banners

Voog tells you to paste a cookie banner in the External tracking code field,[^6] which prints at the end of the page.[^5] The banner therefore appears after the content. Choose one that floats over the page (`position: fixed`), not one that pushes the page down.
