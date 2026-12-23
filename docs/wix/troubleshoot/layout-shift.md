---
title: Layout shift (CLS)
summary: "In the Wix Editor, whether the gap below an element is over 70 pixels decides if the page moves when that element grows, collapses or fills with data."
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/develop-websites/articles/wix-editor-elements/formatting-layout/how-page-layout-is-affected-when-elements-change-size
    quotes:
      - "If the gap is 70 pixels or less, the gap disappears, causing the element below the collapsed element to shift up."
      - "If the gap is greater than 70 pixels, the elements below stay in place."
      - "when an element expands, the elements below it move down if the gap is 70 pixels or less; otherwise, they stay where they are"
      - "Gaps that are more than 70 pixels shrink until they reach 10 pixels."
      - "Elements on a page don't shift due to animations, or other elements being hidden or shown."
      - "elements connected to a dataset may need to expand to display additional information"
      - "Elements attached to the same container box affect each other, as do different container boxes. Elements attached to different container boxes do not affect each other."
      - "If an element directly below an anchor collapses, the elements below don't move up to take its place."
  - url: https://dev.wix.com/docs/develop-websites/articles/workspace-tools/velo-workspace/properties-events-panel/about-the-properties-events-panel
    quotes:
      - "Hidden elements take up space on your page"
      - "Collapsing and expanding can cause other elements to shift on your page."
  - url: https://dev.wix.com/docs/develop-websites/articles/best-practices/caching/about-page-caching
    quotes:
      - "This can cause a temporary \"flicker\" effect as the page data updates."
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
    quotes:
      - "After the page, if the visitor's consent allows it"
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "CSS rules or JavaScript that target these identifiers may break when a site is re-published or updated."
  - url: https://dev.wix.com/docs/api-reference/business-management/analytics/skills/analyze-site-speed-and-core-web-vitals
    quotes:
      - "the slowest pages, with their p75 and rating"
      - "the p75 and rating of LCP, INP and CLS"
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - "Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations."
  - url: https://dev.wix.com/docs/develop-websites-sdk/code-your-site/build-a-custom-frontend/page-elements/about-element-size-changes-and-page-layout
    quotes:
      - "This article is only for Wix Editor sites. The way elements interact with each other in Wix Studio may differ."
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. The classic Wix Editor places elements by its own rules, and those rules tell you which changes will move the page.

## The 70-pixel rule

This applies to Wix Editor sites only. Wix says elements in Wix Studio may behave differently,[^8] so test there. When an element changes height, what happens below it depends on the gap to the next element.[^1]

| Gap to the element below | The element collapses or expands | The element grows with its content |
|---|---|---|
| 70 pixels or less | The element below moves up or down with it | The element below moves, and the gap stays the same |
| More than 70 pixels | Nothing moves | Nothing moves until the gap has shrunk to 10 pixels |

The effect passes down the page from one element to the next until a gap over 70 pixels absorbs it. An element in one container box does not push an element in another box, but the boxes push each other.[^1] An element that sits directly below an anchor is an exception: when it collapses, nothing below it moves up.[^1]

Hiding, showing and animating an element do not move anything.[^1]

## Hide instead of collapse

A hidden element keeps its space. A collapsed one does not, and expanding it pushes the rest down.[^2] For a message that appears while the page loads, set the element to **Hidden** and show it with code. Keep collapse for things that open when the visitor clicks. The browser does not count a shift within half a second of the click.[^7]

## Lists and text filled from a collection

An element connected to a dataset may grow when its data arrives.[^1] If the list sits above other content, do one of these:

- Design the element in the editor with as many items, and as much text, as it will usually hold.
- On a Wix Editor site, leave more than 70 pixels below it, so small differences are absorbed.
- Put it last on the page.

Text that is cached and then replaced by fresh data [flickers](doc:wix/troubleshoot/common-problems#visitors-see-old-content),[^3] and it moves the page if the new text is longer.

## Banners and widgets from outside code

Custom code that is not marked essential loads after the page.[^4] Anything it inserts into the flow of the page pushes content down after the visitor has started reading. Choose the version of a cookie banner, chat button or promotion bar that floats over the page.

Do not reserve the space with CSS aimed at a Wix class name or element ID. Those can change when the site is republished.[^5]

## Find the page that shifts

Wix's Site Speed data includes CLS from real visits.[^6] [Slow loading](doc:wix/troubleshoot/slow-loading#start-with-wixs-own-numbers) says where to find it. To find the element, record a page load in Chrome's Performance panel and select a layout shift. Then check the gap below that element in the editor.
