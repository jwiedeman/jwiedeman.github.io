---
title: Slow loading (LCP)
summary: Check the theme type and the performance settings, then fix the carousel, which sends phones the full-size banner, and images that skipped resizing.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1002
    quotes:
      - 'On 12/31/2020, we will be ending support for the following Legacy Functions.'
      - 'merchants using an HTML5 theme can still use that template'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/946
    quotes:
      - 'The following feature has been implemented on Shift4Shop CORE themes and templates only.'
      - 'mark the checkbox labeled "Enable Image Lazy Loader"'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/947
    quotes:
      - 'your store will begin pre-loading pages as the visitor''s mouse pointer hovers over the respective links'
      - 'this feature is incompatible with the Previous and Next buttons found on the Product Page'
      - 'The following feature has been implemented on Shift4Shop CORE themes and templates only.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/206
    quotes:
      - 'This checkbox will enable caching specifically for the store''s home page and category pages.'
      - 'it is recommended that you leave it checked'
  - url: https://raw.githubusercontent.com/3dcart/THEME-veniam-core/master/veniam-core/home.html
    quotes:
      - '[image] 320w, [image] 480w, [image] 640w, [image] 960w, [image] 1200w'
      - '<section class="products-section antiCls-xs">'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/582
    quotes:
      - 'You can add up to 6 images to the slider'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/150
    quotes:
      - 'then assigned through a CSV import will not be affected by these settings'
      - 'The resizing will occur during the image assigning process.'
      - '(Default is 450 pixels by 450 pixels.)'
      - 'you will overwrite the sizing'
  - url: https://raw.githubusercontent.com/3dcart/THEME-veniam-core/master/veniam-core/js/main.js
    quotes:
      - '$(''.antiCls-xs'').css("visibility", "visible"); }, 800);'
  - url: https://raw.githubusercontent.com/3dcart/THEME-veniam-core/master/veniam-core/css/default.css
    quotes:
      - '.antiCls-xs { visibility: hidden; }'
      - 'font-family: ''Raleway'', sans-serif;'
      - '@import url(''https://fonts.googleapis.com/css?family=Raleway'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/440
    quotes:
      - 'Eliminating or relocating these to the footer (as suggested by the report) will cause issues in the way the website displays.'
  - url: https://www.shift4shop.com/ecommerce-hosting.html
    quotes:
      - 'All Shift4Shop Stores: Powered by Cloudflare'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/266
    quotes:
      - 'consider systematically disabling these third-party scripts and see if the load time of your site improves'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/388
    quotes:
      - 'If your installed theme contains the word "-core" in its name, you will need to use the common-core folder.'
  - url: https://raw.githubusercontent.com/3dcart/THEME-burg-core/master/burg-core/home.html
    quotes:
      - '[image] 320w, [image] 480w, [image] 640w, [image] 960w, [image] 1200w'
  - url: https://apps.shift4shop.com/assets/templates/common-core/lib/flexslider/flexslider.css
    quotes:
      - '.flexslider .slides>li{display:none;'
order: 3
---

Shift4Shop runs the servers and puts every store behind Cloudflare's network,[^11] so hosting is not yours to tune. What you control is the theme, the images and the scripts you add. [LCP](doc:concepts/web-performance/lcp) explains how to find which one is slow.

## Check the theme and the settings

Core themes normally have `-core` in their name.[^13] Without it, yours is probably one of the older HTML5 themes. Support for those ended on December 31, 2020, though they still run.[^1] Two of the three settings below do nothing on them, so changing to a Core theme comes first.

The settings are in the **Performance** section at **[[fact:shift4shop#store_settings_path]]**:

| Setting | Effect | Watch for |
|---|---|---|
| Enable Adv Page Cache | Caches the home page and category pages. Shift4Shop recommends leaving it on[^4] | Product pages are not included |
| Enable Image Lazy Loader | Loads images as the shopper reaches them. Core only[^2] | Check that the top banner is not [delayed too](doc:concepts/web-performance/lazy-loading#keep-it-off-the-first-screen) |
| Enable Page Pre-loading | Starts loading a page when the pointer is over its link. Core only[^3] | Hide the previous and next buttons on product pages, which do not work with it[^3] |

Pre-loading depends on a mouse pointer, so do not expect it to help on phones.

## The carousel sends every phone the full banner

The carousel in some Core themes looks responsive but is not. In `veniam-core`[^5] and `burg-core`,[^14] the list of sizes for 320 to 1200 pixels names the same `[image]` file each time. Whichever size the browser picks, it downloads the file you uploaded.

- Compress each banner as if every visitor were on a phone, because they all get it.
- Use one or two slides. The module accepts six,[^6] and each one is another full-size file.
- The slides stay hidden until the slider script starts,[^15] so even a small banner appears late. If the first slide is the largest item on the page, consider replacing the carousel with a single image in the home page content, where you can write a [proper list of sizes](doc:concepts/mobile/responsive-images).

## Product images that were never resized

The store shrinks a product image when you assign it in the admin, to 450 × 450 pixels by default for the large size. Images uploaded by FTP or the file manager and then linked through a CSV import skip that step. So does a file uploaded again over an assigned one.[^7] After a migration, that can be the whole catalog. Resize those files before you upload them.

## Product rows appear late on phones

The `veniam-core` stylesheet hides the home page product rows on small screens,[^9] and its script shows them after a fixed 800 milliseconds.[^8] The class name suggests the delay is there to hide layout shift, but it holds the rows back on fast connections too.

If your theme has the class `antiCls-xs` in its page source, give those rows a `min-height` first, because they are sliders that [open late](doc:shift4shop/troubleshoot/layout-shift#home-page-carousel) as well. Then remove the rule from the CSS file and compare. These findings come from the theme's public GitHub copy and were not tested on a live store.

## Render-blocking warnings

Shift4Shop says its own CSS and JavaScript must stay where they are, and that moving them breaks the display.[^10] Leave those alone and look at what was added:

- **Fonts.** `veniam-core` loads its Google font with `@import` inside the stylesheet,[^9] so the browser finds it only after the CSS arrives. The body text uses it, so removing the line switches the store to the visitor's default sans-serif font.
- **Other companies' scripts.** Turn them off one at a time and measure again, as Shift4Shop also suggests.[^12]
