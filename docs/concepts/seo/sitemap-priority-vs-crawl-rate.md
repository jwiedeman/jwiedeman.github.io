---
title: "Sitemap lastmod, priority and changefreq"
group: "Crawling and indexing"
order: 4
summary: "Google and Bing ignore priority and changefreq but use an honest lastmod. What else makes them return sooner or slow down."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
    quotes:
      - "Google ignores <priority> and <changefreq> values."
      - "value if it's consistently and verifiably (for"
      - "should reflect the date and time of the last"
      - "significant update to the page"
      - "copyright date is not"
      - "include a time, you must also specify a time zone offset"
  - url: https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search
    quotes:
      - "Optional sitemap tags like changefreq and priority are ignored by Bing and do not influence how your content is crawled or ranked."
      - "helping Bing prioritize URLs for recrawling and reindexing, or skip them entirely if the content hasn't changed since the last crawl"
      - "including both the date and time"
  - url: https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping
    quotes:
      - "useful in many cases and we're using it as a signal for scheduling crawls to URLs that we"
      - "eventually we're not going to believe you"
      - "it generally doesn't accurately reflect the actual priority of a page relative to other pages on a"
      - "In these cases it's fine to leave out lastmod for those pages."
      - "If your CMS changed an insignificant piece of text in the sidebar or footer"
  - url: https://blogs.bing.com/webmaster/february-2023/The-Importance-of-Setting-the-lastmod-Tag-in-Your-Sitemap
    quotes:
      - "the date on most XML sitemaps was set to the date of generation of the sitemap, rather than the date of content modification"
      - "84% of these sitemaps have a lastmod attribute set."
      - "18% have lastmod values not correctly set."
      - "we will suspect the validity of those dates and may disregard them"
  - url: https://www.sitemaps.org/protocol.html
    quotes:
      - "This value does not affect how your pages are compared to pages"
      - "The default priority of a page is 0.5."
      - "the priority you assign to a page is not likely to influence the"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "you don't need to read this guide"
      - "to be crawled the same day that they are published"
      - "Large sites (1 million+ unique pages) with content that changes moderately often (once a week)"
      - "Medium or larger sites (10,000+ unique pages) with very rapidly changing content (daily)"
      - "If the site slows down (latency increases or response times"
      - "URLs that are more popular on the Internet tend to be crawled more often"
      - "There are two ways to increase crawl budget"
      - "Add more server resources"
      - "Optimize your content's quality for the Google product you're targeting"
  - url: https://developers.google.com/search/blog/2023/11/sc-crawl-limiter-byebye
    quotes:
      - "The crawl rate limiter tool in Search Console is being deprecated on Jan 8th, 2024."
      - "the fastest way to reduce"
      - "crawl rate is to instruct Googlebot through server responses"
  - url: https://www.indexnow.org/faq
    quotes:
      - "your submission will be shared across all IndexNow-enabled search engines"
      - "Submitting a URL does not guarantee immediate indexing."
      - "Bing: https://www.bing.com/indexnow"
      - "Yandex: https://yandex.com/indexnow"
      - "Naver: https://searchadvisor.naver.com/indexnow"
  - url: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes
    quotes:
      - "5xx and 429 server errors prompt Google's crawlers to"
      - "but eventually dropped"
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting
    quotes:
      - "use the \"Request Indexing\" feature in the Search Console"
      - "this feature is subject to quotas, reserve it for your most important URLs"
  - url: https://www.11ty.dev/docs/dates/
    quotes:
      - "As a last resort, the file creation date is used. Careful when relying on file creation dates on a deployment server."
---

Google ignores `priority` and `changefreq`.[^1] So does Bing.[^2] Delete them, or leave them if your software writes them, but spend no time choosing values. The one optional field that both use is `lastmod`, and only while it is true.

## Why the two fields are ignored

Site owners filled them in badly. Google found that `priority` generally did not match a page's real importance.[^3] Even on paper it did less than its name suggests: it compares pages within one site, with 0.5 as the default, and says nothing about other sites. The protocol itself says it is unlikely to affect your position in results.[^5]

## Keep lastmod honest

Google uses `lastmod` to schedule repeat visits,[^3] if it is consistently and verifiably accurate.[^1] Bing uses it to decide what to crawl again and what to skip.[^2]

The usual fault is a sitemap that stamps every page with the time the file was made. In a study published in 2023, Bing found wrong values in 18% of the sitemaps that use `lastmod`, and site owners told it that the generation date was the usual reason. Bing may disregard dates that are always "today".[^4] Google puts it the same way: after enough false dates, it stops believing you.[^3]

- **Change it for** a new main text, new structured data or new links. **Do not change it for** a new copyright year.[^1] Google does not need a new date for a small sidebar or footer edit either.[^3] A rebuild of the site is not an update to each page.
- **Leave it out** where you do not know the date, such as a home page or category page that only collects other pages. Google accepts a sitemap where some pages have it and some do not.[^3]
- **Format:** `2026-12-22` is enough for Google. If you add a time, add the time zone, as in `2026-12-22T09:30:00+00:00`, or Google treats the date as invalid.[^1] Bing prefers date and time.[^2]

To test yours, compare the sitemap with a copy from last week. If dates changed on pages nobody edited, find what writes them. File dates are one suspect, because a build server that downloads the site afresh gives every file a new one. Eleventy, for example, falls back to the file's creation date and warns against relying on it on a deployment server.[^11]

## What makes Google come back sooner

Most sites need no help. Google addresses its crawl budget guide mainly to sites with over a million pages that change about weekly, or with more than 10,000 that change daily. If your new pages are crawled the day they are published, it says, you need not read it.[^6]

For those that qualify, Google names two ways to get more crawling: more server capacity, where that is the limit, and better content.[^6] Popular pages are crawled more often too.[^6] No value in the sitemap stands in for any of these. Removing useless addresses helps the rest: see [faceted navigation](doc:concepts/seo/faceted-navigation-seo).

For a single urgent page, use "Request Indexing" in Search Console's URL Inspection tool. It has a quota.[^10]

**IndexNow** covers other search engines. You send an address when it changes, and one submission is shared among those that take part, including Bing, Yandex and Naver. Google is not on the list of endpoints. It does not guarantee indexing.[^8]

## When Google crawls too much

The crawl rate setting in Search Console is gone. Google retired it in January 2024, and says the fastest way to slow Googlebot is through the server's responses.[^7] It slows down when responses get slower, or are 5xx or 429 errors.[^6] Use those errors as a short emergency measure only: pages that keep returning them are eventually dropped from the index.[^9]
