---
title: Slow loading and layout shift
summary: What you can change when a Jimdo site is slow or jumps while loading. On the Website Builder that is images, embeds, animations and shop size; on Creator, also your own code.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://www.stylefactoryproductions.com/blog/jimdo-review
    quotes:
      - What you won't have control over is the speed of your hosting
  - url: https://support.jimdo.com/hc/en-us/articles/50475367517073-Adding-custom-code-or-external-widgets-in-Jimdo-Website-Builder
    quotes:
      - You cannot add HTML, CSS, or JavaScript
  - url: https://support.jimdo.com/hc/en-us/articles/45335152199185-Image-requirements-for-your-Jimdo-Website
    quotes:
      - "Recommended image dimensions: 1920 × 1080 pixels"
      - our system automatically adjusts the dimensions to fit the screen size
      - "Maximum file size: 20 MB at a time"
  - url: https://support.jimdo.com/hc/en-us/articles/45335349765649-How-much-storage-space-do-I-have-available
    quotes:
      - Use web-optimized images (JPEG/WEBP; target ~0.5–1.5 MB per image for most pages/products).
  - url: https://support.jimdo.com/hc/en-us/articles/45335163714065-Which-file-format-should-I-use-for-my-pictures
    quotes:
      - Photos should be saved in the JPEG format.
      - the files are usually smaller than PNG images
  - url: https://support.jimdo.com/hc/en-us/articles/45335122994961-How-do-I-add-videos-to-my-Jimdo-website
    quotes:
      - We support videos which have been uploaded to YouTube or Vimeo.
      - If you insert a video into your cover block, it'll be displayed in a large area.
      - It is not possible to upload a video directly to your Jimdo website
      - Videos will only play automatically if your visitors accept the respective cookie
  - url: https://support.jimdo.com/hc/en-us/articles/45335395555857-How-to-add-animations-to-the-content-of-my-Jimdo-website
    quotes:
      - Click on Website Builder > Design in the left menu
      - Choose your desired option under Animations
      - have your content appear in a traditional 'static' form
      - slide your content in so that it moves into the area that is being viewed
  - url: https://support.jimdo.com/hc/en-us/articles/45335285561745-How-many-store-items-can-I-add-to-my-Jimdo-store
    quotes:
      - We've noticed that the Jimdo store performs best with up to 100 products.
      - should be no more than 36
      - The total number of variants in your online shop should not exceed 450.
      - might restrict the performance of your store, and thus, your website
      - If you believe that your shop's loading times have noticeably deteriorated, please reach out to our Support Team
  - url: https://www.jimdo.com/pricing/
    quotes:
      - Embedded videos and maps load only after the visitor consents
      - Google Fonts served from our servers, not Google's
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493469620497-Website-not-working-properly-or-not-displaying-correctly
    quotes:
      - Custom code you've added (e.g., widgets or head-area tweaks) can sometimes cause problems.
      - Delete all code in the head area and save.
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493842316945-How-big-should-my-images-be
    quotes:
      - Maximum 1820 × 1000 in png, jpg or gif format.
      - "Creator Free: up to 10 MB"
      - "Creator paid plans: up to 100 MB"
  - url: https://web.dev/articles/cls
    quotes:
      - "To move elements around, avoid changing the top, right, bottom, or left properties and use transform: translate() instead."
      - Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations.
  - url: https://support.jimdo.com/hc/en-us/articles/45335425746065-Which-services-can-I-embed-on-my-website-using-the-Smart-Apps-block
    quotes:
      - if you'd like to embed content from different third party websites
  - url: https://support.jimdo.com/hc/en-us/articles/45335395098897-How-do-I-change-the-logo-size-on-my-Jimdo-website
    quotes:
      - navigation and logo are scaled down automatically once visitors start scrolling through your website
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493786403217-How-do-I-insert-my-own-code
    quotes:
      - Write your own code in a Widget/HTML Element
      - Create your own individual design using HTML and CSS code.
---

Jimdo runs the hosting, and you cannot tune it.[^1] On the Website Builder you cannot add code either,[^2] so advice about preloading, script loading or caching headers does not apply there. What you control is what you put on the page. [Largest Contentful Paint](doc:concepts/web-performance/lcp) and [Cumulative Layout Shift](doc:concepts/web-performance/cls) explain the two measurements.

## Website Builder

**The image at the top.** A cover picture is often the largest thing on the first screen. Jimdo resizes uploads to fit the visitor's screen,[^3] so an oversized original does less harm than on a site without that. It still accepts files of up to 20 MB, so start with a sensible one: 1920 × 1080 pixels[^3] at 0.5 to 1.5 MB or less.[^4] Save photos as JPEG. As PNG they are usually larger.[^5]

**A video in the cover.** It fills a large area and has to come from YouTube or Vimeo, because Jimdo takes no video uploads. It also plays by itself only for visitors who have accepted the cookie.[^6] A still image is faster and looks the same to everybody.

**Entrance animations.** Content that fades in is visible later than content that is simply there. If the first screen feels slow although the files are small, set **Animations** to static under **Website Builder → Design**, publish, and measure again.[^7]

**A large shop.** Jimdo says its shop works best with up to 100 products, 36 variants per product and 450 variants in total, and that going far beyond this can slow the whole website.[^8] If yours is much larger, no image work will fix it. Report it to support, as Jimdo asks,[^8] or plan a move to a shop platform.

Two usual suspects matter less here. Google Fonts come from Jimdo's servers, and embedded videos and maps load only after consent.[^9] Test once with cookies accepted and once with them declined, because the two visits load different things.

## Creator

Creator lets you add your own code, so slowness can be of your own making. Jimdo suggests the same test for any fault:[^10] copy the contents of [Edit Head](doc:jimdo/setup/add-scripts#creator) to a file, empty the field, save and measure. If the page is clearly faster, put the scripts back one at a time. Do the same with widgets on the page.

Creator has its own image limits. Jimdo advises at most 1820 × 1000 pixels for a photo element, yet accepts files of up to 10 MB on the free plan and 100 MB on paid ones,[^11] so shrink pictures before you upload them. The shop figures above come from a Website Builder help page and may not apply to Creator.

## When the page jumps while loading

We found nothing from Jimdo about layout shift. These are the parts of a site that can move.

**On the Website Builder** you cannot set image dimensions or reserve space, because you cannot add CSS.[^2] Three things are worth testing:

- **Animations.** The design settings can slide content in as the visitor scrolls.[^7] Whether that counts as a shift depends on how it is built: movement with CSS transforms does not cause one, while changing an element's position properties does.[^12] Set them to static, as described above, and measure again.
- **Embeds.** Videos and maps load only after consent,[^9] and Smart Apps bring in other companies' content.[^13] Put them low on the page, where a late change in height pushes less out of place. A shift within 500 milliseconds of a click, such as the one on the cookie banner, can be left out of the score,[^12] but a slow embed takes longer than that.
- **The header.** The navigation and logo shrink when visitors start to scroll.[^14] Jimdo's article mentions no setting for this. If your testing tool names the header as the element that moved, report it to support.

If none of these helps, the cause is in Jimdo's own code and you cannot reach it.

**On Creator** you can add your own HTML and CSS.[^15] The usual cause is a widget that starts empty and grows when its script has run. Give it a box of the right height in the same Widget/HTML element:

```html
<div style="min-height: 400px">
  <!-- the widget's own code goes here -->
</div>
```

Measure the finished widget on a phone and on a desktop, and use the smaller height if they differ. Too small leaves a short jump, too large leaves a permanent gap. We have not run this sample on a live Creator site.
