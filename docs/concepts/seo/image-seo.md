---
title: "Image search"
group: "Page elements"
order: 6
summary: "What decides whether Google can index an image, how to choose the one it shows beside your result, and how to keep an image out."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/google-images
    quotes:
      - "Google doesn't index CSS images."
      - "Google can find images in src attribute of <img> element"
      - "some browsers and crawlers don't understand these attributes. We recommend that you always specify a fallback URL using the src attribute"
      - "BMP, GIF, JPEG, PNG, WebP, SVG, and AVIF"
      - "filename can give Google very light clues about the subject matter of the image"
      - "Google uses alt text along with computer vision algorithms and the contents of the page"
      - "The most important attribute when it comes to providing more metadata for an image is the alt text"
      - "consistently reference the image with the same URL, so that Google can cache and reuse the image"
      - "Specify the schema.org primaryImageOfPage property with a URL or ImageObject."
      - "Specify the og:image meta tag."
      - "Avoid using a generic image (for example, your site logo) or an image with text"
      - "Avoid using an image with an extreme aspect ratio"
      - "the image attribute is a required field to be eligible for a badge and rich result in Google Images"
  - url: https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
    quotes:
      - "Browser built-in lazy-loading for images and iframes"
      - "The methods mentioned don't rely on user actions, such as scrolling or clicking, to load content, which is important as Google Search does not interact with your page."
      - "If your image or video URLs appear in the src attribute on the <img> or <video> elements in the rendered HTML, your setup works correctly."
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps
    quotes:
      - "contain up to 1,000 <image:image> tags"
      - "This is fine, as long as you verify both domains in Search Console."
      - "such as images your site reaches with JavaScript code"
      - "<image:caption>, <image:geo_location>, <image:title>, <image:license>"
  - url: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
    quotes:
      - "large: A larger image preview, up to the width of the viewport, may be shown."
  - url: https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata
    quotes:
      - "can make the image eligible for the Licensable badge"
      - "You only need to embed IPTC photo metadata once per image."
      - "Google will use the structured data information"
  - url: https://developers.google.com/search/docs/crawling-indexing/prevent-images-on-your-page
    quotes:
      - "if the same images also appear in other pages, they might get indexed through those pages"
      - "Googlebot has to crawl the URLs to extract the HTTP headers, so implementing both methods at the same time doesn't make sense"
      - "The next time Google crawls the dogs.jpg image, we'll see this rule and drop your image from our search results."
      - "By specifying Googlebot-Image as the User-agent, the images will be excluded from Google Images. If you would like to exclude the images from all Google searches (including Google Search and Google Images), specify the Googlebot user agent."
      - "add a robots.txt file to the root of the site that hosts the image"
      - "To make sure a particular image is blocked no matter where it appears, use the noindex X-Robots-Tag HTTP response header."
      - "the images may resurface in Google's search results once the removal request expires"
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme
    quotes:
      - "A user indicates their preference through an operating system setting (e.g., light or dark mode) or a user agent setting."
---

Google can index an image if it is in the `src` of an `<img>` element. It does not index CSS background images.[^1] If an image is missing from search, check that before writing better file names.

```html
<img src="/img/trail-jacket-olive.jpg"
     srcset="/img/trail-jacket-olive-800.jpg 800w, /img/trail-jacket-olive-1600.jpg 1600w"
     sizes="(max-width: 600px) 100vw, 600px"
     width="1600" height="1200"
     alt="Olive waxed cotton jacket with the hood up">
```

Keep the plain `src` even with `srcset` or `<picture>`, because some crawlers do not understand the newer attributes. Google Search accepts BMP, GIF, JPEG, PNG, WebP, SVG and AVIF.[^1]

If an image changes with dark mode, put the version you want in search in `src` and offer the other as a `<source>`:

```html
<picture>
  <source srcset="/chart-dark.png" media="(prefers-color-scheme: dark)">
  <img src="/chart-light.png" alt="Monthly orders, January to June" width="800" height="450">
</picture>
```

The `media` query follows the setting of the operating system or browser,[^7] not a theme switch on your own site. If you offer a switch, a script has to change the image too.

## Lazy loading can hide images

Google does not scroll or click. A script that waits for either and keeps the address in `data-src` until then can leave the image unseen. Run the page through URL Inspection in Search Console and look at the rendered HTML: if the image address is in `src`, the setup works. The browser's own `loading="lazy"` is one of the methods Google lists as safe, because it needs no scroll or click.[^2]

## What tells Google the subject

Google combines the alt text, computer vision and the content of the page. It calls alt text the most important attribute you can add, and the file name a very light clue.[^1] So renaming a large library of old images is poor use of time, and it also changes every address. [Alt text](doc:concepts/accessibility/missing-alt-text) should be written for people who cannot see the image; that version serves search too.

Use the same address for an image wherever it appears, so that Google can reuse its copy instead of fetching it again.[^1] CDN links with changing parameters defeat this.

## Choose the thumbnail for your result

Google picks the preview image automatically, but you can state a preference with `og:image` or with schema.org's `primaryImageOfPage`. It advises against logos, images containing text, and extreme shapes.[^1]

To allow a large preview, add this to the page:[^4]

```html
<meta name="robots" content="max-image-preview:large">
```

For badges and rich results in Google Images, the page's structured data needs its `image` property.[^1] A separate "Licensable" badge comes from license data, given as structured data or as IPTC fields inside the file. IPTC data is embedded once and travels with the file; structured data must be added on every page that shows the image, and wins if the two disagree.[^5]

## When to use an image sitemap

Add one if images are loaded by JavaScript or sit where a crawler may not find them. Each page entry can list up to 1,000 images.[^3] The images may be on another domain, such as a CDN, if you verify that domain in Search Console too.[^3] Google no longer documents the caption, title, location and license tags,[^3] so leave them out.

## Keep an image out of search

Google documents three controls, which differ in reach:[^6]

| Method | Effect |
|---|---|
| `Disallow` for `Googlebot-Image` in robots.txt | Removes the image from Google Images after the next crawl. Name `Googlebot` instead to cover all of Google Search |
| `X-Robots-Tag: noindex` header on the image file | Blocks that image wherever it is used |
| `noimageindex` in the robots tag of a page | Covers that page only. The image can still be indexed through another page |

Use one of the first two, not both: Google must be able to crawl the file to see the header.[^6] The robots.txt file has to be on the host that serves the images.[^6] For something urgent, use the Removals tool in Search Console first. Its effect expires, so add one of these blocks as well.[^6]

Compression and sizing are covered in [image optimization](doc:concepts/web-performance/image-optimization).
