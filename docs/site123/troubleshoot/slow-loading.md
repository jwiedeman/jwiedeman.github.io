---
title: Slow loading (LCP)
summary: "SITE123's own scripts cannot be removed, so work on the homepage background, the number of sections, fonts and added code."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.site123.com/support/3070317-how-to-edit-the-website-code
    quotes:
      - "it's not possible to edit the source code of the website"
  - url: https://www.site123.com/support/5686001-i-see-a-banner-saying-i-reached-my-bandwidth-limitation-what-does-that-mean
    quotes:
      - "exceeding your bandwidth limit can result in slower loading times for your visitors"
  - url: https://www.site123.com/support/8944971-check-the-technical-data-usage
    quotes:
      - "Select Technical Data from the settings list."
  - url: https://www.site123.com/support/4142805-edit-the-homepage-background
    quotes:
      - "Click the Plus icon to add up to 5 images that transition automatically"
      - "File size limit: 100MB"
      - "use images with a resolution of at least 1200x700, preferably 1920x1080 pixels"
      - "Images: .jpeg, .jpg, .png, .gif, bmp, .svg, webp,.tiff, .avif, .heic"
      - "Add an image that will only be displayed when the website is viewed from a mobile device"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_scripts.js
    quotes:
      - "elements_selector: 'img.lazyload, .bgLazyload',threshold: 500"
  - url: https://www.site123.com/support/4424326-change-the-website-type
    quotes:
      - "Displays all pages on one long, scrolling screen."
      - "Select Website Type from the dropdown list."
  - url: https://www.site123.com/support/8392949-control-where-a-page-appears
    quotes:
      - "Show on Homepage"
      - "make sure your Website Type is set to Multi-page"
      - "Hide from Mobile"
  - url: https://www.site123.com/support/2598882-customize-the-website-fonts
    quotes:
      - "Individual font files are limited to a maximum size of 5MB."
      - "Your font files must be in .woff or .woff2 format."
  - url: https://www.site123.com/support/7168957-add-plugins-or-custom-code
    quotes:
      - "→ Before closing the body tag"
  - url: https://www.site123.com/support/6137125-duplicate-the-website
    quotes:
      - "click Manage and select Duplicate from the list"
      - "Every duplicated website starts on the Free Plan by default."
order: 3
---

You cannot edit a classic site's source,[^1] so SITE123's own scripts and styles stay as they are. What you control is the content, and the likeliest heavy item is the homepage background. For what the metric means, see [LCP](doc:concepts/web-performance/lcp).

## Check the bandwidth first

A site that has gone over its monthly bandwidth can load slowly for everyone.[^2] Look at **Settings > Technical Data** in the dashboard before you change anything else.[^3]

## Shrink the homepage background

SITE123 accepts background files up to 100 MB, and up to five images that rotate.[^4] Neither is a good idea on the first screen.

1. Use one image, not a rotating set or a video.
2. Resize it before you upload it. SITE123 recommends 1920 x 1080 pixels.[^4] There is no gain in going larger.
3. Save it as WebP or AVIF, which SITE123 accepts,[^4] and see [image optimization](doc:concepts/web-performance/image-optimization) for target sizes.
4. Click the gear icon next to the image and set a **Mobile Replacement**, a separate image shown only on phones.[^4] Make it smaller than the desktop one.

Images further down matter less. SITE123's script waits to load its lazy images until they are within 500 pixels of the screen.[^5]

## Put less on the homepage

A **Single Page** site shows all its pages on one long screen.[^6] If it has grown, go to **Settings > Website Type** and switch to **Multipage**. Then click the gear icon next to a page and turn off **Show on Homepage** for anything that does not belong there. That setting needs the multipage type.[^7] **Hide from Mobile** removes a section from the homepage on phones only.[^7]

## Limit fonts

You can upload your own fonts, as `.woff` or `.woff2` files of up to 5 MB each.[^8] That limit is far too generous for a web page. Use `.woff2`, keep only the characters you need, and see [font loading](doc:concepts/web-performance/font-loading).

## Review plugins and custom code

Open **Settings > Plugins** and switch off everything nobody uses. For custom code that is not urgent, such as a chat widget, choose the position before the closing body tag[^9] and add `async` to the script. Leave a consent tool in the head, because it has to run before the tags it controls.

To see what the additions cost, go to **Settings > Manage > Duplicate**. The copy starts on the free plan.[^10] Switch off any plugins still enabled in it, publish it and test both sites. If the copy is just as slow, the cause is the content or SITE123 itself.
