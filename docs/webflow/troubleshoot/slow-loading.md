---
title: Slow loading (LCP)
summary: On Webflow, set the hero image to load eagerly, keep it out of background images and fade-ins, then use the publishing options for CSS, JavaScript and minification.
status: proven
checked: 2026-12-22
sources:
  - url: https://webflow.com/blog/webflow-site-performance
    quotes:
      - "As of August 2020, Webflow has made all new images set to lazy load by default."
      - "going to the Element Settings panel on the right, and making sure the \"Load\" is set to \"Lazy.\""
  - url: https://community.webflow.com/discover-share/post/6-webflow-page-speed-mistakes-i-keep-finding-in-audits-and-the-fix-for-QpYBxNP19JiNGM6
    quotes:
      - "A page-load interaction with an opacity: 0 initial state keeps the hero heading or image invisible until Webflow's interactions script runs"
      - "Webflow doesn't create responsive versions of background images, and the browser finds them late."
      - "Use an Image element with object-fit: cover, set its Load option to Eager"
      - "Webflow loads Google Fonts through the WebFont loader script"
      - "Set a limit, turn on pagination, and give cards their own smaller thumbnail field"
  - url: https://community.webflow.com/discover-share/post/my-webflow-image-workflow-and-the-avif-catch-in-the-responsive-images-docs-pcpDMLMFgjviZiU
    quotes:
      - "Background images and images inside rich text get no variants."
      - "Images that come in through a CSV import or the API don't get variants either."
      - "The Responsive images FAQ says variants are generated for inline JPG, PNG and WebP images. AVIF isn't on that list."
      - "it replaces the original and you can't convert back inside Webflow"
      - "expand the Assets panel, select the assets, pick AVIF or WebP, Compress"
      - "Site settings > Site usage flags images over 2,000px on either side."
  - url: https://webflow.com/updates/per-page-css
    quotes:
      - "In our early testing per page CSS attributed to a 30-40% reduction in file size"
      - "Per page CSS will be offered on all site plans but will be disabled by default."
      - "Custom code or embedded HTML that relies on user-defined CSS classes may not render properly when per page CSS is enabled."
  - url: https://webflow.com/updates/per-page-javascript
    quotes:
      - "We now ensure each page on a Webflow site only loads the JavaScript (JS) resources it needs to function"
      - "is disabled by default and is only available on paid Site plans or paid Workspace plans"
      - "it may prevent custom code from running as expected"
  - url: https://webflow.com/webflow-way/seo/site-level-seo
    quotes:
      - "Custom code doesn’t get minified by Webflow"
      - "with publishing options in your Site settings to minify each of these separately"
      - "global code will render on every single page of your site, which can impact performance"
      - "Unused classes and unused animations should be regularly cleaned up from your Selectors panel and Interactions panel"
  - url: https://almanac.httparchive.org/en/2025/cms
    quotes:
      - "Wix leads with 64, followed by Webflow (58), Duda (57), and Shopify (52)"
      - "These lab scores are best read as context, not as a proxy for real-user experience."
  - url: https://webflow.com/pricing
    quotes:
      - "uses Cloudflare's CDN to load websites in milliseconds"
order: 3
---

You cannot tune Webflow's servers, and you rarely need to: published sites come from a CDN.[^8] In the 2025 Web Almanac, Webflow had the second-best median mobile Lighthouse performance score of the platforms compared, 58. The authors warn that this is a lab score and not what visitors experience.[^7] Look at your own page first, above all at the element that is its [LCP](doc:concepts/web-performance/lcp).

## The hero image

**Set it to Eager.** Since August 2020 every new image loads lazily by default.[^1] That is right for most images and wrong for the one at the top. Select it, open **Element settings** and change **Load** from **Lazy** to **Eager**.[^1][^2] Do it for that image only.

**Do not make it a background image.** According to practitioners on Webflow's community site, backgrounds get no smaller versions for phones and the browser finds them late. Use an **Image** element that fills the section with `object-fit: cover`.[^2]

**Do not fade it in.** A page-load interaction that starts at zero opacity keeps the hero hidden until Webflow's interaction script has run.[^2] Leave the largest element visible and animate something else.

## Images that get no smaller versions

Webflow makes several sizes of an uploaded image and lets the browser choose. A post on Webflow's community site lists what is left out:[^3]

- background images
- images inside a Rich Text element
- images that arrived by CSV import or through the API, which matters after a migration
- AVIF files, which Webflow's own list of supported formats does not mention

Resize these before you upload. For anything large, prefer WebP to AVIF for the same reason. The converter in the **Assets** panel replaces the original and cannot undo it, so keep a copy. **Site settings → Site usage** lists images over 2,000 pixels on a side.[^3]

## Publishing options

These are in **[[fact:webflow#publishing_options_path]]**. Change one, publish to `webflow.io`, test, then go on.

| Option | Default | Effect | Risk |
|---|---|---|---|
| **Per page CSS** | Off | Each page loads only its own CSS. Webflow saw files shrink by 30 to 40% in early tests[^4] | Pasted HTML that uses your site's classes can lose its styles[^4] |
| **Asynchronously load JavaScript** | Off, paid plans only | Webflow's scripts stop holding up the page | [Custom code may break](doc:webflow/setup/add-scripts#things-that-catch-people-out)[^5] |
| Minify HTML, CSS, JavaScript | Check yours | Smaller files | None we know of. Your own pasted code is not minified[^6] |

Splitting JavaScript by page is already automatic.[^5]

## What you added

- **Site-wide code** loads on every page.[^6] Move a script that one page needs to that page's settings.
- **Google Fonts** picked in Webflow load through an extra script, according to a community audit.[^2] Upload the font files instead and keep only the weights you use.
- **Collection Lists** that show every item in full size add up. Limit the list, turn on pagination and give cards a small thumbnail field.[^2]
- **Unused classes and interactions** stay in the files until you clean them up in the **Selectors** and **Interactions** panels.[^6] Check classes used only by pasted code before you delete them.
