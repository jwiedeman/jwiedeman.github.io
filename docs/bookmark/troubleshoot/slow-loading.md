---
title: Slow loading and layout shift
summary: Bookmark ran the servers and has closed, so nothing can be tuned. What to leave behind when rebuilding a slow or unstable Bookmark site.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://tooldirectory.ai/tools/ai-powered-website-builder-bookmark
    quotes:
      - Bookmark shut down on January 18, 2024
  - url: https://top10.com/website-builders/reviews/bookmarkcom
    quotes:
      - All Bookmark sites are hosted on the Amazon Web Services (AWS) cloud
      - Bookmark enables you to add video backgrounds to your website
      - You can also import images by pasting their URL in the provided box.
      - Most popular file types, including GIF, PNG, and JPEG, are supported.
      - the section-based editing and predefined element layouts are somewhat constraining
      - Add JavaScript, CSS, HTML, and more to add extra functionality to your site.
  - url: https://appsumo.com/products/bookmark/reviews/
    quotes:
      - May 31, 2019
      - you can't resize the header to give your text more room on the page
---

There is no Bookmark site left to speed up or steady: the service has closed.[^1] No published measurements of loading speed or layout shift on Bookmark sites were found, so this page makes no claim about either.

Bookmark hosted every site itself, on AWS.[^2] An owner could change what was on a page, but not the server. Pages were made of sections with predefined layouts,[^2] and in 2019 one customer complained that the header in a chosen layout could not be resized.[^3] Custom CSS could be embedded,[^2] but no source says whether it could override those layouts.

## What to leave behind in a rebuild

- **Video backgrounds,** which Bookmark allowed.[^2] A video behind the first section can delay the headline and main image. Use a still image, or put the video lower down.
- **Saved image files.** Bookmark took GIF, PNG and JPEG files, or an image address pasted into a box.[^2] Go back to your original photos and let the new platform resize them, instead of reusing files saved from an archived page.
- **The CSS.** Copy the content of an archived page, not its styles. Rules written for Bookmark's markup will match nothing in the new builder, or match the wrong thing.

[Performance budgets](doc:concepts/web-performance/web-vitals-budget) explains how to set a limit for the new site, and [layout shift](doc:concepts/web-performance/cls) how to keep it stable.
