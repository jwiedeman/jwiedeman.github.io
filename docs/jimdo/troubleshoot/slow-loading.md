---
title: Slow loading (LCP)
summary: What you can change when a Jimdo site is slow, which is mostly images, embeds and shop size on the Website Builder, plus your own scripts on Creator.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/45335152199185-Image-requirements-for-your-Jimdo-Website
    quotes:
      - "Recommended image dimensions: 1920 × 1080 pixels"
      - "our system automatically adjusts the dimensions to fit the screen size"
      - "Maximum file size: 20 MB at a time"
  - url: https://support.jimdo.com/hc/en-us/articles/45335349765649-How-much-storage-space-do-I-have-available
    quotes:
      - "Use web-optimized images (JPEG/WEBP; target ~0.5–1.5 MB per image for most pages/products)."
  - url: https://support.jimdo.com/hc/en-us/articles/45335285561745-How-many-store-items-can-I-add-to-my-Jimdo-store
    quotes:
      - "We've noticed that the Jimdo store performs best with up to 100 products."
      - "should be no more than 36"
      - "The total number of variants in your online shop should not exceed 450."
      - "might restrict the performance of your store, and thus, your website"
      - "If you believe that your shop's loading times have noticeably deteriorated, please reach out to our Support Team"
  - url: https://support.jimdo.com/hc/en-us/articles/45335122994961-How-do-I-add-videos-to-my-Jimdo-website
    quotes:
      - "If you insert a video into your cover block, it'll be displayed in a large area."
      - "It is not possible to upload a video directly to your Jimdo website"
      - "Videos will only play automatically if your visitors accept the respective cookie"
  - url: https://www.jimdo.com/pricing/
    quotes:
      - "Embedded videos and maps load only after the visitor consents"
      - "Google Fonts served from our servers, not Google's"
  - url: https://support.jimdo.com/hc/en-us/articles/50475367517073-Adding-custom-code-or-external-widgets-in-Jimdo-Website-Builder
    quotes:
      - "You cannot add HTML, CSS, or JavaScript"
  - url: https://www.stylefactoryproductions.com/blog/jimdo-review
    quotes:
      - "What you won't have control over is the speed of your hosting"
  - url: https://support.jimdo.com/hc/en-us/articles/45335163714065-Which-file-format-should-I-use-for-my-pictures
    quotes:
      - "Photos should be saved in the JPEG format."
      - "the files are usually smaller than PNG images"
  - url: https://support.jimdo.com/hc/en-us/articles/45335395555857-How-to-add-animations-to-the-content-of-my-Jimdo-website
    quotes:
      - "Click on Website Builder > Design in the left menu"
      - "Choose your desired option under Animations"
      - "have your content appear in a traditional 'static' form"
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493469620497-Website-not-working-properly-or-not-displaying-correctly
    quotes:
      - "Custom code you've added (e.g., widgets or head-area tweaks) can sometimes cause problems."
      - "Delete all code in the head area and save."
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493842316945-How-big-should-my-images-be
    quotes:
      - "Maximum 1820 × 1000 in png, jpg or gif format."
      - "Creator Free: up to 10 MB"
      - "Creator paid plans: up to 100 MB"
order: 3
---

Jimdo runs the hosting, and you cannot tune it.[^7] On the Website Builder you cannot add code either,[^6] so advice about preloading, script loading or caching headers does not apply there. What you control is what you put on the page. [Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the measurement itself.

## Website Builder

**The image at the top.** A cover picture is often the largest thing on the first screen. Jimdo resizes uploads to fit the visitor's screen,[^1] so an oversized original does less harm than on a site without that. It still accepts files of up to 20 MB,[^1] so start with a sensible one: 1920 × 1080 pixels,[^1] at 0.5 to 1.5 MB or less.[^2] Save photos as JPEG. As PNG they are usually larger.[^8]

**A video in the cover.** It fills a large area[^4] and has to come from YouTube or Vimeo, because Jimdo takes no video uploads.[^4] It also plays by itself only for visitors who have accepted the cookie.[^4] A still image is faster and looks the same to everybody.

**Entrance animations.** Content that fades in is visible later than content that is simply there. If the first screen feels slow although the files are small, set **Animations** to static under **Website Builder → Design**, publish, and measure again.[^9]

**A large shop.** Jimdo says its shop works best with up to 100 products, 36 variants per product and 450 variants in total, and that going far beyond this can slow the whole website.[^3] If yours is much larger, no image work will fix it. Report it to support, as Jimdo asks,[^3] or plan a move to a shop platform.

Two usual suspects matter less here. Google Fonts come from Jimdo's servers, and embedded videos and maps load only after consent.[^5] Test once with cookies accepted and once with them declined, because the two visits load different things.

## Creator

Creator lets you add your own code, so slowness can be of your own making. Jimdo suggests the same test for any fault:[^10] copy the contents of [Edit Head](doc:jimdo/setup/add-scripts#creator) to a file, empty the field, save and measure. If the page is clearly faster, put the scripts back one at a time. Do the same with widgets on the page.

Creator has its own image limits. Jimdo advises at most 1820 × 1000 pixels for a photo element, yet accepts files of up to 10 MB on the free plan and 100 MB on paid ones,[^11] so shrink pictures before you upload them. The shop figures above come from a Website Builder help page and may not apply to Creator.
