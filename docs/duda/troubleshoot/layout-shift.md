---
title: Layout shift (CLS)
summary: "Duda reserves space for its own images and galleries, so look for the shift in custom code, custom widgets and heavy fonts."
status: proven
checked: 2026-12-22
order: 4
sources:
  - url: https://www.duda.co/product-updates/core-web-vitals
    quotes:
      - "Duda automatically identifies the width and height of an image, and sets these attributes on the image HTML tag"
      - "Duda sets the min-height CSS property of the Photo Gallery, to reserve space on the page"
      - "embeds it directly into the HTML of the page (up to a max size of 50kb)"
      - "The image width/height improvements described above are now implemented for images within widgets, too."
      - "April 21, 2021"
  - url: https://developer.duda.co/docs/javascript
    quotes:
      - "All the Javascript you include in the widget is executed when the widget is loaded on the page"
  - url: https://www.duda.co/product-updates/lighthouse-tips-improvements
    quotes:
      - "Widgets that are above the fold are initialized immediately, whereas widgets placed further down the page are loaded on demand."
---

The usual causes of [Cumulative Layout Shift](doc:concepts/web-performance/cls) are handled by Duda. In 2021 it described these measures:[^1]

| Cause | What Duda does |
|---|---|
| Images without dimensions | Writes the width and height into the page, also for images inside widgets |
| Photo galleries that grow | Sets a minimum height |
| Fonts that swap in late | Puts the fonts used at the top of the page into the HTML itself, up to 50 KB |

You do not need to set image sizes by hand. If a page still shifts, look at the three things below.

## Your own HTML and embeds

Duda cannot know how tall a booking form, map or review feed will be once another company's script has filled it. Give the container a height yourself, in the HTML widget:

```html
<div style="min-height: 420px">
  <!-- paste the embed code here -->
</div>
```

Measure the finished embed at phone and desktop width. If the heights differ a lot, use a class and a media query.

## Custom widgets

A custom widget's JavaScript runs when the widget loads.[^2] Anything it builds then pushes the page down. Put the outer structure in the widget's HTML with a `min-height` in its CSS, and let the script only fill it.

Position matters too. Widgets at the top of the page start at once, and those further down start on demand.[^3] A widget near the top shifts everything the visitor is looking at. One further down may shift the page while they scroll.

## Heavy fonts

The 50 KB limit is the thing to know. A heading font with several weights, or with characters for many languages, can go over it. We infer that such a font loads the ordinary way and swaps in late; Duda does not say so. Use fewer weights at the top of the page, then republish and compare.

## Find the element

Run the published page through PageSpeed Insights, which names the elements that moved. If the name is one of Duda's own widgets with no custom code near it, report it to Duda. You cannot fix that from the editor.
