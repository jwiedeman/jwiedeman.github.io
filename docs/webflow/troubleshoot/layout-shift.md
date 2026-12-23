---
title: Layout shift (CLS)
summary: On Webflow, start with images that have no width and height, then embeds and banners from your own code, then fonts and older interactions.
status: proven
checked: 2026-12-22
sources:
  - url: https://finsweet.com/seo/article/cumulative-layout-shift-cls
    quotes:
      - "The biggest cause of layout shifts in Webflow projects are images without width, and height attributes."
      - "In Element Settings panel of Designer, we can apply both width and height to an image."
      - "Review dynamic components like accordions, tabs, sliders, and Webflow Interactions."
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "Always include width and height size attributes on your images and video elements."
      - "platforms offering embeds don't always reserve space for their widgets, which causes layout shifts when they finally load"
      - "so when the web font loads, the text block and the surrounding content shift"
      - "Other CSS properties can be changed without triggering re-layouts. These include using transform animations to translate, scale, rotate, or skew elements."
  - url: https://webflow.com/updates/automatic-handling-of-fouc
    quotes:
      - "Webflow now automatically prevents Flash of Unstyled Content (FOUC) in all GSAP-powered Interactions."
      - "now Webflow does it for you automatically at publish time"
      - "November 10, 2025"
  - url: https://university.webflow.com/resources/checklists/build-and-launch-checklist
    quotes:
      - "Use font-display: swap where appropriate so text remains visible using a fallback font while custom fonts load."
      - "Review the automatically assigned fallback fonts for your custom font families."
  - url: https://webflow.com/updates/per-page-css
    quotes:
      - "Custom code or embedded HTML that relies on user-defined CSS classes may not render properly when per page CSS is enabled."
order: 4
---

[Layout shift](doc:concepts/web-performance/cls) on Webflow comes mostly from choices made in the Designer, so nearly all of it can be fixed there. Measure the published page, not the canvas.

## Images

Finsweet, an agency that specializes in Webflow, names images without width and height as the biggest cause on Webflow sites. Select the image, open the **Element settings** panel and enter both.[^1] The browser then knows the shape before the file arrives.[^2]

If the image is fluid, keep the two values and set the width in the Style panel to a percentage and the height to **Auto**. The attributes still give the proportions. If you crop images to one shape, for example cards fed by a Collection, set an aspect ratio on the image's class instead, because the uploaded files will differ in size.

## Embeds and banners

A widget that loads through a script often has no height until it arrives, and pushes down everything below it.[^2] Give the **Code Embed** a class with a minimum height, and set it again at each breakpoint where the widget is taller.

Lay cookie notices and promotion bars over the page instead of inserting them at the top.

## Interactions

Interactions built with GSAP used to flash the finished layout before the animation started. Since November 2025 Webflow prevents this by itself, but it does so when you publish,[^3] so a site not published since then needs one publish. The announcement covers only the GSAP kind. For older interactions, test the page with the interaction switched off.

Moving an element with a transform does not shift its neighbors.[^2] Animating its height, margin or display does. Also check accordions, tabs and sliders near the top of the page.[^1]

## Fonts

For uploaded fonts Webflow suggests the `swap` setting, which shows a fallback font first, and says to review the fallback it picked for you.[^4] Do both together. With `swap`, a fallback of a different size makes lines wrap differently, and the text jumps when the real font arrives.[^2]

## Shift that began after a settings change

**Per page CSS** can leave pasted HTML without its styles if the HTML borrows your site's classes.[^5] A block that lost its height or position this way can look like layout shift. Turn the setting off, publish and compare.
