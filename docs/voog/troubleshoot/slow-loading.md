---
title: Slow loading (LCP)
summary: Voog resizes images but still offers the original to browsers, and some of its standard designs request 20 font families.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/developers/markup/objects/image
    quotes:
      - 'original - the file you uploaded 2048px from the longer side (with "_huge" suffix) 1280px from the longer side (with "_large" suffix) 600px from the longer side (with "_block" suffix)'
      - 'Only lower variants of the image are generated.'
  - url: https://www.voog.com/developers/markup/tags/image
    quotes:
      - '{% image object %} #=> <img src="//site_root/photos/photo_path.jpg" srcset="..." sizes="..." />'
      - "{% image 'images/image_path.png' %} #=> <img src=\"//site_root/images/image_path.png\" />"
      - 'to add lazy-loading ("lazy", "eager" etc.). Defaults to nil'
      - "user-defined target width for an image (e.g. if the image doesn't need to be wider than a certain value)"
  - url: https://www.voog.com/support/your-pictures-and-files/uploading-pictures-and-files
    quotes:
      - "Today's images are typically 3–5 MB — this is also the ideal size for use in Voog."
      - "Voog doesn't directly support video files"
      - 'Voog automatically optimizes images to suit your website — the files become smaller, but the quality remains good.'
  - url: https://www.voog.com/support/your-pictures-and-files/adding-and-managing-pictures
    quotes:
      - 'High-resolution images (over 1 megabyte) should be compressed before uploading.'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/html-head.tpl
    quotes:
      - 'Google fonts for Design Editor'
      - '{% if editmode %}<link rel="stylesheet" href="{{ site.static_asset_host }}/libs/edicy-tools/latest/edicy-tools.css">{% endif %}'
      - 'https://fonts.googleapis.com/css?family=Anonymous+Pro:400,400i,700,700i|Arvo:400,400i,700,700i|Cousine:400,400i,700,700i|Crimson+Text:400,400i,700,700i|Fira+Sans:400,400i,700,700i|Lato:400,400i,700,700i'
      - 'Source+Sans+Pro:400,400i,700,700i|Ubuntu+Mono:400,400i,700,700i|Ubuntu:400,400i,700,700i&amp;subset='
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/lazy-image.tpl
    quotes:
      - '<img class="js-lazyload {{ _className }}" data-src="{{ _src }}" data-sizes="{{ sizes }}"'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/javascripts.tpl
    quotes:
      - 'https://cdnjs.cloudflare.com/ajax/libs/vanilla-lazyload/17.1.3/lazyload.min.js'
  - url: https://raw.githubusercontent.com/Voog/design-zurich/master/components/html-head.tpl
    quotes:
      - 'https://fonts.googleapis.com/css?family=Anonymous+Pro:400,400i,700,700i|Arvo:400,400i,700,700i'
  - url: https://www.voog.com/pricing
    quotes:
      - 'Contributors Redirect tool API access & developer tools Fully customizable design'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/product-item.tpl
    quotes:
      - '{% include "lazy-image", _altAttr:'
order: 3
---

Hosting is Voog's job, so what you can change is the images, the fonts and the scripts. Start by [finding the LCP element](doc:concepts/web-performance/lcp#find-the-lcp-element-first) while logged out. Voog's designs load extra editing files in edit mode,[^5] which would distort the result.

## Shrink large photos before uploading

Voog makes smaller copies of each upload, with the longer side at 2048, 1280 and 600 pixels, and keeps the original as the largest choice. A photo that is already smaller than one of those sizes gets no copy at that size.[^1] On a wide or high-density screen the browser may pick that original. On 22 December 2026, images in the text of Voog's own help pages offered a 3600-pixel original to every browser, marked as filling the full width of the screen.

Voog's advice on file size contradicts itself. One help page calls 3 to 5 MB ideal.[^3] Another says to compress anything over 1 MB.[^4] Follow the second, and resize photos to about 2000 pixels wide so that the original is never a problem.

Voog says it optimizes images automatically,[^3] without saying how. On its help pages, checked on 22 December 2026, some PNG uploads had WebP copies and others had PNG copies. In both cases the original stayed a PNG and was still offered to wide screens. If your copies are not WebP, or browsers pick the original, [convert the photo](doc:concepts/web-performance/image-optimization#pick-the-format) and upload it again.

## Give the main image a normal tag

Voog's boilerplate design loads some images, such as those in product lists,[^10] with JavaScript. The address sits in `data-src`,[^6] and a script from another server fills it in.[^7] That delays the image if it is the largest thing on the first screen.

If you can edit the layouts ([[fact:voog#code_plans]]),[^9] print that one image with Voog's own tag:

```liquid
{% image page.image loading="eager" target_width="1280" %}
```

Given an image object, the tag writes `srcset` and `sizes` for you. Given a plain file path, it writes only `src`, so template images get no smaller copies.[^2] The tag adds no lazy loading unless you ask,[^2] so add `loading="lazy"` to images further down. This sample was not run on a live site.

## Remove the fonts you do not use

Several standard designs, including the boilerplate[^5] and Zurich,[^8] load one Google Fonts stylesheet that names 20 families. On 22 December 2026 we found the same line in the published code of Amsterdam, Barcelona, Berlin, Bern, Dorpat and Paris. It is there so that the design editor can offer a choice of fonts.[^5] Visitors download that stylesheet on every first visit even if the site uses one font.

In a customized design, open the `html-head` component and cut the address down to the families you use. The cost: a font you removed no longer displays if someone picks it in the design editor later.

To see whether your site is affected, search the page source for `fonts.googleapis.com`.

## Video

Voog does not support video files directly.[^3] A YouTube or Vimeo player brings its own scripts, so keep it off the first screen.
