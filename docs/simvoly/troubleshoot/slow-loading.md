---
title: Slow loading and layout shift
summary: Upload pictures as images, not files, keep fonts and outside scripts few, reserve space for embeds, and watch the bandwidth limit that can take the site offline.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://simvoly.com/pricing
    quotes:
      - 20GB bandwidth (~20k visitors)
      - Everything runs on our Amazon servers and cannot be self-hosted.
  - url: https://simvoly.com/white-label
    quotes:
      - We provide the fastest hosting with CDN across the globe
  - url: https://intercom.help/swift-websites-ai/en/articles/11788421-uploading-photos-and-files
    quotes:
      - It will resize your images (if they are really big) and compress them.
      - an image to which you want to keep the original size and quality
      - Website Settings -> File Manager
  - url: https://intercom.help/swift-websites-ai/en/articles/11788711-page-size-speed-and-bandwidth-consumption
    quotes:
      - If your website exceeds this limit, it will go offline.
      - you'll need to either purchase a bandwidth add-on or wait until your billing cycle resets
      - we automatically convert images to WebP format
      - If your image exceeds 1-2MB, consider running it through a lossless compression tool like TinyPNG before uploading.
      - Load times suffer due to external connections
      - consider converting some blocks to "Mobile Only."
  - url: https://intercom.help/swift-websites-ai/en/articles/11788341-global-styling-fonts-colors-layout
    quotes:
      - no more than 5 fonts allowed
      - clicking the brush icon to open Global Styling
      - Click Add Font to choose from over 900 Google Fonts.
      - Global text styles can also be adjusted specifically for mobile devices.
  - url: https://intercom.help/swift-websites-ai/en/articles/11788347-fonts-how-to-add-more-fonts-to-text-editor
    quotes:
      - we do not allow more than 8 custom fonts as it might slow down your website
  - url: https://websitebuilder.app-sources.com
    quotes:
      - current storage and bandwidth usage
  - url: https://docs.google.com/document/d/1gRtNFySABEDMNlDA-5KRDY6UPRRcvLKhqwnzfo_q1yo/mobilebasic
    quotes:
      - Receive a notification when a project reaches 80, 90, or 100% of it’s available bandwidth.
  - url: https://intercom.help/swift-websites-ai/en/articles/11788316-mobile-editing-modify-your-pages-for-mobile-devices
    quotes:
      - Hide the original section from mobile and tablet.
      - Customize the copied version with the mobile-only tag.
  - url: https://static.web-repository.com/styles/platform.client.min.css?v=1283
    quotes:
      - "#cookie-disclaimer-box{position:fixed;bottom:-1px;left:0;width:100%"
      - .popup-container{width:300px;max-width:100%;max-height:100%;position:fixed
  - url: https://intercom.help/swift-websites-ai/en/articles/11788305-add-a-pixel-analytics-scripts-html-to-your-pages
    quotes:
      - To embed code directly on a page (e.g., forms, live chat, comments, iframes)
      - Custom CSS - add lightweight design modifications.
---

You cannot change the server or the CDN: Simvoly runs both.[^1][^2] What you control is the pictures, the fonts and the scripts you add. Find out first [which part is slow](doc:concepts/web-performance/lcp#split-the-time-into-four-parts), or [what moved](doc:concepts/web-performance/cls#find-what-moved) if the page jumps. If it is the server's reply, even on an almost empty page, only support can help.

The settings below come from [a reseller's help center](doc:simvoly#where-these-pages-get-their-facts).

## Images

**Website Settings → File Manager** has two upload areas, and the choice matters:[^3]

| Upload as | What happens |
|---|---|
| **All Images**, or through the image widget | Very large pictures are resized, and all are compressed |
| **All Files** | The original size and quality are kept |

If a page is heavy, look for pictures that were uploaded as files, and upload them again as images.

Images are also converted to WebP.[^4] On `moved.simvoly.com/landing-page`, checked on 2026-12-22, we saw this as `?format=webp` at the end of the address, and one picture dropped from 51 KB to 33 KB. An address copied without that ending, for example into a Code widget, returned the original PNG. Conversion does not repair an oversized original, so shrink anything over 1 to 2 MB before you upload it.[^4]

Four of the five image tags on that page had `loading="lazy"`. We found no documented setting for it. If your main picture is loaded late, check its tag in the page source, and read [Load the main image first](doc:concepts/web-performance/image-optimization#load-the-main-image-first).

## Fonts

Fonts are added under the brush icon, **Global Styling**. One help article gives the limit as 5 fonts,[^5] another as 8.[^6] Stay well below either. Two families are enough for most sites, and every extra weight is another file.

They come from Google Fonts.[^5] The published pages we inspected asked for them with `display=swap`: text appears in a fallback font first and changes when the real one arrives. If the two have different widths, lines wrap differently and the page moves. We found no documented setting for this, so prefer a font close in width to Arial for long text and large headings. Check headings on a phone, where one extra line moves the most. **Global Styling** lets you set a smaller text size for phones.[^5] [Font loading](doc:concepts/web-performance/font-loading) explains swapping.

## Scripts

Each outside script adds connections and work.[^4] Look through the [custom code](doc:simvoly/setup/add-scripts) of the website and of each funnel, and through the Code widgets, for tools nobody uses any more.

## Bandwidth is a limit, not only a cost

Starter includes 20 GB a month, which Simvoly equates to about 20,000 visitors.[^1] That works out at roughly 1 MB per visitor. A 4 MB landing page would use it up after about 5,000 views.

When the limit is reached, the site goes offline until you buy more bandwidth or the billing period restarts.[^4] Check the page weight in the browser's Network panel before you start a campaign, not after. The website API reports the bandwidth used so far under its `usage` statistics,[^7] and resellers can get a webhook when a project reaches 80, 90 or 100%.[^8]

## Slow on phones only

Give phones their own version of a heavy section: copy the block, hide the original on phones and tablets, mark the copy as mobile-only and use lighter pictures in it.[^9] Then check in the Network panel that the hidden block's pictures are not downloaded anyway.

## When the page jumps while loading

Simvoly already handles two usual suspects. The image widget puts the picture in a box with a fixed height-to-width ratio, so its space is kept while it loads. We saw this in the source of the landing page mentioned above. The `<img>` tag itself has no `width` or `height`, so a testing tool may complain although nothing moves. The cookie notice and popups are fixed over the page instead of being inserted into it.[^10]

That leaves fonts, described above, and embedded code. A **Code** widget holds forms, comments and iframes from other companies.[^11] The page cannot know their height before they load, so everything below jumps. Wrap the embed and reserve the height it ends up with:

```html
<div style="min-height: 480px">
  <!-- the other company's snippet -->
</div>
```

Measure the height on a phone and on a desktop. If they differ much, use a class instead of the inline style and set both heights in **Custom CSS**, next to the [custom code fields](doc:simvoly/setup/add-scripts). A banner that your own script adds at the top should lie over the page, or have room left for it.
