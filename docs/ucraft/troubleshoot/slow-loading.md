---
title: Slow loading
summary: Check that Site Caching and WebP are on, cut fonts and sliders, and skip the outdated parts of Ucraft's Cloudflare guide.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/enable-publishing-and-caching-for-your-website
    quotes:
      - "Site Caching functionality comes with the Site Versioning, which is a paid feature"
      - "Our caching mechanism temporarily stores your Ucraft pages' HTML server-side"
      - "Ucraft automatically enables the caching mechanism on your website once you create it."
      - "such as Articles and eCommerce Products, are not being cached on our servers"
      - "wait until the next public request to your website to re-cache the pages again"
      - "This action will also clear the cache from our servers"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/site-settings-app
    quotes:
      - "Once the WebP Support is enabled and you upload a new image, it converts it to a webp format"
      - "you can also adjust the Image Quality and choose a compression percentage below"
      - "you can upload a loading page animation or an image that shows the progress of the loading process"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701743118-improve-your-website-s-page-speed
    quotes:
      - "Since the optimal size for website images is around 500-1000KB, Ucraft has restricted uploading images up to 5MB."
      - "we recommend no more than three different fonts per site"
      - "There is a small indicator in the upper right corner of the Fonts App"
      - "Within the 'Auto Minify' section which appears, select Javascript, CSS, and HTML."
      - "Scroll down to 'Rocket Loader' and enable it."
      - "enable HSTS and follow the steps on the wizard. When you've reached 'Configure', enable all of the options."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/video
    quotes:
      - "Just toggle the Lazy load switcher to speed up your website loading times"
      - "there's no option to upload a video directly to Ucraft"
  - url: https://developers.cloudflare.com/fundamentals/api/reference/deprecations/
    quotes:
      - "The Auto Minify API endpoints are deprecated since the Auto Minify feature was deprecated."
  - url: https://developers.cloudflare.com/speed/optimization/content/rocket-loader/
    quotes:
      - "deferring the loading of all of your JavaScript until after rendering"
      - "If you observe JavaScript or jQuery issues for your website, disable Rocket Loader and retest your website."
  - url: https://static.ucraft.net/assets/js/ecommerce.js
    quotes:
      - "Ecwid.Cart.addProduct(product)"
      - "$(document).ready(function(){ucecommerce.OpenCloseCart()})"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701732716-team-app
    quotes:
      - "The Admin can not enable or disable the \"Site Versioning\" and \"Site Caching functionality\""
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/ecommerce-elements
    quotes:
      - "These settings include adjusting the number of Products per Row and Page as well as the Padding."
      - "Same with the Load More button, in case you have tons of products."
order: 3
---

You cannot change Ucraft's servers or its own scripts. What you control is caching, images, fonts and whatever you added. Work in that order, and measure on your own domain. [LCP](doc:concepts/web-performance/lcp) explains the number to watch.

## Check that Site Caching is on

Ucraft keeps a finished copy of each page's HTML on its servers and serves that to visitors. The setting is on for new sites,[^1] but it is easy to turn off during a test and forget. Ucraft's help counts it as part of Site Versioning, a paid feature,[^1] so you may not find the switch on the free plan. Look in **Dashboard → Site Settings**, in the basic section.[^2] An Admin cannot change it, so ask [an Owner](doc:ucraft/admin/roles).[^8]

Two consequences are easy to mistake for a fault:

- Publishing clears the cache, and a page is stored again only when somebody asks for it.[^1] The first visit after a publish is slower. Load the page twice before you measure.
- Articles and store products are not cached.[^1] A slow blog post next to a quick home page is normal, and turning caching off and on will not help.

## Turn on WebP, then upload again

**WebP Support** is in the same settings, with a compression percentage for image quality. It converts an image when you upload it,[^2] so do not expect it to change pictures that were there before. Replace the large ones, starting with the main picture on your busiest page.

Ucraft accepts files up to 5 MB and calls 500 to 1,000 KB the ideal size.[^3] That is far too heavy for a phone. Resize pictures to the width at which they appear, as described under [images](doc:concepts/web-performance/image-optimization).

## Fonts, video and the loading screen

- **Fonts.** Ucraft recommends three at most. An indicator at the top right of the Fonts app shows what your collection costs.[^3]
- **Video.** Files cannot be uploaded, only embedded, and the Video element has a **Lazy load** switch.[^4] Turn it on for every video below the first screen.
- **Show loading page.** This option displays an image or an animation while the page loads.[^2] It makes nothing faster. Turn it off and measure again.

## Ucraft's Cloudflare guide is out of date

Ucraft's speed article sends you to Cloudflare and lists settings to turn on.[^3] Do not follow it line by line:

| The article says[^3] | What to do now |
|---|---|
| Turn on Auto Minify | Skip it. Cloudflare has retired the feature[^5] |
| Turn on Rocket Loader | Only with testing. It delays all JavaScript, and Cloudflare says to turn it off if scripts or jQuery misbehave.[^6] Ucraft's store script uses jQuery,[^7] so try the menu, the cart and a form |
| Turn on every HSTS option | Not for speed. HSTS is a security setting that is hard to undo. Read [what can go wrong](doc:concepts/security/hsts-configuration#the-catch-certificate-errors-become-final) first |

Set the SSL mode correctly too, or you will trade a slow site for [a broken one](doc:ucraft/troubleshoot/common-problems#cloudflare-errors).

## Store pages

Store products are left out of Ucraft's cache,[^1] so show fewer of them at once. Right-click the Products element, choose **Edit eCommerce Products**, and lower the number of products per page. The element has a **Load More** button for the rest.[^9]

The cart is Ecwid's,[^7] and its script loads on top of Ucraft's own. You cannot change that part.
