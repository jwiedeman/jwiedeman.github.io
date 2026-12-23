---
title: "Ads and content"
group: "Content"
order: 12
summary: "What Google says about pages crowded with ads, where the 30% ad density figure comes from, and how to measure your own pages."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/page-experience
    quotes:
      - "Does your content avoid using an excessive amount of ads that distract from or interfere with the"
      - "There is no single signal."
      - "Core Web Vitals are used by our ranking systems."
      - "Beyond Core Web Vitals, other page experience aspects don't directly help your website rank higher in search results."
  - url: https://developers.google.com/search/blog/2012/01/page-layout-algorithm-improvement
    quotes:
      - "sites who place ads above-the-fold to a normal degree"
      - "load the top of the page with ads to an excessive degree or that make it hard to find the actual"
      - "This algorithmic change noticeably affects less than 1% of searches globally."
  - url: https://www.betterads.org/mobile-ad-density-higher-than-30/
    quotes:
      - "Ads that take up more than 30% of the vertical height of a page."
      - "Ad density is measured against the main content portion of the page, not the viewport."
      - "that is relevant to the content of the page itself are not included in the measurement"
      - "excludes headers, footers and site navigation including related articles"
      - "The height of each “sticky” ad is counted once"
  - url: https://www.betterads.org/desktop-ad-density-over-50-percent
    quotes:
      - "Ads that take up more than 50% of the vertical height of a page."
      - "Ads in the siderails of the main content are included in the calculation."
  - url: https://github.com/chromium/chromium/blob/main/components/subresource_filter/README.md
    quotes:
      - "The primary consumer of this component is Chrome's ad filter, which filters ads"
      - "on pages that violate the [Better Ads Standard]"
  - url: https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf
    quotes:
      - "We expect Ads and SC to be visible."
      - "distract from or make it difficult for the user to efficiently access the information they want from the page"
      - "The Ads are virtually impossible to close without clicking on the Ad"
      - "with a clear and easy-to-use close button is not terribly distracting"
      - "should typically be given a Low rating"
      - "examples of pages with deliberately obstructed or obscured MC that should be rated Lowest"
  - url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    quotes:
      - "Search raters have no control over how pages rank."
      - "Rater data is not used directly in our ranking algorithms."
  - url: https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
    quotes:
      - "Don't obscure the entire page with interstitials."
      - "use banners that take up only a small fraction of the screen"
      - "Mandatory interstitials are exempted from the guidelines discussed in this document"
  - url: https://developer.chrome.com/docs/ads/metrics
    quotes:
      - "defined as the average fraction of the visible viewport area occupied by ad frames"
      - "CrUX ad metrics are not scored like Core Web Vitals are"
      - "The CrUX ad metrics are available in CrUX Vis, the CrUX API, CrUX History API, and the DevTools Ad panel."
      - "an experimental set of ad-related measurements"
  - url: https://developer.chrome.com/docs/ads/methodology
    quotes:
      - "we include only those sites that list at least one authorized seller in their ads.txt"
      - "Chrome reports the 75th percentile (p75) of the ad metrics"
      - "attempts to display ad metrics locally for any page you inspect"
  - url: https://developers.google.com/publisher-ads-audits/reference/audits/viewport-ad-density
    quotes:
      - "Due to limited usage, Publisher Ads Audits has been turned down."
---

Google asks whether a page avoids "an excessive amount of ads" that get in the way of the main content, but the page that asks gives no ratio or number of ad units.[^1] The 30% figure quoted in SEO advice is an advertising industry standard,[^3] which Chrome uses to decide where to block ads.[^5] We found no Google Search document that uses it for ranking.

## What Google has said about ranking

In January 2012 Google launched a page layout algorithm aimed at sites that fill the top of the page with ads to an excessive degree. It said that ads above the fold "to a normal degree" were not affected, and that the change touched less than 1% of searches.[^2]

Current documentation is milder. There is no single page experience signal, and aspects other than [Core Web Vitals](doc:concepts/web-performance/core-web-vitals) do not directly help a site rank higher.[^1] Core Web Vitals do feed ranking,[^1] so ads can still hurt through them: a slot that opens late and pushes text down adds to [layout shift](doc:concepts/web-performance/cls).

## What quality raters are told

Google's rater guidelines expect ads to be visible. They call for a Low rating when ads significantly distract from the content or make it hard to reach, and Lowest when ads cover the content on purpose, for example by following the scroll and being almost impossible to close without a click. A single pop-over with a clear close button is "not terribly distracting".[^6] Ratings do not feed directly into ranking,[^7] so treat this as a description of what Google considers a bad page.

## The 30% and 50% limits

The Coalition for Better Ads publishes the density limits:

| Screen | Limit | What counts |
|---|---|---|
| Mobile | More than 30% fails | Total height of all ads in the main content, divided by the height of the main content. Headers, footers, navigation and related articles are left out. A sticky ad counts once. Ads before or during a video that belongs to the page do not count[^3] |
| Desktop | More than 50% fails | The same sum, with ads in the side rails included[^4] |

The measure is the height of the content, not the screen. A short article therefore fails with fewer ads than a long one, and cutting text without removing ad slots raises the density.

Breaking the standard has a direct cost outside search: Chrome's ad filter removes ads on pages that violate it.[^5]

## Measure your own pages

Chrome publishes experimental ad metrics from real users, including ad count and ad density, in CrUX Vis and the CrUX API.[^9] The Ads panel in Chrome DevTools measures them for your own visit, on any page.[^10] Chrome's density is the average share of the visible screen covered by ads, so **it cannot be compared with the 30% limit**. There are no good or poor bands.[^9] The value shown is the 75th percentile of visits, and a site appears only if its ads.txt names at least one authorized seller.[^10]

To check the 30% limit, add up the ad heights and the content height by hand on your shortest templates. The Lighthouse plugin that used to run this check, Publisher Ads Audits, has been turned down.[^11]

## Pop-ups and full-page overlays

Google advises against covering the whole page and suggests banners that use a small part of the screen. Overlays required by law, such as age gates, are exempt.[^8]
