---
title: "Technical checklist"
group: "Start here"
order: 1
summary: "What Google requires before a page can appear in search, and the technical checks worth making after that, in order."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/essentials/technical
    quotes:
      - "Googlebot isn't blocked (it can find and access the page)"
      - "The page works, meaning that Google receives an HTTP 200 (success) status code."
      - "Once Googlebot can find and access a working page, Google checks the page for indexable content."
      - "mean that a page will be indexed; indexing isn't guaranteed."
      - "While blocking Googlebot with a robots.txt file will prevent crawling, a page's URL might still appear in search results."
      - "To test a specific page, use the URL Inspection tool."
  - url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
    quotes:
      - "If the page is blocked by a robots.txt file or the crawler can't access the page, the crawler will never see the noindex rule"
  - url: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
    quotes:
      - "Generally, Google can only crawl your link if it's an <a> HTML element"
      - "with an href attribute."
  - url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
    quotes:
      - "While we encourage you to use these methods, none of them are required"
      - "Don't specify different URLs as canonical for the same page using different canonicalization techniques"
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
    quotes:
      - "Google ignores <priority> and <changefreq> values."
      - "Google uses the <lastmod> value if it's consistently and verifiably"
  - url: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
    quotes:
      - "Google uses the mobile version of a site's content, crawled with the"
      - "for indexing and ranking. This is called mobile-first indexing."
      - "Only the content shown on the mobile site is used for indexing."
  - url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
    quotes:
      - "Google needs to be able to access the same resources as the user's browser"
      - "In general, you likely want to wait a few weeks to assess whether your work had beneficial effects in Google Search results."
      - "There's also no magical, ideal amount of headings a given page should have."
      - "The length of the content alone doesn't matter for ranking purposes"
  - url: https://developers.google.com/search/docs/appearance/page-experience
    quotes:
      - "Core Web Vitals are used by our ranking systems."
      - "trying to get a perfect score just for SEO reasons may not be the best use of your time"
      - "Beyond Core Web Vitals, other page experience aspects don't directly help your website rank higher in search results."
  - url: https://developers.google.com/search/docs/appearance/title-link
    quotes:
      - "Make sure every page on your site has a title specified in the <title> element."
      - "While there's no limit on how long a <title> element can be"
---

Google asks for three things before a page can be indexed: Googlebot is allowed to reach it, it answers with HTTP 200, and it has content Google can index. Meeting all three makes a page eligible. It does not guarantee indexing.[^1]

Check these three first. Nothing further down an audit matters on a page that fails one.

## Test one page before auditing the site

Put an important URL into the URL Inspection tool in Search Console, which is Google's own test for a single page.[^1] Do it for one page of each template: home, category, product or service, article. A fault in a template repeats on every page built from it, so a handful of tests finds most site-wide problems.

## The checks, in order

| Check | What goes wrong | More |
|---|---|---|
| Is the page blocked? | robots.txt stops crawling, but the bare URL can still show up in results[^1] | [robots.txt](doc:concepts/seo/robots-txt) |
| Is `noindex` where you want it, and only there? | Google has to crawl a page to see `noindex`. Block the page in robots.txt as well and the rule is never read[^2] | [Crawlability and indexability](doc:concepts/seo/crawlability-indexability) |
| Do links have an address? | Google generally follows only `<a>` elements with an `href`, so a menu built from click handlers may lead nowhere[^3] | [Internal links](doc:concepts/seo/internal-linking) |
| Does Google see what visitors see? | Google needs the same resources a browser loads, scripts and stylesheets included[^7] | [JavaScript and search](doc:concepts/seo/javascript-seo) |
| Is the mobile version complete? | Google indexes and ranks the mobile version of the content, so text left out on phones is left out of search[^6] | [Mobile usability](doc:concepts/seo/mobile-usability) |
| Do the canonical signals agree? | Canonical tags are optional. Conflicting ones, such as a tag that names one URL and a sitemap that lists another, are the mistake[^4] | [Canonical tags](doc:concepts/seo/canonical-issues) |
| Is the sitemap honest? | Google ignores `priority` and `changefreq`, and uses `lastmod` only if it proves accurate[^5] | [XML sitemaps](doc:concepts/seo/sitemap-issues) |
| Does every page have its own title? | Google asks for a `<title>` on every page and sets no length limit[^9] | [Title tags](doc:concepts/seo/meta-title-length) |
| Is the page usable? | Core Web Vitals are used in ranking. Google says other parts of page experience do not directly raise a ranking, and that chasing a perfect score for SEO may be a waste of time[^8] | [Page speed and rankings](doc:concepts/seo/page-speed-seo) |

An online store has more to check: see the [ecommerce checklist](doc:concepts/seo/ecommerce-seo-checklist).

## Items to drop from an audit

Google says there is no ideal number of headings for a page, and that length alone does not matter for ranking.[^7] An audit tool that flags either is applying its own rule, not Google's.

## When to look for results

Google suggests waiting a few weeks before you judge a change.[^7] Record the date and the pages affected, and avoid shipping several fixes to the same pages at once, or you will not know which one worked.
