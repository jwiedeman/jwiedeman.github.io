---
title: Layout shift (CLS)
summary: Where a Jimdo page can jump while loading, and the few settings that change it. The Website Builder leaves you little; Creator lets you reserve space with your own CSS.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/50475367517073-Adding-custom-code-or-external-widgets-in-Jimdo-Website-Builder
    quotes:
      - "You cannot add HTML, CSS, or JavaScript"
  - url: https://support.jimdo.com/hc/en-us/articles/45335395555857-How-to-add-animations-to-the-content-of-my-Jimdo-website
    quotes:
      - "slide your content in so that it moves into the area that is being viewed"
      - "have your content appear in a traditional 'static' form"
      - "Click on Website Builder > Design in the left menu"
      - "Choose your desired option under Animations"
  - url: https://support.jimdo.com/hc/en-us/articles/45335395098897-How-do-I-change-the-logo-size-on-my-Jimdo-website
    quotes:
      - "navigation and logo are scaled down automatically once visitors start scrolling through your website"
  - url: https://www.jimdo.com/pricing/
    quotes:
      - "Embedded videos and maps load only after the visitor consents"
  - url: https://support.jimdo.com/hc/en-us/articles/45335425746065-Which-services-can-I-embed-on-my-website-using-the-Smart-Apps-block
    quotes:
      - "if you'd like to embed content from different third party websites"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493786403217-How-do-I-insert-my-own-code
    quotes:
      - "Write your own code in a Widget/HTML Element"
      - "Create your own individual design using HTML and CSS code."
  - url: https://web.dev/articles/cls
    quotes:
      - "To move elements around, avoid changing the top, right, bottom, or left properties and use transform: translate() instead."
      - "Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations."
order: 4
---

Jimdo publishes nothing about layout shift, so this page says which parts of a Jimdo site can move and what you are able to change. [Cumulative Layout Shift](doc:concepts/web-performance/cls) covers the measurement and the general causes.

## Website Builder

You cannot add CSS,[^1] so you cannot set image dimensions or reserve space. Three things are worth testing:

- **Animations.** The design settings can slide content in as the visitor scrolls.[^2] Whether that counts as a shift depends on how it is built: movement with CSS transforms does not cause one, while changing an element's position properties does.[^7] Set **Animations** to static under **Website Builder → Design**,[^2] publish and measure again.
- **Embeds.** Videos and maps load only after consent,[^4] and Smart Apps bring in other companies' content.[^5] Put them low on the page, where a late change in height pushes less out of place. A shift within 500 milliseconds of a click, such as the one on the cookie banner, can be left out of the score,[^7] but a slow embed takes longer than that.
- **The header.** The navigation and logo shrink when visitors start to scroll.[^3] There is no setting for this in Jimdo's article. If your testing tool names the header as the element that moved, report it to support.

If none of these helps, the cause is in Jimdo's own code and you cannot reach it.

## Creator

You can add your own HTML and CSS,[^6] and so you can both cause shifts and prevent them. The usual cause is a widget that starts empty and grows when its script has run. Give it a box of the right height in the same Widget/HTML element:

```html
<div style="min-height: 400px">
  <!-- the widget's own code goes here -->
</div>
```

Measure the finished widget on a phone and on a desktop, and use the smaller height if they differ. Too small leaves a short jump, too large leaves a permanent gap. We have not run this sample on a live Creator site.
