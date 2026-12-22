---
title: Slow loading (LCP)
summary: "Read the Site Speed dashboard, keep pages cacheable, load data late, and stop marking third-party code essential. Wix handles the server."
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/api-reference/business-management/analytics/skills/analyze-site-speed-and-core-web-vitals
    quotes:
      - "Wix measures every page load of a site's real visitors"
      - "The dashboard measures the same page views over the last 30 days"
      - "shows data only for sites with 10 or more sessions in the last 7 days"
      - "Mobile and desktop visitors have different experiences, so report them separately"
      - "https://manage.wix.com/dashboard/{metaSiteId}/analytics/performance/site-speed"
      - "a site passes a metric when its p75 is Good"
  - url: https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/about-mpa-architecture
    quotes:
      - "MPA architecture is gradually replacing Single-Page Application (SPA) architecture across Wix sites."
      - "Standard web performance metrics measure page navigations and include them in Core Web Vitals (CrUX) data."
  - url: https://dev.wix.com/docs/develop-websites/articles/best-practices/caching/about-page-caching
    quotes:
      - "Wix caches the rendered page on a Content Delivery Network (CDN)"
      - "If a visitor is logged into your site, any page they open isn't cached and is always rendered from scratch."
      - "page caches are automatically invalidated whenever you publish your site or when application data changes"
      - "only including code that must run on every page"
  - url: https://www.wix.com/performance/guide-cwv
    quotes:
      - "Break long pages into multiple shorter pages"
      - "Avoid excessive use of different fonts or font-weights."
      - "Reduce use of animations-reveal animations in particular."
      - "Don't put your primary content inside lightboxes."
      - "videos instead of GIFS"
  - url: https://dev.wix.com/docs/develop-websites-sdk/code-your-site/best-practices/data/data-retrieval-performance-boosts
    quotes:
      - "Use dynamic pages instead of regular pages with datasets for better site performance."
      - "Regular pages retrieve data much later in the loading process, which can slow down loading time."
  - url: https://dev.wix.com/docs/develop-websites/articles/best-practices/best-practices-for-improving-performance-in-wix-sites-with-data
    quotes:
      - "Set it to the number of items that are shown above the fold."
      - "also limits the number of items retrieved by the dataset at one time"
      - "you can map the large set of fields to the smaller subset that you actually need"
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
    quotes:
      - "Always. In the page's HTML as served"
      - "After the page, if the visitor's consent allows it"
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "the start of the <body> tag, or the end of the <body> tag"
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. Wix runs the server and the delivery network, so what is left to you is how much each page asks for, and in what order.

## Start with Wix's own numbers

The **Site Speed** dashboard measures real visits over the last 30 days. It is at `https://manage.wix.com/dashboard/{metaSiteId}/analytics/performance/site-speed`, with your site's ID in the middle. It stays empty until the site has 10 sessions in 7 days. Look at mobile and desktop separately.[^1] A site passes when three out of four page views are good,[^1] so one slow test on your own phone proves little.

**Google's figures can move without any edit of yours.** Wix is gradually switching sites from changing pages in place to loading each page as a new document. Google's field data then counts those page loads too.[^2] If the numbers jump on a day you changed nothing, [check which system the site uses](doc:wix/setup/add-scripts#load-once-or-on-every-page).

## Keep pages in the cache

Wix keeps finished pages on its delivery network. Three things bypass that:[^3]

- **Logged-in members** always get a page built from scratch. Test a members area logged in, because the logged-out result is not theirs.
- **Publishing** clears the cache. The next visitor to each page waits for it to be built, so do not measure right after you publish.
- **A page with caching turned off** is built every time. Turn it off only where [old content](doc:wix/troubleshoot/common-problems#visitors-see-old-content) would be wrong.

Code in `masterPage.js` runs on every page. Keep only what every page needs there.[^3]

## Show less at the top

Wix's performance team recommends fewer fonts and weights, shorter pages, video in place of GIFs, and no main content inside a lightbox. It singles out reveal animations.[^4] That guide dates from 2021, but the advice on animation is easy to test: remove the entrance effect from the largest item at the top of the page, publish and measure again. An item that waits for its animation is painted later.

## Pages that show collection data

- Use a dynamic page. A regular page with a dataset asks for its data much later in the loading process.[^5]
- Set the dataset's **Number of items to display** to what fits on the first screen. It also limits how many items are fetched at once. Load the rest afterward.[^6]
- If you fetch data with backend code, return only the fields the page shows.[^6]

## Third-party code

Code marked essential is part of the page's HTML. Every other category loads after the page.[^7] So a chat widget marked essential to "make it work" can slow the first paint for everyone, besides [ignoring consent](doc:wix/setup/add-scripts#the-consent-category-decides-whether-it-runs). Give it its real category, and place what does not have to be in the head at the [end of the body](doc:wix/setup/add-scripts#add-code-to-the-whole-site).[^8]

To see what outside code costs, turn the snippets off one at a time in [[fact:wix#custom_code_path]] and test the published page after each.
