---
title: Slow loading (LCP)
summary: Hostinger's builder, where Zyro sites now live, compresses images but does not convert them, and leaves GIFs untouched.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.hostinger.com/support/6466243-hostinger-ai-builder-manual-mode-responsive-web-design-and-image-size/
    quotes:
      - "The builder doesn't change/convert image formats, but it does compress images"
      - "GIFs are the exception — they aren't optimized by the builder due to compression limitations"
      - "The recommended image file format is .webp"
      - "Some SEO audit tools check the image file format and would flag a .png or .jpg image"
      - "this affects compression, as it's impossible to tell whether borders bring any value or not"
      - "The maximum supported image file size is 15 MB"
  - url: https://www.hostinger.com/support/hostinger-ai-builder-manual-mode-how-to-fix-editor-and-display-issues/
    quotes:
      - "You cannot upload video files directly."
      - "use the Video element to embed links from YouTube or Vimeo"
  - url: https://www.hostinger.com/support/6445594-hostinger-ai-builder-manual-mode-how-to-integrate-custom-code/
    quotes:
      - "tags go to the end of <body>"
      - "Add the data-render-head attribute to a <script> tag if it needs to load from <head> specifically."
  - url: https://www.hostinger.com/support/hostinger-ai-builder-website-speed/
    quotes:
      - "All website assets, including images, videos, and other files, are automatically served through the Cloudflare content delivery network"
      - "Visuals added using the Embed code element"
      - "Visuals that come from the Instagram element"
order: 3
---

A former Zyro site is served by Hostinger AI Builder, so its speed depends on that builder. Files already go through Cloudflare's content delivery network,[^4] which leaves you two things to control: the images you upload and the code you add. The image advice is for the builder's manual mode. For what the metric means and how to measure it, see [LCP](doc:concepts/web-performance/lcp).

## Upload the right format, because the builder keeps it

The builder compresses uploaded images but does not change their format. A JPEG stays a JPEG. Hostinger recommends WebP, and notes that audit tools may flag PNG and JPEG files.[^1] To clear that warning, convert the file yourself and upload it again.

- **Replace GIFs first.** The builder does not optimize them at all.[^1] Video files cannot be uploaded, so the alternative is a YouTube or Vimeo embed[^2] or a still image. Keep either kind of embed away from the top of the page.
- **Upload pictures through the builder.** Images placed with an embed code element or the Instagram element are not optimized either.[^4]
- **Crop empty borders** out of an image before uploading. The builder scales the whole picture, borders included.[^1]
- **Ignore the 15 MB limit** as a guide to size. It is only the most the builder will accept.[^1]

Start with the largest image visible when the page opens, usually the picture in the first section.

## Keep scripts out of the head

Pasted scripts go to the end of `<body>` by default, which lets the page draw first. Adding `data-render-head` moves a script to `<head>`.[^3] Use it only for tags that must run early, such as a consent tool, and give the tag `async` if its vendor allows it. A head script without `async` or `defer` holds up the page.

To see what your own code costs, test the live page, remove the snippets, update the site and test again. [Add scripts and tags](doc:zyro/setup/add-scripts) shows where each kind of tag ends up.
