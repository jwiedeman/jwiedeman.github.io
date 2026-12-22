---
title: Slow loading (LCP)
summary: "Check the banner image first. Google Sites limits pictures in the page to 1,280 pixels but sends the header background at full size, so resize it before you upload."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - "The LCP element requires a CSS background image."
      - "Here are some examples where the LCP resource cannot be discovered from scanning the HTML document response:"
  - url: https://www.steegle.com/google-sites/how-to/page-headers
    quotes:
      - "4 Header types (Large banner, Banner [default], Title only and Cover)"
      - "New pages follows previous page header type and background image"
      - "Title only header always has a white background"
      - "you should always try to upload the highest quality image that you have"
  - url: https://web.dev/articles/lcp
    quotes:
      - "sites should strive to have Largest Contentful Paint of 2.5 seconds or less"
order: 3
---

You cannot change the server, the caching or the code. What is left is the content at the top of the page, and there the header image matters most.

## Shrink the header image first

We looked at how public sites deliver pictures in December 2026:

| Picture | What the visitor's browser gets |
|---|---|
| Placed in the page | A copy no wider than 1,280 pixels |
| Header or section background | The full upload, also on a phone |

One page sent its whole 2178 × 1452 banner, 672 KB, to a phone-sized screen. With the connection slowed to about 1.6 Mbit/s, the banner appeared after 15 seconds, although other content was there after less than four. The same picture at 640 pixels wide is 75 KB. The target for [Largest Contentful Paint](doc:concepts/web-performance/lcp) is 2.5 seconds.[^3]

The banner also starts late. It is a CSS background, which the browser cannot find by scanning the page's HTML.[^1] On that page, the background of a lower section and that of the footer started downloading at the same moment and shared the connection with it.

So do the opposite of the common tip to upload the best quality you have.[^2] Before you upload any background:

1. Resize it to 1,600 pixels wide or less.
2. Save it as JPEG at about 75% quality. We asked for pictures as a browser that accepts WebP and still got JPEG and PNG, so [choose the format](doc:concepts/web-performance/image-optimization#pick-the-format) yourself.
3. For photos, never use PNG.

Aim for under 150 KB. New pages copy the header type and image of the page before them,[^2] so one heavy banner spreads through the site. Fix it on each page.

The quickest cure is no picture at all: set the header type to **Title only**, which has a plain white background.[^2] Text then becomes the largest element.

## Long pages load everything at once

Sites does not wait for the visitor to scroll. On a page with 30 pictures, all of them were requested in the first half second. Code embeds and YouTube videos also loaded at once, even several screens down. The exception was an embedded Drive file, which showed only a preview image.

All of this competes with the banner on a slow connection. Split a long page into several, and show a picture that links to a video instead of embedding many.

## Check it

Run the published address through [PageSpeed Insights](https://pagespeed.web.dev/) and look at which element it names as the largest. If it is a `div` with a background image, it is the banner. If it is text, there is little left for you to fix.
