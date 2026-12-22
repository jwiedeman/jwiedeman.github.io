---
title: Layout shift (CLS)
summary: Simvoly's image widget, popups and cookie notice do not push content down. Web fonts and code you embed can.
status: proven
checked: 2026-12-22
sources:
  - url: https://static.web-repository.com/styles/platform.client.min.css?v=1283
    quotes:
      - "#cookie-disclaimer-box{position:fixed;bottom:-1px;left:0;width:100%"
      - ".popup-container{width:300px;max-width:100%;max-height:100%;position:fixed"
  - url: https://intercom.help/swift-websites-ai/en/articles/11788305-add-a-pixel-analytics-scripts-html-to-your-pages
    quotes:
      - "To embed code directly on a page (e.g., forms, live chat, comments, iframes)"
      - "Custom CSS - add lightweight design modifications."
  - url: https://intercom.help/swift-websites-ai/en/articles/11788341-global-styling-fonts-colors-layout
    quotes:
      - "Click Add Font to choose from over 900 Google Fonts."
      - "Global text styles can also be adjusted specifically for mobile devices."
order: 4
---

Start by [finding what moved](doc:concepts/web-performance/cls#find-what-moved). On Simvoly the usual suspects are partly taken care of, so check fonts and embedded code first.

## What Simvoly already handles

- **Images.** The image widget puts the picture in a box with a fixed height-to-width ratio, so its space is kept while it loads. We saw this in the source of a published page, `moved.simvoly.com/landing-page`, on 2026-12-22. The `<img>` tag itself has no `width` or `height`, so a testing tool may complain although nothing moves.
- **Cookie notice and popups.** Both are fixed over the page instead of being inserted into it.[^1] They can annoy visitors, but they push nothing down.

## Embedded code

A **Code** widget holds forms, comments and iframes from other companies.[^2] The page cannot know their height before they load, so everything below jumps. Wrap the embed and reserve the height it ends up with:

```html
<div style="min-height: 480px">
  <!-- the other company's snippet -->
</div>
```

Measure the height on a phone and on a desktop. If they differ much, use a class instead of the inline style and set both heights in **Custom CSS**, next to the [custom code fields](doc:simvoly/setup/add-scripts).

The same applies to a banner that your own script adds at the top of the page. Lay it over the page, or leave room for it.

## Fonts

Fonts added in **Global Styling** come from Google Fonts.[^3] The published pages we inspected asked for them with `display=swap`: text appears in a fallback font first and changes when the real one arrives. If the two have different widths, lines wrap differently and the page moves.

We found no documented setting for this. Use fewer fonts, and prefer one close in width to Arial for long text and large headings. Check headings on a phone, where one extra line moves the most. **Global Styling** lets you set a smaller text size for phones.[^3] How swapping works is in [Font loading](doc:concepts/web-performance/font-loading).
