---
title: Layout shift (CLS)
summary: Webnode sizes the pictures you add with its own elements. Shifts are more likely to come from HTML you pasted, so give that code a fixed height.
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "Always include width and height size attributes on your images and video elements."
      - "One approach is to add a min-height CSS rule to reserve space"
      - "Minimize the size differences between the fallback font and the web font using the new size-adjust, ascent-override, descent-override, and line-gap-override APIs"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430797-how-to-restrict-html-code-according-to-cookie-settings
    quotes:
      - "A visitor who does not allow the collection of functional cookies will come to your website, so the widget will not be displayed (the code does not run)."
  - url: https://duyn491kcolsw.cloudfront.net/files/01/01e/01efhl.css?ph=fc0345ae4f
    quotes:
      - "font-family:Abril-FatFace-Fallback;size-adjust:115%;ascent-override:89%"
      - "font-family:\"Abril FatFace\";font-weight:400;font-style:normal;font-display:swap"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430775-how-to-add-html-code
    quotes:
      - "You will only be able to see the HTML added in the published version of your website, not directly in the editor."
order: 4
---

We found nothing from Webnode about layout shift. This page rests on Webnode's font file and on a test of our own: we read the HTML of two published Webnode home pages, `dauphinemulder.com` and `pracevnebi.cz`, on 22 December 2026. [Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the measurement.

## What Webnode already does

**Pictures.** In our test, every picture placed with Webnode's own elements had a `width` and a `height` in the HTML. This is what a browser needs to keep the space free.[^1] The only pictures without them, 30 logos on one site, were in HTML the site's owner had pasted in.

**Fonts.** Webnode's stylesheet shows a standard font until the web font arrives, and adjusts that font to take up about the same room.[^3] This is the method Google recommends,[^1] so changing to another font is unlikely to help much.

## Fix the code you pasted

An HTML element is the first place to look. The editor does not show what is in it,[^4] so you see the jump only on the published page.

Give every pasted `<img>` a `width` and `height`. Put a widget that builds itself with a script in a box that is already the right height:[^1]

```html
<div style="min-height: 400px">
  <!-- the widget's own code goes here -->
</div>
```

If you hold the widget back with a [cookie wrapper](doc:webnode/setup/add-scripts#cookie-consent), decide where the box goes:

- **Box outside the wrapper.** The space is always there, so nothing moves when the widget appears. Visitors who refuse see an empty area, because the widget does not run for them.[^2] Put a sentence there that says why.
- **Box inside the wrapper.** No empty area, but the content below may move for visitors who accept.

We have not run this sample on a live Webnode site. Measure the finished widget on a phone and a desktop before you choose the height.

## Find what moved

If the pasted code is not the cause, record a page load in Chrome DevTools and [see which element moved](doc:concepts/web-performance/cls#find-what-moved). If it belongs to Webnode's own header or a built-in block, the [template's code is closed to you](doc:webnode#who-it-suits). Try another header type or remove the block, and report it to Webnode's support.
