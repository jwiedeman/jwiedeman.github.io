---
title: "AMP"
group: "Pages on phones"
order: 4
terms: ["AMP"]
summary: "What Accelerated Mobile Pages still does in 2026, why a new site does not need it, and how to remove it without losing search traffic."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/updates
    quotes:
      - "Simplified our AMP documentation by removing outdated references to the AMP viewer, AMP Cache, and signed exchange."
      - "will now take users directly to the publisher's AMP host pages"
      - "longer need to update the AMP cache or configure signed exchanges"
      - "AMP content will continue to rank just like any other web page."
  - url: https://developers.google.com/search/blog/2021/04/more-details-page-experience
    quotes:
      - "This means that using the AMP format is no longer required"
      - "include all news content, as long as it meets the Google News policies"
      - "any page, irrespective of its Core Web Vitals score or page experience status, will be eligible to appear in the Top Stories carousel"
  - url: https://developers.google.com/search/docs/crawling-indexing/amp/about-amp
    quotes:
      - "applies the same standard to all pages, regardless of the technology used to build the page"
      - "Users must be able to experience the same content and complete the same actions on AMP pages as on the corresponding canonical pages, where possible."
      - "AMP pages can also appear as Web Stories."
  - url: https://amp.dev/documentation/guides-and-tutorials/learn/spec/amphtml/
    quotes:
      - "it does not allow author written JavaScript beyond what is provided through the custom elements"
      - "It is a validation error if the author stylesheet or inline styles together are larger than 75,000 bytes."
      - "AMP HTML is a subset of HTML for authoring content pages such as news articles"
  - url: https://amp.dev/documentation/components/amp-analytics
    quotes:
      - "built-in configuration for popular analytics vendors can be selected by using the type attribute"
      - "It can report to an in-house or integrated third-party solution."
  - url: https://developers.google.com/search/docs/crawling-indexing/amp/remove-amp
    quotes:
      - "Don't remove AMP content by deleting content in the file."
      - "continues to serve the oldest valid version that's available"
      - "Remove the rel=\"amphtml\" link from the canonical non-AMP page"
      - "Configure your server to return either an HTTP 301 Moved Permanently or 302 Found response for the removed AMP page."
      - "Configure a redirect from the removed AMP page to the canonical non-AMP page."
      - "Warning: This option removes all AMP pages from your site."
      - "the CMS can redirect users to the canonical non-AMP page after AMP is disabled"
      - "use the AMP status report in Search Console"
  - url: https://developers.google.com/search/docs/crawling-indexing/amp/validate-amp
    quotes:
      - "Use the AMP Test Tool to ensure that your AMP content is valid."
      - "to monitor the performance of all AMP pages on your site"
      - "Did you add rel=\"amphtml\" to other non-AMP pages"
  - url: https://searchenginejournal.com/google-ends-cache-served-amp-pages-in-search/581405
    quotes:
      - "As of July 1, clicking an AMP result will take you to the domain's AMP host page instead of a version served from Google's AMP cache."
      - "Clicking an AMP result used to cause Google to serve the page from its AMP Cache, which displayed in the AMP viewer"
---

AMP is a restricted form of HTML for content pages such as news articles.[^4] A new site has no search reason to use it, and an old one can remove it. It offered publishers two advantages in Google, and both are gone:

- **Top Stories.** Google announced in April 2021 that the carousel would no longer require AMP and would include all news content that meets its Google News policies.[^2]
- **The fast copy.** Google used to show AMP pages from its own cache in a viewer.[^8] Since 1 July 2026, Google Search sends people straight to the page on the publisher's site.[^1]

AMP pages rank like any other page.[^1] Google holds them to the same standard as every other page,[^3] so work on [Core Web Vitals](doc:concepts/web-performance/core-web-vitals) brings the same reward without a second version of each article. Google's documentation still lists Web Stories as a place where AMP pages appear.[^3]

## What it costs to keep

You cannot run your own JavaScript on an AMP page beyond what its components provide, and your CSS may not exceed 75,000 bytes.[^4] Ordinary analytics and advertising snippets are therefore not valid. Measurement goes through the `amp-analytics` component, which has presets for a list of vendors.[^5] A tag added to your normal template, or in your usual tag manager container, does not reach the AMP pages.

If you do keep AMP, readers must find the same content and be able to do the same things as on the normal page, where possible.[^3]

Since the change in July, readers land on your own server instead of Google's cache. You no longer have to update the cache or set up signed exchanges.[^1] Make sure your hosting or CDN handles the traffic that the cache used to absorb.

## Remove it

These steps are for the usual case, where each article has a normal page and an AMP copy. They follow Google's instructions:[^6]

1. Remove the `<link rel="amphtml">` tag from the normal pages.
2. Redirect every AMP address to its own normal page with a 301 or 302. We suggest 301, since the change is permanent.
3. Watch the AMP status report in Search Console. The count of AMP pages should fall.

Do not empty the AMP files. Google treats an empty file as invalid and goes on serving the oldest valid version it has.[^6]

In a CMS, AMP is usually one plugin or setting, and switching it off removes all AMP pages at once. A hosted CMS can redirect the old addresses for you, but check that it does.[^6] A deactivated plugin may take its redirects with it, so request a few old AMP addresses afterwards and see that they arrive at the right article.

Before you start, note how much of your traffic lands on AMP addresses. In analytics they may be counted under a separate property or path, and that traffic will appear to move to the normal pages.

## Find faults in pages you keep

Google's AMP Test checks one page, and the AMP status report in Search Console covers the whole site. If a valid AMP page does not show up in Google, check that the normal page links to it with `rel="amphtml"`.[^7]
