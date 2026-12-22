---
title: Slow loading (LCP)
summary: Bookmark ran the servers and has closed, so nothing can be tuned. What to leave behind when rebuilding a slow Bookmark site.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://top10.com/website-builders/reviews/bookmarkcom
    quotes:
      - "All Bookmark sites are hosted on the Amazon Web Services (AWS) cloud"
      - "Bookmark enables you to add video backgrounds to your website"
      - "You can also import images by pasting their URL in the provided box."
      - "Most popular file types, including GIF, PNG, and JPEG, are supported."
  - url: https://tooldirectory.ai/tools/ai-powered-website-builder-bookmark
    quotes:
      - "Bookmark shut down on January 18, 2024"
---

There is no Bookmark site left to speed up: the service has closed.[^2] No published speed measurements of Bookmark sites were found, so this page makes no claim about how fast they were.

Bookmark hosted every site itself, on AWS.[^1] An owner could change what was on a page, but not the server.

If you are copying an old design to a new builder, look again at two things Bookmark allowed:[^1]

- **Video backgrounds.** A video behind the first section can delay the headline and main image. Use a still image, or put the video lower down.
- **Uploaded and linked images.** Bookmark took GIF, PNG and JPEG files, or an image address pasted into a box. Go back to your original photos and let the new platform resize them, instead of reusing files saved from an archived page.

[Performance budgets](doc:concepts/web-performance/web-vitals-budget) explains how to set a limit for the new site.
