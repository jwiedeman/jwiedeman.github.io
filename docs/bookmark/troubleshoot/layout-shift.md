---
title: Layout shift (CLS)
summary: Bookmark has closed and no measurement of its layout shift was found. What its fixed layouts mean for a rebuild.
status: proven
checked: 2026-12-22
order: 4
sources:
  - url: https://tooldirectory.ai/tools/ai-powered-website-builder-bookmark
    quotes:
      - "Bookmark shut down on January 18, 2024"
  - url: https://top10.com/website-builders/reviews/bookmarkcom
    quotes:
      - "the section-based editing and predefined element layouts are somewhat constraining"
      - "Add JavaScript, CSS, HTML, and more to add extra functionality to your site."
  - url: https://appsumo.com/products/bookmark/reviews/
    quotes:
      - "May 31, 2019"
      - "you can't resize the header to give your text more room on the page"
---

Bookmark has closed,[^1] so its layout shift can no longer be measured or fixed. No source was found that measured it while the builder was running.

What reviewers did record is how little of the layout an owner controlled. Pages were made of sections with predefined layouts,[^2] and in 2019 one customer complained that the header in a chosen layout could not be resized.[^3] Custom CSS could be embedded,[^2] but no source says whether it could override those layouts.

If you are rebuilding from an archived page, copy the content and not the CSS. Rules written for Bookmark's markup will match nothing in the new builder, or match the wrong thing. [Layout shift](doc:concepts/web-performance/cls) explains how to keep the new site stable.
