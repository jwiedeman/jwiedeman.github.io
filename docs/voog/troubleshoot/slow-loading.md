---
title: Slow loading and layout shift
summary: Voog still offers original images to browsers, and some standard designs request 20 font families. Images printed by a layout, product sliders and late banners can move the page.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/html-head.tpl
    quotes:
      - Google fonts for Design Editor
      - "{% if editmode %}<link rel=\"stylesheet\" href=\"{{ site.static_asset_host }}/libs/edicy-tools/latest/edicy-tools.css\">{% endif %}"
      - https://fonts.googleapis.com/css?family=Anonymous+Pro:400,400i,700,700i|Arvo:400,400i,700,700i|Cousine:400,400i,700,700i|Crimson+Text:400,400i,700,700i|Fira+Sans:400,400i,700,700i|Lato:400,400i,700,700i
      - Source+Sans+Pro:400,400i,700,700i|Ubuntu+Mono:400,400i,700,700i|Ubuntu:400,400i,700,700i&amp;subset=
      - https://fonts.googleapis.com/css?family=Anonymous+Pro:400,400i,700,700i|Arvo:400,400i,700,700i
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/layouts/common_page.tpl
    quotes:
      - "{% if editmode %} <button class=\"voog-bg-picker-btn js-background-settings\""
  - url: https://www.voog.com/pricing
    quotes:
      - Contributors Redirect tool API access & developer tools Fully customizable design
  - url: https://www.voog.com/developers/markup/objects/image
    quotes:
      - original - the file you uploaded 2048px from the longer side (with "_huge" suffix) 1280px from the longer side (with "_large" suffix) 600px from the longer side (with "_block" suffix)
      - Only lower variants of the image are generated.
      - width Return width in pixels for current image. height Return height in pixels for current image.
      - Returns an array of image size variants sorted by width.
      - These methods return best image variant for desired size
  - url: https://www.voog.com/support/your-pictures-and-files/uploading-pictures-and-files
    quotes:
      - Today's images are typically 3–5 MB — this is also the ideal size for use in Voog.
      - Voog doesn't directly support video files
      - Voog automatically optimizes images to suit your website — the files become smaller, but the quality remains good.
  - url: https://www.voog.com/support/your-pictures-and-files/adding-and-managing-pictures
    quotes:
      - High-resolution images (over 1 megabyte) should be compressed before uploading.
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/product-item.tpl
    quotes:
      - "{% include \"lazy-image\", _altAttr:"
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/lazy-image.tpl
    quotes:
      - <img class="js-lazyload {{ _className }}" data-src="{{ _src }}" data-sizes="{{ sizes }}"
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/javascripts.tpl
    quotes:
      - https://cdnjs.cloudflare.com/ajax/libs/vanilla-lazyload/17.1.3/lazyload.min.js
  - url: https://www.voog.com/developers/markup/tags/image
    quotes:
      - "{% image object %} #=> <img src=\"//site_root/photos/photo_path.jpg\" srcset=\"...\" sizes=\"...\" />"
      - "{% image 'images/image_path.png' %} #=> <img src=\"//site_root/images/image_path.png\" />"
      - to add lazy-loading ("lazy", "eager" etc.). Defaults to nil
      - user-defined target width for an image (e.g. if the image doesn't need to be wider than a certain value)
      - height the height of the image width the width of the image
  - url: https://raw.githubusercontent.com/Voog/design-zurich/master/components/html-head.tpl
    quotes:
      - https://fonts.googleapis.com/css?family=Anonymous+Pro:400,400i,700,700i|Arvo:400,400i,700,700i
  - url: https://www.voog.com/developers/markup/basics/smarter-media
    quotes:
      - All images and videos are wrapped in special container elements .edy-texteditor-container.
      - while preserving aspect ratio if wrapping content gets smaller than the media
  - url: https://www.voog.com/developers/markup/tags/gallery
    quotes:
      - "{% gallery product layout=\"product_slider\" %}"
      - edys-gallery-product-slider-item-not-loaded
  - url: https://www.voog.com/support/stats-and-maintenance/cookies-notification
    quotes:
      - paste the code into the External tracking code field.
  - url: https://www.voog.com/developers/markup/objects/site
    quotes:
      - It is advised to add this property on all page templates at the end of the HTML document.
---

Hosting is Voog's job, so what you can change is the images, the fonts and the scripts. Start by [finding the LCP element](doc:concepts/web-performance/lcp#find-the-lcp-element-first), or [what moved](doc:concepts/web-performance/cls#find-what-moved), while logged out. In edit mode, Voog's designs load extra editing files[^1] and print controls that visitors never get,[^2] which would distort the result.

Changes to a layout need a plan with code access: [[fact:voog#code_plans]].[^3]

## Shrink large photos before uploading

Voog makes smaller copies of each upload, with the longer side at 2048, 1280 and 600 pixels, and keeps the original as the largest choice. A photo that is already smaller than one of those sizes gets no copy at that size.[^4] On a wide or high-density screen the browser may pick that original. On 22 December 2026, images in the text of Voog's own help pages offered a 3600-pixel original to every browser, marked as filling the full width of the screen.

Voog's advice on file size contradicts itself. One help page calls 3 to 5 MB ideal.[^5] Another says to compress anything over 1 MB.[^6] Follow the second, and resize photos to about 2000 pixels wide so that the original is never a problem.

Voog says it optimizes images automatically,[^5] without saying how. On its help pages, checked on 22 December 2026, some PNG uploads had WebP copies and others had PNG copies. In both cases the original stayed a PNG and was still offered to wide screens. If your copies are not WebP, or browsers pick the original, [convert the photo](doc:concepts/web-performance/image-optimization#pick-the-format) and upload it again.

## Give the main image a normal tag

Voog's boilerplate design loads some images, such as those in product lists,[^7] with JavaScript. The address sits in `data-src`,[^8] and a script from another server fills it in.[^9] That delays the image if it is the largest thing on the first screen.

If you can edit the layouts, print that one image with Voog's own tag:

```liquid
{% image page.image loading="eager" target_width="1280" %}
```

Given an image object, the tag writes `srcset` and `sizes` for you. Given a plain file path, it writes only `src`, so template images get no smaller copies.[^10] The tag adds no lazy loading unless you ask,[^10] so add `loading="lazy"` to images further down. This sample was not run on a live site.

## Remove the fonts you do not use

Several standard designs, including the boilerplate[^1] and Zurich,[^11] load one Google Fonts stylesheet that names 20 families. On 22 December 2026 we found the same line in the published code of Amsterdam, Barcelona, Berlin, Bern, Dorpat and Paris. It is there so that the design editor can offer a choice of fonts.[^1] Visitors download that stylesheet on every first visit even if the site uses one font. Its address has no `display` setting,[^1] and the text can [reflow when the font replaces the fallback](doc:concepts/web-performance/font-loading#stop-the-text-from-moving).

In a customized design, open the `html-head` component and cut the address down to the families you use. The cost: a font you removed no longer displays if someone picks it in the design editor later.

To see whether your site is affected, search the page source for `fonts.googleapis.com`.

## Video

Voog does not support video files directly.[^5] A YouTube or Vimeo player brings its own scripts, so keep it off the first screen.

## When the page jumps while loading

**Images placed in the editor are usually safe.** Voog wraps images and videos in text areas in a container that keeps their proportions.[^12] On Voog's own help pages, checked on 22 December 2026, a box inside it (`.edy-padding-resizer-wrapper`) reserves the height with a `padding-bottom` percentage before the image loads. Do not override that padding in your styles.

**Images printed by a layout may not be.** Voog's example output of `{% image %}` has no `width` or `height` when you leave them out,[^10] so the browser learns the shape only when the file arrives. The image object knows its own size,[^4] so print it:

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

**Product sliders.** In Voog's sample, the slider arrives as empty boxes marked `not-loaded`, with the image addresses in data attributes.[^13] A script has to fill them. If the area below jumps, reserve the space on the element that wraps the gallery. `gallery-block` is the wrapper in the sample; use your own class and the shape of your photos:

```css
.gallery-block { aspect-ratio: 4 / 3; }
```

**Cookie banners.** Voog tells you to paste one in the External tracking code field,[^14] which prints at the end of the page,[^15] so it appears after the content. Choose one that floats over the page (`position: fixed`), not one that pushes it down.
