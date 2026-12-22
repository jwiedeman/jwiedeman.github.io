---
title: Layout shift (CLS)
summary: Ucraft already reserves space for its Image and Logo elements, so look first at Custom HTML embeds, injected bars and fonts.
status: proven
checked: 2026-12-22
sources:
  - url: https://static.ucraft.net/assets/css/public.css
    quotes:
      - ".module-container .module.ModuleImage .fixed-ratio{display:block;position:relative;height:0}"
      - ".module-container .module.ModuleImage .fixed-ratio-content{position:absolute;top:0;left:0;width:100%;height:100%"
      - ".module.ModuleLogo .fixed-ratio-content{position:absolute;top:0;left:0"
      - ".ecwid-popup{height:100%;width:100%;position:fixed !important"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/custom-html
    quotes:
      - "you can use our Custom HTML element"
      - "The code will go active once you've connected a Custom Domain to your Ucraft website."
  - url: https://static.ucraft.net/assets/js/ecommerce.js
    quotes:
      - "Ecwid.openPage('cart')"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/fonts-app
    quotes:
      - "Located on Dashboard you'll find the Fonts App, which is integrated with Google Fonts."
      - "hover over it, and you'll notice the '-' option to remove it from your fonts"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/create-different-versions-of-your-website-for-mobile-tablet-and-desktop-views
    quotes:
      - "if you add any Elements on the Mobile version, the changes will only be applied to the mobile version"
order: 4
---

Images are the usual suspect for [CLS](doc:concepts/web-performance/cls), but on Ucraft they are the wrong place to start. The builder's stylesheet places the picture of an Image or Logo element inside a box with its own proportions, so the download does not change the height.[^1] Look at what Ucraft does not size for you.

## Custom HTML

Review widgets, booking forms and ad code arrive through the Custom HTML element.[^2] Many are empty until their script answers, and then push the page down. Wrap them in a box with a minimum height close to the finished size:

```html
<div style="min-height: 420px">
  <!-- the widget's code -->
</div>
```

Images that you write into the element yourself do not get Ucraft's box, so give them `width` and `height`.

Test on your own domain. The code in the element is inactive until a custom domain is connected,[^2] so a test on `ucraft.site` can miss the shift.

## Bars added by a tag

Cookie banners and announcement bars from [Code Injection](doc:ucraft/setup/add-scripts) shift the whole page if they are inserted above the header. Choose a version that floats over the page, usually at the bottom.

## The store

The cart is Ecwid's.[^3] Ucraft's stylesheet fixes its window over the page,[^1] so opening it should not push the content down. The product lists on the page are Ucraft's own elements, and we have not measured whether they reserve space. Test a page that has one.

## Fonts

Text can move when a web font replaces the fallback. Remove fonts you do not use in **Dashboard → Fonts**, with the **-** that appears when you point at one.[^4] For the ones you keep, [the font page](doc:concepts/web-performance/font-loading) explains the trade-offs. We found no setting in Ucraft's help that controls how a font is swapped.

## Check the mobile version separately

Elements added in the mobile editor exist only there,[^5] so a page can be steady on desktop and jump on a phone. Measure both.
