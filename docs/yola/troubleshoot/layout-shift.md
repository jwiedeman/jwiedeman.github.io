---
title: Layout shift (CLS)
summary: On Yola, look first at web fonts, which replace the first text shown, and at HTML you embedded without a height. Yola's own video frames keep their space.
status: proven
checked: 2026-12-22
order: 4
sources:
  - url: https://www.yola.com/pricing
    quotes:
      - "Image lazy loading Font swap iFrame and video lazy loading"
      - "Remove Yola Ads Custom code editing 1.2 million Premium icons"
      - "Remove Yola Ads 3500 premium icons"
      - "Remove all Yola ads & give your visitors a site experience that's entirely your own brand."
  - url: https://www.acmepro.net/
    quotes:
      - "Site hand crafted with Yola."
  - url: https://www.acmepro.net/ws/bundles/js/095d02240dc0755bb630d2df64fb05c5.js
    quotes:
      - 'this.style.setProperty("aspect-ratio",this.aspectRatio)'
  - url: https://fonts.sitebuilderhost.net/css?family=Roboto:400,400i,500,500i,700,700i%7CPoppins:400,400i,600,600i,700,700i&display=swap
    quotes:
      - "font-family: 'Poppins';"
      - "font-display: swap;"
---

We found no guidance from Yola on layout shift. What follows comes from its pricing page and from the source of its own demo site, acmepro.net,[^2] which we read on December 22, 2026. Measure your own page before you change anything: [Cumulative Layout Shift](doc:concepts/web-performance/cls#find-what-moved) shows how to find the element that moves.

## Fonts

Yola lists "font swap" among its automatic speed features.[^1] Text appears at once in a fallback font and changes when the web font arrives. That is good for speed, but every line can change width, and a heading that wraps differently pushes the page down.

On the demo site a script requests the font stylesheet, so the fonts start late, and the stylesheet sets `font-display: swap` for each font.[^4] What you can do is choose fonts whose letters are about as wide as those of Arial or another system font, and check that your main heading keeps the same number of lines before and after the change.

## Images and videos

Video frames are an unlikely cause. On the demo site the frame around a video had its aspect ratio written into the page, and Yola's script sets one on any such frame that lacks it.[^3] The space is there before the video loads.

The logo on the same page is a plain image with a width and `height: auto`, and no height or ratio in the code.[^2] The browser learns its height only when the file arrives, so check the header too.

## Embedded HTML

Code you paste gets no such help. Yola cannot know how tall a booking form or review widget will be, so give it a box:

```html
<div style="min-height: 420px">
  <!-- the widget's code goes here -->
</div>
```

Take the number from the finished widget on a phone, where it is usually tallest. See [Add scripts and tags](doc:yola/setup/add-scripts) for the plans that allow custom HTML.

## Banners

Free sites carry a Yola ad, which every paid plan removes.[^1] A cookie banner is the other thing that can appear on a first visit. Test both in a private window, because your own browser remembers that you closed the cookie banner.
