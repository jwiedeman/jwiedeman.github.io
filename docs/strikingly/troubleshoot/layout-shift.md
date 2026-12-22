---
title: Layout shift (CLS)
summary: "Strikingly reserves space for its own images, so look first at HTML sections, uploaded fonts and scripts that add content."
status: proven
checked: 2026-12-22
sources:
  - url: https://static-assets.strikinglycdn.com/webpack/577.24678beb5fe44e185267-site-bundle.js
    quotes:
      - 'if(o&&i&&"NaN"!==o&&"NaN"!==i)'
      - 'className:"s-ratio-fill",ref:this.ratioFillRef,style:{paddingBottom:this._getPaddingBottom()}'
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
      - 'so when the web font loads, the text block and the surrounding content shift'
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Custom code only takes effect in live site and preview, not in the editor.'
      - 'Your banner images are different sizes! You should keep all banner images the same size.'
      - 'Uploading a font larger than 500kb will slow down your site load time!'
  - url: https://static-assets.strikinglycdn.com/webpack/5117.c37bc44e97e5fcbd3891-site-bundle.js
    quotes:
      - 'case"Page.didMount":if("function"==typeof e[1])return e[1]()'
order: 4
---

Strikingly's own images should rarely be the cause. When it knows an image's width and height, it puts the picture in a box with the same proportions, so the space is held while the file loads.[^1] That leaves the things you add. For what the score means, see [layout shift](doc:concepts/web-performance/cls).

## HTML sections

Widgets often do not reserve their space before they load,[^2] and custom code does not run in the editor,[^3] so you will not see the jump while you build. Measure the published site.

Give the widget a height yourself, inside the same HTML section:

```html
<div style="min-height: 420px">
  <!-- paste the widget's code here -->
</div>
```

Take the number from the finished widget on a phone and on a desktop. If they differ, set the height with a media query. If the widget's height changes from visit to visit, move the section lower on the page.

## Scripts that add content

Code in `_strk.push('Page.didMount', ...)` runs after the page has been built.[^4] If it inserts a bar at the top, everything below moves down. Lay the bar over the page with `position: fixed`, or build it as a normal section.

## Banner sliders

The editor warns you when the images in a banner have different sizes, and tells you to keep them the same.[^3] Do that before anything else if the page moves each time a slide changes.

## Fonts

Text can shift when a web font replaces the fallback.[^2] The longer the font takes, the more visible the change. The editor warns about uploaded fonts over 500 KB.[^3] Use a smaller file, or keep the uploaded font for the logo and choose a common one for headings.
