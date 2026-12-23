---
title: Slow loading (LCP)
summary: On Carrd the usual weight is a large background, an uploaded GIF or video, and third-party embeds. Shrink files before you upload them.
status: proven
checked: 2026-12-22
sources:
  - url: https://temply-blog.pages.dev/posts/slow-carrd-website-fix/
    quotes:
      - "Heavy images are the most common reason a Carrd site loads slowly."
      - "Every form, widget, chat bubble or tracking script loads code from another service."
      - "Each font family is one more file to download"
      - "I make Carrd templates at Temply.studio."
      - "A video weighs far more than an image. If the page drags on mobile, swap it for a compressed still."
  - url: https://carrd.com/docs/pro/plans
    quotes:
      - "Publish sites with bigger, higher quality images and backgrounds."
      - "Upload and use images/GIFs up to 16MB and videos up to 64MB."
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - "The LCP element requires a CSS background image."
      - "Here are some examples where the LCP resource cannot be discovered from scanning the HTML document response"
  - url: https://carrd.com/docs/building/setting-a-background-image
    quotes:
      - "Resize and crop as needed, then click Accept"
      - "Set Style to Image."
  - url: https://carrd.com/docs/building/setting-a-background-video
    quotes:
      - "Requires Pro Lite or higher"
      - "must be in H.264 MP4 format"
  - url: https://carrd.com/docs/sites/serving-fonts-locally
    quotes:
      - "Requires Pro Standard or higher"
      - "Any font assets previously served via the Google Fonts API will now be served directly from the site itself."
      - "Under Options, check Serve fonts locally."
  - url: https://carrd.com/docs/sites/changing-update-frequency
    quotes:
      - "Requires Pro Plus or higher"
      - "By default this is set to Auto"
      - "store (cache) a site's contents for a period of time to improve its performance on subsequent visits"
  - url: https://carrd.com/docs/sites/troubleshooting
    quotes:
      - "loads inconsistently, loads very slowly, or is still listed as \"(initializing)\" after an hour"
      - "This usually means your domain/subdomain's DNS records aren't configured properly."
  - url: https://carrd.com/docs/building/troubleshooting
    quotes:
      - "If the site has many elements then this is probably the reason it's taking a while to load."
order: 3
---

Carrd gives you few speed settings, so the gains come from what you put on the page. A maker of Carrd templates names heavy images as the most common cause and embeds next.[^1] Find your [largest element](doc:concepts/web-performance/lcp) in PageSpeed Insights before you change anything.

## First rule out two other problems

- **Only the custom domain is slow or unreliable.** Carrd puts this down to wrong DNS records.[^8] Compare with the site's [expected records](doc:carrd/troubleshoot/common-problems#custom-domains).
- **Only the builder is slow.** That usually comes from having many elements.[^9] Judge the site by its published address.

## Images and backgrounds

Paid plans publish bigger, higher quality images, and accept images and GIFs up to 16 MB.[^2] That limit is about what you may upload, not what a phone should download. Resize and compress first. For an animation, compare the size of a GIF with the same clip as a video.

When you upload a background image, use the resize and crop step[^4] rather than sending the full photo. If the background is only there for mood, a color or gradient needs no download at all.

Browsers can find a background image late if it is set in CSS.[^3] When the main picture is the point of the page, try it as an **Image** element near the top, and compare the two in PageSpeed Insights.

## Video

Uploaded videos can be up to 64 MB,[^2] and a video can be the site's background (Pro Lite, H.264 MP4).[^5] Keep it to a few seconds, remove the sound and compress it hard. If the page drags on phones, use a still image instead.[^1]

## Embeds and trackers

Every widget, chat bubble and tracking script loads code from another service.[^1] On Carrd:

- Use the [built-in analytics setting](doc:carrd/setup/add-scripts) and one tool, not three.
- Put scripts that nobody sees in a **Hidden** embed at **Body End**, unless the vendor asks for the Head.
- Link to a booking page or a map instead of embedding it, if few visitors use it.

## The two settings Carrd does offer

**Serve fonts locally** (Pro Standard) delivers fonts from your site instead of Google Fonts. Click **Publish**, open **Settings**, and check the box under **Options**.[^6] It removes a connection to another server. Cut the number of fonts too, since each family is another file to download.[^1]

**Update Frequency** (Pro Plus) controls how long browsers keep a copy of the site. The default is **Auto**.[^7] A copy that is kept longer makes repeat visits faster, so do not choose **Hourly** unless the content really changes that often. It does nothing for a first visit.
