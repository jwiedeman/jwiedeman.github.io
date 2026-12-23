---
title: Slow loading (LCP)
summary: Yola already converts, resizes and lazy-loads images and minifies its code. What is left to the owner is the top of the page and any code added to it.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://www.yola.com/pricing
    quotes:
      - "Automatically optimize both the frontend and backend of your website with features like: CSS & HTML minification and compression JS minification and compression Image lazy loading Font swap iFrame and video lazy loading"
      - "Converting images to WebP Container-specific image resizing Applying lossy image compression"
      - "AI Design Assistant Search Engine Optimization Automatic Site Speed optimization Automatic Image optimization DDoS protection GDPR & CCPA compliance Show features"
  - url: https://www.yola.com/blog/boosted-website-load-speed-website-animation/
    quotes:
      - "image lazy loading and image compression through conversion to Google’s WebP format"
      - "May 18, 2021"
  - url: https://www.acmepro.net/
    quotes:
      - "Site hand crafted with Yola."
  - url: https://www.yola.com/blog/introducing-yola-sitebuilder/
    quotes:
      - "For now, Sitebuilder Classic will remain available"
  - url: https://www.acmepro.net/ws/bundles/js/095d02240dc0755bb630d2df64fb05c5.js
    quotes:
      - 'CONTAINER_TAG:"ws-background-container"'
      - "transition: opacity 1s;"
---

Yola's plan comparison lists no settings for the server or for how files are delivered. Yola says it does the usual work by itself on every plan: images are converted to WebP, compressed and resized for the place they sit in, images and embeds load lazily, and the CSS, HTML and JavaScript are minified.[^1] The image conversion and lazy loading were announced in May 2021.[^2]

So converting photos to WebP before the upload, the usual first advice, gains little here. Work on what Yola does not decide for you.

## What a Yola page loads

We read the source of Yola's own demo site, acmepro.net,[^3] on December 22, 2026. It is one site, last published in September 2025, so treat this as an example:

| File | Size as sent |
|---|---|
| Background photo at the top, as uploaded | 730 KB (not used by modern browsers) |
| The same photo as WebP for large screens | 126 KB |
| The same photo as WebP for screens up to 576 pixels | 77 KB |
| Yola's stylesheet | 95 KB |
| Yola's script | 185 KB |

The phone version of the photo was preloaded in the `<head>`; the desktop version was not. The photo is a background that Yola's script puts in place and fades in over one second,[^5] so on a desktop the browser starts on it only after it has fetched and run that script. A page can therefore score well on a phone and still show its main image late on a desktop.

We found no setting that makes the stylesheet or script smaller.

## What you can change

1. **Find the LCP element** with PageSpeed Insights, as described in [Largest Contentful Paint](doc:concepts/web-performance/lcp#find-the-lcp-element-first).
2. **If it is a background photo,** try a block with a plain color or a normal image at the top, publish, and measure again. This is worth the most on desktop.
3. **Check your own code next.** Anything you add under [custom code](doc:yola/setup/add-scripts) in the `<head>` as an ordinary script holds up the page until it has run, and Yola's optimization does not make another company's script smaller. Use `async`, and remove tags nobody reads.
4. **Move embeds down.** Videos, maps and social feeds bring their own scripts.

Yola's speed claims are about its current builder. An old site made in Sitebuilder Classic, which remained available after 2020,[^4] may not have these features, so check its images in the Network panel before you rely on them.
