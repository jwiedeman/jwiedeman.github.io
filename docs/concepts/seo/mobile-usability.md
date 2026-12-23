---
title: "Mobile usability"
group: "Site health"
order: 2
summary: "Google indexes the mobile version of your site. What must be on it, and how to test now that the Search Console report is gone."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
    quotes:
      - "to check that the content is visible on the rendered page"
      - "Google uses the mobile version of a site's content, crawled with the"
      - "you can expect some traffic loss when your site is enabled mobile-first indexing"
      - "consider moving content into accordions or tabs to save space"
      - "Google won't load content that requires user interactions (for example, swiping, clicking, or typing) to load."
      - "Use the same robots meta tags on the mobile and desktop site."
      - "In case of responsive design, the content and the metadata are the same on the mobile and desktop"
      - "Make sure that your mobile and desktop sites have the same structured data."
      - "Make sure that the mobile site has the same alt text for images as the desktop site."
      - "Make sure that the error page status is the same on both the desktop and mobile sites."
  - url: https://developers.google.com/search/blog/2024/06/mobile-indexing-vlast-final-final.doc
    quotes:
      - "After July 5, 2024, we'll crawl and index these sites with only Googlebot Smartphone."
      - "If your site's content is not accessible at all with a mobile device, it will no longer be indexable."
      - "You may still find Googlebot Desktop in your server logs and reporting."
  - url: https://developers.google.com/search/docs/appearance/page-experience
    quotes:
      - "Beyond Core Web Vitals, other page experience aspects don't directly help your website rank higher in search results."
      - "Does your content display well on mobile devices?"
  - url: https://developers.google.com/search/blog/2023/04/page-experience-in-search
    quotes:
      - "starting December 1, 2023, we'll be retiring Search Console's \"Mobile Usability\" report, the Mobile-Friendly Test tool and Mobile-Friendly Test API"
  - url: https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0
    quotes:
      - "The viewport and font-size audits are no longer priorities for SEO"
      - "The tap-targets audit is no longer a priority for SEO and has been replaced with the target-size audit in accessibility."
  - url: https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
    quotes:
      - "to help Google Search crawl and understand your content"
      - "Don't obscure the entire page with interstitials."
      - "Unless they're legally mandatory, avoid the following common mistakes"
---

Two questions get mixed up here. Whether your content is **on** the mobile page decides if Google can index it. Whether the page is **pleasant** on a phone matters mostly to visitors. Check the first one first.

## Google indexes the mobile version

Google indexes and ranks the mobile version of your content.[^1] Since 5 July 2024 it has done so for every site, and a site that cannot be opened on a mobile device cannot be indexed. Googlebot Desktop still appears in server logs for a few features, such as product listings.[^2]

With responsive design both versions share one HTML page, so content and metadata match.[^1] With separate mobile URLs, or HTML chosen by device, compare the two:[^1]

| Check on the mobile page | If it differs |
|---|---|
| Main text | Expect to lose some traffic if the mobile page has less. Text in accordions or tabs is fine |
| Content that loads on a tap or swipe | Google does not tap, so it never loads |
| Robots meta tag | A `noindex` left on the mobile page can remove it from Google |
| Structured data and image alt text | Should be the same on both |
| Error pages | A page that works on desktop but fails on mobile drops out of the index |

For redirects between the two versions, see [mobile redirects](doc:concepts/mobile/mobile-redirects).

## Is mobile-friendliness a ranking factor?

Not directly, by Google's current wording. Displaying well on mobile is one of its page experience questions, but apart from Core Web Vitals, those aspects do not directly help a site rank higher.[^3] Older advice that speaks of a mobile-friendly boost is out of date.

Pop-ups deserve more care. Google advises against covering the whole page with one, unless the law requires it, because that can get in the way of crawling and understanding the content.[^6]

## Test without the old tools

Google retired the Mobile Usability report, the Mobile-Friendly Test and its API from December 2023.[^4] Guides that send you there are out of date. Use these instead:

- **What Google sees:** URL Inspection in Search Console. Check that your main text is on the rendered page.[^1]
- **What a visitor sees:** a real phone, on your most visited templates. Look for sideways scrolling, which can come from [a missing viewport tag or one element that is too wide](doc:concepts/mobile/viewport-meta).
- **Tap targets:** the accessibility section of Lighthouse. Version 12 moved this check there, and moved the viewport check to best practices, because neither is a priority for SEO any longer.[^5] A perfect SEO score in Lighthouse therefore says little about mobile use.

[Tap target size](doc:concepts/accessibility/touch-target-size) and [zoom](doc:concepts/accessibility/viewport-zoom) have their own pages.
