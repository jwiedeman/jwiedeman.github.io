---
title: "Responsive images"
group: "Pages on phones"
order: 2
summary: "How to let each device download an image of the right size with srcset and sizes, and the mistakes that make phones fetch the desktop file."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
    quotes:
      - "If the sizes attribute is not provided, it has a default value of 100vw (the viewport width)."
      - "Percentage values are not allowed."
      - "It must match the intrinsic width of the referenced image."
      - "It is incorrect to mix width descriptors and pixel density descriptors in the same srcset attribute."
      - "This is only valid when combined with loading=\"lazy\""
      - "you can include fallback sizes after auto in the sizes attribute"
      - "The user agent selects any of the available sources at its discretion."
      - "You should also set the element's width and height attributes to the intrinsic dimensions of the largest image in your srcset"
  - url: https://web.dev/learn/images/descriptive
    quotes:
      - "it only has browser-level information: the size of the user's viewport, the pixel density of the user's display"
      - "As soon as a media condition matches, the browser stops parsing the sizes attribute"
      - "divide against it the widths of each of the image source candidates we specified in srcset"
      - "On a device with a DPR of 2,large.jpg is the closest match, so it gets selected."
      - "respImageLint, for example, is a snippet of code intended to vet your sizes attributes"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images
    quotes:
      - "By then, the original image would already have been loaded, and you would load the small image as well"
      - "You should use the media attribute only in art direction scenarios"
      - "For Chrome, you may also want to disable cache to prevent it from picking already downloaded images."
      - "In all cases, you must provide an <img> element"
  - url: https://github.com/mdn/browser-compat-data/blob/main/html/elements/img.json
    quotes:
      - '"web-features:sizes-auto" ], "support": { "chrome": { "version_added": "126" }, "chrome_android": "mirror", "edge": "mirror", "firefox": { "version_added": "150" }'
      - '"safari": { "version_added": "27", "partial_implementation": true, "notes": "Safari distorts SVG images with both'
  - url: https://web.dev/learn/images/prescriptive
    quotes:
      - "specification allows for use of height and width attributes on <source> elements"
---

Offer the browser several widths of the same image and tell it how wide the image will appear. It picks the file.

```html
<img src="/img/boots-800.jpg"
     srcset="/img/boots-400.jpg 400w, /img/boots-800.jpg 800w, /img/boots-1600.jpg 1600w"
     sizes="(min-width: 1000px) 480px, 100vw"
     width="1600" height="1200" alt="Brown leather boots">
```

`srcset` lists each file with its real width in pixels. `sizes` says how wide the image is in the layout: here 480 pixels on wide screens and the full screen width elsewhere. The first condition that matches wins.[^2]

The browser divides each file's width by the display width and compares the result with the density of the screen.[^2] A phone 400 pixels wide with a density of 2 fits the 800-pixel file. The choice remains the browser's own, and it may take preferences or bandwidth into account.[^1]

## Get `sizes` right

Image requests start before the stylesheet has loaded, so the browser knows the width of the screen but not the width of the image. `sizes` is the only hint it gets.[^2] Most faults come from there:[^1]

- **Left out.** The browser assumes `100vw`, the full screen width. A thumbnail in a four-column grid is then fetched at about four times the width it needs.
- **Written as a percentage.** Percentages are not allowed. Use `vw`, pixels or `calc()`.
- **Wrong numbers in `srcset`.** The `w` value must be the true width of the file.
- **`w` and `x` mixed.** One `srcset` uses either widths or densities such as `2x`, never both.

After a redesign, `sizes` still describes the old layout and nothing visibly breaks. The code snippet respImageLint checks the values against the page.[^2]

## Let the browser work it out

For lazy-loaded images, `sizes="auto"` uses the real layout width. It works only together with `loading="lazy"`, and you can list ordinary sizes after it for browsers without support:[^1]

```html
<img src="/img/boots-800.jpg" loading="lazy"
     srcset="/img/boots-400.jpg 400w, /img/boots-800.jpg 800w, /img/boots-1600.jpg 1600w"
     sizes="auto, (min-width: 1000px) 480px, 100vw"
     width="1600" height="1200" alt="Brown leather boots">
```

MDN's compatibility data lists it from Chrome 126, Firefox 150 and Safari 27, with a known fault in Safari for SVG images that also use `object-fit`.[^4] Do not use it for the main image at the top of the page, which should [not be lazy-loaded](doc:concepts/web-performance/lazy-loading).

## Different crops need `picture`

When the phone should show a different picture, such as a tighter crop, use `<picture>` with a `media` condition on each `<source>`. Keep `media` for that purpose, and always include an `<img>`, or nothing appears.[^3] If the crops have different proportions, put `width` and `height` on each `<source>` as well, so the page does not [jump](doc:concepts/web-performance/cls) while loading.[^5]

Swapping the file with JavaScript does not work. The original is already downloading by the time the script runs, so the phone loads both.[^3]

## Check what was downloaded

In Chrome DevTools, open the Network panel, disable the cache and reload at a phone's width. With the cache on, Chrome may reuse a larger file it already has.[^3] Then select the image in the Elements panel and type `$0.currentSrc` in the console to see which file is on screen.

Many site builders and image CDNs write `srcset` for you. They can only guess at `sizes`, so check that part first. Formats and compression are covered under [images](doc:concepts/web-performance/image-optimization).
