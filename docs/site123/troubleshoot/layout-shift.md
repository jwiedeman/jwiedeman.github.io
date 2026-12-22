---
title: Layout shift (CLS)
summary: "Fix shifts from embedded widgets, the cookie banner and custom fonts with the settings SITE123 gives you."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.site123.com/support/3070317-how-to-edit-the-website-code
    quotes:
      - "it's not possible to edit the source code of the website"
  - url: https://www.site123.com/support/5683882-add-the-custom-code-page
    quotes:
      - "Find the Custom Height option in the panel on the right side of the screen."
      - "ensuring that embedded widgets or forms fit perfectly within your site's layout without creating unnecessary whitespace or scrollbars"
  - url: https://www.site123.com/support/2110310-edit-the-website-cookie-consent
    quotes:
      - "Click Design in the top menu of the editor."
      - "choose where the banner appears: Top, Bottom, or Floating"
      - "Toggle this option ON if you only want the banner to appear in specific regions"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_scripts.js
    quotes:
      - "url: 'versions/2/include/getCountry.php'"
      - "cookieconsent-master/build/cookieconsent.min.js"
      - "elements: '.s123-fast-page-load',selectors: ['.s123-js-pjax','#s123PjaxMainContainer','#top-menu'"
  - url: https://www.site123.com/support/2598882-customize-the-website-fonts
    quotes:
      - "Upload Custom Fonts"
      - "Design and select Fonts from the drop-down menu"
  - url: https://www.site123.com/support/2416058-edit-the-blog-page
    quotes:
      - "Use the bottom toolbar to insert:\nImages\nVideos\nCustom code"
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - "CLS is a measure of the largest burst of layout shift scores for every unexpected layout shift that occurs during the entire lifecycle of a page."
      - "Lab tools typically load pages in a synthetic environment and are thus only able to measure layout shifts that occur during page load."
order: 4
---

On a classic site you cannot edit the templates,[^1] so most general advice about [CLS](doc:concepts/web-performance/cls) does not apply. If a layout itself moves as it loads, the fix is to choose another layout. The causes below are ones you can change.

## Embedded widgets

A widget that sets its own height pushes down everything below it. On a **Custom Code** page, open the page in the editor and set **Custom Height** to the height of the finished widget.[^2] Check it on a phone as well, where the same widget is often taller.

Blog posts accept custom code too.[^6] There, reserve the space in the code itself:

```html
<div id="reviews" style="min-height: 420px"></div>
```

## Cookie banner

In the editor, go to **Design > Footer**, click **Edit** next to the cookie consent option and look at **Position**: top, bottom or floating.[^3] Choose bottom or floating. A banner at the top is the one most likely to move the page, though we have not measured it.

The banner arrives later if you show it only in certain countries. SITE123's script then looks up the visitor's country first, and loads the banner code after the answer.[^4]

## Fonts

A shift that affects only text comes from the font being swapped as it loads. Test by choosing another font under **Design > Fonts**.[^5] If the shift stops, an uploaded font was the likely cause: see [font loading](doc:concepts/web-performance/font-loading).

## Why the field score is worse than the lab score

Lab tools such as Lighthouse see only the shifts that happen while a page loads.[^7] Real visitors move around, and on some SITE123 sites the next page is [swapped in without a reload](doc:site123/troubleshoot/events-not-firing#only-the-first-page-is-counted).[^4] CLS covers the entire life of a page,[^7] so a shift on the third page someone opens can count against the page they landed on. If the landing page looks stable, record a visit in the browser's Performance panel while you click through the menu.
