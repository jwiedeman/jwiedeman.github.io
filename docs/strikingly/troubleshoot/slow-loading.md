---
title: Slow loading (LCP)
summary: "Strikingly shows a blurred copy of section backgrounds and loads the sharp one with JavaScript, so the size of the first section and the code you add are what you can change."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.strikingly.com/blog/posts/a-faster-website-page-speed-starts-with-a-lighter-first-view
    quotes:
      - 'Strikingly reduces uploaded image sizes, but many images can still slow mobile pages.'
      - 'Do not paste generic server configuration into a page and expect it to change response headers.'
      - 'animated GIFs can be disproportionately heavy'
      - 'the platform manages core delivery, compression, and much of the caching behavior'
  - url: https://static-assets.strikinglycdn.com/webpack/9625.f73bbc6ec0b707be9b6d-site-bundle.js
    quotes:
      - '(t=e.target.getAttribute("data-bg"))&&(e.target.style.backgroundImage="url(".concat(t,")")'
      - 'className:"lazyload ".concat(o+y," background-image")'
      - 'className:(0,ce.default)("blurred-layer"'
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - 'Never lazy-load your LCP image, as that will always lead to unnecessary resource load delay, and will have a negative impact on LCP.'
  - url: https://www.strikingly.com/content/blog/website-image-size-guidelines/
    quotes:
      - 'we recommend a size of 1600 pixels wide by 900 pixels in height'
      - 'Half-width images should be at least 700px wide for the best quality.'
      - 'They should be at least 1400 pixels wide for the best results.'
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Accepted file types: gif, jpg, jpeg, png, bmp, ico. Up to 10MB.'
      - 'Uploading a font larger than 500kb will slow down your site load time!'
      - 'Maximum file size for font upload is 5MB.'
      - "You have %{script} tags in header code; it's recommended that you put these in the footer."
  - url: https://www.strikingly.com/content/blog/make-an-attractive-website-by-improving-page-speed/
    quotes:
      - 'Looking at the average of all established websites on Strikingly, we have a Google PageSpeed insight score of 90.'
      - '10/23/2022 / Strikingly / Building Your Website'
order: 3
---

Strikingly runs the servers, the compression and most of the caching, and nothing you paste into a page changes them.[^1] What you control is the first section, the number of images, the fonts and the code you add.

In 2022 Strikingly put its average PageSpeed score at 90.[^6] That is its own figure. Still, a site far below it probably carries something heavy.

## The first section's background image

Strikingly loads the sharp version of a section background with JavaScript. The address waits in a `data-bg` attribute behind a blurred layer, and a script turns it into the background later.[^2] In the HTML of two live Strikingly sites we read on 22 December 2026, the background shown until then was a very low-quality copy of the same picture. When the background is the largest thing on the screen, its sharp version starts late. Google advises against loading the [largest element](doc:concepts/web-performance/lcp) this way,[^3] and we found no setting that turns it off.

You can work around it:

- Use a plain color behind the first section and let the headline be the largest element. Text does not wait for a picture.
- If you need the photo, keep it simple and upload it at the size Strikingly recommends for backgrounds, 1600 by 900 pixels.[^4]
- Compare both versions in PageSpeed Insights, on mobile.

## Other images

Strikingly shrinks what you upload, but a page with many images is still slow on phones.[^1] It accepts files up to 10 MB,[^5] which is far more than a page needs. Full-width images need about 1400 pixels and half-width images about 700.[^4]

Take special care with animated GIFs, which are heavy for what they show.[^1] A long one-page site puts every gallery on one address, so move large galleries to a page of their own if your plan allows it.

## Fonts

Uploaded fonts can be up to 5 MB, but the editor itself warns that anything over 500 KB slows the site.[^5] Upload only the weights you use, in WOFF format.

## Code you added

Check the header, the footer and every **HTML** section for tools you no longer use. The editor recommends the footer for scripts.[^5] A script in the header without `async` or `defer` is [render-blocking](doc:concepts/web-performance/render-blocking-resources). Replace embedded maps and booking widgets with a link where that is good enough.
